// Bloodletter's hero brand strip and footer: drop emblem, BLOOD + LETTER
// wordmark, ink grain, an animated braille ink strip, and the sidebar and
// window controls. In Quiet mode (shared "bloodletter.extreme" false) the ink
// strip freezes and the grain dims.

import { View, div, svg, image } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { theme, run, props, window, shared, setShared, updates, layout } from "herdr";

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

const narrow = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;
const extreme = () => shared("bloodletter.extreme") !== false;

function toggleSidebar() {
  const cur = find(layout(), "sidebar")?.size?.px ?? 0;
  if (narrow()) run("layout.resize", { id: "sidebar", px: shared("bloodletter.sidebar.width") ?? 292 });
  else {
    setShared("bloodletter.sidebar.width", cur);
    run("layout.resize", { id: "sidebar", px: window()?.platform === "macos" ? 76 : 44 });
  }
}

// Braille ink field: two rows of cells, animated natively with .frames().
const TRACE_FONT = "JetBrains Mono";
const TRACE_SIZE = 9;
const TRACE_LINE = 11;
const ROWS = 2;
const COLS = 112;
const FRAMES = 24;
const DOT = [[0x01, 0x08], [0x02, 0x10], [0x04, 0x20], [0x40, 0x80]];

function plot(frames, y) {
  const high = ROWS * 4, wide = COLS * 2, mid = (high - 1) / 2;
  const out = Array.from({ length: ROWS }, () => []);
  for (let f = 0; f < frames; f++) {
    const bits = Array.from({ length: ROWS }, () => new Array(COLS).fill(0));
    let last = null;
    for (let x = 0; x < wide; x++) {
      const at = Math.max(0, Math.min(high - 1, Math.round(mid - y(x, f))));
      const from = last === null ? at : at > last ? last + 1 : at < last ? last - 1 : at;
      for (let r = Math.min(from, at); r <= Math.max(from, at); r++) bits[r >> 2][x >> 1] |= DOT[r & 3][x & 1];
      last = at;
    }
    bits.forEach((row, r) => out[r].push(row.map((b) => String.fromCharCode(0x2800 + b)).join("")));
  }
  return out;
}

const TAU = Math.PI * 2;
const INK = plot(FRAMES, (x, f) =>
  3.1 * Math.sin(TAU * (x / 24 - f / FRAMES)) * (0.62 + 0.38 * Math.sin(TAU * (x / 53 + f / FRAMES)))
  + 1.5 * Math.sin(TAU * (x / 9 + (2 * f) / FRAMES)));

export default class Chrome extends View {
  button(t, id, icon, action) {
    return div().id(id).size(26).flex_none().flex().items_center().justify_center().rounded(2)
      .text_color(t.muted).hover(s => s.bg(t.hover).text_color(t.foreground))
      .on_mouse_down("left", (_e, cx) => cx.stop_propagation())
      .on_click(action).child(svg(icon).size(15));
  }

  hero(t, collapsed) {
    const ex = extreme();
    if (collapsed) {
      return v_flex().size_full().relative().bg(t.chrome).items_center().justify_center()
        .child(image("mods/bloodletter-chrome/grain.png").absolute().left(0).top(0).size_full().opacity(ex ? 0.08 : 0.03))
        .child(svg("mods/bloodletter-chrome/drop.svg").size(22).text_color(t.accent));
    }
    const inkRow = (row) => {
      const line = div().h(TRACE_LINE).whitespace_nowrap().font_family(TRACE_FONT).text_size(TRACE_SIZE)
        .line_height(`${TRACE_LINE}px`).text_color(t.accent);
      return ex ? line.frames(row, 85) : line.child(row[0]);
    };
    return v_flex().size_full().relative().bg(t.chrome).overflow_hidden()
      .child(image("mods/bloodletter-chrome/grain.png").absolute().left(0).top(0).size_full().opacity(ex ? 0.08 : 0.03))
      .child(v_flex().relative().size_full()
        .child(h_flex().h(46).pl(14).pr(8).gap(7).items_center()
          .child(svg("mods/bloodletter-chrome/drop.svg").size(20).flex_none().text_color(t.accent))
          .child(div().font_family("Impact").text_size(34).text_color(t.foreground).child("BLOOD"))
          .child(div().px(5).h(17).flex().items_center().rounded(2).bg(t.accent)
            .text_color(t.accent_foreground).text_size(9.5).font_bold().child("LETTER"))
          .child(div().flex_1())
          .child(this.button(t, "search", "mods/workspace-chrome/search.svg", () => run("mod.open", { name: "picker" })))
          .child(this.button(t, "sidebar-toggle", "mods/workspace-chrome/sidebar.svg", toggleSidebar)))
        .child(h_flex().px(14).gap(8).items_center()
          .child(div().id("bloodletter-toggle").px(6).h(18).flex().items_center().rounded(2)
            .bg(ex ? t.accent : t.surface).text_color(ex ? t.accent_foreground : t.muted)
            .text_size(9.5).font_bold().cursor_pointer()
            .hover(s => s.bg(t.solid).text_color(t.accent_foreground))
            .tooltip(`${ex ? "Extreme" : "Quiet"} — cmd-ctrl-g toggles`)
            .on_mouse_down("left", (_e, cx) => cx.stop_propagation())
            .on_click(() => run("bloodletter-agents.toggle-extreme"))
            .child(ex ? "EXTREME" : "QUIET"))
          .child(div().text_size(9.8).text_color(t.dim).child("PRE-ALPHA · INK SHEET")))
        .child(div().flex_1())
        .child(v_flex().flex_none().opacity(ex ? 0.8 : 0.35)
          .children(INK.map((row) => inkRow(row)))));
  }

  footer(t, collapsed) {
    const ex = extreme();
    const row = (id, icon, label, dim, action) => h_flex().id(id).h(26).px(8).gap(9).items_center().rounded(2)
      .when(collapsed, el => el.relative().w(32).px(0).justify_center().tooltip(label))
      .text_color(dim ? t.dim : t.muted).hover(s => s.bg(t.hover).text_color(t.foreground)).cursor_pointer()
      .on_mouse_down("left", (_e, cx) => cx.stop_propagation())
      .on_click(action).child(svg(icon).size(14))
      .when(!collapsed, el => el.child(label));
    const { app, mode } = updates();
    const dot = div().size(6).rounded_full().bg(t.accent).when(ex, el => el.loop("opacity", { from: 0.35, to: 1, period: 1200 }));
    return v_flex().size_full().relative().bg(t.chrome).border_t(1).border_color(t.border).px(8).pt(4).pb(8)
      .text_size(12.5).overflow_hidden()
      .when(collapsed, el => el.items_center())
      .child(row("settings", "mods/workspace-chrome/settings.svg", "Settings", false, () => run("app.settings"))
        .when(Boolean(app.ready || (app.available && !(mode === "auto" && app.downloading))), el => el.child(collapsed ? dot.absolute().top(5).right(6) : dot)))
      .child(row("machine", "mods/workspace-chrome/plus.svg", "Add machine", true, () => run("mod.open", { name: "machine-add" })));
  }

  render() {
    const t = theme();
    const collapsed = narrow();
    return props()?.footer ? this.footer(t, collapsed) : this.hero(t, collapsed);
  }
}
