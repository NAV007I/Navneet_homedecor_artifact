"use strict";

/* ---------- Data ---------- */
const products = [
  { id: 1, file: "images/candle.svg", name: "Amber Glow Candle", category: "Lighting", price: 14.5, bg: "#f3dcc0", shape: "candle",
    alt: "A lit candle on a table next to a vase",
    desc: "Hand-poured soy wax candle with warm notes of amber and vanilla. Burns for around 40 hours." },
  { id: 2, file: "images/cushion.svg", name: "Linen Cushion Cover", category: "Textiles", price: 18, bg: "#dfe8e2", shape: "cushion",
    alt: "A green cushion on a white couch",
    desc: "Soft washed linen cushion cover in green with a hidden zip. Fits a 45 cm cushion." },
  { id: 3, file: "images/vase.svg", name: "Ceramic Bud Vase", category: "Decor", price: 22, bg: "#e9e2f1", shape: "vase",
    alt: "White flowers in a white ceramic vase",
    desc: "Small glazed white ceramic vase, ideal for a few stems on a shelf or windowsill." },
  { id: 4, file: "images/lamp.svg", name: "Arc Table Lamp", category: "Lighting", price: 49, bg: "#f6efc9", shape: "lamp",
    alt: "A table lamp on a white bedside table",
    desc: "Slim brass-finish table lamp with a fabric shade and an inline dimmer switch." },
  { id: 5, file: "images/throw.svg", name: "Chunky Knit Throw", category: "Textiles", price: 39, bg: "#f1d9d3", shape: "throw",
    alt: "A pile of folded blankets",
    desc: "Oversized knitted throw in a soft finish. Machine washable and wonderfully warm." },
  { id: 6, file: "images/mirror.svg", name: "Round Wall Mirror", category: "Decor", price: 56, bg: "#d8e6ee", shape: "mirror",
    alt: "A mirror hanging on a wall",
    desc: "A 50 cm round mirror with a slim metal frame that brightens any hallway." },
  { id: 7, file: "images/frame.svg", name: "Oak Photo Frame", category: "Decor", price: 16, bg: "#efe3d0", shape: "frame",
    alt: "A white and brown wooden photo frame",
    desc: "Solid oak frame for 5x7 inch photos, supplied with a stand and wall hook." },
  { id: 8, file: "images/pot.svg", name: "Terracotta Plant Pot", category: "Decor", price: 12, bg: "#e3efd9", shape: "pot",
    alt: "A green plant in a brown pot",
    desc: "Classic terracotta pot with drainage hole and saucer. Suits plants up to 15 cm wide." }
];

/* Built-in illustrations: the site shows images even without an images folder. */
const EMBEDDED = {"candle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f8e8d0\"/><stop offset=\"1\" stop-color=\"#efd2ad\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><rect x=\"255\" y=\"170\" width=\"90\" height=\"160\" rx=\"8\" fill=\"#c8782e\"/><rect x=\"255\" y=\"170\" width=\"90\" height=\"160\" rx=\"8\" fill=\"url(#sh)\"/><rect x=\"255\" y=\"170\" width=\"90\" height=\"14\" rx=\"7\" fill=\"#e3a05a\"/><rect x=\"297\" y=\"140\" width=\"6\" height=\"32\" fill=\"#3b2a1a\"/><path d=\"M300 90c22 24 20 46 0 54c-20-8-22-30 0-54z\" fill=\"#ff9800\"/><path d=\"M300 112c10 12 9 22 0 26c-9-4-10-14 0-26z\" fill=\"#ffe082\"/></svg>", "cushion": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e6efe9\"/><stop offset=\"1\" stop-color=\"#cfdcd3\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><rect x=\"150\" y=\"80\" width=\"300\" height=\"240\" rx=\"42\" fill=\"#8fae9a\"/><rect x=\"150\" y=\"80\" width=\"300\" height=\"240\" rx=\"42\" fill=\"url(#sh)\"/><rect x=\"176\" y=\"106\" width=\"248\" height=\"188\" rx=\"28\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-dasharray=\"10 8\"/><path d=\"M200 200h200M300 130v140\" stroke=\"#fff\" stroke-opacity=\".25\" stroke-width=\"3\"/></svg>", "frame": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4ead9\"/><stop offset=\"1\" stop-color=\"#e8d8bd\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><rect x=\"130\" y=\"60\" width=\"340\" height=\"260\" fill=\"#9c6b3a\"/><rect x=\"130\" y=\"60\" width=\"340\" height=\"260\" fill=\"url(#sh)\"/><rect x=\"160\" y=\"90\" width=\"280\" height=\"200\" fill=\"#d8ecf5\"/><circle cx=\"380\" cy=\"135\" r=\"22\" fill=\"#ffd54f\"/><path d=\"M160 290l95-110l65 70l45-45l75 85z\" fill=\"#5b8f4a\"/></svg>", "lamp": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#faf3d2\"/><stop offset=\"1\" stop-color=\"#efe4ae\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><path d=\"M205 150l45-90h100l45 90z\" fill=\"#f2c230\"/><path d=\"M205 150l45-90h100l45 90z\" fill=\"url(#sh)\"/><rect x=\"294\" y=\"150\" width=\"12\" height=\"165\" fill=\"#8a6a22\"/><ellipse cx=\"300\" cy=\"320\" rx=\"70\" ry=\"14\" fill=\"#8a6a22\"/><ellipse cx=\"300\" cy=\"150\" rx=\"95\" ry=\"10\" fill=\"#fff6c8\" opacity=\".7\"/></svg>", "mirror": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e2eef4\"/><stop offset=\"1\" stop-color=\"#cbdde8\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><circle cx=\"300\" cy=\"190\" r=\"140\" fill=\"#33414a\"/><circle cx=\"300\" cy=\"190\" r=\"124\" fill=\"#bcd6e4\"/><path d=\"M200 130a130 130 0 0 1 120-60\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"12\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"300\" cy=\"46\" r=\"8\" fill=\"#1f2a30\"/></svg>", "pot": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e8f3df\"/><stop offset=\"1\" stop-color=\"#d3e5c6\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><path d=\"M225 200h150l-24 125h-102z\" fill=\"#c4622d\"/><path d=\"M225 200h150l-24 125h-102z\" fill=\"url(#sh)\"/><rect x=\"215\" y=\"184\" width=\"170\" height=\"28\" rx=\"8\" fill=\"#b05526\"/><path d=\"M300 184c-60-20-80-80-60-110c50 10 70 60 60 110zM300 184c60-20 80-80 60-110c-50 10-70 60-60 110zM300 184c-10-40-5-80 0-120c8 40 10 80 0 120z\" fill=\"#3f8f3f\"/></svg>", "throw": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f8e5e0\"/><stop offset=\"1\" stop-color=\"#efcfc8\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><rect x=\"110\" y=\"120\" width=\"380\" height=\"200\" rx=\"14\" fill=\"#d98c9a\"/><rect x=\"110\" y=\"120\" width=\"380\" height=\"200\" rx=\"14\" fill=\"url(#sh)\"/><rect x=\"110\" y=\"165\" width=\"380\" height=\"20\" fill=\"#f2b8c2\"/><rect x=\"110\" y=\"215\" width=\"380\" height=\"20\" fill=\"#f2b8c2\"/><rect x=\"110\" y=\"265\" width=\"380\" height=\"20\" fill=\"#f2b8c2\"/><path d=\"M130 320v28M160 320v28M190 320v28M220 320v28M250 320v28M280 320v28M310 320v28M340 320v28M370 320v28M400 320v28M430 320v28M460 320v28\" stroke=\"#c97a89\" stroke-width=\"5\"/></svg>", "vase": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 400\" width=\"600\" height=\"400\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efe9f6\"/><stop offset=\"1\" stop-color=\"#ddd2ea\"/></linearGradient><linearGradient id=\"sh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".15\"/></linearGradient></defs><rect width=\"600\" height=\"400\" fill=\"url(#bg)\"/><rect y=\"320\" width=\"600\" height=\"80\" fill=\"#000\" opacity=\".06\"/><ellipse cx=\"300\" cy=\"330\" rx=\"130\" ry=\"14\" fill=\"#000\" opacity=\".15\"/><path d=\"M270 70h60v70c80 40 90 170-30 180c-120-10-110-140-30-180z\" fill=\"#8b6fb0\"/><path d=\"M270 70h60v70c80 40 90 170-30 180c-120-10-110-140-30-180z\" fill=\"url(#sh)\"/><rect x=\"262\" y=\"62\" width=\"76\" height=\"14\" rx=\"7\" fill=\"#a98bcb\"/><path d=\"M300 62v-50M300 40c-30-10-45-30-45-30c30-5 45 10 45 30zM300 30c30-10 45-30 45-30c-30-5-45 10-45 30z\" stroke=\"#4d8a4d\" stroke-width=\"4\" fill=\"#5aa05a\"/></svg>"};

/* Real photographs from Unsplash (free Unsplash License).
   If a photo cannot load, the built-in illustration is shown instead. */
const PHOTOS = {
  candle: "a6RhrlYuGAA",
  cushion: "nzyQEhd2GIc",
  vase: "azhcOje9rHM",
  lamp: "PhwbTwdZ3f4",
  throw: "MrHyu5Zi0II",
  mirror: "H62-0EYxzSE",
  frame: "qWsVgxgo1-E",
  pot: "3ORp4RJu8-c"
};
function key(p) { return p.file.split("/").pop().replace(".svg", ""); }
function art(p) { return "https://unsplash.com/photos/" + PHOTOS[key(p)] + "/download?force=true&w=640"; }
function imgFallback(img) {
  img.onerror = null;
  img.src = "data:image/svg+xml," + encodeURIComponent(EMBEDDED[img.dataset.key]);
}
function imgTag(p) {
  return "<img src='" + art(p) + "' data-key='" + key(p) + "' alt='" + p.alt +
    "' width='600' height='400' onerror='imgFallback(this)'>";
}

/* ---------- State and helpers ---------- */
const $ = (id) => document.getElementById(id);
const money = (n) => "£" + n.toFixed(2);
const byId = (id) => products.find((p) => p.id === Number(id));
let cart = [];
let activeProduct = null;
let lastFocus = null;
let checkoutOpen = false;
const interest = { cats: {}, seen: new Set() };

function say(msg) {
  const live = $("live");
  live.textContent = "";
  setTimeout(() => { live.textContent = msg; }, 60);
}

/* ---------- Product cards ---------- */
function cardHTML(p, prefix) {
  const hid = prefix + "-t" + p.id;
  return "<li><article class='card' aria-labelledby='" + hid + "'>" +
    imgTag(p) +
    "<h3 id='" + hid + "'>" + p.name + "</h3>" +
    "<p>" + p.category + "</p><p class='price'>" + money(p.price) + "</p>" +
    "<div class='row'>" +
    "<button type='button' data-view='" + p.id + "' aria-label='View details for " + p.name + "'>Details</button>" +
    "<button type='button' data-add='" + p.id + "' aria-label='Add " + p.name + " to cart'>Add to cart</button>" +
    "</div></article></li>";
}

function renderList(listId, items) {
  $(listId).innerHTML = items.map((p) => cardHTML(p, listId)).join("");
}

function renderProducts() {
  const cat = $("category").value;
  const sort = $("sort").value;
  let items = products.filter((p) => cat === "all" || p.category === cat);
  if (sort === "asc") items = items.slice().sort((a, b) => a.price - b.price);
  if (sort === "desc") items = items.slice().sort((a, b) => b.price - a.price);
  renderList("product-list", items);
  const label = cat === "all" ? "all categories" : cat;
  $("result-count").textContent = "Showing " + items.length + " product" + (items.length === 1 ? "" : "s") + " in " + label + ".";
}

/* ---------- Recommendations ---------- */
function record(p) {
  interest.cats[p.category] = (interest.cats[p.category] || 0) + 1;
  interest.seen.add(p.id);
}

function renderRecs() {
  const entries = Object.entries(interest.cats).sort((a, b) => b[1] - a[1]);
  let recs;
  if (!entries.length) {
    recs = [byId(1), byId(5), byId(6)];
    $("rec-note").textContent = "View a product's details or add one to your cart and we will suggest similar items.";
  } else {
    const top = entries[0][0];
    const fresh = products.filter((p) => !interest.seen.has(p.id));
    const same = fresh.filter((p) => p.category === top);
    const rest = fresh.filter((p) => p.category !== top);
    recs = same.concat(rest).slice(0, 3);
    $("rec-note").textContent = "Because you showed interest in " + top + ", you might also like:";
  }
  renderList("rec-list", recs);
}

/* ---------- Dialog helpers ---------- */
function openDialog(dlg) {
  const a = document.activeElement;
  lastFocus = a ? { id: a.id, view: a.dataset.view, add: a.dataset.add, list: a.closest("ul") ? a.closest("ul").id : "" } : null;
  dlg.showModal();
}

function restoreFocus() {
  renderRecs();
  let el = null;
  if (lastFocus) {
    if (lastFocus.id) el = $(lastFocus.id);
    else if (lastFocus.view) el = document.querySelector("#" + lastFocus.list + " [data-view='" + lastFocus.view + "']");
    else if (lastFocus.add) el = document.querySelector("#" + lastFocus.list + " [data-add='" + lastFocus.add + "']");
  }
  (el || $("main")).focus();
}

document.querySelectorAll("dialog").forEach((d) => d.addEventListener("close", restoreFocus));
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));

/* ---------- Product details ---------- */
function showDetails(p) {
  activeProduct = p;
  record(p);
  $("detail-title").textContent = p.name;
  $("detail-body").innerHTML = imgTag(p) +
    "<p>" + p.desc + "</p><p><strong>Category:</strong> " + p.category + "</p><p class='price'>" + money(p.price) + "</p>";
  openDialog($("detail-dialog"));
}

/* ---------- Cart ---------- */
function addToCart(p) {
  const line = cart.find((l) => l.id === p.id);
  if (line) line.qty += 1; else cart.push({ id: p.id, qty: 1 });
  record(p);
  updateCount();
  say(p.name + " added to cart. Cart has " + cartItems() + " item" + (cartItems() === 1 ? "" : "s") + ".");
}

const cartItems = () => cart.reduce((n, l) => n + l.qty, 0);
const cartTotal = () => cart.reduce((n, l) => n + l.qty * byId(l.id).price, 0);
function updateCount() { $("cart-count").textContent = cartItems(); }

function renderCart(focusSel) {
  const body = $("cart-body");
  if (!cart.length) {
    body.innerHTML = "<p>Your cart is empty.</p>";
    $("checkout-btn").hidden = true;
    $("checkout").hidden = true;
    return;
  }
  let rows = cart.map((l) => {
    const p = byId(l.id);
    return "<tr><th scope='row'>" + p.name + "</th>" +
      "<td><button type='button' class='qty' data-dec='" + p.id + "' aria-label='Decrease quantity of " + p.name + "'>−</button> " +
      "<span aria-label='Quantity'>" + l.qty + "</span> " +
      "<button type='button' class='qty' data-inc='" + p.id + "' aria-label='Increase quantity of " + p.name + "'>+</button></td>" +
      "<td class='num'>" + money(p.price * l.qty) + "</td>" +
      "<td><button type='button' data-rem='" + p.id + "' aria-label='Remove " + p.name + " from cart'>Remove</button></td></tr>";
  }).join("");
  body.innerHTML = "<table><caption class='sr-only'>Items in your cart</caption><thead><tr><th scope='col'>Product</th>" +
    "<th scope='col'>Quantity</th><th scope='col'>Price</th><th scope='col'><span class='sr-only'>Actions</span></th></tr></thead>" +
    "<tbody>" + rows + "</tbody><tfoot><tr><th scope='row' colspan='2'>Total</th><td class='num'><strong>" +
    money(cartTotal()) + "</strong></td><td></td></tr></tfoot></table>";
  $("checkout-btn").hidden = checkoutOpen;
  $("checkout").hidden = !checkoutOpen;
  if (focusSel) { const el = body.querySelector(focusSel); if (el) el.focus(); }
}

function openCart() {
  checkoutOpen = false;
  renderCart();
  openDialog($("cart-dialog"));
}

function changeQty(id, delta) {
  const line = cart.find((l) => l.id === Number(id));
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) { removeLine(id); return; }
  const p = byId(id);
  say(p.name + " quantity " + line.qty + ". Total " + money(cartTotal()) + ".");
  updateCount();
  renderCart((delta > 0 ? "[data-inc='" : "[data-dec='") + id + "']");
}
function body_focus(sel) { const el = $("cart-body").querySelector(sel); if (el) el.focus(); }

function removeLine(id) {
  const p = byId(id);
  cart = cart.filter((l) => l.id !== Number(id));
  updateCount();
  say(p.name + " removed from cart. Total " + money(cartTotal()) + ".");
  renderCart();
  const b = $("cart-body");
  if (cart.length) body_focus("button"); else { b.setAttribute("tabindex", "-1"); b.focus(); }
}

/* ---------- Checkout ---------- */
const rules = {
  name: [(v) => v.trim().length >= 2, "Enter your full name."],
  email: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), "Enter a valid email address, for example name@example.com."],
  address: [(v) => v.trim().length >= 5, "Enter your delivery address."],
  postcode: [(v) => /^\d{5,6}$/.test(v.trim()), "Enter a postcode with 5 or 6 digits."]
};

function validate() {
  let firstBad = null;
  const msgs = [];
  Object.keys(rules).forEach((key) => {
    const input = $(key);
    const ok = rules[key][0](input.value);
    $(key + "-err").textContent = ok ? "" : rules[key][1];
    if (ok) input.removeAttribute("aria-invalid"); else {
      input.setAttribute("aria-invalid", "true");
      msgs.push(rules[key][1]);
      if (!firstBad) firstBad = input;
    }
  });
  if (firstBad) { say("Form has " + msgs.length + " error" + (msgs.length === 1 ? "" : "s") + ". " + msgs[0]); firstBad.focus(); }
  return !firstBad;
}

$("checkout-btn").addEventListener("click", () => {
  checkoutOpen = true;
  renderCart();
  $("name").focus();
});

$("checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;
  const ref = "HH-" + Math.floor(100000 + Math.random() * 900000);
  const total = money(cartTotal());
  const who = $("name").value.trim();
  cart = [];
  updateCount();
  checkoutOpen = false;
  $("checkout").reset();
  $("checkout").hidden = true;
  $("checkout-btn").hidden = true;
  const body = $("cart-body");
  body.innerHTML = "<div class='confirm'><h3 id='confirm-h' tabindex='-1'>Thank you, " + who.replace(/[<>&]/g, "") +
    "!</h3><p>Your order <strong>" + ref + "</strong> for " + total + " has been placed (prototype only, no payment taken).</p></div>";
  $("confirm-h").focus();
  say("Order confirmed. Reference " + ref + ".");
});

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.view) showDetails(byId(t.dataset.view));
  else if (t.dataset.add) addToCart(byId(t.dataset.add));
  else if (t.dataset.inc) changeQty(t.dataset.inc, 1);
  else if (t.dataset.dec) changeQty(t.dataset.dec, -1);
  else if (t.dataset.rem) removeLine(t.dataset.rem);
});

$("detail-add").addEventListener("click", () => { if (activeProduct) addToCart(activeProduct); });
$("open-cart").addEventListener("click", openCart);
$("category").addEventListener("change", renderProducts);
$("sort").addEventListener("change", renderProducts);

/* ---------- Display settings ---------- */
let size = 100;
$("contrast").addEventListener("click", (e) => {
  const on = document.body.classList.toggle("hc");
  e.currentTarget.setAttribute("aria-pressed", String(on));
  say(on ? "High contrast on." : "High contrast off.");
});
function setSize(delta) {
  const next = Math.min(150, Math.max(90, size + delta));
  if (next === size) { say("Text size is at its limit."); return; }
  size = next;
  document.documentElement.style.fontSize = size + "%";
  say("Text size " + size + " percent.");
}
$("text-up").addEventListener("click", () => setSize(10));
$("text-down").addEventListener("click", () => setSize(-10));

/* ---------- Photo credits ---------- */
$("credits").innerHTML = products.map((p) =>
  "<li><a href='https://unsplash.com/photos/" + PHOTOS[key(p)] + "'>" + p.name + " photo</a></li>").join("");

/* ---------- Start ---------- */
renderProducts();
renderRecs();
