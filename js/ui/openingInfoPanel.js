(function () {
    window.RS = window.RS || {};

    var OpeningInfoPanel = {};

    OpeningInfoPanel.showPlaceholder = function () {
        var el = document.getElementById("openingInfoPanel");
        el.innerHTML = '<p class="opening-info-placeholder">Run an estimate to see a full opening breakdown here.</p>';
    };

    OpeningInfoPanel.render = function (openingRune, estimateResult, luckValue) {
        var el = document.getElementById("openingInfoPanel");
        var totalTrials = estimateResult.expectedTotalTrials;

        var statsHtml =
            statRow("Odds", "1/" + RS.Numbers.formatNamed(estimateResult.normalizedDenominator)) +
            (estimateResult.isContended ? statRow("Raw odds", "1/" + RS.Numbers.formatNamed(estimateResult.effectiveDenominator)) : "") +
            statRow("Expected opens", RS.Numbers.formatNamed(estimateResult.expectedTotalTrials.ceil())) +
            statRow("Estimated time", RS.Format.duration(estimateResult.expectedSeconds));

        if (estimateResult.expectedCost !== undefined) {
            statsHtml += statRow("Estimated cost",
                RS.Numbers.format(estimateResult.expectedCost) + " " + estimateResult.currency);
        }

        if (estimateResult.percentiles && estimateResult.percentiles.length) {
            statsHtml += sectionLabel("Variance by luck");
            statsHtml += estimateResult.percentiles.map(function (pt) {
                var value = RS.Format.duration(pt.seconds);
                if (pt.cost !== undefined) {
                    value += " · " + RS.Numbers.format(pt.cost) + " " + estimateResult.currency;
                }
                return statRow(percentileLabel(pt.p), value);
            }).join("");
        }

        // the breakdown keeps only the last 12 drops (the rarest, since drops are ordered common to rare)
        var MAX_DROPS_SHOWN = 12;

        var breakdown = openingRune.drops
            .map(function (drop) {
                var expected = RS.Estimate.expectedCopiesFromTrials(drop, luckValue, totalTrials, openingRune, estimateResult.bulk);
                return { drop: drop, wholeCount: RS.Numbers.floorNear(expected) };
            })
            .filter(function (entry) { return entry.wholeCount.gt(0); });

        if (breakdown.length > MAX_DROPS_SHOWN) {
            breakdown = breakdown.slice(-MAX_DROPS_SHOWN);
        }

        var rows = breakdown.map(function (entry) {
            var nameStyle = RS.RarityColor.styleForDrop(entry.drop);
            return '<div class="opening-info-row">' +
                '<span class="opening-info-count">x' + RS.Numbers.format(entry.wholeCount) + '</span>' +
                '<span class="opening-info-name" style="' + nameStyle + '">' + entry.drop.name + '</span>' +
                '</div>';
        }).join("");

        el.innerHTML =
            '<div class="opening-info-title">Rune Info</div>' +
            '<div class="opening-info-body">' +
                '<div class="opening-info-stats">' + statsHtml + '</div>' +
                '<div class="opening-info-list">' + rows + '</div>' +
            '</div>';
    };

    function statRow(label, value) {
        return '<div class="result-row"><span class="label">' + label + '</span><span class="value">' + value + '</span></div>';
    }

    function sectionLabel(text) {
        return '<div class="opening-info-section-label">' + text + '</div>';
    }

    function percentileLabel(p) {
        // labels for the three percentiles set in estimate.js
        if (p === 0.01) return "P1 (lucky)";
        if (p === 0.5) return "P50 (median)";
        if (p === 0.99) return "P99 (unlucky)";
        return "P" + Math.round(p * 100);
    }

    RS.OpeningInfoPanel = OpeningInfoPanel;
})();
