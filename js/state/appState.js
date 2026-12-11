(function () {
    window.RS = window.RS || {};

    var PERSISTED_KEYS = [
        "bulk", "speed", "luck",
        "p.bulk", "p.speed", "p.luck",

        "activeSection",

        "prism.perCycle", "prism.cycleSeconds", "prism.minionMaster",
        "prism.bulk", "prism.costPerCapsule", "prism.stockpile",
        "prism.overTimeMode", "prism.timeframeText", "prism.targetAmount",

        "leveling.rune", "leveling.from", "leveling.to", "leveling.progress",
        "leveling.mode", "leveling.timeframe"
    ];
    var STORAGE_PREFIX = "runeSimulator.";

    function trackName(rune) { return rune.track || rune.name; }
    function eventKey(track, stat) { return "event." + track + "." + stat; }

    (function registerEventKeys() {
        var db = RS.RuneDatabase || [];
        for (var i = 0; i < db.length; i++) {
            if (db[i].name !== "Events") continue;
            for (var j = 0; j < db[i].openingRunes.length; j++) {
                var n = trackName(db[i].openingRunes[j]);
                if (PERSISTED_KEYS.indexOf(eventKey(n, "bulk")) !== -1) continue;
                PERSISTED_KEYS.push(eventKey(n, "bulk"), eventKey(n, "speed"), eventKey(n, "luck"));
            }
        }
    })();

    function loadPersisted() {
        var saved = {};
        try {
            for (var i = 0; i < PERSISTED_KEYS.length; i++) {
                var key = PERSISTED_KEYS[i];
                var v = window.localStorage.getItem(STORAGE_PREFIX + key);
                if (v !== null) saved[key] = v;
            }
        } catch (e) { }
        return saved;
    }

    function persist(partial) {
        try {
            for (var i = 0; i < PERSISTED_KEYS.length; i++) {
                var key = PERSISTED_KEYS[i];
                if (partial.hasOwnProperty(key)) {
                    window.localStorage.setItem(STORAGE_PREFIX + key, partial[key]);
                }
            }
        } catch (e) { }
    }

    var DEFAULT_BULK = RS.Config ? RS.Config.DEFAULT_BULK : "1";
    var DEFAULT_SPEED = RS.Config ? RS.Config.DEFAULT_SPEED : "1";
    var DEFAULT_LUCK = RS.Config ? RS.Config.DEFAULT_LUCK : "1";

    var cfg = RS.Config || {};

    var defaults = {
        realmIndex: 0,
        openingRuneIndex: 0,

        bulk: DEFAULT_BULK,
        speed: DEFAULT_SPEED,
        luck: DEFAULT_LUCK,

        "p.bulk": DEFAULT_BULK,
        "p.speed": DEFAULT_SPEED,
        "p.luck": DEFAULT_LUCK,

        currency: "0",

        activeSection: "rune",

        "prism.perCycle": cfg.DEFAULT_PRISM_PER_CYCLE || "1",
        "prism.cycleSeconds": cfg.DEFAULT_PRISM_CYCLE_SECONDS || "60",
        "prism.minionMaster": "false",
        "prism.bulk": cfg.DEFAULT_PRISM_BULK || "1",
        "prism.costPerCapsule": cfg.DEFAULT_PRISM_COST_PER_CAPSULE || "1",
        "prism.stockpile": cfg.DEFAULT_PRISM_STOCKPILE || "0",

        "prism.overTimeMode": "forward",
        "prism.timeframeText": "1h",
        "prism.targetAmount": "0",

        "leveling.rune": "",
        "leveling.from": "1",
        "leveling.to": "10",
        "leveling.progress": "0",

        "leveling.mode": "forward",
        "leveling.timeframe": "1h"
    };

    for (var di = 0; di < PERSISTED_KEYS.length; di++) {
        var k = PERSISTED_KEYS[di];
        if (k.indexOf("event.") !== 0) continue;
        var stat = k.slice(k.lastIndexOf(".") + 1);
        defaults[k] = stat === "bulk" ? DEFAULT_BULK : stat === "speed" ? DEFAULT_SPEED : DEFAULT_LUCK;
    }

    var saved = loadPersisted();

    try {
        ["bulk", "speed", "luck"].forEach(function (st) {
            var oldV = window.localStorage.getItem(STORAGE_PREFIX + "f." + st);
            var newKey = eventKey("Football", st);
            if (oldV !== null && saved[newKey] === undefined && defaults.hasOwnProperty(newKey)) {
                saved[newKey] = oldV;
                window.localStorage.setItem(STORAGE_PREFIX + newKey, oldV);
            }
        });
    } catch (e) { }

    var state = Object.assign({}, defaults, saved);

    var listeners = [];

    var AppState = {};

    AppState.get = function () { return state; };

    AppState.set = function (partial) {
        Object.assign(state, partial);
        persist(partial);
        AppState.notify();
    };

    AppState.onChange = function (fn) { listeners.push(fn); };

    AppState.notify = function () {
        for (var i = 0; i < listeners.length; i++) listeners[i](state);
    };

    AppState.currentRealm = function () {
        return RS.RuneDatabase[state.realmIndex] || RS.RuneDatabase[0];
    };

    AppState.currentOpeningRune = function () {
        var realm = AppState.currentRealm();
        return realm.openingRunes[state.openingRuneIndex] || realm.openingRunes[0];
    };

    AppState.currentRuneCategory = function () {
        var rune = AppState.currentOpeningRune();
        if (rune && rune.cost && rune.cost.currency === "Prism") return "prism";

        var realm = AppState.currentRealm();
        if (realm && realm.name === "Events") return "event";

        return "normal";
    };

    AppState.activeBulkKey = function () {
        var category = AppState.currentRuneCategory();
        if (category === "event") return eventKey(trackName(AppState.currentOpeningRune()), "bulk");
        if (category === "prism") return "p.bulk";
        return "bulk";
    };

    AppState.activeSpeedKey = function () {
        var category = AppState.currentRuneCategory();
        if (category === "event") return eventKey(trackName(AppState.currentOpeningRune()), "speed");
        if (category === "prism") return "p.speed";
        return "speed";
    };

    AppState.activeLuckKey = function () {
        var category = AppState.currentRuneCategory();
        if (category === "event") return eventKey(trackName(AppState.currentOpeningRune()), "luck");
        if (category === "prism") return "p.luck";
        return "luck";
    };

    AppState.bulkNumber = function () { return RS.Numbers.parseBig(state[AppState.activeBulkKey()]); };
    AppState.speedNumber = function () { return Math.max(RS.Config.MIN_SPEED_SECONDS, RS.Numbers.parse(state[AppState.activeSpeedKey()])); };
    AppState.luckNumber = function () { return BigNumber.max(1, RS.Numbers.parseBig(state[AppState.activeLuckKey()])); };

    AppState.prismMinionMaster = function () { return state["prism.minionMaster"] === "true"; };

    AppState.currentTrackName = function () { return trackName(AppState.currentOpeningRune()); };

    RS.AppState = AppState;
})();
