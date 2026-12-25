/* Ho Foods website concept · Ann Liao. Nothing typed or ordered here is sent anywhere. */
const PHONE_ORDER = "https://yliao14.github.io/ho-foods-order-sheet/";
const MENU = {
  breakfast: [
    {title:"BREAKFAST", hours:"9:30–3:30", items:[
      {id:"savory",ill:"savory",en:"Savory Soy Milk",zh:"鹹豆漿",price:9.5,img:"soymilk_savory"},
      {id:"fantuan",ill:"fantuan",en:"Fan Tuan",zh:"飯糰",price:8.5,img:"fantuan"},
      {id:"danbing",ill:"danbing",en:"Scallion Pancake w/ Egg",zh:"蛋餅",price:12,img:"danbing"},
      {id:"beefroll",ill:"beefroll",en:"Beef Scallion Pancake",zh:"牛肉捲餅",price:17,img:null},
      {id:"radish",ill:"radish",en:"Radish Cake",zh:"蘿蔔糕",price:8.5,img:"radish"},
      {id:"bset",ill:"bset",en:"Breakfast Set for Two",zh:"早餐雙人套餐",price:40,img:null}
    ]},
    {title:"DRINKS", items:[
      {id:"soymilk",ill:"soymilk",en:"Soy Milk",zh:"豆漿",price:6,img:"soymilk"},
      {id:"plum",ill:"plum",en:"Sour Plum Drink",zh:"酸梅湯",price:6,img:"plum"},
      {id:"mrbrown",ill:"mrbrown",en:"Mr. Brown Coffee",zh:"伯朗咖啡",price:5,img:"mrbrown"},
      {id:"sidra",ill:"sidra",en:"Apple Sidra",zh:"蘋果西打",price:4,img:"sidra"}
    ]}
  ],
  dinner: [
    {title:"DINNER", hours:"5–10 PM", items:[
      {id:"bns",ill:"bns",en:"Beef Noodle Soup",zh:"牛肉麵",price:23.5,img:"bns"},
      {id:"zhajiang",ill:"zhajiang",en:"Zha Jiang Noodles",zh:"炸醬麵",price:18,img:"zhajiang"},
      {id:"sesame",ill:"sesame",en:"Sesame Noodles",zh:"麻醬麵",price:16,img:"sesame"},
      {id:"lurou",ill:"lurou",en:"Lu Rou Fan",zh:"滷肉飯",price:23.5,img:"lurou"},
      {id:"lurous",ill:"lurou",en:"Small Lu Rou Fan",zh:"小碗滷肉飯",price:14,img:"lurou"},
      {id:"wonton",ill:"wonton",en:"Chili Wontons",zh:"紅油抄手",price:12,img:"wonton"},
      {id:"cuke",ill:"cuke",en:"Garlicky Cucumbers",zh:"涼拌小黃瓜",price:7,img:null},
      {id:"nset",ill:"bset",en:"Noodle Set for Two",zh:"牛肉麵雙人套餐",price:69,img:"noodleset"}
    ]},
    {title:"DRINKS", items:[
      {id:"soymilk",ill:"soymilk",en:"Soy Milk",zh:"豆漿",price:6,img:"soymilk"},
      {id:"plum",ill:"plum",en:"Sour Plum Drink",zh:"酸梅湯",price:6,img:"plum"},
      {id:"sidra",ill:"sidra",en:"Apple Sidra",zh:"蘋果西打",price:4,img:"sidra"}
    ]}
  ]
};
const ALL = {}; for (const m of Object.values(MENU)) for (const s of m) for (const it of s.items) ALL[it.id] = it;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = n => n.toFixed(2);
const touch = matchMedia("(hover:none)").matches;

/* ---------- Opening hours ----------
   This is a showcase, so the restaurant is always open: the clock always starts at 12:14 PM on the coming Saturday. */
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const HOURS = [[[9.5, 15.5], [17, 21]], [[17, 22]], [], [[17, 22]], [[11, 15], [17, 22]], [[11, 15], [17, 22]], [[9.5, 15.5], [17, 22]]];
const T0 = Date.now(), SAT = new Date(); SAT.setDate(SAT.getDate() + (6 - SAT.getDay())); SAT.setHours(12, 14, 0, 0);
const nyNow = () => new Date(+SAT + (Date.now() - T0) % 72e5);
const hr = h => { const m = h % 1 ? ":30" : ""; return { t: (Math.floor(h) % 12 || 12) + m, p: h < 12 ? "AM" : "PM" }; };
const span = ([a, b]) => { const x = hr(a), y = hr(b); return x.p === y.p ? `${x.t}–${y.t}${y.p}` : `${x.t}${x.p}–${y.t}${y.p}`; };
function live() {
  const el = $(".live"); if (!el) return;
  const n = nyNow(), h = n.getHours() + n.getMinutes() / 60, now = HOURS[n.getDay()].find(([a, b]) => h >= a && h < b);
  el.innerHTML = `<span><i></i><b>OPEN NOW</b> · ${now[0] < 16 ? "BREAKFAST" : "DINNER"} ${span(now)}</span><span>${DAYS[n.getDay()]}, ${n.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span><span>110 E 7TH ST / NEW YORK</span>`;
}
live();
$$(".hrs [data-d]").forEach(r => r.classList.toggle("td", +r.dataset.d === nyNow().getDay()));

/* On phones, ORDER NOW opens the phone ordering prototype. */
const small = matchMedia("(max-width:1060px)");
const setCta = () => $$("[data-order]").forEach(a => a.href = small.matches ? PHONE_ORDER : a.dataset.order);
small.addEventListener("change", setCta); setCta();

/* ---------- Shared bits ---------- */
let lastFocus;
function openOv(id) { lastFocus = document.activeElement; const o = $(id); o.classList.add("on"); o.scrollTop = 0; document.body.style.overflow = "hidden"; const f = $("[data-focus]", o); if (f) setTimeout(() => f.focus({ preventScroll: true }), 60); }
function closeOv() { $$(".ov.on").forEach(o => o.classList.remove("on")); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus({ preventScroll: true }); }
function say(title, text, small) { $("#dlg").innerHTML = `<div class="dlg-in"><div class="dlg" role="dialog" aria-modal="true" aria-label="${title}"><h2>${title}</h2><p>${text}</p>${small ? `<small>${small}</small>` : ""}<button class="btn btn-red" data-x data-focus>OK</button></div></div>`; openOv("#dlg"); }
document.addEventListener("click", e => { if (e.target.closest("[data-x]") || e.target.matches(".dlg-in,.ck-in")) closeOv(); });
document.addEventListener("keydown", e => {
  const o = $(".ov.on"); if (!o || o.id === "print") return;
  if (e.key === "Escape") closeOv();
  if (e.key === "Tab") { const f = $$("button,input,a[href]", o).filter(x => !x.closest("[inert]") && x.tabIndex >= 0); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});
$$(".strip,.rail-scroll").forEach(el => { // drag sideways with the mouse
  let x0 = null, s0, moved;
  el.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return; x0 = e.clientX; s0 = el.scrollLeft; moved = false; });
  addEventListener("pointermove", e => { if (x0 === null) return; if (Math.abs(e.clientX - x0) > 4) { moved = true; el.classList.add("drag"); } if (moved) el.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener("pointerup", () => { x0 = null; setTimeout(() => el.classList.remove("drag"), 0); });
  el.addEventListener("dragstart", e => e.preventDefault());
});
const STAMPS = ["bns", "wonton", "radish", "zhajiang", "lurou", "cuke"];
$$("[data-stamps]").forEach(c => { c.innerHTML = Array.from({ length: 10 }, (_, i) => `<span class="dot${i < 6 ? (c.dataset.stamps === "new" && i === 5 ? " new" : "") : " no"}">${i < 6 ? `<img src="ill-${STAMPS[i]}.svg" alt="">` : ""}</span>`).join(""); });

/* ---------- Home ---------- */
$$(".ltr").forEach(b => b.addEventListener("click", () => touch && b.classList.toggle("on")));
$$(".ptile,.chef-pic").forEach(b => b.addEventListener("click", () => touch && b.classList.toggle("on")));
const tease = $(".tease");
if (tease) {
  const list = (k, h, c) => `<span class="${c}"${c === "din" ? ' aria-hidden="true"' : ""}><span class="h" style="--n:0">${h}</span>${MENU[k].flatMap(s => s.items).map((i, n) => `<span class="r" style="--n:${n + 1}"><b>${i.en}</b><i></i>$${money(i.price)}</span>`).join("")}</span>`;
  $(".lists", tease).innerHTML = list("breakfast", "BREAKFAST · 9:30–3:30", "bre") + list("dinner", "DINNER · 5–10", "din");
  const up = on => { tease.classList.toggle("up", on); tease.href = on ? "menu.html#dinner" : "menu.html"; }; // the link opens the menu that is showing
  tease.addEventListener("pointerenter", e => e.pointerType === "mouse" && up(true)); tease.addEventListener("pointerleave", () => up(false));
  tease.addEventListener("focus", () => tease.matches(":focus-visible") && up(true)); tease.addEventListener("blur", () => up(false));
}
const film = $("video.film");
if (film) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) { film.autoplay = false; film.pause(); film.controls = true; }
  else {
    film.muted = true;
    const play = () => film.play().catch(() => {});
    play(); film.addEventListener("canplay", play);
    new IntersectionObserver(es => es.some(e => e.isIntersecting) && film.paused && play()).observe(film);
    addEventListener("pointerdown", () => film.paused && play()); // some phones only allow video after a first touch
  }
}

/* ---------- Story ---------- */
const railBtn = $("#railNext");
if (railBtn) { const r = $(".rail-scroll"); railBtn.onclick = () => { const end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 8; r.scrollTo({ left: end ? 0 : r.scrollLeft + $(".era").offsetWidth + 48 }); }; }

/* ---------- Events ---------- */
const form = $(".form");
if (form) {
  const min = nyNow(); min.setDate(min.getDate() + 1); form.date.min = min.toLocaleDateString("en-CA");
  const mark = () => $$(".kind").forEach(k => k.setAttribute("aria-pressed", false));
  $$(".kind").forEach(k => k.onclick = () => { mark(); k.setAttribute("aria-pressed", true); form.type.value = k.dataset.kind; $("#inquiry").scrollIntoView(); setTimeout(() => form.name.focus({ preventScroll: true }), 600); });
  form.addEventListener("submit", e => { e.preventDefault(); say("INQUIRY SENT", "Thanks! We’ll reply within two days at the email you gave us.", "This is a student concept, so nothing was really sent."); form.reset(); mark(); });
}

/* ---------- Menu + order ---------- */
if ($(".menu")) {
  const st = { menu: "breakfast", qty: {}, mode: "pickup", name: "", time: "ASAP ~15 min", pay: "Apple Pay", tip: .1, no: 419, at: null };
  try { const s = JSON.parse(sessionStorage.getItem("hf") || "null"); if (s) { for (const [k, v] of Object.entries(s.qty || {})) if (ALL[k] && v > 0) st.qty[k] = Math.min(9, v | 0); st.name = String(s.name || "").slice(0, 16); } } catch (e) {}
  const keep = () => { try { sessionStorage.setItem("hf", JSON.stringify({ qty: st.qty, name: st.name })); } catch (e) {} };
  const no = () => String(st.no).padStart(4, "0"), r2 = n => Math.round(n * 100) / 100;
  const lines = () => Object.values(ALL).filter(i => st.qty[i.id]).map(i => ({ ...i, q: st.qty[i.id] }));
  const sum = () => { const l = lines(), sub = r2(l.reduce((a, i) => a + i.price * i.q, 0)), tax = r2(sub * .08875), tip = r2(sub * st.tip); return { sub, tax, tip, total: sub + tax + tip, n: l.reduce((a, i) => a + i.q, 0) }; };
  const time = d => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const nItems = n => `${n} ITEM${n === 1 ? "" : "S"}`;

  function cells() {
    $(".cells").innerHTML = MENU[st.menu].flatMap(s => s.items).map(i => `<article class="cell" id="${i.id}"><div class="pic"><img class="il" src="ill-${i.ill}.svg" alt="">${i.img ? `<img class="ph" src="dish-${i.img}.jpg" alt="${i.en}">` : ""}</div><div class="tx"><h3>${i.en}</h3><span class="zh" lang="zh-Hant">${i.zh}</span><span class="pr">$${money(i.price)}</span><button class="plus" data-add="${i.id}" aria-label="Add ${i.en}">+</button></div></article>`).join("");
    $$(".mtabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === st.menu));
  }
  function sheetHTML(menus) {
    const t = sum();
    return `<div class="sh-top"><div><h2>HO FOODS</h2><p>ORDER SHEET · 110 E 7TH ST</p></div><div class="no">NO.<b>${no()}</b></div></div>
    <div class="sh-opt"><button class="ck" data-mode="dine-in" aria-pressed="${st.mode === "dine-in"}"><span class="bx"></span>DINE-IN</button><button class="ck" data-mode="pickup" aria-pressed="${st.mode === "pickup"}"><span class="bx"></span>PICKUP</button><label class="nm">NAME <input data-name maxlength="16" autocomplete="off" value="${esc(st.name)}"></label></div>` +
      menus.map(s => `<div class="sec">${s.title}${s.hours ? ` <span>${s.hours}</span>` : ""}</div><div class="cols"><span>ITEM</span><span>PRICE</span><span>QTY</span></div>` + s.items.map(i => { const q = st.qty[i.id] || 0; return `<div class="rw${q ? " has" : ""}" data-row="${i.id}"><span class="n">${i.en}<span class="zh" lang="zh-Hant">${i.zh}</span></span><button class="less" data-less="${i.id}" aria-label="Remove one ${i.en}"${q ? "" : ' tabindex="-1"'}>−</button><span class="p">${money(i.price)}</span><button class="q" data-add="${i.id}" aria-label="${i.en}, quantity ${q}">${q ? `<span>${q}</span>` : ""}</button></div>`; }).join("")).join("") +
      `<div class="sh-tot">TOTAL <span class="pen">${t.n ? "$" + money(t.sub) : ""}</span></div><div class="hint">Tally your order, then check out.</div>`;
  }
  const col = $(".stick-col"), stick = () => col.style.setProperty("--stk", Math.min(20, innerHeight - col.offsetHeight - 20) + "px");
  function sheet() {
    $("#sheet").innerHTML = sheetHTML(MENU[st.menu]);
    const other = st.menu === "breakfast" ? "dinner" : "breakfast", here = new Set(MENU[st.menu].flatMap(s => s.items).map(i => i.id)), away = lines().filter(i => !here.has(i.id)).reduce((a, i) => a + i.q, 0), n = sum().n;
    if (away) $("#sheet .hint").textContent = `Includes ${away} from the ${other} sheet.`;
    $("#go").disabled = !n; $("#go").textContent = n ? `CHECK OUT · ${nItems(n)}` : "CHECK OUT"; stick();
  }
  addEventListener("resize", stick);
  function change(id, d) {
    const was = st.qty[id] || 0, q = Math.max(0, Math.min(9, was + d)); if (q === was) return;
    if (q) st.qty[id] = q; else delete st.qty[id];
    keep(); const f = document.activeElement?.closest?.("#sheet") ? (document.activeElement.dataset.less ? "less" : "add") : null; sheet();
    const m = $(`#sheet [data-row="${id}"] .q span`); if (m) m.classList.add("write");
    if (f) $(`#sheet [data-${f === "less" && q ? "less" : "add"}="${id}"]`)?.focus({ preventScroll: true });
  }
  function fly(btn, id) {
    if ((st.qty[id] || 0) >= 9) return;
    const row = $(`#sheet [data-row="${id}"] .q`); if (!row || !row.offsetParent || matchMedia("(prefers-reduced-motion:reduce)").matches) return change(id, 1);
    const a = btn.getBoundingClientRect(), b = row.getBoundingClientRect(), p = document.createElement("div"); p.className = "fly"; p.textContent = "+1 " + ALL[id].en; document.body.append(p);
    const w = p.offsetWidth / 2, x0 = a.left + 18, y0 = a.top + 18, x1 = b.left + 20, y1 = Math.max(30, Math.min(innerHeight - 30, b.top + 15)), cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 130;
    const fr = Array.from({ length: 21 }, (_, i) => { const t = i / 20, u = 1 - t; return { transform: `translate(${u * u * x0 + 2 * u * t * cx + t * t * x1 - w}px,${u * u * y0 + 2 * u * t * cy + t * t * y1 - 14}px) scale(${1 - .45 * t * t})` }; });
    p.animate(fr, { duration: 620, easing: "cubic-bezier(.4,.1,.6,1)" }).onfinish = () => { p.remove(); change(id, 1); };
  }
  document.addEventListener("click", e => {
    const t = e.target, a = t.closest("[data-add]"), l = t.closest("#sheet [data-less]"), m = t.closest("#sheet [data-mode]"), tab = t.closest(".mtabs button");
    if (a) a.closest(".cells") ? fly(a, a.dataset.add) : change(a.dataset.add, 1);
    if (l) change(l.dataset.less, -1);
    if (m) { st.mode = m.dataset.mode; sheet(); $(`#sheet [data-mode="${st.mode}"]`).focus(); }
    if (tab) { st.menu = tab.dataset.m; cells(); sheet(); }
  });
  document.addEventListener("input", e => { if (e.target.matches("[data-name]")) { st.name = e.target.value; keep(); $$("[data-name]").forEach(i => { if (i !== e.target) i.value = st.name; }); } });

  /* checkout slip */
  const times = () => { const n = nyNow(); n.setMinutes(Math.ceil((n.getMinutes() + 20) / 15) * 15, 0, 0); st.slot0 = +n; return ["ASAP ~15 min", ...[0, 15, 30].map(a => time(new Date(+n + a * 6e4)).replace(/ [AP]M/, ""))]; };
  let slots = [];
  function slip(err) {
    const t = sum(), opt = (k, v, lab) => `<button class="ck" role="radio" aria-checked="${st[k] === v}" data-k="${k}" data-v="${v}"><span class="bx"></span>${lab ?? v}</button>`;
    $("#slip").innerHTML = `<div class="sl-top"><div><h2>CHECKOUT</h2><p>HO FOODS · SLIP NO. ${no()}</p></div><div>${nItems(t.n)}<span class="pen">$${money(t.sub)}</span></div></div>
    <div class="fld"><label for="ph">PHONE</label><input id="ph" value="(917) 555-0142" readonly tabindex="-1"></div><p class="note">We’ll text you when it’s ready.</p>
    <div class="fld"><label for="nm">NAME</label><input id="nm" data-name data-focus maxlength="16" autocomplete="off" value="${esc(st.name)}"${err ? ' aria-invalid="true" aria-describedby="er"' : ""}></div>${err ? `<p class="note err" id="er" role="alert">${err}</p>` : ""}
    <div class="grp" role="radiogroup" aria-label="Pickup time"><b>PICKUP TIME</b><div>${slots.map(v => opt("time", v)).join("")}</div></div>
    <div class="grp" role="radiogroup" aria-label="Payment"><b>PAYMENT</b><div>${["Apple Pay", "Google Pay", "Card"].map(v => opt("pay", v)).join("")}</div></div>
    <div class="grp" role="radiogroup" aria-label="Tip"><b>TIP</b><div>${[0, .1, .15, .2].map(v => opt("tip", v, Math.round(v * 100) + "%")).join("")}</div></div>
    <div class="lines"><div class="ln"><span>Subtotal</span><span>${money(t.sub)}</span></div><div class="ln"><span>Sales tax 8.875%</span><span>${money(t.tax)}</span></div><div class="ln"><span>Tip ${Math.round(st.tip * 100)}%</span><span>${money(t.tip)}</span></div><div class="ln tt">TOTAL <span class="pen">$${money(t.total)}</span></div></div>
    <button class="btn btn-red" id="place">PLACE ORDER · $${money(t.total)}</button><p class="note">You’re only charged once the kitchen accepts your order.</p>`;
  }
  $("#go").onclick = () => {
    slots = times(); st.time = slots[0]; slip();
    const ids = new Set(lines().map(i => i.id)), menus = Object.entries(MENU).filter(([k, m]) => m.some(s => s.items.some(i => ids.has(i.id) && s.title !== "DRINKS")) || k === st.menu).map(([, m]) => m);
    const seen = new Set(), secs = menus.flat().filter(s => s.title !== "DRINKS"), dr = menus.flat().filter(s => s.title === "DRINKS").flatMap(s => s.items).filter(i => !seen.has(i.id) && seen.add(i.id));
    $("#copy").innerHTML = sheetHTML([...secs, { title: "DRINKS", items: dr }]); openOv("#check");
  };
  $("#slip").addEventListener("click", e => {
    const k = e.target.closest("[data-k]");
    if (k) { const n = k.dataset.k, v = n === "tip" ? +k.dataset.v : k.dataset.v; st[n] = v; slip(); $(`#slip [data-k="${n}"][data-v="${v}"]`).focus({ preventScroll: true }); }
    if (e.target.closest("#place")) { if (!st.name.trim()) { slip("Write your name so we can call it at the counter."); $("#nm").focus(); } else place(); }
  });

  /* receipt, printer, tracker */
  const ready = () => { if (st.time.startsWith("ASAP")) return new Date(+st.at + 15 * 6e4); const i = slots.indexOf(st.time) - 1, n = new Date(st.slot0); return new Date(+n + i * 15 * 6e4); };
  function receipt() {
    const t = sum(); let seed = st.no * 7919;
    const bar = Array.from({ length: 48 }, () => { seed = seed * 16807 % 2147483647; return `<i style="width:${1 + seed % 3}px"></i>`; }).join("");
    return `<div class="rc"><h3>HO FOODS</h3><div class="c">110 E 7th St, New York · (347) 788-0682</div><hr><div class="k"><span>${st.at.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span><span>${time(st.at)}</span></div><div class="k"><b>${st.mode === "pickup" ? "PICKUP" : "DINE-IN"} · ${esc(st.name.trim())}</b></div><div class="c"><b>ORDER</b></div><div class="o">#${no()}</div><div class="paid">PAID<small>${time(st.at)}</small></div><hr class="s">${lines().map(i => `<div class="k i"><span>${i.q} × ${i.en}<span class="zh">${i.zh}</span></span><span>${money(i.price * i.q)}</span></div>`).join("")}<hr><div class="k"><span>Subtotal</span><span>${money(t.sub)}</span></div><div class="k"><span>Sales tax 8.875%</span><span>${money(t.tax)}</span></div><div class="k"><span>Tip</span><span>${money(t.tip)}</span></div><hr class="s"><div class="k t"><span>TOTAL</span><span>$${money(t.total)}</span></div><div class="k"><span>Paid · ${st.pay}</span><span>$${money(t.total)}</span></div><hr><div class="c"><b>READY ~${time(ready())}</b></div><div class="c" style="margin-top:6px">Say your name at the counter.<br>Stamp +1 → 6 of 10</div><div class="bar">${bar}</div></div>`;
  }
  let timers = [];
  function place() {
    st.at = nyNow();
    $("#prNo").textContent = `Order #${no()} is going to the kitchen. Taking you to your tracker.`; $("#prWin").innerHTML = receipt();
    $("#check").classList.remove("on"); $("#print").classList.add("on"); document.body.style.overflow = "hidden";
    setTimeout(track, 2900);
  }
  function stage(n) {
    $$(".stn").forEach((s, i) => { s.classList.toggle("dn", i < n); s.classList.toggle("now", i === n); });
    const k = $(".tkt"); k.classList.remove("sw"); k.style.setProperty("--p", n / 2); $(".wire i").style.width = `calc(140px + (100% - 280px)*${n / 2})`;
    timers.push(setTimeout(() => k.classList.add("sw"), n ? 1800 : 50));
  }
  function track() {
    timers.forEach(clearTimeout); timers = [];
    const rd = ready(), [t, p] = time(rd).split(" ");
    lastFocus = null; closeOv(); $("#browse").hidden = true; $("#tracker").hidden = false; document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, 0); document.documentElement.style.scrollBehavior = "";
    $("#ttl").innerHTML = `YOUR ORDER IS IN! <span class="zh" lang="zh-Hant">謝謝</span>`; $("#ttl").focus({ preventScroll: true });
    $("#t1").textContent = time(st.at); $("#t2").textContent = "~12 MIN"; $("#t3").textContent = time(rd);
    $("#rdL").innerHTML = `<h2 id="rdH"></h2><div class="big" id="rdT"></div>`; $("#rdH").textContent = st.mode === "pickup" ? "Ready for pickup at" : "On your table at"; $("#rdT").innerHTML = `${t}<small>${p}</small>`;
    $("#rdP").textContent = st.mode === "pickup" ? `Come to the counter at 110 E 7th St and say “${st.name.trim()}.” Your bag carries ticket #${no()}. We’ll text (917) 555-0142 the moment it moves to the window.` : `Take a seat at 110 E 7th St and say “${st.name.trim()}” at the counter. We’ll call ticket #${no()} when it’s ready.`;
    $("#ticket").innerHTML = receipt(); stage(0);
    timers.push(setTimeout(() => stage(1), 1600), setTimeout(() => { stage(2); $("#rdL").innerHTML = "<h2 class='up'>YOUR FOOD IS<br>READY!</h2>"; $("#t2").textContent = "DONE"; $("#rdP").textContent = st.mode === "pickup" ? `Your bag is on the shelf by the window with ticket #${no()}. Say “${st.name.trim()}” and it’s yours.` : `Ticket #${no()} is up. Say “${st.name.trim()}” at the counter.`; }, 14000));
    history.replaceState(null, "", "#order");
  }
  $("#done").onclick = () => { st.qty = {}; keep(); location.href = "index.html"; };
  $("#save").onclick = () => say("STAMPS SAVED", "Your 6 stamps now live on (917) 555-0142. Show your number at the counter anytime.", "Student concept: the number is a sample and nothing is stored.");
  $("#share").onclick = async () => { const d = { title: "Stamp #6 at Ho Foods", url: location.href.split("#")[0] }; try { if (touch && navigator.share) return await navigator.share(d); await navigator.clipboard.writeText(d.url); say("LINK COPIED", "Paste it into your story and tag @hofoodsnyc."); } catch (e) { if (e.name !== "AbortError") say("SHARE YOUR CARD", "Take a screenshot of the card and tag @hofoodsnyc."); } };
  $("#cal").onclick = () => { const d = ready(), f = x => `${x.getFullYear()}${[x.getMonth() + 1, x.getDate()].map(v => String(v).padStart(2, 0)).join("")}T${[x.getHours(), x.getMinutes(), 0].map(v => String(v).padStart(2, 0)).join("")}`; const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ho Foods concept//EN", "BEGIN:VEVENT", `UID:hf-${no()}-${+d}`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`, `DTSTART;TZID=America/New_York:${f(d)}`, `DTEND;TZID=America/New_York:${f(new Date(+d + 9e5))}`, "SUMMARY:Pick up at Ho Foods (concept order)", "LOCATION:110 E 7th St\\, New York\\, NY", "END:VEVENT", "END:VCALENDAR"].join("\r\n")], { type: "text/calendar" })); a.download = "ho-foods-pickup.ics"; a.click(); };

  /* menu.html#dinner or menu.html#radish opens on the right dish */
  function route() { const h = location.hash.slice(1); if (h === "order") { if (!st.at) history.replaceState(null, "", "menu.html"); } else if (MENU[h]) st.menu = h; else if (ALL[h]) st.menu = MENU.breakfast.some(s => s.items.some(i => i.id === h)) ? "breakfast" : "dinner"; cells(); sheet(); if (ALL[h]) { const c = document.getElementById(h); c.classList.add("hit"); c.scrollIntoView({ block: "center" }); setTimeout(() => c.classList.remove("hit"), 2600); } }
  addEventListener("hashchange", () => { if (location.hash !== "#order") route(); }); route(); document.fonts?.ready.then(stick);
}
