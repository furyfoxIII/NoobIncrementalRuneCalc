(function () {
    window.RS = window.RS || {};

    var BASE_NAMES = ["", "K", "M", "B", "T", "Qd", "Qn", "Sx", "Sp", "Oc", "No"];
    var ONES = ["", "U", "D", "T", "Qd", "Qn", "Sx", "Sp", "Oc", "No"];
    var TENS = ["De", "Vt", "Tg", "qg", "Qg", "sg", "Sg"];
    var CASE_SENSITIVE_GROUPS = ["qg", "Qg", "sg", "Sg"];

    // tiers 1-10 have their own names, then each entry in TENS covers 10 more
    var MAX_TIER = 10 + TENS.length * 10;

    // from 1e100 up the output uses eXXX instead of a suffix
    var SUFFIX_EXPONENT_CUTOFF = 100;

    function tierSuffix(t) {
        if (t <= 0) return "";
        if (t <= 10) return BASE_NAMES[t];
        var g = Math.floor((t - 11) / 10);
        var r = (t - 11) % 10;
        if (g >= TENS.length) return null;
        return ONES[r] + TENS[g];
    }

    var SUFFIX_TO_TIER = {};
    for (var t = 1; t <= MAX_TIER; t++) {
        var s = tierSuffix(t);
        if (!s) continue;
        SUFFIX_TO_TIER[s] = t;
        var sensitive = CASE_SENSITIVE_GROUPS.some(function (g) {
            return s.slice(-g.length) === g;
        });
        if (!sensitive) SUFFIX_TO_TIER[s.toLowerCase()] = t;
    }

    var Numbers = {};

    Numbers.parseBig = function (str) {
        if (str === null || str === undefined) return new BigNumber(0);
        if (str instanceof BigNumber) return str;
        if (typeof str === "number") return new BigNumber(str);
        var s = String(str).trim();
        if (s === "") return new BigNumber(0);

        var sci = s.match(/^(-?)([\d.,]*)\s*e\s*([+-]?\d+)$/i);
        if (sci) {
            var mant = sci[2].replace(/,/g, "");
            if (mant === "" ) mant = "1";
            return new BigNumber(sci[1] + mant + "e" + sci[3]);
        }

        var m = s.match(/^(-?[\d.,]+)\s*([A-Za-z]*)$/);
        if (!m) return new BigNumber(Number(s.replace(/,/g, "")) || 0);

        var digits = m[1].replace(/,/g, "");
        var suffix = m[2];
        if (!suffix) return new BigNumber(digits);

        var tier = SUFFIX_TO_TIER[suffix];
        if (tier === undefined) tier = SUFFIX_TO_TIER[suffix.toLowerCase()];
        if (tier === undefined) return new BigNumber(digits);
        return new BigNumber(digits + "e" + (tier * 3));
    };

    Numbers.parse = function (str) {
        return Numbers.parseBig(str).toNumber();
    };

    Numbers.format = function (value, sigFigs) {
        return formatWithCutoff(value, sigFigs, SUFFIX_EXPONENT_CUTOFF);
    };

    Numbers.formatNamed = function (value, sigFigs) {
        return formatWithCutoff(value, sigFigs, Infinity);
    };

    function formatWithCutoff(value, sigFigs, cutoff) {
        if (sigFigs === undefined) sigFigs = RS.Config.DEFAULT_DECIMALS;
        var big = BigNumber.from(value);

        if (big.isNaN()) return "NaN";
        if (!big.isFinite()) return big.m > 0 ? "Infinity" : "-Infinity";

        var sign = big.m < 0 ? "-" : "";
        var abs = big.abs();

        if (abs.isZero()) return "0";
        // below 1000 there's no suffix to add
        if (abs.e < 3) {
            return sign + trimToSigFigs(abs.toNumber(), sigFigs);
        }

        var exponent = abs.e;
        if (exponent >= cutoff) {
            return sign + formatExponential(abs.m, abs.e, sigFigs);
        }

        // one suffix per 3 powers of ten (K = 1e3, M = 1e6, ...)
        var t = Math.floor(exponent / 3);
        var mantissa = abs.m * Math.pow(10, exponent - t * 3);

        // rounding can push the mantissa up to 1000, so move to the next tier
        if (mantissa >= 1000) { mantissa /= 1000; t += 1; }

        if (t * 3 >= cutoff || t > MAX_TIER) {
            return sign + formatExponential(abs.m, abs.e, sigFigs);
        }

        var suffix = tierSuffix(t);
        if (suffix === null) {
            return sign + formatExponential(abs.m, abs.e, sigFigs);
        }
        return sign + trimToSigFigs(mantissa, sigFigs) + suffix;
    }

    function trimToSigFigs(n, sigFigs) {
        if (n === 0) return "0";
        var intDigits = Math.max(1, Math.floor(Math.log10(n)) + 1);
        var decimals = Math.max(0, sigFigs - intDigits);
        return trimNumber(n, decimals);
    }

    function formatExponential(m, exp, sigFigs) {
        var decimals = Math.max(0, sigFigs - 1);
        var trimmed = trimNumber(m, decimals);
        if (Number(trimmed) >= 10) {
            trimmed = trimNumber(m / 10, decimals);
            exp += 1;
        }
        return trimmed + "e" + exponentText(exp);
    }

    function exponentText(exp) {
        // String() switches to exponent notation at 1e21, so use toLocaleString above that
        if (Math.abs(exp) < 1e21) return String(exp);
        return exp.toLocaleString("fullwide", { useGrouping: false });
    }

    Numbers.log1pNegative = function (p) {
        p = BigNumber.from(p);
        if (p.isZero()) return new BigNumber(0);
        // for tiny p, log(1 - p) is about -p * (1 + p/2); Math.log1p would lose precision here
        if (p.e < -8) {
            return p.times(new BigNumber(1).plus(p.div(2))).neg();
        }
        return new BigNumber(Math.log1p(-p.toNumber()));
    };

    Numbers.formatOdds = function (denominator, decimals) {
        return "1 / " + Numbers.format(denominator, decimals);
    };

    // floor with a small tolerance so float noise doesn't drop a whole number
    // (e.g. 2.9999999999 should count as 3)
    Numbers.floorNear = function (n) {
        var big = BigNumber.from(n);
        if (!big.isFinite() || big.isZero()) return big;
        // past 1e15 a double has no fractional part, so it's already a whole number
        if (big.e >= 15) return big;
        var v = big.toNumber();
        var eps = Math.max(1e-9, Math.abs(v) * 1e-12);
        return new BigNumber(Math.floor(v + eps));
    };

    function trimNumber(n, decimals) {
        // truncate instead of rounding; eps (1e-9 absolute or 1e-12 relative) absorbs float noise
        var factor = Math.pow(10, decimals);
        var eps = Math.max(1e-9, Math.abs(n) * 1e-12);
        var truncated = Math.floor(n * factor + eps) / factor;
        var fixed = truncated.toFixed(decimals);
        if (fixed.indexOf(".") !== -1) {
            fixed = fixed.replace(/0+$/, "").replace(/\.$/, "");
        }
        return fixed;
    }

    RS.Numbers = Numbers;
})();
