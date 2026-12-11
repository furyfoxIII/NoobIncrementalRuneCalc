(function () {
    window.RS = window.RS || {};

    var PrismPanel = {};

    PrismPanel.init = function () {
        byId("prismPerCycleInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.perCycle": e.target.value });
        });
        byId("prismCycleSecondsInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.cycleSeconds": e.target.value });
        });
        byId("prismMinionMasterCheckbox").addEventListener("change", function (e) {
            RS.AppState.set({ "prism.minionMaster": e.target.checked ? "true" : "false" });
        });
        byId("prismBulkInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.bulk": e.target.value });
        });
        byId("prismBulkInput").addEventListener("blur", function (e) {
            var clamped = String(RS.Prism.clampBulk(e.target.value));
            if (clamped !== e.target.value) RS.AppState.set({ "prism.bulk": clamped });
        });
        byId("prismCostPerCapsuleInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.costPerCapsule": e.target.value });
        });
        byId("prismTimeframeTextInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.timeframeText": e.target.value });
        });
        byId("prismTargetAmountInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.targetAmount": e.target.value });
        });
        byId("prismStockpileInput").addEventListener("input", function (e) {
            RS.AppState.set({ "prism.stockpile": e.target.value });
        });

        byId("prismModeForwardBtn").addEventListener("click", function () {
            RS.AppState.set({ "prism.overTimeMode": "forward" });
        });
        byId("prismModeReverseBtn").addEventListener("click", function () {
            RS.AppState.set({ "prism.overTimeMode": "reverse" });
        });

        PrismPanel.sync();
    };

    PrismPanel.sync = function () {
        var state = RS.AppState.get();

        setIfChanged(byId("prismPerCycleInput"), state["prism.perCycle"]);
        setIfChanged(byId("prismCycleSecondsInput"), state["prism.cycleSeconds"]);
        byId("prismMinionMasterCheckbox").checked = RS.AppState.prismMinionMaster();
        setIfChanged(byId("prismBulkInput"), state["prism.bulk"]);
        setIfChanged(byId("prismCostPerCapsuleInput"), state["prism.costPerCapsule"]);
        setIfChanged(byId("prismTimeframeTextInput"), state["prism.timeframeText"]);
        setIfChanged(byId("prismTargetAmountInput"), state["prism.targetAmount"]);
        setIfChanged(byId("prismStockpileInput"), state["prism.stockpile"]);

        var mode = state["prism.overTimeMode"] || "forward";
        byId("prismModeForwardBtn").classList.toggle("active", mode === "forward");
        byId("prismModeReverseBtn").classList.toggle("active", mode === "reverse");
        byId("prismForwardFields").style.display = mode === "forward" ? "" : "none";
        byId("prismReverseFields").style.display = mode === "reverse" ? "" : "none";
        byId("prismOverTimeSub").textContent = mode === "forward" ?
            "How much Prism will I have after a given timeframe?" :
            "How long will it take to earn a given amount of Prism?";

        PrismPanel.updateRateDisplay();
        PrismPanel.updateIncomeDisplay();
        PrismPanel.updateSustainDisplay();
    };

    PrismPanel.updateRateDisplay = function () {
        var state = RS.AppState.get();
        var incomePerSecond = RS.Prism.incomePerSecond(
            RS.Numbers.parseBig(state["prism.perCycle"]),
            RS.Numbers.parseBig(state["prism.cycleSeconds"])
        );
        var minionMaster = RS.AppState.prismMinionMaster();
        var capsulesPerSecond = RS.Prism.capsulesPerSecond(state["prism.bulk"], minionMaster);
        var consumptionPerSecond = RS.Prism.consumptionPerSecond(
            state["prism.bulk"], minionMaster, RS.Numbers.parseBig(state["prism.costPerCapsule"])
        );

        var el = byId("prismRateDisplay");
        el.innerHTML =
            row("Prism / sec (income)", RS.Numbers.format(incomePerSecond)) +
            row("Capsules / sec", RS.Numbers.format(capsulesPerSecond)) +
            row("Prism / sec (spent)", RS.Numbers.format(consumptionPerSecond));
    };

    PrismPanel.updateIncomeDisplay = function () {
        var state = RS.AppState.get();
        var mode = state["prism.overTimeMode"] || "forward";
        var perCycle = RS.Numbers.parseBig(state["prism.perCycle"]);
        var cycleSeconds = RS.Numbers.parseBig(state["prism.cycleSeconds"]);
        var el = byId("prismIncomeResult");
        var timeframeInput = byId("prismTimeframeTextInput");

        if (mode === "forward") {
            var timeframeSeconds = RS.Format.parseDuration(state["prism.timeframeText"]);
            var valid = isFinite(timeframeSeconds) && !isNaN(timeframeSeconds);

            timeframeInput.classList.toggle("input-invalid", !valid && state["prism.timeframeText"] !== "");

            if (!valid) {
                el.innerHTML = row("Prism earned", "-", true);
                return;
            }

            var total = RS.Prism.projectedIncome(perCycle, cycleSeconds, timeframeSeconds);
            el.innerHTML =
                row("Duration", RS.Format.duration(timeframeSeconds)) +
                row("Prism earned", RS.Numbers.format(total), true);
        } else {
            timeframeInput.classList.remove("input-invalid");
            var targetAmount = RS.Numbers.parseBig(state["prism.targetAmount"]);
            var seconds = RS.Prism.timeForAmount(perCycle, cycleSeconds, targetAmount);
            var durationText = seconds.isFinite() ? RS.Format.duration(seconds) : "Never (no income)";
            el.innerHTML = row("Time needed", durationText, true);
        }
    };

    PrismPanel.updateSustainDisplay = function () {
        var state = RS.AppState.get();
        var result = RS.Prism.evaluateSustain({
            stockpile: RS.Numbers.parseBig(state["prism.stockpile"]),
            perCycle: RS.Numbers.parseBig(state["prism.perCycle"]),
            cycleSeconds: RS.Numbers.parseBig(state["prism.cycleSeconds"]),
            bulk: state["prism.bulk"],
            minionMaster: RS.AppState.prismMinionMaster(),
            costPerCapsule: RS.Numbers.parseBig(state["prism.costPerCapsule"])
        });

        var el = byId("prismSustainResult");
        var durationText = result.sustainable ? "Indefinitely" : RS.Format.duration(result.timeSeconds);
        var capsulesText = result.sustainable ? "∞" : RS.Numbers.format(result.totalCapsules.floor());
        el.innerHTML =
            row("Duration", durationText, true) +
            row("Capsules opened", capsulesText);
    };

    function byId(id) { return document.getElementById(id); }

    function setIfChanged(el, value) {
        if (value === undefined) return;
        if (el.value !== value) el.value = value;
    }

    function row(label, value, highlight) {
        return '<div class="result-row' + (highlight ? ' highlight' : '') + '">' +
            '<span class="label">' + label + '</span><span class="value">' + value + '</span></div>';
    }

    RS.PrismPanel = PrismPanel;
})();
