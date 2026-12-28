# blood-theme

Editor and terminal color schemes for Blood, based on the palette of https://blood-lang.org.
Self-contained: the palette lives here; no sibling `blood` checkout is needed.

## Schemes

- **blood** (default): the site's dark sheet. Ground `#0a0a0a` / `#090909`,
  signature red `#dc1f3a`, white, greys `#e4e4e4` `#a2a2a2` `#898989`, line `#505050`.
- **hemo** (Midnight Cotton-Candy): the site's kawaii mode. Plum ground `#1d1730`
  (gradient `#141126` -> `#1e1838` -> `#45294b` -> `#8a5678`), cream `#fff3ec`,
  blush `#f1d5e3`, mute `#c5b0ce`, pink `#ff93ae` / `#ff8fb1`, peach `#ffc9a8`,
  gold `#ffe6a3`, mint `#9ff0d0`, lavender `#cdb8ff`, sky `#a8e0ff`, cocoa `#2a1626`.

## Source of truth

- `palette.blood` holds semantic roles per scheme (ground, surface, ink, muted,
  accent, red, ...). Never put per-target hex tables there or anywhere else.
- `gen.blood` reads the palette and writes each target theme:
  `ghostty/`, `alacritty/`, `nvim/colors/`, and later `zed/`, `vscode/`.
- Generated files are committed and start with a generated-by header.
  Edit the palette or generator, never a generated file.
- A target that needs a color the palette lacks (e.g. ANSI 16) gets a new named
  role in `palette.blood` first.
- New target = new branch in the generator + a drift check.

## Working on it

- `blood run` regenerates all theme files (the package entry is `blood_theme.main`
  in `gen.blood`; `blood run gen.blood` loads only that file and fails).
- `blood test` runs drift tests (generated output must match the generator).
- `blood check` and `blood lint` before finishing.
- To see a theme: Neovim `:colorscheme blood` from `nvim/` (`nvim/README.md` has
  the setup); Ghostty copies `ghostty/blood` or `ghostty/hemo` into its themes
  directory and Rex imports those same files (`ghostty/README.md`); Alacritty
  points at the repo file.
