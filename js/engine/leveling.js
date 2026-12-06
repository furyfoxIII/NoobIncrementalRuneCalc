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
 *   Known costs are used as written. The game shows big costs with 3
 *   significant digits (and it is not known whether it rounds or cuts the
 *   rest off), so a cost written with a suffix can be off by one unit of its
 *   last digit either way: 2.6m means 2.59m to 2.61m, 12.5k means 12.4k to
 *   12.6k, 2m means 1.99m to 2.01m (a plain number such as 109 is exact).
 *   The written value is the best estimate; the width feeds the error range.
 *   The equation fills the gaps (estimates,
 *   rounded to whole copies). It is fitted automatically to the known costs
 *   (3+ points needed) by least squares on the absolute error, the method
 *   that reproduces the community's published equations (e.g. Eternal
 *   Style's 8.115 * L^2.541 + 6.17 comes out of its four known costs).
 */
(function () {
    window.RS = window.RS || {};

    var Leveling = {};

    // ---- Parsing --------------------------------------------------------

    // "L1 = 6, L2 = 15, L33 = 1.43k" ->
    //   { points: {1: 6, 2: 15, 33: 1430}, ranges: {33: {lo: 1420, hi: 1440}}, errors: [...] }
    // points = each cost as written; ranges = what it can really be (only for
    // values written with a suffix, see costRange below).
    // Separators are forgiving (commas, spaces, semicolons, new lines, a
    // missing comma...). "L" is optional and ":" works like "=".
    //
    // The game shows large costs with 3 significant digits (trailing zeros
    // dropped) and we don't know if it rounds or cuts the rest off, so a
    // value written with a suffix can be one unit of its last digit off in
    // either direction:
    //   2.6m -> 2.59m..2.61m    12.5k -> 12.4k..12.6k    2m -> 1.99m..2.01m
    // If more decimals than that are written, the written precision is used.
    // Plain numbers (no suffix) are exact.
    function costRange(mantissaText, suffix, value) {
        var clean = mantissaText.replace(/,/g, "");
        var mant = parseFloat(clean);
        if (!suffix || !(mant > 0)) return { lo: value, hi: value };
        var decimals = (clean.split(".")[1] || "").length;
        var expo = Math.floor(Math.log10(mant));
        var step = Math.min(Math.pow(10, expo - 2), Math.pow(10, -decimals));
        var outDecimals = Math.min(20, Math.max(decimals, 2 - expo, 0));
        var lo = RS.Numbers.parse(Math.max(mant - step, 0).toFixed(outDecimals) + suffix);
        var hi = RS.Numbers.parse((mant + step).toFixed(outDecimals) + suffix);
        return { lo: lo > 0 && lo < value ? lo : value, hi: hi > value ? hi : value };
    }

    Leveling.parseKnownCosts = function (text) {
        var points = {};
        var ranges = {};
        var errors = [];
        var s = String(text || "");
        var re = /L?\s*(\d+)\s*[=:]\s*(\d[\d.,]*)([A-Za-z]*)/gi;
        var m, any = false;
        while ((m = re.exec(s)) !== null) {
            var level = parseInt(m[1], 10);
            var mantissa = m[2].replace(/,+$/, "");
            var raw = mantissa + m[3];
            var value = RS.Numbers.parse(raw);
            if (level < 1) { errors.push("Level " + level + " is not a level (levels start at 1)"); continue; }
            if (!isFinite(value) || value <= 0) { errors.push("L" + level + ": cannot read the cost \"" + raw + "\""); continue; }
            var r = costRange(mantissa, m[3], value);
            var best = Math.round(value);
            if (points[level] !== undefined && points[level] !== best) {
                errors.push("L" + level + " is listed twice, the last value is used");
            }
            points[level] = best;
            if (r.hi > r.lo) ranges[level] = { lo: Math.round(r.lo), hi: Math.round(r.hi) };
            else delete ranges[level];
            any = true;
        }
        if (!any && s.trim() !== "") errors.push("No costs found. Write them like: L1 = 6, L2 = 15, L33 = 1.43k");
        return { points: points, ranges: ranges, errors: errors };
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
            name: entry.name, known: known, ranges: parsed.ranges, knownCount: knownCount,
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
        if (model.known[L] !== undefined) {
            return { cost: model.known[L], estimated: false };
        }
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
    //           errorCopies, knownErrorCopies, extrapolatedLevels } with plain numbers.
    // errorCopies is the likely +/- error of `copies`: the estimated levels
    // plus knownErrorCopies, the rounding of the known costs (a cost written
    // 12.5k can be anything from 12.4k to 12.6k). 0 when every cost in the
    // range is known and written exactly.
    Leveling.copiesBetween = function (model, from, to, progress) {
        var total = 0, estimatedLevels = 0, missingLevels = 0, errorCopies = 0, knownErrorCopies = 0;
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
            if (edge < to) {
                total += model.known[edge];
                var rg = model.ranges[edge];
                if (rg) knownErrorCopies += (rg.hi - rg.lo) / 2;   // the written value sits in the middle of its range
                pos = edge + 1;
            }
        }
        errorCopies += knownErrorCopies;

        var extrapolatedLevels = Math.max(0, to - Math.max(start, model.maxKnownLevel + 1));
        if (from >= 1 && progress > 0) total = Math.max(0, total - progress);
        return {
            copies: total, estimatedLevels: estimatedLevels, missingLevels: missingLevels,
            levels: to - from, unlock: unlock, errorCopies: errorCopies, knownErrorCopies: knownErrorCopies, extrapolatedLevels: model.eq ? extrapolatedLevels : 0
        };
    };

    // The reverse question: starting at level `from` with `available` copies
    // to spend (plus `progress` already in the bar), which is the highest
    // level reached? `maxLevel` (optional) stops the climb at the rune's cap.
    // Returns { level, atMax, atLimit, spent, bar }:
    //   spent = copies used to reach `level` (progress already in the bar
    //           counts as free), bar = copies left over toward level + 1.
    // Plain numbers. It walks up the levels exactly like copiesBetween does
    // (known costs as they are, the first 500 estimated levels of a gap one
    // by one, then chunks about 1% wide) and stops where the copies run out,
    // bisecting inside that last chunk. One pass, a few thousand steps even
    // for levels in the quadrillions, so it stays instant while typing.
    var SAFE_LEVEL = 9e15; // above this, whole levels stop being exact in a double
    Leveling.levelsFromCopies = function (model, from, available, progress, maxLevel) {
        var usedProgress = from >= 1 ? Math.max(0, progress) : 0;
        var budget = available + usedProgress;
        var hasMax = isFinite(maxLevel) && maxLevel > from;
        var cap = hasMax ? maxLevel : SAFE_LEVEL;

        function chunkCost(L, end) {          // levels L..end-1, midpoint rule
            var mid = (L + end - 1) / 2;
            var v = model.eq.a * Math.pow(mid, model.eq.k) + model.eq.c;
            return Math.max(1, v) * (end - L);
        }

        var level = from, cum = 0;
        var unlock = from === 0 ? 1 : 0;
        var ok = true;
        if (from === 0) {                      // the first copy only unlocks the rune
            if (budget >= 1) { level = 1; cum = 1; } else ok = false;
        }

        if (ok) {
            var pos = Math.max(1, from);       // next level whose cost is added
            var ks = model.knownLevels, ki = 0, gapStart = null;
            while (pos < cap) {
                while (ki < ks.length && ks[ki] < pos) ki++;
                var c;
                if (model.known[pos] !== undefined) {           // a known cost
                    c = model.known[pos];
                    if (cum + c > budget) break;
                    cum += c; pos++; level = pos; gapStart = null;
                    continue;
                }
                if (!model.eq) break;                           // nothing to estimate with
                if (gapStart === null) gapStart = pos;
                if (pos - gapStart < 500) {                     // first 500 levels one by one
                    c = Leveling.costAt(model, pos).cost;
                    if (cum + c > budget) break;
                    cum += c; pos++; level = pos;
                    continue;
                }
                var gapEnd = ki < ks.length ? Math.min(ks[ki], cap) : cap;
                var step = Math.max(1, Math.floor(pos * 0.01));
                var end = Math.min(gapEnd, pos + step);
                c = chunkCost(pos, end);
                if (cum + c <= budget) { cum += c; pos = end; level = pos; continue; }
                // The copies run out inside this chunk: find how far into it.
                var lo = 0, hi = end - pos;                     // lo affordable, hi not
                while (hi - lo > 1) {
                    var mid = Math.floor((lo + hi) / 2);
                    if (cum + chunkCost(pos, pos + mid) <= budget) lo = mid; else hi = mid;
                }
                if (lo > 0) { cum += chunkCost(pos, pos + lo); level = pos + lo; }
                break;
            }
        }

        var atMax = hasMax && level >= maxLevel;
        if (atMax) level = maxLevel;
        var atLimit = !atMax && level >= SAFE_LEVEL;
        var gained = level > from;
        var spent = gained ? Math.max(0, cum - usedProgress) : 0;
        var bar = gained ? usedProgress + available - cum : usedProgress + available;
        if (from === 0 && level === 0) bar = available;        // not unlocked yet: nothing is banked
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
        if (res.estimatedLevels === 0 && !(res.knownErrorCopies > 0)) {
            return { level: "exact", relError: 0, low: total, high: total, reasons: ["every cost in this range is a known one"] };
        }
        var rel = total > 0 ? Math.min(1, res.errorCopies / total) : 0;
        var level = rel <= 0.03 ? "high" : rel <= 0.12 ? "medium" : "low";
        var reasons = [];
        if (res.estimatedLevels === 0) {
            reasons.push("every cost in this range is known, but written costs can be off by one in the last digit (12.5k means 12.4k to 12.6k)");
        } else {
            reasons.push(res.estimatedLevels + " of " + (res.levels - (res.unlock ? 1 : 0)) + " levels estimated from a fitted equation");
            reasons.push(model.knownCount === 3 ?
                "only 3 known costs (a 3-point fit can't be checked)" :
                model.knownCount + " known costs, fit off by up to " + Math.max(1, Math.round(model.fitError * 100)) + "% on them");
            if (res.extrapolatedLevels > 0) {
                reasons.push(res.extrapolatedLevels + " level" + (res.extrapolatedLevels === 1 ? "" : "s") + " past the last known level (L" + model.maxKnownLevel + ")");
            }
        }
        return {
            level: level, relError: rel,
            low: Math.max(0, total - res.errorCopies), high: total + res.errorCopies, reasons: reasons
        };
    };

    RS.Leveling = Leveling;
})();
