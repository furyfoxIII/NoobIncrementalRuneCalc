(function () {
    window.RS = window.RS || {};

    var Estimate = {};

    Estimate.expectedTrialsPerSuccess = function (drop, luckValue, openingRune, bulk) {
        var p = BigNumber.min(1, RS.Luck.normalizedChance(drop, luckValue, openingRune));
        var M = RS.Pity.threshold(drop, luckValue, openingRune, bulk);

        if (!p.gt(0)) return new BigNumber(Infinity);

        if (!M.isFinite()) return new BigNumber(1).div(p);

        var logQM = M.times(RS.Numbers.log1pNegative(p)).toNumber();
        var qM = Math.exp(logQM);
        return new BigNumber(1 - qM).div(p);
    };

    // P1, P50 and P99: lucky, median and unlucky runs
    var PERCENTILES = [0.01, 0.5, 0.99];

    Estimate.estimateCopies = function (drop, copies, opts) {
        var luckValue = opts.luckValue;
        var bulk = opts.bulk;
        var speedSeconds = opts.speedSeconds;
        var openingRune = opts.openingRune;

        var eTrialsPerSuccess = Estimate.expectedTrialsPerSuccess(drop, luckValue, openingRune, bulk);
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

        var costPerUnit;
        if (opts.openingRune) {
            costPerUnit = RS.Numbers.parseBig(opts.openingRune.cost.amount);
            result.currency = opts.openingRune.cost.currency;
            result.expectedCost = expectedTrials.times(costPerUnit);
        }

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

    Estimate.expectedCopiesFromTrials = function (drop, luckValue, trials, openingRune, bulk) {
        var eTrialsPerSuccess = Estimate.expectedTrialsPerSuccess(drop, luckValue, openingRune, bulk);
        var expectedSuccesses = eTrialsPerSuccess.gt(0) ?
            BigNumber.from(trials).div(eTrialsPerSuccess) : new BigNumber(0);
        return RS.Clones.expectedCopies(expectedSuccesses, openingRune);
    };

    RS.Estimate = Estimate;
})();
