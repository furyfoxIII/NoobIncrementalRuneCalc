(function () {
    window.RS = window.RS || {};

    var Leveling = {};

    Leveling.gameRule = function (name) {
        return RS.GameData ? RS.GameData.drop(name) : null;
    };

    function gameCeil(v) { var adj = v - 1e-6, f = Math.floor(adj); return f === adj ? f : f + 1; }

    function exactTotal(rule, level) {
        if (!(level > 0)) return 0;
        if (rule.startAt <= 1) {
            var l1 = Math.log10(level) / rule.scale;
            return l1 > 15 ? Math.pow(10, l1) : gameCeil(Math.pow(level, 1 / rule.scale));
        }
        if (level <= 1) return 1;
        if (level <= 2) return rule.startAt;
        var l2 = Math.log10(level - 1) / rule.scale + Math.log10(rule.startAt);
        return l2 > 15 ? Math.pow(10, l2) : gameCeil(Math.pow(level - 1, 1 / rule.scale) * rule.startAt);
    }

    function exactLevel(rule, count) {
        var lvl;
        if (!(count > 0)) return 0;
        if (rule.startAt <= 1) lvl = Math.floor(Math.pow(count, rule.scale) + 1e-6);
        else if (count < 1) lvl = 0;
        else if (count < rule.startAt) lvl = 1;
        // the 1e-6 keeps float error from landing just under a whole level
        else lvl = Math.floor(Math.pow(count / rule.startAt, rule.scale) + 1e-6) + 1;
        return Math.min(lvl, rule.maxLevel || lvl);
    }

    function exactCost(rule, L) {
        var hi = exactTotal(rule, L + 1);
        // below 4e15 the totals are exact in a double, so subtract them;
        // above that, use the derivative so we don't subtract two huge numbers
        if (hi < 4e15) return hi - exactTotal(rule, L);
        var x = rule.startAt > 1 ? L - 0.5 : L + 0.5, e = 1 / rule.scale;
        return (rule.startAt > 1 ? rule.startAt : 1) * e * Math.exp((e - 1) * Math.log(x));
    }

    Leveling.buildModel = function (entry) {
        var rule = Leveling.gameRule(entry.name);
        return rule ? { exact: rule, maxLevel: rule.maxLevel } : null;
    };

    Leveling.costAt = function (model, L) {
        return { cost: exactCost(model.exact, L) };
    };

    Leveling.copiesBetween = function (model, from, to, progress) {
        var tot = exactTotal(model.exact, to) - exactTotal(model.exact, from);
        if (from >= 1 && progress > 0) tot = Math.max(0, tot - progress);
        return { copies: tot, levels: to - from, unlock: from === 0 ? 1 : 0 };
    };

    // just under 2^53 (about 9.007e15), the biggest whole number a double stores exactly
    var SAFE_LEVEL = 9e15;
    Leveling.levelsFromCopies = function (model, from, available, progress, maxLevel) {
        var usedProgress = from >= 1 ? Math.max(0, progress) : 0;
        var rule = model.exact, base = exactTotal(rule, from);
        var lvl = Math.max(from, exactLevel(rule, base + usedProgress + available));
        var capped = isFinite(maxLevel) && maxLevel > from;
        if (capped && lvl >= maxLevel) lvl = maxLevel;
        var used = lvl > from ? exactTotal(rule, lvl) - base : 0;
        var left = lvl > from ? usedProgress + available - used : usedProgress + available;
        var atMax = capped && lvl >= maxLevel;
        return {
            level: lvl, atMax: atMax, atLimit: !atMax && lvl >= SAFE_LEVEL,
            spent: lvl > from ? Math.max(0, used - usedProgress) : 0,
            bar: Math.max(0, from === 0 && lvl === 0 ? available : left)
        };
    };

    RS.Leveling = Leveling;
})();
