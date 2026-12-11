(function () {
    window.RS = window.RS || {};

    var Clones = {};

    Clones.copiesPerSuccess = function (openingRune) {
        if (openingRune && openingRune.clones === false) return 1;
        var n = Math.floor(Number(RS.Config.COPIES_PER_SUCCESS));
        return n >= 1 ? n : 1;
    };

    Clones.successesNeeded = function (copies, openingRune) {
        copies = BigNumber.from(copies);
        var per = Clones.copiesPerSuccess(openingRune);
        return per === 1 ? copies : copies.div(per).ceil();
    };

    Clones.expectedCopies = function (successes, openingRune) {
        return BigNumber.from(successes).times(Clones.copiesPerSuccess(openingRune));
    };

    RS.Clones = Clones;
})();
