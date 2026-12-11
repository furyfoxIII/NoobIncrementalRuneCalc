(function () {
    window.RS = window.RS || {};

    RS.Config = {
        // every success also drops a clone, so 2 copies per success
        COPIES_PER_SUCCESS: 2,

        // pity guarantees a drop after this many times the drop's odds in misses in a row
        PITY_MULTIPLIER: 2,

        DEFAULT_BULK: "1",
        DEFAULT_SPEED: "0.05",
        DEFAULT_LUCK: "1",

        // smallest speed accepted, anything lower is clamped to this
        MIN_SPEED_SECONDS: 0.001,

        // significant figures shown by default
        DEFAULT_DECIMALS: 3,

        DEFAULT_PRISM_PER_CYCLE: "1",
        DEFAULT_PRISM_CYCLE_SECONDS: "60",
        DEFAULT_PRISM_BULK: "1",
        DEFAULT_PRISM_COST_PER_CAPSULE: "1",
        DEFAULT_PRISM_STOCKPILE: "0",

        // most capsules that can be opened per batch
        PRISM_BULK_MAX: 20,
        PRISM_INTERVAL_NORMAL: 1,
        // seconds per batch with the Minion Master gamepass (1 s without it)
        PRISM_INTERVAL_MINION_MASTER: 0.9
    };
})();
