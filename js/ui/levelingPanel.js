(function () {
    window.RS = window.RS || {};

    var LevelingPanel = {};

    function byId(id) { return document.getElementById(id); }

    function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function findEntry(name) {
        var rule = RS.Leveling.gameRule(name);
        return rule ? { name: name, maxLevel: rule.maxLevel } : null;
    }

    function levelDrops() {
        return RS.AppState.currentOpeningRune().drops.filter(function (d) { return findEntry(d.name); });
    }

    function currentDrop() {
        var drops = levelDrops();
        var saved = String(RS.AppState.get()["leveling.rune"]).toLowerCase();
        for (var i = 0; i < drops.length; i++) if (drops[i].name.toLowerCase() === saved) return drops[i];
        return drops[0];
    }

    LevelingPanel.init = function () {
        byId("levelRuneSelector").addEventListener("change", function (e) {
            RS.AppState.set({ "leveling.rune": e.target.value });
        });
        byId("levelFromInput").addEventListener("input", function (e) { RS.AppState.set({ "leveling.from": e.target.value }); });
        byId("levelToInput").addEventListener("input", function (e) { RS.AppState.set({ "leveling.to": e.target.value }); });
        byId("levelProgressInput").addEventListener("input", function (e) { RS.AppState.set({ "leveling.progress": e.target.value }); });
        byId("levelTimeframeInput").addEventListener("input", function (e) { RS.AppState.set({ "leveling.timeframe": e.target.value }); });
        byId("levelModeForwardBtn").addEventListener("click", function () { RS.AppState.set({ "leveling.mode": "forward" }); });
        byId("levelModeReverseBtn").addEventListener("click", function () { RS.AppState.set({ "leveling.mode": "reverse" }); });
        LevelingPanel.sync();
    };

    LevelingPanel.sync = function () {
        var state = RS.AppState.get();
        var rune = RS.AppState.currentOpeningRune();
        var drop = currentDrop();

        var sel = byId("levelRuneSelector");
        var optionsHtml = levelDrops().map(function (d) {
            return '<option value="' + esc(d.name) + '">' + esc(d.name) + '</option>';
        }).join("");
        if (!optionsHtml) optionsHtml = '<option value="">No runes with level data here</option>';
        if (sel.innerHTML !== optionsHtml) sel.innerHTML = optionsHtml;
        var want = drop ? drop.name : "";
        if (sel.value !== want) sel.value = want;

        setIfChanged(byId("levelFromInput"), state["leveling.from"]);
        setIfChanged(byId("levelToInput"), state["leveling.to"]);
        setIfChanged(byId("levelProgressInput"), state["leveling.progress"]);
        setIfChanged(byId("levelTimeframeInput"), state["leveling.timeframe"]);

        var reverse = state["leveling.mode"] === "reverse";
        byId("levelModeForwardBtn").classList.toggle("active", !reverse);
        byId("levelModeReverseBtn").classList.toggle("active", reverse);
        byId("levelToField").style.display = reverse ? "none" : "";
        byId("levelTimeframeField").style.display = reverse ? "" : "none";
        byId("levelSub").textContent = reverse ?
            "Choose the Realm and Opening Rune in the sidebar, then the drop, the level you start at and how long you'll spend opening." :
            "Choose the Realm and Opening Rune in the sidebar, then the drop you want to level and the levels to go between.";

        renderResult(rune, drop);
    };

    function setIfChanged(el, value) { if (el.value !== value) el.value = value; }

    function row(label, value, cls) {
        return '<div class="result-row' + (cls ? " " + cls : "") + '"><span class="label">' + label +
            '</span><span class="value">' + value + '</span></div>';
    }

    function readLevel(text) {
        var s = String(text).trim();
        if (s === "") return NaN;
        var n = RS.Numbers.parse(s);
        return isFinite(n) ? Math.floor(n) : NaN;
    }

    function renderResult(openingRune, drop) {
        var state = RS.AppState.get();
        var box = byId("levelResult");
        var note = byId("levelStatsNote");
        var table = byId("levelCostTable");
        var fromEl = byId("levelFromInput"), toEl = byId("levelToInput");
        table.innerHTML = "";
        note.innerHTML = "";
        fromEl.classList.remove("input-invalid");
        toEl.classList.remove("input-invalid");
        byId("levelTimeframeInput").classList.remove("input-invalid");

        if (!drop) {
            box.innerHTML = row("Level data", "None of this opening rune's drops have level data yet", "warn");
            return;
        }
        var entry = findEntry(drop.name);

        if (state["leveling.mode"] === "reverse") { renderReverse(openingRune, drop, entry); return; }

        var from = readLevel(state["leveling.from"]);
        var to = readLevel(state["leveling.to"]);
        var progress = Math.max(0, RS.Numbers.parse(state["leveling.progress"]) || 0);
        var bad = false;
        if (isNaN(from) || from < 0) { fromEl.classList.add("input-invalid"); bad = true; }
        if (isNaN(to) || to < 1) { toEl.classList.add("input-invalid"); bad = true; }
        if (bad) { box.innerHTML = row("Levels", "Enter a From and a To level", "warn"); return; }
        if (to <= from) {
            toEl.classList.add("input-invalid");
            box.innerHTML = row("Levels", "To Level must be higher than From Level", "warn");
            return;
        }
        var maxLevel = Number(entry.maxLevel);
        if (isFinite(maxLevel) && maxLevel >= 1 && to > maxLevel) {
            toEl.classList.add("input-invalid");
            box.innerHTML = row("Max level", RS.Format.integer(maxLevel) + ": To Level can't be higher", "warn");
            return;
        }

        var model = RS.Leveling.buildModel(entry);
        var res = RS.Leveling.copiesBetween(model, from, to, progress);

        var html = "";
        html += row("Levels", from + " → " + to);

        if (!isFinite(res.copies)) {
            html += row("Copies needed", "Too many to calculate (the total goes past about 1e308). Try a lower To Level.", "warn");
            box.innerHTML = html;
            return;
        }

        var copies = new BigNumber(res.copies);
        html += row("Copies needed",
            copies.gt(0) ? RS.Numbers.format(copies, 4) : "0", "");

        if (!copies.gt(0)) {
            html += row("Time", "Your progress already covers it", "highlight");
            box.innerHTML = html;
            return;
        }

        var luck = RS.AppState.luckNumber();
        var bulk = RS.AppState.bulkNumber();
        var speed = RS.AppState.speedNumber();
        var p = RS.Estimate.estimateCopies(drop, copies, {
            luckValue: luck, bulk: bulk, speedSeconds: speed, openingRune: openingRune
        });

        html += row("Expected opens", RS.Numbers.formatNamed(p.expectedTotalTrials.ceil()));
        html += row("Estimated time", RS.Format.duration(p.expectedSeconds), "highlight");
        box.innerHTML = html;

        renderCostTable(model, from, to);
    }

    function renderReverse(openingRune, drop, entry) {
        var state = RS.AppState.get();
        var box = byId("levelResult");
        var fromEl = byId("levelFromInput"), tfEl = byId("levelTimeframeInput");

        var from = readLevel(state["leveling.from"]);
        var progress = Math.max(0, RS.Numbers.parse(state["leveling.progress"]) || 0);
        var seconds = RS.Format.parseDuration(String(state["leveling.timeframe"]));
        var bad = false;
        if (isNaN(from) || from < 0) { fromEl.classList.add("input-invalid"); bad = true; }
        if (!isFinite(seconds) || isNaN(seconds) || seconds < 0) { tfEl.classList.add("input-invalid"); bad = true; }
        if (bad) { box.innerHTML = row("Input", "Enter a From level and a timeframe (e.g. 2h50min)", "warn"); return; }

        var maxLevel = Number(entry.maxLevel);
        var hasMax = isFinite(maxLevel) && maxLevel >= 1;
        if (hasMax && from >= maxLevel) {
            fromEl.classList.add("input-invalid");
            box.innerHTML = row("Max level", RS.Format.integer(maxLevel) + ": already at (or past) the max level", "warn");
            return;
        }

        var model = RS.Leveling.buildModel(entry);
        var luck = RS.AppState.luckNumber();
        var bulk = RS.AppState.bulkNumber();
        var speed = RS.AppState.speedNumber();
        var trials = RS.Time.totalRunesOverTime(bulk, speed, seconds);
        var copiesBig = RS.Estimate.expectedCopiesFromTrials(drop, luck, trials, openingRune, bulk);
        var available = copiesBig.toNumber();

        var html = row("Timeframe", RS.Format.duration(seconds));
        html += row("Expected opens", RS.Numbers.formatNamed(trials.floor()));
        html += row("Expected copies",
            copiesBig.gte(1) ? RS.Numbers.format(copiesBig, 4) : copiesBig.gt(0) ? "less than 1" : "0");

        if (!isFinite(available)) {
            html += row("Level", "Too many copies to calculate (past about 1e308). Try a shorter timeframe.", "warn");
            box.innerHTML = html;
            return;
        }

        var r = RS.Leveling.levelsFromCopies(model, from, available, progress, hasMax ? maxLevel : NaN);
        var gained = r.level - from;
        var reached = r.level === 0 ? "0 (not unlocked yet)" : RS.Format.integer(r.level);
        html += row("Level reached", from + " → " + reached + (r.atLimit ? " (calculation limit)" : ""), "highlight");
        html += row("Levels gained", RS.Format.integer(gained));

        if (r.atMax) {
            html += row("Max level", "Reached the max level (" + RS.Format.integer(maxLevel) + ") with copies to spare", "highlight");
        } else if (!r.atLimit) {
            var next = RS.Leveling.costAt(model, Math.max(1, r.level));
            var barText = RS.Numbers.format(new BigNumber(Math.round(r.bar)), 4);
            html += row("Progress to next level", next.cost === null ? barText :
                barText + " / " + RS.Numbers.format(next.cost, 4));
        }

        box.innerHTML = html;
    }

    // levels below this (just under 2^53) are shown in full, bigger ones are abbreviated
    var EXACT_LEVEL = 9e15;
    function levelText(L) {
        return L < EXACT_LEVEL ? String(L) : RS.Numbers.format(L, 4);
    }
    function renderCostTable(model, from, to) {
        var first = Math.max(1, from), last = to - 1;
        if (last < first) return;
        var levels = [], i;
        if (last - first + 1 <= 12) { for (i = first; i <= last; i++) levels.push(i); }
        else {
            for (i = 0; i < 6; i++) { if (levels.length === 0 || first + i > levels[levels.length - 1]) levels.push(first + i); }
            levels.push(null);
            var tail = [];
            for (i = 5; i >= 0; i--) {
                var v = last - i;
                if (tail.length === 0 || v > tail[tail.length - 1]) tail.push(v);
            }
            levels = levels.concat(tail);
        }
        var rows = levels.map(function (L) {
            if (L === null) return '<tr><td colspan="2" class="level-gap">…</td></tr>';
            var c = RS.Leveling.costAt(model, L);
            var big = L >= EXACT_LEVEL;
            return '<tr><td>' + (big ? "≈ " : "") + levelText(L) + ' → ' + (big ? "next" : levelText(L + 1)) + '</td><td>' +
                RS.Numbers.format(c.cost, 4) + '</td></tr>';
        }).join("");
        byId("levelCostTable").innerHTML =
            '<details class="level-costs"><summary>Cost per level</summary>' +
            '<div class="table-wrap"><table class="drop-table"><thead><tr><th>Level</th><th>Copies</th></tr></thead><tbody>' +
            rows + '</tbody></table></div></details>';
    }

    RS.LevelingPanel = LevelingPanel;
})();
