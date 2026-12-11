(function () {
    window.RS = window.RS || {};

    var Luck = {};

    // cap follows the game's rule: max(10, base^0.1), never above the base odds
    function capOf(drop) {
        if (drop.type === "Noobinial") return null;
        var base = RS.Numbers.parseBig(drop.baseChance);
        var listed = RS.GameData && RS.GameData.drop(drop.name);
        var raw = drop.cap;
        if (!listed && raw !== null && raw !== undefined && !(typeof raw === "string" && raw.trim() === "")) {
            return RS.Numbers.parseBig(raw);
        }
        return BigNumber.min(base, BigNumber.max(new BigNumber(10), base.pow(0.1)));
    }

    function luckApplies(drop) {
        if (drop.type === "Noobinial") return false;
        var listed = RS.GameData && RS.GameData.drop(drop.name);
        return listed ? listed.luck : true;
    }

    Luck.hasCap = function (drop) {
        return luckApplies(drop) && capOf(drop) !== null;
    };

    Luck.effectiveDenominator = function (drop, luckValue) {
        var base = RS.Numbers.parseBig(drop.baseChance);
        if (!luckApplies(drop)) return base;
        var effective = base.div(luckAtLeastOne(luckValue));
        return BigNumber.max(capOf(drop), effective);
    };

    function luckAtLeastOne(luckValue) {
        var luck = BigNumber.from(luckValue);
        if (luck.isNaN()) return new BigNumber(1);
        return BigNumber.max(1, luck);
    }

    Luck.effectiveChance = function (drop, luckValue) {
        var denom = Luck.effectiveDenominator(drop, luckValue);
        return denom.gt(0) ? new BigNumber(1).div(denom) : new BigNumber(0);
    };

    function isPooled(drop) {
        return true;
    }

    Luck.totalWeight = function (openingRune, luckValue) {
        return openingRune.drops.reduce(function (sum, d) {
            if (!isPooled(d)) return sum;
            return sum.plus(Luck.effectiveChance(d, luckValue));
        }, new BigNumber(0));
    };

    Luck.isContended = function (drop, luckValue, openingRune) {
        if (!openingRune || !isPooled(drop)) return false;
        return Luck.totalWeight(openingRune, luckValue).gt(1);
    };

    // one roll is shared by the whole table, so if the raw chances add up
    // to more than 100% they get scaled back down to fit
    Luck.normalizedChance = function (drop, luckValue, openingRune) {
        var raw = Luck.effectiveChance(drop, luckValue);
        if (!openingRune || !isPooled(drop)) return raw;

        var totalWeight = Luck.totalWeight(openingRune, luckValue);
        return totalWeight.gt(1) ? raw.div(totalWeight) : raw;
    };

    Luck.normalizedDenominator = function (drop, luckValue, openingRune) {
        var chance = Luck.normalizedChance(drop, luckValue, openingRune);
        return chance.gt(0) ? new BigNumber(1).div(chance) : new BigNumber(Infinity);
    };

    Luck.isAtCap = function (drop, luckValue) {
        if (!Luck.hasCap(drop)) return false;
        var base = RS.Numbers.parseBig(drop.baseChance);
        return base.div(luckAtLeastOne(luckValue)).lte(capOf(drop));
    };

    RS.Luck = Luck;
})();
