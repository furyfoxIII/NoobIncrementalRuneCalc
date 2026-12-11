(function () {
    window.RS = window.RS || {};

    // name color by how rare the drop is: each band covers odds up to 1/max
    var BANDS = [
        { max: 1.5, color: "#eef1fb" },
        { max: 10, color: "#3fe0c5" },
        { max: 100, color: "#45c8ff" },
        { max: 1e4, color: "#7c9fff" },
        { max: 1e7, color: "#b18bfc" },
        { max: 1e12, color: "#e17ae0" },
        { max: 1e20, color: "#f5b94d" },
        { max: 1e35, color: "#ff7a90" },
        { max: Infinity, color: "#ffd76a" }
    ];

    var RarityColor = {};

    function hexToRgbTriplet(hex) {
        var m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        if (!m) return "255, 255, 255";
        return parseInt(m[1], 16) + ", " + parseInt(m[2], 16) + ", " + parseInt(m[3], 16);
    }

    RarityColor.forDrop = function (drop) {
        var custom = RS.RuneColors && RS.RuneColors[drop.name];
        if (custom) {
            return Array.isArray(custom) ? custom[0] : custom;
        }

        var denom = RS.Numbers.parse(drop.baseChance);
        for (var i = 0; i < BANDS.length; i++) {
            if (denom <= BANDS[i].max) return BANDS[i].color;
        }
        return BANDS[BANDS.length - 1].color;
    };

    RarityColor.styleForDrop = function (drop) {
        var custom = RS.RuneColors && RS.RuneColors[drop.name];

        if (Array.isArray(custom)) {
            var stops = custom.join(", ");
            var glowRgb = hexToRgbTriplet(custom[0]);
            return "background-image: linear-gradient(to bottom, " + stops + ");" +
                   "background-color: transparent;" +
                   "-webkit-background-clip: text;" +
                   "background-clip: text;" +
                   "color: transparent;" +
                   "-webkit-text-fill-color: transparent;" +
                   "filter: drop-shadow(0 0 2px rgba(" + glowRgb + ", 0.7)) drop-shadow(0 0 5px rgba(" + glowRgb + ", 0.55)) drop-shadow(0 0 10px rgba(" + glowRgb + ", 0.35));" +
                   "text-shadow: none;";
        }

        var color = RarityColor.forDrop(drop);
        var rgb = hexToRgbTriplet(color);
        return "color: " + color + ";" +
               "text-shadow: 0 0 2px rgba(" + rgb + ", 0.75), 0 0 5px rgba(" + rgb + ", 0.6), 0 0 10px rgba(" + rgb + ", 0.35);";
    };

    RS.RarityColor = RarityColor;
})();
