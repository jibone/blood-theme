<p align="center">
  <img src="assets/banner.png" alt="blood-theme — dark colorscheme for the Blood programming language" width="100%">
</p>

# blood-theme

> _Want to get blood on your hands? Whether you write [Blood](https://github.com/anomalyco/blood) with your bare hands or hand it off to your agents, it goes better with a matching theme. **blood-theme** brings the crimson-and-ink palette of [blood-lang.org](https://blood-lang.org) to Neovim, Ghostty, Rex, and Herdr — with more targets on the way._

> [!NOTE]
> **Unofficial.** This is a community-made colorscheme and is not affiliated with or endorsed by Anomaly the Blood project.

## What is Blood?

[Blood](https://github.com/anomalyco/blood) is _"a stupidly fast language for building anything"_ — a systems programming language that compiles to native code and WebAssembly. It features compile-time ownership checking, structured concurrency, incremental checks, and compile-time code generation with `@derive`.

- Repository: <https://github.com/anomalyco/blood>
- Website: <https://blood-lang.org>

## Theme

| Scheme      | Mood                             | Palette                                                                       |
| ----------- | -------------------------------- | ----------------------------------------------------------------------------- |
| **`blood`** | The default blood-lang.org sheet | Near-black ground `#0a0a0a`, signature red `#dc1f3a`, white, warm greys, sand |

## Screenshots

### Neovim

![Neovim with the blood colorscheme](assets/screenshots/nvim-blood.png)

### Ghostty

![Ghostty with the blood theme](assets/screenshots/ghostty-blood.png)

### Herdr

Default Herdr `main` layout with the `blood` theme:

![Herdr with the blood theme](assets/screenshots/herdr-blood.png)

Bloodletter, the experimental Herdr layout:

![Bloodletter Herdr layout](assets/screenshots/herdr-bloodletter.png)

> [!WARNING]
> **Experimental:** Herdr support and the Bloodletter layout are experimental
> and still being tweaked. Layouts, mods and screenshots may change.

## Install

### Manual install

Clone the repository first:

```sh
git clone https://github.com/jibone/blood-theme.git
```

Then install it for whichever targets you use.

#### Neovim (manual)

Requires Neovim 0.10+ and truecolor (the colorscheme enables `termguicolors`).

Add the cloned `nvim/` directory to Neovim's `runtimepath` in `init.lua`:

```lua
vim.opt.runtimepath:prepend("/path/to/blood-theme/nvim")
vim.cmd.colorscheme("blood")
```

Blood syntax highlighting (Tree-sitter queries) comes from Blood's own
`editors/nvim` package, not from this repository. See
[`nvim/README.md`](nvim/README.md) for more.

#### Ghostty

Copy the theme into Ghostty's themes directory:

```sh
mkdir -p ~/.config/ghostty/themes
cp /path/to/blood-theme/ghostty/blood ~/.config/ghostty/themes/
```

If `XDG_CONFIG_HOME` is set (common on Linux), use
`$XDG_CONFIG_HOME/ghostty/themes` instead.

Then pick the theme in `~/.config/ghostty/config`:

```ini
theme = blood
```

Check that Ghostty sees it:

```sh
ghostty +list-themes --plain | grep -E '^blood$'
```

See [`ghostty/README.md`](ghostty/README.md) for more.

#### Herdr

> [!WARNING]
> **Experimental:** Herdr support and the Bloodletter layout are experimental
> and still being tweaked.

The `blood` theme works with Herdr's shipped default layout (`main`). Copy the
theme into Herdr's config themes directory:

```sh
mkdir -p ~/.config/herdr-app/themes
cp /path/to/blood-theme/herdr/themes/blood.json ~/.config/herdr-app/themes/
```

Then select it:

```sh
herdr-app do app.theme --name blood
```

Or set `"theme": "blood"` in `~/.config/herdr-app/settings.json`. The default
Herdr layout (`main`) picks up the theme from there; the theme file appears in
Settings > Look automatically.

See [`herdr/README.md`](herdr/README.md) for more. For the experimental,
louder, animated Herdr layout built on the same palette, see
[`herdr/bloodletter/`](herdr/bloodletter/README.md).

#### Rex

Rex imports Ghostty themes directly, so the same
`/path/to/blood-theme/ghostty/blood` file works in Rex too.
`client.theme.import` selects the theme as soon as it imports it:

```sh
rex -C <client> do client.theme.import path="/path/to/blood-theme/ghostty/blood"
```

Use a Rex client label or ID for `<client>` (`rex client ls` lists them). Switch
later with:

```sh
rex -C <client> do client.theme.change name=blood
```

…or from the command palette. Rex copies the imported theme into its own store,
so re-import after moving the repository or regenerating `ghostty/blood`.

### Neovim with lazy.nvim

If you use [lazy.nvim](https://github.com/folke/lazy.nvim), add this to your
plugin spec instead of editing `runtimepath` by hand:

```lua
{
  dir = "/path/to/blood-theme/nvim",
  name = "blood-theme",
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme("blood")
  end,
}
```

### Using an AI agent

You can point your agent at this repo and ask it to install the theme. Paste
something like this:

> Install the `blood` theme from <https://github.com/jibone/blood-theme> for my
> setup. Read `README.md` and `AGENTS.md` first, inspect my existing
> configuration, then:
>
> - add `nvim/` to Neovim's `runtimepath` and set `colorscheme blood`
> - copy `ghostty/blood` into my Ghostty themes directory and set `theme = blood`
> - copy `herdr/themes/blood.json` into `~/.config/herdr-app/themes/` and set Herdr's theme to `blood`
> - import `ghostty/blood` in Rex if I use Rex
>
> Preserve unrelated settings and ask before editing anything ambiguous.

Agents can follow the install steps above; [`AGENTS.md`](AGENTS.md) has exact
paths, target details, and generator notes.

## How it works

Everything is generated from one canonical palette:

- [`palette.blood`](palette.blood) — semantic color roles for the theme
- [`gen.blood`](gen.blood) — generator that reads the palette and writes each target
- [`gen_tests.blood`](gen_tests.blood) — drift tests ensuring generated files match the generator

Generated files (edit the palette or generator instead):

- `nvim/colors/blood.lua`
- `ghostty/blood`
- `herdr/themes/blood.json`
- `herdr/bloodletter/themes/bloodletter.json`

Useful commands:

```sh
blood run    # regenerate all theme files
blood test   # verify generated output matches the generator
blood check
blood lint
```

## Changelog

See [`CHANGELOG.md`](CHANGELOG.md) for release history.

## License

[The Unlicense](LICENSE) — public domain. Do whatever you want.

## Repository layout

```text
palette.blood          canonical palette
gen.blood              theme generator (Neovim, Ghostty, Herdr)
gen_tests.blood        drift tests
nvim/                  generated Neovim colorscheme + README
ghostty/               generated Ghostty theme + README
herdr/                 generated Herdr themes + README
herdr/bloodletter/     Bloodletter layout package, mods, art and tools
assets/                banner and screenshots
```
