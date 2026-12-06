/*
 * leveling.js — rune level costs and "how many copies to go from level X to
 * level Y". Pure maths, no DOM (the time/cost prediction itself is
 * RS.Prediction.predictCopies; this module only produces the copy count).
 *
 * --- Game mechanics ------------------------------------------------------
 *   cost(L)  = copies needed to go from level L to L+1 (clones included).
 *   The first copy only unlocks the rune (level 0 -> 1) and counts toward
 *   nothing else. So the total copies to reach level N from scratch is
 *       1 + cost(1) + cost(2) + ... + cost(N-1)
 *   and from level X (X >= 1) to level Y it is  cost(X) + ... + cost(Y-1).
 *   After a level-up, progress resets to 0.
 *   Max level per rune is unknown; copies beyond it would be wasted.
 *
 * --- Cost model ------------------------------------------------------------
 *   cost(L) = a * L^k + c
 *   Known costs are used exactly. The equation fills the gaps (estimates,
 *   rounded to whole copies). It is fitted automatically to the known costs
 *   (3+ points needed) by least squares on the absolute error, the method
 *   that reproduces the community's published equations (e.g. Eternal
 *   Style's 8.115 * L^2.541 + 6.17 comes out of its four known costs).
 */
(function () {
    window.RS = window.RS || {};

    var Leveling = {};

    // ---- Parsing --------------------------------------------------------

    // "L1 = 6, L2 = 15, L33 = 1.43k" -> { points: {1: 6, 2: 15, 33: 1430}, errors: [...] }
    // Separators are forgiving (commas, spaces, semicolons, new lines, a
    // missing comma...). "L" is optional and ":" works like "=".
    Leveling.parseKnownCosts = function (text) {
        var points = {};
        var errors = [];
        var s = String(text || "");
        var re = /L?\s*(\d+)\s*[=:]\s*(\d[\d.,]*)([A-Za-z]*)/gi;
        var m, any = false;
        while ((m = re.exec(s)) !== null) {
            var level = parseInt(m[1], 10);
            var raw = m[2].replace(/,+$/, "") + m[3];
            var value = RS.Numbers.parse(raw);
            if (level < 1) { errors.push("Level " + level + " is not a level (levels start at 1)"); continue; }
            if (!isFinite(value) || value <= 0) { errors.push("L" + level + ": cannot read the cost \"" + raw + "\""); continue; }
            if (points[level] !== undefined && points[level] !== Math.round(value)) {
                errors.push("L" + level + " is listed twice, the last value is used");
            }
            points[level] = Math.round(value);
            any = true;
        }
        if (!any && s.trim() !== "") errors.push("No costs found. Write them like: L1 = 6, L2 = 15, L33 = 1.43k");
        return { points: points, errors: errors };
    };

    // ---- Fitting --------------------------------------------------------

    // For a fixed exponent k, cost = a * L^k + c is linear in (a, c):
    // (weighted) least squares. `relative` weights every point by 1/cost^2,
    // i.e. minimises relative instead of absolute error. a must be > 0.
    // Returns { a, c, sse }.
    function linearFit(pts, k, relative) {
        var n = pts.length, i, sw = 0, sx = 0, sy = 0;
        var xs = new Array(n), ws = new Array(n);
        for (i = 0; i < n; i++) {
            xs[i] = Math.pow(pts[i][0], k);
            ws[i] = relative ? 1 / (pts[i][1] * pts[i][1]) : 1;
            sw += ws[i]; sx += ws[i] * xs[i]; sy += ws[i] * pts[i][1];
        }
        var mx = sx / sw, my = sy / sw, sxx = 0, sxy = 0;
        for (i = 0; i < n; i++) {
            sxx += ws[i] * (xs[i] - mx) * (xs[i] - mx);
            sxy += ws[i] * (xs[i] - mx) * (pts[i][1] - my);
        }
        if (!(sxx > 0)) return null;
        var a = sxy / sxx;
        if (!(a > 0)) return null;
        var c = my - a * mx, sse = 0;
        for (i = 0; i < n; i++) { var e = a * xs[i] + c - pts[i][1]; sse += ws[i] * e * e; }
        return { a: a, c: c, sse: sse };
    }

    // Best exponent for one weighting: coarse scan, then golden-section.
    function fitWeighted(pts, relative) {
        var best = null, bestK = 0, k;
        for (k = 0.05; k <= 8.0001; k += 0.01) {
            var f = linearFit(pts, k, relative);
            if (f && (!best || f.sse < best.sse)) { best = f; bestK = k; }
        }
        if (!best) return null;
        var lo = Math.max(0.01, bestK - 0.01), hi = bestK + 0.01, g = 0.6180339887;
        for (var it = 0; it < 80; it++) {
            var k1 = hi - g * (hi - lo), k2 = lo + g * (hi - lo);
            var f1 = linearFit(pts, k1, relative), f2 = linearFit(pts, k2, relative);
            var s1 = f1 ? f1.sse : Infinity, s2 = f2 ? f2.sse : Infinity;
            if (s1 < s2) hi = k2; else lo = k1;
        }
        var kk = (lo + hi) / 2;
        var fin = linearFit(pts, kk, relative);
        if (!fin || fin.sse > best.sse) { fin = best; kk = bestK; }
        var maxRel = 0;
        pts.forEach(function (p) {
            var pred = fin.a * Math.pow(p[0], kk) + fin.c;
            maxRel = Math.max(maxRel, Math.abs(pred - p[1]) / p[1]);
        });
        return { a: fin.a, k: kk, c: fin.c, maxRelError: maxRel };
    }

    // Fits cost = a * L^k + c to the known costs. Needs >= 3 points.
    // Least squares on the absolute error (the method that reproduces the
    // community equations); if that leaves a known cost badly off (the
    // biggest costs dominate it), the relative-error fit is used instead.
    // Returns { a, k, c, maxRelError } or null.
    Leveling.fit = function (points) {
        var pts = Object.keys(points).map(function (l) { return [Number(l), points[l]]; });
        if (pts.length < 3) return null;
        var abs = fitWeighted(pts, false);
        if (abs && abs.maxRelError <= 0.10) return abs;
        var rel = fitWeighted(pts, true);
        if (rel && (!abs || rel.maxRelError < abs.maxRelError)) return rel;
        return abs;
    };

    // ---- Models ---------------------------------------------------------

    var modelCache = {};

    // Turns a data entry ({ name, knownLevels }) into a usable model:
    // { name, known, knownCount, eq, source, fitError, errors, warnings }.
    // The equation is always fitted from the known costs (3+ needed);
    //   source: "fit" | "none" (not enough data).
    Leveling.buildModel = function (entry) {
        var key = entry.name + "\u0001" + entry.knownLevels;
        if (modelCache[key]) return modelCache[key];

        var parsed = Leveling.parseKnownCosts(entry.knownLevels);
        var known = parsed.points;
        var knownCount = Object.keys(known).length;
        var model = {
            name: entry.name, known: known, knownCount: knownCount,
            maxKnownLevel: knownCount ? Math.max.apply(null, Object.keys(known).map(Number)) : 0,
            knownLevels: Object.keys(known).map(Number).sort(function (a, b) { return a - b; }),
            eq: null, source: "none", fitError: null, errors: parsed.errors.slice(), warnings: []
        };

        var f = Leveling.fit(known);
        if (f) {
            model.eq = { a: f.a, k: f.k, c: f.c };
            model.source = "fit";
            model.fitError = f.maxRelError;
            // Expected relative error of an estimated cost near the known
            // ones: the fit's worst miss on the known costs, with a floor,
            // since a fit through exactly 3 points can't be checked at all.
            model.baseRelError = Math.max(f.maxRelError, knownCount >= 4 ? 0.02 : 0.15);
            if (knownCount === 3) model.warnings.push("Only 3 known costs: the fit passes through them exactly, so levels in between are a guess.");
            else if (f.maxRelError > 0.05) model.warnings.push("Rough fit (off by up to " + Math.round(f.maxRelError * 100) + "% on a known cost).");
        } else {
            model.warnings.push("Need at least 3 known costs to fit an equation (you have " + knownCount + ").");
        }
        modelCache[key] = model;
        return model;
    };

    // Cost of level L -> { cost, estimated } (cost = null when unknowable).
    Leveling.costAt = function (model, L) {
        if (model.known[L] !== undefined) return { cost: model.known[L], estimated: false };
        if (!model.eq) return { cost: null, estimated: true };
        var v = model.eq.a * Math.pow(L, model.eq.k) + model.eq.c;
        if (!isFinite(v)) return { cost: null, estimated: true };
        return { cost: Math.max(1, Math.round(v)), estimated: true };
    };

    // Relative error assumed for the estimated cost of level L: the model's
    // base error, growing the further L is outside the range of known costs
    // (extrapolating is much riskier than filling a gap between known levels).
    function relErrorAt(model, L) {
        var ks = model.knownLevels;
        var lo = ks[0], hi = ks[ks.length - 1];
        var factor = 1;
        if (L > hi) factor = 1 + Math.log(L / hi) / Math.LN2;
        else if (L < lo) factor = 1 + Math.log(lo / L) / Math.LN2;
        return (model.baseRelError || 0.15) * factor;
    }

    // Sum of the estimated costs (and of their likely errors) for the levels
    // a..b-1, none of which is a known level. Short stretches are added up
    // level by level (exact, rounded like the game shows them); long ones
    // (high-level targets can be 1e6 levels away) add the first 500 levels
    // exactly, then walk the rest in chunks about 1% wide, using each
    // chunk's middle level (midpoint rule; the cost curve is smooth, so this is
    // accurate to well under 0.01%) so the time stays flat however high you go.
    function estimatedSegment(model, a, b) {
        var sum = 0, err = 0, missing = 0;
        if (!model.eq) return { sum: 0, err: 0, missing: b - a };
        var exactEnd = Math.min(b, a + 500), L, c;
        for (L = a; L < exactEnd; L++) {
            c = Leveling.costAt(model, L).cost;
            sum += c;
            err += c * relErrorAt(model, L);
        }
        L = exactEnd;
        while (L < b) {
            var step = Math.max(1, Math.floor(L * 0.01));
            var end = Math.min(b, L + step);
            var mid = (L + end - 1) / 2;
            var v = model.eq.a * Math.pow(mid, model.eq.k) + model.eq.c;
            c = Math.max(1, v) * (end - L);
            sum += c;
            err += c * relErrorAt(model, mid);
            L = end;
        }
        return { sum: sum, err: err, missing: missing };
    }

    // Copies to go from `from` to `to` (from < to; from = 0 means "not
    // unlocked yet", which adds the 1 unlock copy). `progress` = copies
    // already collected toward the next level (ignored from level 0).
    // Returns { copies, estimatedLevels, missingLevels, levels, unlock,
    //           errorCopies, extrapolatedLevels } with plain numbers.
    // errorCopies is the likely +/- error of `copies` coming from the
    // estimated levels (0 when every cost in the range is a known one).
    Leveling.copiesBetween = function (model, from, to, progress) {
        var total = 0, estimatedLevels = 0, missingLevels = 0, errorCopies = 0;
        var unlock = from === 0 ? 1 : 0;
        total += unlock;

        // Walk the range: known levels are added exactly, the gaps between
        // them are estimated segments.
        var start = Math.max(1, from), pos = start, i;
        var knownIn = model.knownLevels.filter(function (L) { return L >= start && L < to; });
        var edges = knownIn.concat([to]);
        for (i = 0; i < edges.length; i++) {
            var edge = edges[i];
            if (edge > pos) {
                var seg = estimatedSegment(model, pos, edge);
                total += seg.sum;
                errorCopies += seg.err;
                estimatedLevels += edge - pos - seg.missing;
                missingLevels += seg.missing;
            }
            if (edge < to) { total += model.known[edge]; pos = edge + 1; }
        }

        var extrapolatedLevels = Math.max(0, to - Math.max(start, model.maxKnownLevel + 1));
        if (from >= 1 && progress > 0) total = Math.max(0, total - progress);
        return {
            copies: total, estimatedLevels: estimatedLevels, missingLevels: missingLevels,
            levels: to - from, unlock: unlock, errorCopies: errorCopies, extrapolatedLevels: model.eq ? extrapolatedLevels : 0
        };
    };

    // The reverse question: starting at level `from` with `available` copies
    // to spend (plus `progress` already in the bar), which is the highest
    // level reached? `maxLevel` (optional) stops the climb at the rune's cap.
    // Returns { level, atMax, atLimit, spent, bar }:
    //   spent = copies used to reach `level` (progress already in the bar
    //           counts as free), bar = copies left over toward level + 1.
    // Plain numbers. Works by doubling the target level until it is too
    // expensive, then bisecting, so even levels in the billions take ~100
    // copiesBetween calls.
    var SAFE_LEVEL = 9e15; // above this, whole levels stop being exact in a double
    Leveling.levelsFromCopies = function (model, from, available, progress, maxLevel) {
        var usedProgress = from >= 1 ? Math.max(0, progress) : 0;
        var budget = available + usedProgress;
        var cap = isFinite(maxLevel) && maxLevel > from ? maxLevel : SAFE_LEVEL;

        function need(to) { return Leveling.copiesBetween(model, from, to, 0).copies; }
        function ok(to) { var n = need(to); return isFinite(n) && n <= budget; }

        var level = from, atMax = false, atLimit = false;
        if (ok(from + 1)) {
            // Doubling phase: lo is always affordable, hi is not (or is the cap).
            var lo = from + 1, step = 1, hi = null;
            while (hi === null) {
                var probe = Math.min(cap, lo + step);
                if (probe <= lo) { hi = lo + 1; break; }          // already at the cap
                if (ok(probe)) { lo = probe; step *= 2; }
                else hi = probe;
                if (lo >= cap) { hi = cap + 1; break; }
            }
            // Bisect (lo affordable, hi not) down to adjacent levels.
            while (hi - lo > 1) {
                var mid = Math.floor((lo + hi) / 2);
                if (ok(mid)) lo = mid; else hi = mid;
            }
            level = lo;
            if (isFinite(maxLevel) && maxLevel > from && level >= maxLevel) { level = maxLevel; atMax = true; }
            else if (level >= SAFE_LEVEL) atLimit = true;
        }
        var spent = level > from ? Math.max(0, need(level) - usedProgress) : 0;
        var bar = level > from ? usedProgress + available - need(level) : usedProgress + available;
        if (from === 0 && level === 0) bar = available; // not unlocked yet: nothing is banked
        return { level: level, atMax: atMax, atLimit: atLimit, spent: spent, bar: Math.max(0, bar) };
    };

    // How much to trust the copy count of copiesBetween's result:
    // { level: "exact"|"high"|"medium"|"low", relError, low, high, reasons[] }.
    // A rule-of-thumb rating, not a statistical confidence interval: the
    // game's real costs are unknown, so it is built from how much of the
    // range is estimated, how well the fit matches the known costs, and how
    // far past the known levels the estimate reaches.
    Leveling.confidence = function (model, res) {
        var total = res.copies;
        if (res.estimatedLevels === 0) {
            return { level: "exact", relError: 0, low: total, high: total, reasons: ["every cost in this range is a known one"] };
        }
        var rel = total > 0 ? Math.min(1, res.errorCopies / total) : 0;
        var level = rel <= 0.03 ? "high" : rel <= 0.12 ? "medium" : "low";
        var reasons = [res.estimatedLevels + " of " + (res.levels - (res.unlock ? 1 : 0)) + " levels estimated from a fitted equation"];
        reasons.push(model.knownCount === 3 ?
            "only 3 known costs (a 3-point fit can't be checked)" :
            model.knownCount + " known costs, fit off by up to " + Math.max(1, Math.round(model.fitError * 100)) + "% on them");
        if (res.extrapolatedLevels > 0) {
            reasons.push(res.extrapolatedLevels + " level" + (res.extrapolatedLevels === 1 ? "" : "s") + " past the last known level (L" + model.maxKnownLevel + ")");
        }
        return {
            level: level, relError: rel,
            low: Math.max(0, total - res.errorCopies), high: total + res.errorCopies, reasons: reasons
        };
    };

    RS.Leveling = Leveling;
})();
