# Kuiper-Darkstar Racing — instructions for AI sessions

This repo is the Kuiper-Darkstar Racing website. It is static HTML, no build step.

## Where the files are

- `public/index.html` — the live page. Make every edit here.
- `public/maintenance.html` — a spare copy of the page. After every edit, copy the page over it: `cp public/index.html public/maintenance.html`.
- `public/wip.html` — the "updates in the wind tunnel" screen. Do not delete it. It is always online at `/wip.html`.
- `_archive/index.html` — an old copy. Do not edit it.
- `.github/workflows/pages.yml` — publishes `public/` to GitHub Pages on a push to `main`.

There are three live addresses, from two Freebuff sites and GitHub Pages:

- https://darkstarspace.github.io/kdr-site/ — updates by itself on a push to `main`.
- https://kdr.freebuff.site — the test site. It updates only when you deploy this folder to the Freebuff site `kdr`. A push does not change it.
- https://www.kdr.dvidpi.net — the custom domain of the second Freebuff site, `Kuiper-Darkstar Racing`. It updates on a deploy to that site.

After a change to `public/`, do all three: push, and deploy the folder to both Freebuff sites.

## The main rule: result data goes in two places

Each series view (AFO, ARROW, AFRO, PTCC, WTCS, GTAC, IRO, RRA, Special Events) has three sub-panels: **Latest Result**, **Overall Results** and **Blog**.

When the user gives result data for a series (round name, drivers, finishing positions, points, sprints, DNFs), update **both** panels in one go:

1. the **Latest Result** panel of that series, and
2. the **Overall Results** seed of that series, in the same shape that AFO uses.

Do not stop after Latest Result. A result that is only in one panel is an unfinished job.

## 1. Latest Result panel

Round line in `<p class="sec-note">`. Each race or sprint needs its own `<h3>` and table.

```html
<section class="panel" data-sub-panel="result" id="afo-result">
  <h2>Latest Result</h2>
  <p class="sec-note">Round 4 &ndash; Jeddah</p>
  <h3>Sprint 1</h3>
  <div class="table-scroll">
    <table>
      <thead><tr><th>Driver</th><th>Result</th><th class="n">Points</th></tr></thead>
      <tbody>
        <tr><td class="who">Jacob Formy</td><td><span class="res">P16</span></td><td class="n">0</td></tr>
        <tr><td class="who">Jacob Ordonez</td><td><span class="res">P17</span></td><td class="n">0</td></tr>
      </tbody>
    </table>
  </div>
</section>
```

Rules for this panel:

- `td.who` holds the driver name.
- The result goes in `<span class="res">`. A DNF gets the class `dnf`: `<span class="res dnf">DNF</span>`.
- Points go in `td.n`. If the data has no points, write `0` only when the user says so; otherwise leave the cell empty or use `&ndash;`.
- Remove the `<div class="empty">…</div>` placeholder when the panel gets its first data.

## 2. Overall Results seed for the same series

The Overall Results panel is a mount point with a seed id:

```html
<div data-seasons data-seed="seasons-seed"></div>
```

The seed is a JSON block near the end of the page, after `</footer>`, before the main `<script>`:

```html
<script type="application/json" id="seasons-seed">{"2": {"position": "9th", "status": "Final position", "rounds": []}, "5": {"position": "7th", "status": "Current position · 22 pts", "rounds": [{"name": "Jeddah", "results": [{"group": "Sprint 1", "driver": "Jacob Formy", "result": "P16", "points": null}]}]}}</script>
```

### Seed shape

| Field | Type | Meaning |
| --- | --- | --- |
| season key | string, e.g. `"5"` | Season number. AFO starts at Season 2. |
| `label` | string, optional | Name on the season button, e.g. `"AFRONXT"`. The default is `Season N`. |
| `note` | string, optional | Text shown in place of the rounds when a season has none, e.g. `"Results will be updated when provided by league management"`. |
| `position` | string | Championship position, e.g. `"7th"`. Omit it when there is none. |
| `status` | string | Text next to the position, e.g. `"Final position"` or `"Current position · 22 pts"`. |
| `rounds` | array | Every round of the season, in order. |
| `rounds[].name` | string | Round name, e.g. `"Jeddah"`, `"Spa"`. |
| `rounds[].round` | number, optional | Real round number, e.g. `4`. The page uses the place in the list when this is missing. |
| `rounds[].points` | string, optional | Points scored at that round, e.g. `"6.5"`. Omit it when not known. |
| `rounds[].results` | array | Result rows. Use `[]` when the round has no results yet. |
| `results[].driver` | string | Driver name. |
| `results[].result` | string | Badge text: `"P7"`, `"P1"`, `"DNF"`. |
| `results[].points` | string or null | `"6"`, `"0.5"`, or `null` when no points. `null` shows a dash. |
| `results[].group` | string, optional | Session name for sprint weekends, e.g. `"Sprint 1"`. |

Rules for the seed:

- Keep all rounds of the season in the list, even the ones that have not run. A future round keeps `"results": []`, the same way AFO Season 5 keeps Sepang to Spa empty.
- Use the same numbers as the Latest Result panel. Never add a position, a driver, a point score or a DNF that the user did not give.
- Use `round` when the event is not the first round of the season. RRA's Rally Aluksne is `"round": 4`.
- Put the rows of one sprint group together. The page prints a group header row when the group name changes.
- Round tabs render as `R4 Jeddah`, and the round heading as `Round 4 · Jeddah`. The page opens the last round that has results.
- The seed must be valid JSON on one line inside the script tag. No comments, no trailing commas.
- Escape special characters as JSON: `\u00b7` for `·`, `\u00e9` for `é`, and so on. Plain ASCII text is safest.
- The page shows `Season 1` first, because it renders the first key in the JSON. Keep the keys in season order, like AFO does.

### Attaching a seed to a series that has none

Some series still have a bare `<div data-seasons></div>`. To give one its own results:

1. Give the div a unique seed id: `<div data-seasons data-seed="afro-seasons"></div>`.
2. Add a script with the same id after `</footer>`: `<script type="application/json" id="afro-seasons">{…}</script>`.
3. Keep the ids unique. AFO uses `seasons-seed`.

## Worked example

User message: "Round 5 – Silverstone. Sprint 1: Formy P4, 5 points. Ordonez P9, 1 point. Sprint 2: Ordonez P6, 4 points. Formy DNF."

Latest Result panel gets the round line `Round 5 &ndash; Silverstone`, two `<h3>` blocks and two tables.

Season 5 of the seed gets a new round:

```json
{
  "name": "Silverstone",
  "points": "10",
  "results": [
    {"group": "Sprint 1", "driver": "Jacob Formy", "result": "P4", "points": "5"},
    {"group": "Sprint 1", "driver": "Jacob Ordonez", "result": "P9", "points": "1"},
    {"group": "Sprint 2", "driver": "Jacob Ordonez", "result": "P6", "points": "4"},
    {"group": "Sprint 2", "driver": "Jacob Formy", "result": "DNF", "points": null}
  ]
}
```

Write the round `points` only from the data: add the round scores the user gives. Do not change the season `position` or `status` unless the user gives the new standings.

## Checks before you finish

1. `cp public/index.html public/maintenance.html` and confirm the two files are the same.
2. Open `public/index.html` in a browser. Click the series tab, then **Overall Results**. Check the season button, the round tab and the table.
3. Check that the page still works: the nav, the dark mode switch and the other series tabs.
4. Commit and push only when the user asks. The live site changes only after a push to `main`.
