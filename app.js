import { TODAY, APPS, ROLES, CLIENTS, ITEMS } from "./data.js";
const $ = (s) => document.querySelector(s);
const cl = (id) => CLIENTS.find((c) => c.id === id);
let role = "everyone";
const due = (d) => d < 0 ? `<span class="tag late">${-d}d late</span>` : d === 0 ? `<span class="tag late" style="background:var(--us-bg);color:var(--us)">Today</span>` : `<span class="tag">In ${d}d</span>`;
const who = (w) => `<span class="tag ${w === "us" ? "us" : "cl"}">${w === "us" ? "Waiting on us" : "Waiting on client"}</span>`;
const itemRow = (i, showClient = true) => `<a class="row" href="#/clients/${i.c}"><div>${i.t}<br><small>${APPS[i.app]}${showClient ? " · " + cl(i.c).name : ""}</small></div><div>${due(i.d)}</div></a>`;
const col = (w, items, showClient) => `<section class="card ${w === "us" ? "us" : "cl"}"><h2>${w === "us" ? "Waiting on us" : "Waiting on client"} <span>${items.length}</span></h2>${items.length ? items.sort((a, b) => a.d - b.d).map((i) => itemRow(i, showClient)).join("") : `<div class="empty"><h2>All clear</h2>Nothing here right now.</div>`}</section>`;

function home() {
  const items = ITEMS.filter((i) => ROLES[role].includes(i.app));
  const late = items.filter((i) => i.d < 0).length;
  return `<h1>Today</h1><p class="sub">${TODAY} · across ${ROLES[role].length} apps</p>
  ${late ? `<div class="alert" role="alert">${late} item${late > 1 ? "s are" : " is"} late. Start at the top of each list.</div>` : ""}
  <div class="grid2">${col("us", items.filter((i) => i.waiting === "us"), true)}${col("client", items.filter((i) => i.waiting === "client"), true)}</div>`;
}
function clientPage(id) {
  const c = cl(id), items = ITEMS.filter((i) => i.c === id);
  return `<a href="#/app/clients">← Clients</a><h1>${c.name}</h1><p class="sub">Call with ${c.contact} in 10 minutes</p>
  <section class="card" style="margin-bottom:var(--sp4)"><small>Last from ${c.contact} · ${c.msg.when}</small><p class="quote">“${c.msg.text}”</p></section>
  <div class="grid2" style="margin-bottom:var(--sp4)">${col("client", items.filter((i) => i.waiting === "client"), false)}${col("us", items.filter((i) => i.waiting === "us"), false)}</div>
  <h2>From every app</h2><div class="grid3">${Object.entries(APPS).map(([k, n]) => `<div class="card"><small>${n}</small><div>${c.facts[k]}</div></div>`).join("")}</div>`;
}
function appPage(app) {
  const items = ITEMS.filter((i) => i.app === app);
  if (app === "clients") return `<h1>Clients</h1><p class="sub">Open a client to prepare for a call.</p><div class="card">${CLIENTS.map((c) => `<a class="row" href="#/clients/${c.id}"><div>${c.name}<br><small>${c.contact}</small></div><span class="btn">Before the call</span></a>`).join("")}</div>`;
  return `<h1>${APPS[app]}</h1><p class="sub">${items.length} open items</p><div class="card">${items.length ? items.map((i) => `<a class="row" href="#/clients/${i.c}"><div>${i.t}<br><small>${cl(i.c).name}</small></div><div>${who(i.waiting)} ${due(i.d)}</div></a>`).join("") : `<div class="empty"><h2>Nothing open</h2>New ${APPS[app].toLowerCase()} work will appear here.</div>`}</div>`;
}
function design() {
  return `<h1>Design system</h1><p class="sub">Every screen uses only these.</p><div class="stack">
  <section class="card"><h2>Colour</h2><div class="sw">${["--bg","--s","--sunk","--ink","--us","--cl","--late","--ok"].map((v) => `<div><i style="background:var(${v})"></i><small>${v.slice(2)}</small></div>`).join("")}</div></section>
  <section class="card"><h2>Type and spacing</h2><div style="font:500 28px Newsreader,serif">Heading 28</div><h2>Section 16</h2><div>Body 14</div><small>Small 12</small><p><small>Spacing: 4 · 8 · 12 · 16 · 24</small></p></section>
  <section class="card"><h2>Button, input, tags</h2><div class="stack"><div><button class="btn pri">Primary</button> <button class="btn">Secondary</button></div><input placeholder="Input" aria-label="Input"><div><span class="tag us">Waiting on us</span> <span class="tag cl">Waiting on client</span> <span class="tag late">2d late</span> <span class="tag ok">Done</span></div></div></section>
  <section class="card"><h2>Table row, tabs</h2><div class="tabs" role="tablist"><button role="tab" aria-selected="true">Open</button><button role="tab" aria-selected="false">Done</button></div>${itemRow(ITEMS[0])}</section>
  <section class="card"><h2>Alert, empty state</h2><div class="alert">2 items are late.</div><div class="empty"><h2>All clear</h2>Nothing here right now.</div></section></div>`;
}
function route() {
  const [, p, id] = location.hash.split("/");
  const page = p === "clients" && cl(id) ? clientPage(id) : p === "app" && APPS[id] ? appPage(id) : p === "design" ? design() : home();
  $("#main").innerHTML = page;
  const on = (h) => location.hash === h || (!location.hash && h === "#/home") ? "on" : "";
  const l = (h, n) => `<a class="${on(h)}" href="${h}">${n}</a>`;
  const mine = ROLES[role], rest = Object.keys(APPS).filter((a) => !mine.includes(a));
  $("#nav").innerHTML = l("#/home", "Today") + mine.map((a) => l(`#/app/${a}`, APPS[a])).join("") + (rest.length ? `<details><summary>More apps</summary>${rest.map((a) => l(`#/app/${a}`, APPS[a])).join("")}</details>` : "") + l("#/design", "Design system");
}
$("#role").onchange = (e) => { role = e.target.value; route(); };
document.addEventListener("click", (e) => { const t = e.target.closest("[role=tab]"); if (t) t.parentElement.querySelectorAll("[role=tab]").forEach((b) => b.setAttribute("aria-selected", b === t)); });
addEventListener("hashchange", route); route();
