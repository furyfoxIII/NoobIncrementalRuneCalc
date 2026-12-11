(function () {
    window.RS = window.RS || {};

    var Variance = {};

    Variance.singleTrialStats = function (drop, luckValue, openingRune, bulk) {
        var p = BigNumber.min(1, RS.Luck.normalizedChance(drop, luckValue, openingRune));
        var M = RS.Pity.threshold(drop, luckValue, openingRune, bulk);
        var one = new BigNumber(1);
        var q = one.minus(p);

        if (!M.isFinite()) {
            var meanNoPity = one.div(p);
            var varianceNoPity = q.div(p.times(p));
            return { mean: meanNoPity, variance: varianceNoPity, stdDev: varianceNoPity.sqrt() };
        }

        var logQ = RS.Numbers.log1pNegative(p);

        var qM = Math.exp(M.times(logQ).toNumber());
        var qM1 = Math.exp(M.minus(1).times(logQ).toNumber());

        var mean = new BigNumber(1 - qM).div(p);

        // closed form of the sum of k*q^k for k < M, used for E[T^2]
        var bracket = one.minus(M.times(p).plus(q).times(qM1));
        var s1 = q.times(bracket).div(p.times(p));

        var meanSquare = s1.times(2).plus(mean);
        var variance = BigNumber.max(0, meanSquare.minus(mean.times(mean)));

        return { mean: mean, variance: variance, stdDev: variance.sqrt() };
    };

    Variance.totalTrialsStats = function (drop, luckValue, copies, openingRune, bulk) {
        var single = Variance.singleTrialStats(drop, luckValue, openingRune, bulk);
        var successesNeeded = RS.Clones.successesNeeded(copies, openingRune);
        var variance = successesNeeded.times(single.variance);

        return {
            mean: successesNeeded.times(single.mean),
            variance: variance,
            stdDev: variance.sqrt()
        };
    };

    // Acklam's rational approximation of the normal quantile
    Variance.probit = function (p) {
        if (!(p > 0) || !(p < 1)) {
            if (p <= 0) return -Infinity;
            if (p >= 1) return Infinity;
            return NaN;
        }

        // coefficients of Acklam's approximation (relative error around 1e-9)
        var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02,
            1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
        var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02,
            6.680131188771972e+01, -1.328068155288572e+01];
        var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00,
            -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
        var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00,
            3.754408661907416e+00];

        // below pLow or above pHigh use the tail formula, in between the central one
        var pLow = 0.02425, pHigh = 1 - pLow, q, r;

        if (p < pLow) {
            q = Math.sqrt(-2 * Math.log(p));
            return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
                ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
        }
        if (p <= pHigh) {
            q = p - 0.5;
            r = q * q;
            return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
                (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
        }
        q = Math.sqrt(-2 * Math.log(1 - p));
        return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
            ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    };

    Variance.gammaQuantile = function (mean, variance, p) {
        mean = BigNumber.from(mean);
        variance = BigNumber.from(variance);
        if (!variance.gt(0)) return mean;
        var z = Variance.probit(p);
        var k = mean.times(mean).div(variance).toNumber();
        var h = k === Infinity ? 0 : 1 / (9 * k);
        if (!isFinite(h)) return new BigNumber(0);
        // Wilson-Hilferty cube-root approximation for gamma quantiles
        var term = 1 - h + z * Math.sqrt(h);
        if (term < 0) return new BigNumber(0);
        return mean.times(term * term * term);
    };

    Variance.singleCopyQuantile = function (drop, luckValue, u, openingRune, bulk) {
        var p = BigNumber.min(1, RS.Luck.normalizedChance(drop, luckValue, openingRune));
        if (!p.gt(0)) return new BigNumber(Infinity);
        if (p.gte(1)) return new BigNumber(1);

        var M = RS.Pity.threshold(drop, luckValue, openingRune, bulk);
        var ratio = new BigNumber(Math.log(1 - u)).div(RS.Numbers.log1pNegative(p));
        // tiny nudge so float error can't push the ceil up by one
        var k = BigNumber.max(1, ratio.times(1 - 1e-12).ceil());
        return M.isFinite() ? BigNumber.min(k, M) : k;
    };

    // limits for the exact percentile path, anything bigger uses the gamma fallback
    // at most 1% per open: the continuous-limit maths needs rare odds
    var EXACT_MAX_CHANCE = 0.01;
    // the pity sum alternates signs, so precision drops as this grows
    var EXACT_MAX_SUCCESSES_PITY = 40;
    // upper limit for the exact Erlang path
    var EXACT_MAX_SUCCESSES_NO_PITY = 100;

    // Erlang cdf, summing the series from whichever side converges
    function erlangCdf(n, y) {
        if (n === 0) return y >= 0 ? 1 : 0;
        if (!(y > 0)) return 0;
        var t = Math.exp(-y);
        if (y < n) {
            for (var i = 1; i <= n; i++) t *= y / i;
            var sum = t;
            // stop once terms drop below 1e-18 of the sum, 2000 is a safety cap
            for (var k = n + 1; t > 1e-18 * sum && k < n + 2000; k++) {
                t *= y / k;
                sum += t;
            }
            return Math.min(1, sum);
        }
        var cum = t, term = t;
        for (var j = 1; j < n; j++) {
            term *= y / j;
            cum += term;
        }
        return Math.max(0, 1 - cum);
    }

    function binom(n, k) {
        var r = 1;
        for (var i = 1; i <= k; i++) r = r * (n - k + i) / i;
        return r;
    }

    // cdf of a sum of X capped cycles, inclusion-exclusion over how many hit the cap
    function sumCdf(X, cap, x) {
        if (cap === null) return erlangCdf(X, x);
        var c = Math.exp(-cap);
        var total = 0;
        for (var j = 0; j <= X && cap * j <= x; j++) {
            var n = X - j;
            var inner = 0;
            for (var m = 0; m <= n && cap * (j + m) <= x; m++) {
                var term = binom(n, m) * Math.pow(c, m) * erlangCdf(n, x - cap * (j + m));
                inner += (m % 2 === 0) ? term : -term;
            }
            total += binom(X, j) * Math.pow(c, j) * inner;
        }
        return Math.min(1, Math.max(0, total));
    }

    function sumQuantile(X, cap, u) {
        var lo = 0;
        // upper search bound: mean plus 20 standard deviations, with slack for small X
        var hi = cap === null ? X + 20 * Math.sqrt(X) + 60 : cap * X;
        if (cap === null) {
            while (sumCdf(X, cap, hi) < u) hi *= 2;
        }
        // 100 bisection steps is far more than a double can use
        for (var it = 0; it < 100; it++) {
            var mid = (lo + hi) / 2;
            if (sumCdf(X, cap, mid) >= u) hi = mid; else lo = mid;
        }
        return hi;
    }

    function exactSmallCountQuantile(drop, luckValue, copies, u, openingRune, bulk) {
        var X = BigNumber.from(copies).toNumber();
        if (!(X >= 2) || Math.floor(X) !== X) return null;

        var chance = BigNumber.min(1, RS.Luck.normalizedChance(drop, luckValue, openingRune));
        if (!chance.gt(0) || chance.gt(EXACT_MAX_CHANCE)) return null;

        var hasPity = RS.Pity.threshold(drop, luckValue, openingRune, bulk).isFinite();
        if (X > (hasPity ? EXACT_MAX_SUCCESSES_PITY : EXACT_MAX_SUCCESSES_NO_PITY)) return null;

        var cap = hasPity ? RS.Pity.effectiveMultiplier(drop, luckValue, openingRune, bulk) : null;
        return new BigNumber(sumQuantile(X, cap, u)).div(chance);
    }

    Variance.totalTrialsPercentile = function (drop, luckValue, copies, p, openingRune, bulk) {
        var successes = RS.Clones.successesNeeded(copies, openingRune);
        if (successes.eq(1)) {
            return Variance.singleCopyQuantile(drop, luckValue, p, openingRune, bulk);
        }
        var exact = exactSmallCountQuantile(drop, luckValue, successes, p, openingRune, bulk);
        if (exact) {
            // pity bounds: at least 1 open per success, at most M
            var floorBound = successes;
            var ceilBound = floorBound.times(RS.Pity.threshold(drop, luckValue, openingRune, bulk));
            return BigNumber.max(floorBound, BigNumber.min(exact, ceilBound));
        }
        var stats = Variance.totalTrialsStats(drop, luckValue, copies, openingRune, bulk);
        var value = Variance.gammaQuantile(stats.mean, stats.variance, p);

        var lowerBound = successes;
        var M = RS.Pity.threshold(drop, luckValue, openingRune, bulk);
        var upperBound = lowerBound.times(M);
        return BigNumber.max(lowerBound, BigNumber.min(value, upperBound));
    };

    RS.Variance = Variance;
})();
