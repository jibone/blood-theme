// Bloodletter status strip: drop mark, animated ink pulse, machine, branch,
// agent count and needs-you stamp, plus the command palette hint.

import { View, div, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { spaces, agents, theme, run, window, keys, shared } from "herdr";

const extreme = () => shared("bloodletter.extreme") !== false;

function formatShortcut(keys, mac) {
  const labels = mac
    ? { control: "⌃", alt: "⌥", shift: "⇧", platform: "⌘", function: "Fn" }
    : { control: "Ctrl", alt: "Alt", shift: "⇧", platform: "Super", function: "Fn" };
  const modifier = new Map([
    ["ctrl", "control"], ["alt", "alt"], ["shift", "shift"], ["fn", "function"],
    ["cmd", "platform"], ["super", "platform"], ["win", "platform"],
    ["secondary", mac ? "platform" : "control"],
  ]);
  const keyLabels = new Map([...Object.entries(labels), ["escape", "Esc"], ["pageup", "Page Up"], ["pagedown", "Page Down"]]);
  const lowerAscii = text => text.replace(/[A-Z]/g, letter => letter.toLowerCase());
  return (keys ?? "").split(/\p{White_Space}+/u).filter(Boolean).map(stroke => {
    const parts = stroke.split("-");
    const held = new Set();
    let key;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const lower = lowerAscii(part);
      const mod = modifier.get(lower);
      if (mod) held.add(mod);
      else if (i === parts.length - 1) {
        if (/^[A-Z]$/.test(part)) held.add("shift");
        key = lower;
      } else if (parts[i + 1] === "" && stroke.endsWith("-")) { key = "-"; break; }
      else if (parts[i + 1].length > 1 && parts[i + 1].startsWith(">")) { key = part; i++; }
      else return stroke;
    }
    if (key === undefined) {
      key = ["shift", "control", "alt", "platform", "function"].find(mod => held.has(mod));
      if (key === undefined) return stroke;
      held.delete(key);
    }
    const first = [...key][0] ?? "";
    const label = keyLabels.get(key) ?? first.toUpperCase() + key.slice(first.length);
    return [...Object.keys(labels).filter(mod => held.has(mod)).map(mod => labels[mod]), label].join(mac ? "" : " ");
  }).join(", ");
}

export default class Status extends View {
  hint(t) {
    const b = keys().find(k => k.section === "global" && k.action === "app.palette");
    const key = formatShortcut(b?.keys, window()?.platform === "macos");
    return key ? `${key}  commands` : "commands";
  }

  pulse(t) {
    const ex = extreme();
    const bar = (h, period) => div().w(3).flex_none().bg(t.accent)
      .h(h).when(ex, el => el.loop("height", { from: 3, to: 12, period }));
    return h_flex().h(14).gap(2).items_end()
      .child(bar(5, 520)).child(bar(10, 760)).child(bar(7, 640));
  }

  render() {
    const t = theme();
    const space = spaces().find(s => s.active);
    const list = agents();
    const needs = list.filter(a => a.status === "blocked").length;
    const label = (icon, text) => h_flex().gap(6).items_center().child(svg(`mods/workspace-chrome/${icon}.svg`).size(13)).child(text);
    return h_flex().size_full().px(12).gap(14).items_center().bg(t.chrome).border_t(1).border_color(t.border)
      .text_size(11.5).text_color(t.muted)
      .child(svg("mods/bloodletter-status/drop.svg").size(11).flex_none().text_color(t.accent))
      .child(this.pulse(t))
      .child(label(space?.machine ? "server" : "monitor", space?.machine ?? "This computer"))
      .when(Boolean(space?.branch), el => el.child(label("branch", space.branch)))
      .child(h_flex().gap(6).items_center()
        .child(div().size(6).rounded(3).bg(t.dim))
        .child(`${list.length} ${list.length === 1 ? "agent" : "agents"}`)
        .when(needs > 0, el => el.child(div().px(5).h(17).flex().items_center().rounded(2).bg(t.blocked)
          .text_color(t.accent_foreground).text_size(9.5).font_bold().child(`${needs} ${needs === 1 ? "NEEDS" : "NEED"} YOU`))))
      .child(div().flex_1())
      .child(div().id("palette").text_color(t.dim).hover(s => s.text_color(t.accent))
        .on_click(() => run("app.palette")).child(this.hint(t)));
  }
}
