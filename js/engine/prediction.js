/*
 * prediction.js — mathematical (closed-form) predictions, as opposed to
 * brute-force simulation. This is what makes "time to get 100 Mirage" work
 * even when that would take longer than the browser could ever loop through.
 *
 * --- Expected trials for ONE success, accounting for pity ---------------
 * Let p = 1 / effectiveDenominator, M = pity threshold (in individual
 * rune-opens). Since a pitied roll is capped at M attempts, and
 * P(T > k) = (1-p)^k for k = 0..M-1, the expectation telescopes into the
 * closed form:
 *
 *     E[T] = SUM_{k=0}^{M-1} (1-p)^k = (1 - (1-p)^M) / p
 *
 * Pity fires at most once per opening action, so M is bulk-aware: with a
 * bulk far above the threshold the pity boost fades (see Pity.effectiveMultiplier).
 *
 * Computed stably via exp(M * log1p(-p)) rather than Math.pow, since p can
 * be astronomically small. All quantities here are BigNumbers (see
 * lib/bignumber.min.js), so p can be far below 1e-308 and trial counts far
 * above 1e308 without under/overflowing.
 *
 * --- Expected trials for X successes -------------------------------------
 * Assuming the pity counter resets after each success (independent
 * "cycles"), E[T_total] = S * E[T] for S successes. Clones are guaranteed
 * (every success gives RS.Config.COPIES_PER_SUCCESS = 2 copies), so X copies
 * need S = ceil(X / 2) successes (see clones.js). Event runes have no
 * clones, so there S = X.
 */
(function () {
    window.RS = window.RS || {};

    var Prediction = {};

    // Expected number of individual rune-opens for ONE success on `drop`.
    // `openingRune`, if supplied, enables the table's shared-roll scaling
    // (see Luck.normalizedChance) — pass it whenever the full sibling
    // drop table is available, which is everywhere in this app.
    // `bulk`, if supplied, makes pity respect the one-forced-drop-per-
    // action cap (see Pity.effectiveMultiplier): with a bulk far above the
    // pity threshold the pity boost fades away. Omitted = per-open pity.
    Prediction.expectedTrialsPerSuccess = function (drop, luckValue, openingRune, bulk) {
        var p = BigNumber.min(1, RS.Luck.normalizedChance(drop, luckValue, openingRune));
        var M = RS.Pity.threshold(drop, luckValue, openingRune, bulk);

        // Zero chance: it never happens.
        if (!p.gt(0)) return new BigNumber(Infinity);

        // No pity (M = Infinity): plain geometric distribution, mean 1/p.
        if (!M.isFinite()) return new BigNumber(1).div(p);

        var logQM = M.times(RS.Numbers.log1pNegative(p)).toNumber();
        var qM = Math.exp(logQM); // (1-p)^M, numerically stable
        return new BigNumber(1 - qM).div(p);
    };

    // Percentiles reported alongside the mean prediction — see variance.js
    // for the Normal-approximation math behind these. P1/P99 give a wider,
    // more dramatic "best case / worst case" bracket than P10/P90.
    var PERCENTILES = [0.01, 0.5, 0.99];

    // Full prediction for "how long until I get `copies` of `drop`".
    // opts: { drop, luckValue, bulk, speedSeconds, openingRune }
    Prediction.predictCopies = function (drop, copies, opts) {
        var luckValue = opts.luckValue;
        var bulk = opts.bulk;
        var speedSeconds = opts.speedSeconds;
        var openingRune = opts.openingRune;

        var eTrialsPerSuccess = Prediction.expectedTrialsPerSuccess(drop, luckValue, openingRune, bulk);
        copies = BigNumber.from(copies);
        var successesNeeded = RS.Clones.successesNeeded(copies, openingRune);
        var expectedTrials = successesNeeded.times(eTrialsPerSuccess);

        var runesPerSecond = RS.Time.runesPerSecond(bulk, speedSeconds);
        var hasRate = runesPerSecond.gt(0);
        var INF = new BigNumber(Infinity);
        var seconds = hasRate ? expectedTrials.div(runesPerSecond) : INF;
        var openingActions = RS.Time.openingActionsForRunes(bulk, expectedTrials);

        var varianceStats = RS.Variance.totalTrialsStats(drop, luckValue, copies, openingRune, bulk);

        var result = {
            dropName: drop.name,
            bulk: bulk,
            copiesRequested: copies,
            effectiveDenominator: RS.Luck.effectiveDenominator(drop, luckValue),
            effectiveChance: RS.Luck.effectiveChance(drop, luckValue),
            normalizedDenominator: RS.Luck.normalizedDenominator(drop, luckValue, openingRune),
            normalizedChance: RS.Luck.normalizedChance(drop, luckValue, openingRune),
            isContended: RS.Luck.isContended(drop, luckValue, openingRune),
            pityThreshold: RS.Pity.threshold(drop, luckValue, openingRune),
            expectedTrialsPerSuccess: eTrialsPerSuccess,
            expectedTotalTrials: expectedTrials,
            expectedOpeningActions: openingActions,
            expectedSeconds: seconds,
            stdDevTotalTrials: varianceStats.stdDev,
            stdDevSeconds: hasRate ? varianceStats.stdDev.div(runesPerSecond) : INF
        };

        // Cost only reflects the runes actually opened -- expectedTrials --
        // multiplied by the per-rune cost. It is NOT rounded up to whole
        // bulk-batches (that would impose an artificial bulk*price minimum
        // even when far fewer than a full batch's worth of runes were
        // needed), matching how the Economy tab treats currency as buying
        // individual opens rather than whole actions.
        var costPerUnit;
        if (opts.openingRune) {
            costPerUnit = RS.Numbers.parseBig(opts.openingRune.cost.amount);
            result.currency = opts.openingRune.cost.currency;
            result.expectedCost = expectedTrials.times(costPerUnit);
        }

        // Percentiles: "if I get typical/lucky/unlucky rolls, how long (and
        // how much) does X copies actually take?" — the variance-driven
        // answer Monte Carlo used to provide, still closed-form.
        result.percentiles = PERCENTILES.map(function (pct) {
            var trials = RS.Variance.totalTrialsPercentile(drop, luckValue, copies, pct, openingRune, bulk);
            var pctSeconds = hasRate ? trials.div(runesPerSecond) : INF;
            var entry = { p: pct, trials: trials, seconds: pctSeconds };
            if (opts.openingRune) {
                entry.cost = trials.times(costPerUnit);
            }
            return entry;
        });

        return result;
    };

    // Expected number of copies of `drop` obtained from `trials` individual
    // rune-opens, accounting for pity via the renewal-reward rate and for
    // guaranteed clones (each success is worth several copies).
    //
    // Pity means a success arrives faster than plain probability p would
    // suggest (it's GUARANTEED by the threshold M), so the long-run rate of
    // successes per trial is 1 / expectedTrialsPerSuccess, not p. Using
    // this rate keeps the pity effect consistent with predictCopies, and
    // `bulk` (optional) applies the same one-forced-drop-per-action cap.
    // (The
    // two are not exact inverses: predictCopies rounds up to whole
    // successes, this returns an average, e.g. 5 copies need 3 successes =
    // 6 copies, and reading back 3 successes' worth of opens gives 6.)
    Prediction.expectedCopiesFromTrials = function (drop, luckValue, trials, openingRune, bulk) {
        var eTrialsPerSuccess = Prediction.expectedTrialsPerSuccess(drop, luckValue, openingRune, bulk);
        var expectedSuccesses = eTrialsPerSuccess.gt(0) ?
            BigNumber.from(trials).div(eTrialsPerSuccess) : new BigNumber(0);
        return RS.Clones.expectedCopies(expectedSuccesses, openingRune);
    };

    RS.Prediction = Prediction;
})();
