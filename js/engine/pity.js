/*
 * pity.js — guaranteed-drop mechanic.
 *
 * "If you did not get a rune after opening an amount of double its luck
 * [i.e. double its effective denominator], you are guaranteed to get it
 * on the next opening." Threshold = PITY_MULTIPLIER * effectiveDenominator,
 * measured in individual rune-opens (miss streaks).
 *
 * Noobinial-only: pity is confirmed to apply only to "Noobinial" type
 * drops. Every other type (e.g. "Basic") has NO pity — threshold returns
 * Infinity, meaning misses never force a guaranteed drop.
 *
 * Infinity (a BigNumber holding Infinity) is a deliberate, load-bearing
 * value, not a placeholder: prediction.js and variance.js test for it with
 * isFinite() and use the plain un-pitied geometric-distribution formulas
 * (mean 1/p, variance (1-p)/p^2) when it's seen. The threshold is
 * otherwise a BigNumber too, so it stays exact for astronomically rare
 * drops.
 *
 * This threshold feeds directly into the Prediction engine's closed-form
 * expected-value math (see prediction.js), which computes its per-roll
 * probability p from RS.Luck.normalizedChance — the shared-roll
 * adjusted chance (see luck.js), not the raw effectiveChance. M and p
 * MUST refer to the same distribution or the closed-form math silently
 * breaks: whenever `openingRune` is supplied, this uses the same
 * normalized denominator so pity triggers at the point the player
 * actually experiences (2x their REAL per-roll odds), not 2x a
 * pre-adjustment number that understates how rare the roll actually is.
 * Omitting openingRune falls back to the plain effectiveDenominator,
 * unchanged from before.
 *
 * Bulk: a pity guarantee can fire at most once per opening action, so with
 * a bulk far above the threshold pity barely matters. The optional `bulk`
 * argument models that (see Pity.effectiveMultiplier below); without it
 * the behaviour is exactly the old per-open pity.
 */
(function () {
    window.RS = window.RS || {};

    var Pity = {};

    // --- Bulk and the one-forced-drop-per-action cap ----------------------
    //
    // Pity counts consecutive misses and, if nothing else has happened by
    // the threshold M, forces the next open. Opened one rune at a time that
    // is a plain renewal process and every success is "worth" 1/(1 - e^-m)
    // times the plain chance (m = PITY_MULTIPLIER, so about 1.156x).
    //
    // A bulk action opens `bulk` runes at once, though, and a pity guarantee
    // cannot fire over and over inside a single action. When bulk is far
    // above M (e.g. a 1e111 bulk against a 1e91 threshold) the uncapped
    // model would hand out thousands of forced drops per action, which
    // does not happen. So this models at most ONE forced drop per action:
    //
    //   * Per action the uncapped process would produce lambda forced drops
    //     on average (lambda = bulk * extra per open / (1 - p)). They land
    //     in about n = max(1, bulk / M) independent "slots", each with
    //     chance s = lambda / n, so P(at least one forced drop in the
    //     action) = 1 - (1 - s)^n. Capped at one, the extra successes per
    //     action are (1 - p) * that probability.
    //   * Success rate per open: r = p + (1 - p) * P(forced) / bulk.
    //
    // Both ends are exact: bulk <= M gives n = 1 and P = lambda (the
    // uncapped renewal result, unchanged), and a huge bulk gives roughly
    // one extra success per action, which is negligible next to the
    // bulk * p natural ones, so pity effectively switches off. In between
    // it is an approximation (checked against simulation, see README).
    //
    // To reuse all the existing closed-form maths (mean, variance,
    // quantiles) unchanged, the capped rate is expressed as an EFFECTIVE
    // pity multiplier m_eff: the multiplier that a plain per-open pity
    // would need to give the same success rate, 1/r = (1 - e^-m_eff) / p,
    // i.e. e^-m_eff = (r - p) / r. m_eff = PITY_MULTIPLIER for small bulk
    // and grows without bound as bulk grows (pity moves out of reach).
    // Returns a plain number; Infinity means "no pity at all".
    Pity.effectiveMultiplier = function (drop, luckValue, openingRune, bulk) {
        var base = RS.Config.PITY_MULTIPLIER;
        if (drop.type !== "Noobinial") return Infinity;
        if (bulk === undefined || bulk === null) return base;

        var B = BigNumber.from(bulk);
        if (B.isNaN() || B.lte(1)) return base;

        var chance = openingRune
            ? RS.Luck.normalizedChance(drop, luckValue, openingRune)
            : RS.Luck.effectiveChance(drop, luckValue);
        var p = BigNumber.min(1, chance);
        if (!p.gt(0) || p.gte(1)) return base;

        var denom = new BigNumber(1).div(p);
        var M = BigNumber.max(1, denom.times(base).round());
        if (B.lte(M)) return base;                       // cap cannot bind

        var oneMinusP = new BigNumber(1).minus(p);
        var logQM = M.times(RS.Numbers.log1pNegative(p)).toNumber();   // <= 0
        var qM = Math.exp(logQM);
        var oneMinusQM = -Math.expm1(logQM);
        if (!(oneMinusQM > 0)) return base;

        // Extra successes per open from uncapped pity, and per action.
        var extraUncapped = p.times(qM).div(oneMinusQM);
        var lambda = B.times(extraUncapped).div(oneMinusP);
        var n = BigNumber.max(1, B.div(M));
        var s = Math.min(lambda.div(n).toNumber(), 1 - 1e-12);
        if (!(s > 0)) return Infinity;

        var expo = n.times(Math.log1p(-s)).toNumber();   // <= 0, may be -Infinity
        var pForced = -Math.expm1(expo);                 // in (0, 1]
        var extra = oneMinusP.times(pForced).div(B);     // extra successes per open
        if (!extra.gt(0)) return Infinity;

        // e^-m_eff = extra / (p + extra); computed from `extra` directly,
        // never as 1 - p/r, which would cancel to 0 at huge bulk.
        var m = p.plus(extra).div(extra).log10() * Math.LN10;
        return Math.max(base, m);
    };

    // `bulk` (optional, runes per opening action) makes the threshold the
    // effective one described above. Omit it for the plain per-open
    // threshold, which is also what the UI shows as "pity after X opens".
    Pity.threshold = function (drop, luckValue, openingRune, bulk) {
        if (drop.type !== "Noobinial") {
            return new BigNumber(Infinity);
        }

        var denom = openingRune
            ? RS.Luck.normalizedDenominator(drop, luckValue, openingRune)
            : RS.Luck.effectiveDenominator(drop, luckValue);
        var m = Pity.effectiveMultiplier(drop, luckValue, openingRune, bulk);
        if (!isFinite(m)) return new BigNumber(Infinity);
        return BigNumber.max(1, denom.times(m).round());
    };

    RS.Pity = Pity;
})();
