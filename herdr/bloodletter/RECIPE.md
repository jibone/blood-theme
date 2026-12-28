# Bloodletter

A black-and-crimson Herdr layout: a 292 px sidebar with a stamped BLOOD LETTER
hero, animated ink strip, ink plates with braille ECG traces, red-duotone agent
portrait cards, a red-stamped tab bar, a drop-marked pane header and a pulsing
status strip. Follows the ink-and-stamp look of blood-lang.org.

![Bloodletter](preview.png)

## What you see

Left to right.

**Sidebar**, 292 px, `chrome` `#090909`, no title bar, not resizable (44 px
minimum, 520 maximum).

- **Hero brand strip**, 104 px, `bloodletter-chrome`, runs of grain over the
  dark chrome. Drop emblem `#dc1f3a`, `BLOOD` in Impact 34 px `#ffffff`, a red
  `LETTER` stamp, search and sidebar buttons, an `EXTREME` (or `QUIET`) stamp
  beside `PRE-ALPHA · INK SHEET`, and two rows of red braille ink along the
  bottom. Window drags by it; traffic lights sit at 12,16.
- **SPACES**, 33 px header: red `SPACES` stamp at 14 px from the left, 26 px red
  `+` at the right.
- **AGENTS**, 41 px header: red `AGENTS` stamp, 24 px red sort icon on the
  right.
- The two lists share the height equally, each at least 100 px.
- **Footer**, 64 px: Settings (with a pulsing red update dot when one is ready)
  and Add machine rows.
- A 1 px deep-blood divider separates sidebar and work area.

Space rows are 30 px (28 px nested under a repo), 8 px padding, 2 px corners,
plates with `surface` `#141414` and `border` `#4b1a26`; active plate has a 3 px
`#ff4258` left bar, matching border and `selected` `#4b1a26` fill; hover is
`hover` `#33161b`. Before the uppercase stencil name is a 10 px drop; after it
the unusual git tail (`repo · branch`, `↑n` green, `↓n` red). Under the name,
one row per agent session: 13 px harness icon + three-line braille trace in
JetBrains Mono 9 px on an 11 px line: flat dim idle, steady bright-red working
wave, erratic blocked/done wave, scanning at 45–60 ms. A blocked plate gets a
pulsing 5 px red dot.

Agent cards: 64 px red-duotone portrait tile, black `surface`, 2 px corners,
deep-blood border; focused card gets a `#ff4258` border and 3 px left bar;
blocked card a `#ff4057` border. Title row: `Harness · Space`, machine, elapsed
time or pin on hover, status. Working: red spinner 900 ms; blocked: pulsing
`NEEDS YOU` stamp; done: white dot; idle: dim ring; sub-agents nest as 26 px
tree rows with elbows. Cards without a portrait fall back to a 32 px icon tile.

**Work area**, `canvas` `#0a0a0a`, 10 px padding and gap.

- **Tabs**, 44 px, `bloodletter-tabs`: 30 px pills, 2 px corners; active tab is
  a red stamp (`accent` `#dc1f3a` background, `accent_foreground` `#090909` text),
  inactive are `surface` `#141414` with deep-blood border; hover `solid`
  `#ff4258`; red prepended `+`; `FILES`, `CHANGES`, `JOT` stamp toggles.
- **Main pane**: `background` `#090909`, 1 px deep-blood border, 2 px
  `#ff4258` focus line, 2 px corners, 8 px gap, 32 px `bloodletter-pane` header
  (drop mark, program icon, uppercase name, folder · branch, status, hover
  split/zoom/close).
- **Files/Changes panel**, 340 px (280–900), hidden, shipped `files`/`changes`
  bare in a stack. **Jot**, 420 px (260–900), hidden, installed `jot` mod.
- **Status strip**, 30 px: `bloodletter-status` with drop, three animated ink
  bars, machine, branch, agent count, red `n NEEDS YOU` stamp, command hint;
  installed `usage-limits` at weight 2.2 on the right.

**Theme** `bloodletter` (generated from `palette.blood`): terminal background
`#090909`, foreground `#ffffff`, selection `#dc1f3a`, cursor `#ff4258`, the
blood ANSI 16; UI background `#090909`, canvas `#0a0a0a`, chrome `#090909`,
surface and popover `#141414`, raised `#1c1c1c`, hover `#33161b`, selected and
border `#4b1a26`, input `#dc1f3a`, foreground `#ffffff`, muted `#a2a2a2`, dim
`#686868`, accent `#dc1f3a`, accent foreground `#090909`, solid and working
`#ff4258`, blocked `#ff4057`, done `#ffffff`, idle `#898989`, unknown `#686868`.

## How it behaves

- `cmd-ctrl-g` in layout `bloodletter` runs `bloodletter-agents.toggle-extreme`,
  flipping shared `bloodletter.extreme` (persisted in localStorage
  `bloodletter.extreme`). **Extreme** is default: ink strip and pulses move,
  traces animate, spinners spin. **Quiet**: all decorative motion stops, traces
  flatten, ink strip and pulse bars hold a single frame, grain dims.
- The hero `EXTREME`/`QUIET` stamp calls the same command; Settings has the same
  actions as the default footer; sidebar/search toggle the sidebar and picker.
- Space and agent interactions mirror Cybrpnk: click selects/focuses,
  right-click opens the shipped menu or sort popup, drag reorders spaces, hover
  reveals pins, fold chevrons hide sub-agents, arrows scroll the active space
  into view, worktrees nest under their checkout, narrow sidebars become rails.
- Tabs: click selects, double-click renames, drag moves, right-click opens the
  menu; `FILES`/`CHANGES` open the right stack, `JOT` toggles the jot block.
- Pane header hover shows split/zoom/close; click focuses. Status strip's
  command hint opens the palette.

## Built from

- `layouts/bloodletter.json` — root row, theme `bloodletter`, titlebar none,
  traffic lights 12,16, canvas background, terminal padding 14,12, divider
  1/border. Sidebar column 292 px: `brand` (`bloodletter-chrome`, 104 px,
  window_drag), `sidebar-lists` (spaces and agents, weights 1, min 100),
  `sidebar-footer` (`bloodletter-chrome` props footer, 64 px). Work column:
  `tabs` (`bloodletter-tabs`, 44 px, window_drag), `work-body` (padding 10, gap
  10, canvas) with `main` (tab active; pane gap 8, radius 2, background
  background, border 1/border, focus 2/solid, veil 0.18, lone, header
  `bloodletter-pane` 32 px top reveal always program_background), `panel`
  hidden 340 px stack files/changes (shipped, bare) and `jot` hidden 420 px;
  `status-row` 30 px with `bloodletter-status` and `usage-limits`.
- `themes/bloodletter.json` — `render_herdr_bloodletter(blood())` in `gen.blood`,
  using palette roles including the new `blood_deep` (`#4b1a26`) and
  `blood_glow` (`#ff4258`).
- Mods: `bloodletter-chrome` (hero/footer, braille ink plot with `.frames()`,
  grain PNG, pulse with `.loop("opacity")`); `bloodletter-spaces` (adapted from
  Cybrpnk spaces; `spaces`, `machines`, `panes`, `agents`, `exec`, `hc`,
  `watchFolder`, `layout`; git reads; space.move/select/new); `bloodletter-agents`
  (adapted from Cybrpnk agents; portraits, `terminal.peek`/`pin`, sort popup,
  `toggle-extreme`, `pane.focus`); `bloodletter-tabs` (from shipped tabs; read
  `panes`, `layout`, `window`, `settings`); `bloodletter-pane` (from shipped
  pane header with branch); `bloodletter-status` (from workspace-status, pulse
  bars via `.loop("height")`).
- Art: `tools/gen_portraits.blood` (Blood `pkg/image`; red-duotone ramp from
  `#090909` → `#4b1a26` → `#dc1f3a` → `#ff4258` → `#ffffff`), source art in
  `art/portraits/`, generated `mods/bloodletter-agents/portraits/*.png` and
  `mods/bloodletter-chrome/grain.png` (1024×320 deterministic grain).
- `scripts/sync.sh` copies layout, theme, preview and mods into
  `${HERDR_APP_HOME:-~/.config/herdr-app}`.
- Shipped `files`, `changes`, `pane` icons, `workspace-chrome` icons; installed
  `jot` and `usage-limits`.

## Watch out

- JSON themes cannot carry the generated-by header; Herdr rejects unknown keys.
  The header note lives here and in `herdr/README.md`.
- The hero grain PNG is wider than the 292 × 104 hero and scaled by fit inside
  `overflow_hidden`; it does not spill.
- `bloodletter-spaces`/`bloodletter-agents` keep their own shared keys
  (`bloodletter.extreme`, `bloodletter.sort`, `bloodletter.sidebar.width`) so
  Cybrpnk and the shipped sidebar keep their own state. `space.colors` is still
  shared with the picker.
- Traces rely on JetBrains Mono at 9 px / 11 px for braille pitch.
- BLOOD wordmark uses macOS Impact; on a system without Impact GPUI falls back to
  its default font (the text still reads BLOOD).
- Portrait generation needs `clang`/native build for the `pkg/image` dependency;
  `package.lock` pins it to the toolchain's Blood release.
- `jot` and `usage-limits` must be installed for those blocks to draw; without
  them Herdr reports missing mods (the rest of the layout still works).

## Done when

- `herdr-app check` passes for all six `bloodletter-*` mods.
- `blood run` at repo root and `blood test` pass; `blood test` in `tools` passes.
- Syncing and switching to `bloodletter` shows the hero, stamps, plates, traces,
  red-duotone portraits, red tabs, pane header and status strip with
  `herdr-app status` reporting `errors: []`.
- `cmd-ctrl-g` and the hero stamp flip EXTREME/QUIET; Quiet flattens traces,
  freezes ink and stops pulses; switching back to `main` leaves `main`, `cybrpnk`
  and `senja` untouched.
