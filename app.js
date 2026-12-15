"use strict";
const $ = (s) => document.querySelector(s);
const root = $("#workspace");
const key = "aj.v1.daymark-studio";
const escapeHTML = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
let toast;
function notify(text) {
  $("#notice").textContent = text;
  clearTimeout(toast);
  toast = setTimeout(() => ($("#notice").textContent = ""), 3200);
}
function load(defaults) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaults;
  } catch {
    return defaults;
  }
}
function save(value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    notify("Browser storage is full or disabled. Changes are temporary.");
  }
}
const usd = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const tabs = (items, active) =>
  items
    .map(
      (v, i) =>
        `<button type="button" data-tab="${i}" aria-pressed="${active === i}">${escapeHTML(v)}</button>`,
    )
    .join("");
function artwork(content, background = "var(--tint)") {
  return `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="360" height="240" fill="${background}"/>${content}</svg>`;
}

const moods = [
  ["Quiet", "#e7ebdd", "#203e35", "Georgia"],
  ["Bold", "#ffce54", "#1c1838", "Arial"],
  ["Editorial", "#3f254f", "#ffe7e1", "Georgia"],
];
let mode = 0;
root.innerHTML = `<div class="split"><div id="sample" class="panel"><small id="tone"></small><h2></h2><p id="slogan"></p></div><div class="panel"><label>Brand name<input id="name" maxlength="36" value="Daymark Studio"></label><label>Tagline<input id="line" value="An idea in progress." maxlength="90"></label><div id="modes" class="tools"></div><div id="swatches"></div><a class="btn" id="brief" download="brand-brief.txt">Download brief</a></div></div>`;
function paint() {
  const [m, bg, ink, font] = moods[mode],
    name = $("#name").value,
    line = $("#line").value;
  Object.assign($("#sample").style, { background: bg, color: ink });
  $("h2").style.fontFamily = font;
  $("h2").textContent = name;
  $("#tone").textContent = m + " / Direction 0" + (mode + 1);
  $("#slogan").textContent = line;
  $("#modes").innerHTML = tabs(
    moods.map((x) => x[0]),
    mode,
  );
  $("#swatches").textContent = bg + " · " + ink + " · " + font;
  $("#brief").href =
    "data:text/plain;charset=utf-8," +
    encodeURIComponent(
      [name, line, m, "Background " + bg, "Ink " + ink, "Type " + font].join(
        "\n",
      ),
    );
}
root.oninput = paint;
root.onclick = (e) => {
  if (e.target.dataset.tab !== undefined) {
    mode = +e.target.dataset.tab;
    paint();
  }
};
paint();
