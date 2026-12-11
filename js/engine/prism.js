(function () {
    window.RS = window.RS || {};

    var Prism = {};

    function big(v) {
        var b = BigNumber.from(v);
        return b.isNaN() ? new BigNumber(0) : b;
    }

    Prism.incomePerSecond = function (perCycle, cycleSeconds) {
        var per = big(perCycle);
        // tiny minimum so a cycle length of 0 doesn't divide by zero
        var secs = BigNumber.max(1e-9, big(cycleSeconds));
        return per.div(secs);
    };

    Prism.projectedIncome = function (perCycle, cycleSeconds, timeframeSeconds) {
        var rate = Prism.incomePerSecond(perCycle, cycleSeconds);
        var t = BigNumber.max(0, big(timeframeSeconds));
        return rate.times(t);
    };

    Prism.timeForAmount = function (perCycle, cycleSeconds, targetAmount) {
        var rate = Prism.incomePerSecond(perCycle, cycleSeconds);
        var target = BigNumber.max(0, big(targetAmount));
        if (!rate.gt(0)) return target.gt(0) ? new BigNumber(Infinity) : new BigNumber(0);
        return target.div(rate);
    };

    Prism.capsuleIntervalSeconds = function (minionMaster) {
        return minionMaster ? RS.Config.PRISM_INTERVAL_MINION_MASTER : RS.Config.PRISM_INTERVAL_NORMAL;
    };

    Prism.clampBulk = function (bulk) {
        var b = Math.floor(Number(bulk) || 0);
        if (!isFinite(b) || b < 1) b = 1;
        if (b > RS.Config.PRISM_BULK_MAX) b = RS.Config.PRISM_BULK_MAX;
        return b;
    };

    Prism.capsulesPerSecond = function (bulk, minionMaster) {
        var interval = Prism.capsuleIntervalSeconds(minionMaster);
        return Prism.clampBulk(bulk) / interval;
    };

    Prism.consumptionPerSecond = function (bulk, minionMaster, costPerCapsule) {
        var cost = BigNumber.max(0, big(costPerCapsule));
        return cost.times(Prism.capsulesPerSecond(bulk, minionMaster));
    };

    Prism.evaluateSustain = function (opts) {
        var stockpile = BigNumber.max(0, big(opts.stockpile));
        var incomePerSecond = Prism.incomePerSecond(opts.perCycle, opts.cycleSeconds);
        var bulk = Prism.clampBulk(opts.bulk);
        var intervalSeconds = Prism.capsuleIntervalSeconds(opts.minionMaster);
        var capsulesPerSecond = Prism.capsulesPerSecond(bulk, opts.minionMaster);
        var consumptionPerSecond = Prism.consumptionPerSecond(bulk, opts.minionMaster, opts.costPerCapsule);
        var netPerSecond = incomePerSecond.minus(consumptionPerSecond);

        var sustainable = netPerSecond.gte(0);
        var timeSeconds, totalCapsules;
        if (sustainable) {
            timeSeconds = new BigNumber(Infinity);
            totalCapsules = new BigNumber(Infinity);
        } else {
            var rawTimeSeconds = stockpile.div(netPerSecond.neg());
            var ticks = rawTimeSeconds.div(intervalSeconds).ceil();
            timeSeconds = ticks.times(intervalSeconds);
            totalCapsules = ticks.times(bulk);
        }

        return {
            bulk: bulk,
            capsulesPerSecond: capsulesPerSecond,
            incomePerSecond: incomePerSecond,
            consumptionPerSecond: consumptionPerSecond,
            netPerSecond: netPerSecond,
            sustainable: sustainable,
            timeSeconds: timeSeconds,
            totalCapsules: totalCapsules
        };
    };

    RS.Prism = Prism;
})();
