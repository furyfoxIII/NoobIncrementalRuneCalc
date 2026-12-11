(function () {
    window.RS = window.RS || {};

    var Economy = {};

    Economy.evaluate = function (opts) {
        var openingRune = opts.openingRune;
        var currency = BigNumber.from(opts.currencyAmount);
        if (currency.isNaN()) currency = new BigNumber(0);
        var costPerUnit = RS.Numbers.parseBig(openingRune.cost.amount);
        var bulk = BigNumber.from(opts.bulk);
        var speedSeconds = opts.speedSeconds;
        var luckValue = opts.luckValue;

        var costPerAction = costPerUnit.times(bulk);

        var totalTrials = costPerUnit.gt(0) ? currency.div(costPerUnit).floor() : new BigNumber(0);

        var affordableActions = bulk.gt(0) ? totalTrials.div(bulk) : new BigNumber(0);

        var runesPerSecond = RS.Time.runesPerSecond(bulk, speedSeconds);
        var timeSeconds = runesPerSecond.gt(0) ? totalTrials.div(runesPerSecond) : new BigNumber(0);

        var expectedGains = [];
        var dropList = openingRune.drops;
        for (var i = 0; i < dropList.length; i++) {
            var drop = dropList[i];
            var expected = RS.Estimate.expectedCopiesFromTrials(drop, luckValue, totalTrials, openingRune, bulk);
            expectedGains.push({
                name: drop.name,
                type: drop.type,
                expectedCopies: expected
            });
        }

        return {
            currency: currency,
            costPerAction: costPerAction,
            affordableActions: affordableActions,
            totalTrials: totalTrials,
            timeSeconds: timeSeconds,
            expectedGains: expectedGains
        };
    };

    RS.Economy = Economy;
})();
