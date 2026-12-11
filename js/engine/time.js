(function () {
    window.RS = window.RS || {};

    var Time = {};

    Time.openingsPerSecond = function (speedSeconds) {
        speedSeconds = Math.max(RS.Config.MIN_SPEED_SECONDS, Number(speedSeconds) || 0);
        return new BigNumber(1).div(speedSeconds);
    };

    Time.runesPerSecond = function (bulk, speedSeconds) {
        return BigNumber.from(bulk).times(Time.openingsPerSecond(speedSeconds));
    };

    Time.totalRunesOverTime = function (bulk, speedSeconds, seconds) {
        return Time.runesPerSecond(bulk, speedSeconds).times(seconds);
    };

    Time.timeForRunes = function (bulk, speedSeconds, runeCount) {
        var rate = Time.runesPerSecond(bulk, speedSeconds);
        if (!rate.gt(0)) return new BigNumber(Infinity);
        return BigNumber.from(runeCount).div(rate);
    };

    Time.openingActionsForRunes = function (bulk, runeCount) {
        var b = BigNumber.from(bulk);
        if (!b.gt(0)) return new BigNumber(Infinity);
        return BigNumber.from(runeCount).div(b).ceil();
    };

    RS.Time = Time;
})();
