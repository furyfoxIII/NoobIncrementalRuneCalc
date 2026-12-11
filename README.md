# Rune Simulator

Made by furyfoxIII.

A browser calculator for a rune-opening incremental game. Enter your Bulk, Speed and Luck and it works out how long it takes (and what it costs) to get X copies of a rune, how long it takes to reach a level, and how long your Prism income lasts. No server, no build step.

## Running it

Open `index.html` in a browser. Nothing is fetched at runtime. Or serve the folder:

```
python3 -m http.server 8000
```

Your settings (Bulk/Speed/Luck per track, Prism settings, Leveling inputs, active tab) are saved in `localStorage`. If storage is blocked the app still works, it just won't remember anything.

## Using it

### Rune section

Pick a Realm and an Opening Rune in the sidebar, then enter your stats:

| Field | Meaning |
| --- | --- |
| Bulk | Runes opened per opening action |
| Speed | Seconds per opening action (minimum 0.001) |
| Luck | Divides the odds of luck-affected drops, down to each drop's cap |

Runes opened per second is `Bulk / Speed`. Normal runes, each event track (Football, Halloween, Thanksgiving, ...) and the Prism runes each keep their own Bulk / Speed / Luck, and the labels show which track you're editing.

**Opening tab**

- Estimate: choose a target rune and how many copies you want. The Rune Info panel shows the odds used (and the raw odds when the shared roll lowers them), expected opens, time, cost, a lucky / median / unlucky bracket (P1, P50, P99), and what else you can expect to collect along the way. Clones are guaranteed, so each success gives 2 copies: 5 copies take 3 successes and you end up with 6.
- Drop Table & Effective Odds: every drop with its current odds and the average time to get one copy.

**Leveling tab**

Choose the Realm and Opening Rune in the sidebar, pick a Target Rune, then a From and To level. You get the copies needed, plus the time and cost to open them with your sidebar stats. Current Progress subtracts copies you already have in the bar. From Level `0` means "not unlocked yet" and adds the 1 unlock copy.

The level rules for each drop are in `js/data/gameLevels.js` (`levelScale`, `startAt`, `maxLevel`, from the game's data export). Total copies to reach level N, clones included:

```
startAt <= 1:          ceil(N ^ (1 / levelScale))
startAt  > 1, N >= 3:  ceil((N - 1) ^ (1 / levelScale) * startAt)
```

A To Level above the max is refused, and drops missing from the game data are left out of the dropdown.

The Time to Level toggle works the other way: give a start level and a timeframe (e.g. `2h50min`) and it shows the level you reach. It uses expected (average) copies, not a guaranteed roll.

### Prism section

- Prism Settings: Prism gained per cycle, cycle length, capsule bulk (max 20), Prism cost per capsule, and the Minion Master gamepass (0.9 s per batch instead of 1 s).
- Prism Over Time: timeframe to Prism earned, or target Prism to time needed.
- Capsule Opening Time: given a stockpile, how long (and how many capsules) until you run out, or "never" if income covers the cost.

Timeframes accept things like `2h50min`, `3d 10h`, `1day 1hour`.

### Number formats

Inputs accept plain numbers, commas, scientific notation (`1.5e45`, `e9999`) and game suffixes (`K, M, B, T, Qd, Qn, Sx, Sp, Oc, No, De, UDe, ...` up to `Sg`; `qg`/`Qg` and `sg`/`Sg` are case-sensitive). Numbers are stored as mantissa + exponent, so values far past 1e308 work. Output switches to `eXXX` notation from 1e100. Formatting truncates instead of rounding, so `114.99` with 3 digits shows as `114`.

## How the numbers are computed

Everything is closed-form maths with no simulation, which is why "100 copies of a 1-in-1e60 rune" answers instantly. The code is in `js/engine/` and is pure: numbers in, numbers out.

### 1. Odds and the shared roll

Each drop has a base odds denominator and a type.

- Basic drops: denominator = `baseChance / Luck`, never lower than the drop's cap. The cap follows the game's rule, `max(10, baseChance ^ 0.1)` (so Luck never gives better than 1 in 10), and never exceeds the base odds. The `cap` field in `runes.js` is only a fallback for drops missing from `gameLevels.js`.
- Some Basic drops are flagged by the game as luck-immune (the Cosmic Prism drops, some event drops) and keep their base odds.
- Noobinial drops ignore Luck and have no cap.

Every open is one roll shared by the whole drop table. Luck pushes Basic drops toward their caps, and once the raw chances add up to more than 100% the fixed-odds Noobinials lose out. The developers describe this: in Realm 3 and below, Luck 1 gives about 1.5x more Noobinials than very high Luck. Realm 4 and above no longer have the effect. The model scales the table back to 100% only when it exceeds it:

```
chance = raw chance / max(1, sum of the raw chances of the pooled drops)
```

A table that adds up to 1 or less keeps its published odds. This reproduces the developers' note (Luck 1 gives 1.52x the Noobinials of very high Luck on Basic, 1.51x on Super). They gave the size and scope of the effect but not the formula, so the formula is a model fitted to their description.

### 2. Pity

Only Noobinial drops have pity. After `PITY_MULTIPLIER x` (default 2) their effective denominator in misses in a row, the next open is guaranteed, and the counter resets on success. With `p` the per-open chance and `M` the pity threshold, opens per copy are a capped geometric variable:

```
E[T] = (1 - (1-p)^M) / p        (about 0.865 / p for rare drops, since M p = 2)
```

It's computed with `exp(M * log1p(-p))` to stay stable when `p` is 1e-60.

**Bulk caps pity.** Pity can fire at most once per opening action. The formula above is exact for single opens and while `bulk <= M`. With a bulk far above `M`, the uncapped formula would give thousands of forced drops per action, so the app caps it at one. Uncapped, an action would give `lambda = bulk * extra_per_open / (1 - p)` forced drops; spread over `n = max(1, bulk / M)` slots, the chance of at least one is `1 - (1 - lambda/n)^n`, and the success rate per open becomes:

```
r = p + (1 - p) * P(forced) / bulk
```

That rate is turned into an effective pity multiplier `m_eff` (`1/r = (1 - e^-m_eff) / p`, see `Pity.effectiveMultiplier` in `js/engine/pity.js`) so the mean, variance and percentile code is reused as is. At huge bulk, pity effectively switches off and Noobinial counts drop by 1 - e^-2, about 13.5%. Both ends are exact; in between it's an approximation that matched a simulation of the capped process to within about 1%. How the real game handles pity inside a bulk action isn't documented, so this models the "one forced drop per action" rule.

### 3. Copies, clones, time and cost

- Every success also drops a clone, so each success gives 2 copies (`COPIES_PER_SUCCESS` in `js/config.js`). Event runes have no clones (`clones: false` in `js/data/runes.js`): 1 copy per success. X copies need `ceil(X / 2)` successes, so 1 copy needs 1 success (you end up with 2) and 5 copies need 3 (you end up with 6).
- Time = opens / (Bulk / Speed).
- Cost = opens x cost per rune. It isn't rounded up to whole bulk batches, because currency buys individual opens and Bulk only sets throughput.

### 4. Variance and percentiles (P1 / P50 / P99)

The total for X copies is the sum of S = `ceil(X / 2)` independent capped-geometric cycles, one per success (S = X on event runes). Percentiles use the most exact method available:

| Situation | Method |
| --- | --- |
| Exactly 1 success | Exact quantile: `min(M, ceil(ln(1-u) / ln(1-p)))` |
| 2+ successes, rare odds (chance <= 1%), up to 40 successes (pity) / 100 (no pity) | Exact in the continuous limit: Erlang with no pity; with pity, inclusion-exclusion over how many cycles hit the cap (see `js/engine/variance.js`) |
| Everything else | Moment-matched Gamma with the Wilson-Hilferty quantile |

Percentiles are clamped to `[S, S x M]`. Because clones are guaranteed, the number of successes is exact and adds no variance of its own.

Checked against simulation (200,000 runs per case): at 1-in-1000 odds the exact path is within about 1% for 2-100 successes, and the Gamma fallback is within about 1.5%. At common odds (1-in-100) the continuous limit shows a trial or two of rounding on very small totals.

### 5. Prism

Income per second = `perCycle / cycleSeconds`. Capsules per second = `bulk / interval` (1 s, or 0.9 s with Minion Master; bulk clamped to 1-20). If spending exceeds income, the stockpile lasts `stockpile / (spend - income)`, rounded up to a whole interval since opening happens in whole batches.

## Assumptions and limitations

- The shared-roll formula is a fit to the developers' description, not something they spelled out. They also say Realm 4+ no longer has the effect, but the Underwater rune's `Bubbles` drop still has a cap of 10, which the model starts scaling at Luck around 1e9 (about 12% at extreme Luck). Worth checking that cap.
- `COPIES_PER_SUCCESS`, `PITY_MULTIPLIER` and every number in `js/data/runes.js` are taken as given. The calculator is only as accurate as that data.
- Estimates are statistical: "expected" and the percentiles describe many hypothetical runs, not your next one.
- Speed below 0.001 s is clamped to 0.001 s (`MIN_SPEED_SECONDS`, used by both the input and the engine).

## Updating the data

Game data lives in `js/data/runes.js`: realms, opening runes and their drops, ordered common to rare.

```js
{
    name: "Basic",
    cost: { currency: "Fire", amount: "41.4" },
    drops: [
        { name: "Rookie",  baseChance: "1.25", type: "Basic",     cap: "1.25" },
        { name: "Example", baseChance: "5Sx",  type: "Noobinial" }
    ]
}
```

`baseChance` and `cap` are odds denominators in the game-number format, and `cap` can be left out. A rune in the realm named `Events` gets its own Bulk/Speed/Luck track automatically (named after the rune, or after an optional `track:` field; runes sharing a `track:` share stats). Rune name colors are in `js/data/runeColors.js`.

If the game changes base chances or adds runes, send the new values to `furyfoxiii` on Discord.

## Project layout

```
index.html            page structure
css/                  theme tokens + styles
fonts/                bundled web fonts
lib/bignumber.min.js  mantissa/exponent big-number class
js/config.js          constants (pity multiplier, copies per success, defaults)
js/data/              rune database, name colors, level rules and luck flags
js/engine/            maths: luck, pity, clones, variance, estimate, prism, leveling, time, numbers
js/state/appState.js  app state + localStorage persistence
js/ui/                one module per panel
```

## License

MIT, see [LICENSE](LICENSE). Copyright (c) 2026 furyfoxIII.

`lib/bignumber.min.js` is a small in-house implementation covered by the same license. The bundled fonts (Inter, JetBrains Mono, Space Grotesk) are under the SIL Open Font License 1.1 and keep their own licenses.
