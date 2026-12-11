(function () {
    window.RS = window.RS || {};

    var Pity = {};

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
        // pity can only fire once per opening action, so it only changes
        // anything once bulk is bigger than the threshold M
        if (B.lte(M)) return base;

        var oneMinusP = new BigNumber(1).minus(p);
        // log1p/expm1 keep this accurate when p is tiny (1e-60 and below)
        var logQM = M.times(RS.Numbers.log1pNegative(p)).toNumber();
        var qM = Math.exp(logQM);
        var oneMinusQM = -Math.expm1(logQM);
        if (!(oneMinusQM > 0)) return base;

        // forced drops per action if pity was uncapped, then spread over n slots
        // to get the chance of at least one forced drop (max one per action)
        var extraUncapped = p.times(qM).div(oneMinusQM);
        var lambda = B.times(extraUncapped).div(oneMinusP);
        var n = BigNumber.max(1, B.div(M));
        // stay just below 1 so log1p(-s) stays finite
        var s = Math.min(lambda.div(n).toNumber(), 1 - 1e-12);
        if (!(s > 0)) return Infinity;

        var expo = n.times(Math.log1p(-s)).toNumber();
        var pForced = -Math.expm1(expo);
        var extra = oneMinusP.times(pForced).div(B);
        if (!extra.gt(0)) return Infinity;

        // turn the capped success rate back into an equivalent pity multiplier
        // so the variance and percentile code can be reused
        // (log10 * LN10 gives the natural log)
        var m = p.plus(extra).div(extra).log10() * Math.LN10;
        return Math.max(base, m);
    };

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
