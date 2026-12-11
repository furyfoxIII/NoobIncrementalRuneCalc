(function () {
    window.RS = window.RS || {};

    var EstimatePanel = {};

    EstimatePanel.init = function () {
        document.getElementById("estimateBtn").addEventListener("click", EstimatePanel.runEstimate);
    };

    EstimatePanel.runEstimate = function () {
        var openingRune = RS.AppState.currentOpeningRune();
        var idx = Number(document.getElementById("estimateRuneSelector").value) || 0;
        var drop = openingRune.drops[idx];
        var copies = RS.Numbers.parseBig(document.getElementById("estimateCopiesInput").value);
        if (copies.isZero() || copies.isNaN()) copies = new BigNumber(1);

        var result = RS.Estimate.estimateCopies(drop, copies, {
            luckValue: RS.AppState.luckNumber(),
            bulk: RS.AppState.bulkNumber(),
            speedSeconds: RS.AppState.speedNumber(),
            openingRune: openingRune
        });

        RS.OpeningInfoPanel.render(openingRune, result, RS.AppState.luckNumber());
    };

    RS.EstimatePanel = EstimatePanel;
})();
