# Kuiper-Darkstar Racing website — instructions for AI tools

Read `AGENTS.md` in the repo root for the full rules. The short version:

## Main rule

When the user gives result data for a series (round name, drivers, positions, points, sprints, DNFs), update the **Latest Result** panel **and** the **Overall Results** seed of that series at the same time. Use the AFO format. Do not stop after Latest Result.

## Files

- Edit `public/index.html` only.
- Then copy it over the spare: `cp public/index.html public/maintenance.html`.
- Do not edit `_archive/index.html`.

## Latest Result

```html
<p class="sec-note">Round 4 &ndash; Jeddah</p>
<h3>Sprint 1</h3>
<div class="table-scroll">
  <table>
    <thead><tr><th>Driver</th><th>Result</th><th class="n">Points</th></tr></thead>
    <tbody>
      <tr><td class="who">Jacob Formy</td><td><span class="res">P16</span></td><td class="n">0</td></tr>
      <tr><td class="who">Jacob Ordonez</td><td><span class="res dnf">DNF</span></td><td class="n">&ndash;</td></tr>
    </tbody>
  </table>
</div>
```

## Overall Results

The panel is `<div data-seasons data-seed="seasons-seed"></div>`. The seed is a JSON script near the end of the page, after `</footer>`:

```html
<script type="application/json" id="seasons-seed">{"5": {"position": "7th", "status": "Current position · 22 pts", "rounds": [{"name": "Jeddah", "results": [{"group": "Sprint 2", "driver": "Jacob Ordonez", "result": "P7", "points": "3"}]}]}}</script>
```

- Season keys are strings. Each season has `position`, `status` and `rounds`.
- A season can carry an optional `label`, e.g. `"AFRONXT"`. The button shows `Season N` when it is missing.
- A season can carry an optional `note`. It replaces the empty round-by-round text when the season has no rounds.
- Each round has `name`, an optional `round` (the real round number; the page uses the place in the list when it is missing), an optional `points`, and `results`. A round with no results keeps `"results": []`.
- Each result has `driver`, `result` (`"P7"`, `"DNF"`), `points` (`"3"`, `null` for none) and an optional `group` (`"Sprint 1"`).
- Copy the data from Latest Result. Never invent a position, a point score or a DNF.
- Valid JSON on one line. No comments, no trailing commas.
- A series with a bare `<div data-seasons></div>` needs a unique `data-seed` id and a matching script id before it can show results.

## Finish

Copy the page over the spare, check the series tab and the Overall Results panel in a browser, and push only when the user asks.
