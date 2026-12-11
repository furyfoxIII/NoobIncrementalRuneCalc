(function () {
    window.RS = window.RS || {};

    var PlayerInputs = {};

    var LABELS = {
        normal: { bulk: "Rune Bulk", speed: "Rune Speed", luck: "Rune Luck" },
        prism: { bulk: "P.Rune Bulk", speed: "P.Rune Speed", luck: "P.Rune Luck" }
    };

    PlayerInputs.init = function () {
        var bulkEl = document.getElementById("bulkInput");
        var speedEl = document.getElementById("speedInput");
        var luckEl = document.getElementById("luckInput");

        bulkEl.addEventListener("input", function () {
            var partial = {};
            partial[RS.AppState.activeBulkKey()] = bulkEl.value;
            RS.AppState.set(partial);
        });
        speedEl.addEventListener("input", function () {
            var partial = {};
            partial[RS.AppState.activeSpeedKey()] = speedEl.value;
            RS.AppState.set(partial);
        });
        luckEl.addEventListener("input", function () {
            var partial = {};
            partial[RS.AppState.activeLuckKey()] = luckEl.value;
            RS.AppState.set(partial);
        });

        PlayerInputs.sync();
    };

    PlayerInputs.sync = function () {
        var bulkEl = document.getElementById("bulkInput");
        var speedEl = document.getElementById("speedInput");
        var luckEl = document.getElementById("luckInput");

        var bulkLabelEl = document.getElementById("bulkLabelText");
        var speedLabelEl = document.getElementById("speedLabelText");
        var luckLabelEl = document.getElementById("luckLabelText");

        var state = RS.AppState.get();
        var category = RS.AppState.currentRuneCategory();
        var labels = LABELS[category];
        if (category === "event") {
            var evName = RS.AppState.currentTrackName();
            labels = {
                bulk: evName + " Rune Bulk",
                speed: evName + " Rune Speed",
                luck: evName + " Rune Luck"
            };
        }

        setIfChanged(bulkEl, state[RS.AppState.activeBulkKey()]);
        setIfChanged(speedEl, state[RS.AppState.activeSpeedKey()]);
        setIfChanged(luckEl, state[RS.AppState.activeLuckKey()]);

        setLabel(bulkLabelEl, labels.bulk, category !== "normal");
        setLabel(speedLabelEl, labels.speed, category !== "normal");
        setLabel(luckLabelEl, labels.luck, category !== "normal");

        PlayerInputs.updateRateDisplay();
    };

    function setIfChanged(el, value) {
        if (el.value !== value) el.value = value;
    }

    function setLabel(el, text, isVariableStyle) {
        if (!el) return;
        el.textContent = text;
        el.classList.toggle("stat-key", isVariableStyle);
    }

    PlayerInputs.updateRateDisplay = function () {
        var bulk = RS.AppState.bulkNumber();
        var speed = RS.AppState.speedNumber();
        var openingsPerSec = RS.Time.openingsPerSecond(speed);
        var runesPerSec = RS.Time.runesPerSecond(bulk, speed);

        var el = document.getElementById("rateDisplay");
        el.innerHTML =
            '<div class="row"><span>Openings / sec</span><span>' + RS.Numbers.format(openingsPerSec) + '</span></div>' +
            '<div class="row"><span>Runes / sec</span><span>' + RS.Numbers.formatNamed(runesPerSec) + '</span></div>';
    };

    RS.PlayerInputs = PlayerInputs;
})();
