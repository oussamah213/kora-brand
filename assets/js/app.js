/* ==========================================================================
   Kora — The Personal Edit (v1)
   Storefront interactions: catalogue, filters, quick view, search, cart, timers.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Data ---------- */

  var FREE_SHIP = 150;
  var CART_KEY = "kora-cart-v1";
  var WISH_KEY = "kora-wish-v1";

  var PRODUCTS = [
    {
      id: "trench",
      name: "Caped Belted Trench",
      cat: "outerwear",
      catLabel: "Outerwear",
      price: 248,
      compareAt: 320,
      badge: "sale",
      colors: ["#efe6cf", "#c9b79a", "#1f1c19"],
      img: "assets/img/p5.webp",
      desc: "A fluid trench with a storm cape and a self-tie belt, cut from water-repellent cotton gabardine. Layer it over knitwear well into winter."
    },
    {
      id: "collar",
      name: "Sculpted Collar Blouse",
      cat: "tops",
      catLabel: "Tops",
      price: 94,
      badge: null,
      colors: ["#e9dcc9", "#f7f4ee"],
      img: "assets/img/p13.webp",
      desc: "A softly structured blouse with a sculpted collar and covered buttons. The drape falls straight from the shoulder for a clean line."
    },
    {
      id: "vest",
      name: "Sleeveless Knit Vest",
      cat: "knitwear",
      catLabel: "Knitwear",
      price: 78,
      compareAt: 96,
      badge: "sale",
      colors: ["#e9e0d2", "#b6a58c", "#2a2724"],
      img: "assets/img/p10.webp",
      desc: "A fine-gauge vest with a deep V neck, made to sit over a crisp shirt or on its own. Soft merino blend, fully fashioned edges."
    },
    {
      id: "hooded",
      name: "Hooded Utility Jacket",
      cat: "outerwear",
      catLabel: "Outerwear",
      price: 186,
      compareAt: 240,
      badge: "new",
      colors: ["#f4f0e7", "#22201d"],
      img: "assets/img/p6.webp",
      desc: "An easy hooded jacket in brushed cotton twill with snap buttons and a relaxed shoulder. The everyday layer for cold mornings."
    },
    {
      id: "eyelet",
      name: "Eyelet Sleeve Tee",
      cat: "tops",
      catLabel: "Tops",
      price: 68,
      badge: "new",
      colors: ["#fbf9f5", "#1e1c1a"],
      img: "assets/img/p11.webp",
      desc: "A clean crew-neck tee finished with broderie eyelet sleeves. Heavyweight jersey that holds its shape wash after wash."
    },
    {
      id: "poplin",
      name: "Puff-Sleeve Poplin Blouse",
      cat: "tops",
      catLabel: "Tops",
      price: 104,
      compareAt: 130,
      badge: "sale",
      colors: ["#f2ead8", "#d9c8ae"],
      img: "assets/img/p14.webp",
      desc: "Crisp organic poplin with a gathered puff sleeve and a neat placket. Tuck it into tailored trousers or wear it loose."
    },
    {
      id: "offshoulder",
      name: "Off-Shoulder Ribbed Knit",
      cat: "knitwear",
      catLabel: "Knitwear",
      price: 88,
      badge: "best",
      colors: ["#aeb0b4", "#232323", "#e8dfd1"],
      img: "assets/img/p12.webp",
      desc: "A ribbed long-sleeve framed by a wide off-shoulder neckline. Stretchy, breathable and made for transitional weather."
    },
    {
      id: "splatter",
      name: "Splatter Print Shirt",
      cat: "tops",
      catLabel: "Tops",
      price: 112,
      compareAt: 140,
      badge: "sale",
      colors: ["#f6f4ef", "#1c1c1c"],
      img: "assets/img/p4.webp",
      desc: "An oversized shirt in cotton sateen, hand-finished with an ink splatter print. No two pieces are exactly alike."
    },
    {
      id: "linen",
      name: "Linen Box Jacket",
      cat: "essentials",
      catLabel: "Essentials",
      price: 98,
      badge: "new",
      colors: ["#e9e2d1", "#b8a98d", "#3a3a3a"],
      img: "assets/img/p7.webp",
      desc: "A short-sleeve boxy jacket in washed linen with a camp collar and tonal buttons. Breathable, relaxed, quietly polished."
    },
    {
      id: "stripe",
      name: "Riviera Stripe Shirt",
      cat: "essentials",
      catLabel: "Essentials",
      price: 92,
      badge: null,
      colors: ["#f4f2ec", "#7c8fa3"],
      img: "assets/img/p16.webp",
      desc: "A lightweight striped shirt in slub cotton, cut for warm days. Wear it buttoned with shorts or open over a tee."
    },
    {
      id: "denim",
      name: "Draped Denim Jacket",
      cat: "outerwear",
      catLabel: "Outerwear",
      price: 154,
      badge: "best",
      colors: ["#b9c9da", "#3c4a5a"],
      img: "assets/img/p9.webp",
      desc: "A softer take on the denim jacket: draped shoulder, warm mid-blue wash, and a cut that layers over knits and tees alike."
    },
    {
      id: "belted",
      name: "Belted Shirt Dress",
      cat: "essentials",
      catLabel: "Essentials",
      price: 162,
      badge: "best",
      colors: ["#f1e8d4", "#d6c5a5"],
      img: "assets/img/p15.webp",
      desc: "A longline shirt dress in cupro blend with a pointed collar and a wide tie belt. One piece, finished in seconds."
    }
  ];

  var CAT_LABEL = { tops: "Tops", outerwear: "Outerwear", knitwear: "Knitwear", essentials: "Essentials", all: "All pieces" };
  var FILTERS = ["all", "tops", "outerwear", "knitwear", "essentials", "saved"];
  var FLASH_IDS = ["trench", "poplin", "vest", "splatter"];

  /* ---------- Helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function money(n) { return "$" + Number(n).toFixed(2); }
  function discount(p) { return p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0; }
  function icon(id, cls) { return '<svg class="icon ' + (cls || "") + '"><use href="#i-' + id + '"/></svg>'; }
  function read(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  var state = {
    filter: "all",
    cart: {},
    wish: [],
    qvId: null,
    qvQty: 1,
    qvColor: 0,
    active: null
  };

  /* ---------- Restore saved state ---------- */

  (function restore() {
    var savedCart = read(CART_KEY, {});
    if (savedCart && typeof savedCart === "object") {
      Object.keys(savedCart).forEach(function (id) {
        var qty = parseInt(savedCart[id], 10);
        if (byId(id) && qty > 0) state.cart[id] = Math.min(qty, 99);
      });
    }
    var savedWish = read(WISH_KEY, []);
    if (Array.isArray(savedWish)) {
      state.wish = savedWish.filter(function (id) { return !!byId(id); });
    }
  })();

  /* ---------- Elements ---------- */

  var grid = $("#productGrid");
  var flashGrid = $("#flashGrid");
  var cartItemsEl = $("#cartItems");
  var cartEmptyEl = $("#cartEmpty");
  var cartFootEl = $("#cartFoot");
  var shipEl = $(".ship");
  var scrim = $("#scrim");
  var toastEl = $("#toast");

  /* ---------- Toast ---------- */

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-show"); }, 2600);
  }

  /* ---------- Overlays (drawers, modal, search) ---------- */

  var openerMap = { searchBtn: "searchPanel", cartBtn: "cartDrawer", menuBtn: "navDrawer" };

  function openOverlay(el, opener) {
    if (state.active) closeOverlay(false);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    scrim.classList.add("is-open");
    document.body.classList.add("no-scroll");
    state.active = { el: el, opener: opener || document.activeElement };
    $$("[aria-controls]", document).forEach(function (btn) {
      if (btn.getAttribute("aria-controls") === el.id) btn.setAttribute("aria-expanded", "true");
    });
    var target = el.id === "searchPanel" ? $("#searchInput") : el.querySelector("[data-close]");
    if (target) setTimeout(function () { target.focus(); }, 120);
  }

  function closeOverlay(restoreFocus) {
    if (!state.active) return;
    var a = state.active;
    state.active = null;
    a.el.classList.remove("is-open");
    a.el.setAttribute("aria-hidden", "true");
    scrim.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    $$("[aria-controls]", document).forEach(function (btn) {
      if (btn.getAttribute("aria-controls") === a.el.id) btn.setAttribute("aria-expanded", "false");
    });
    if (restoreFocus !== false && a.opener && typeof a.opener.focus === "function") {
      a.opener.focus({ preventScroll: true });
    }
  }

  $$("[data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var goto = btn.getAttribute("data-goto");
      closeOverlay();
      if (goto) {
        var target = $(goto);
        if (target) setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
      }
    });
  });

  scrim.addEventListener("click", function () { closeOverlay(); });

  ["quickView", "searchPanel"].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("mousedown", function (e) {
      if (e.target === el) closeOverlay();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.active) closeOverlay();
  });

  /* ---------- Header: scroll state, buttons ---------- */

  var header = $(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $("#menuBtn").addEventListener("click", function () {
    openOverlay($("#navDrawer"), this);
  });
  $("#cartBtn").addEventListener("click", function () {
    openOverlay($("#cartDrawer"), this);
  });
  $("#searchBtn").addEventListener("click", function () {
    openSearch(this);
  });
  $("#wishBtn").addEventListener("click", function () {
    var savedTab = $('.tab[data-filter="saved"]');
    setFilter("saved");
    if (savedTab) savedTab.focus({ preventScroll: true });
    $("#edit").scrollIntoView({ behavior: "smooth", block: "start" });
    if (!state.wish.length) toast("No saved pieces yet — tap a heart to save one.");
  });

  /* ---------- Mobile nav accordions ---------- */

  $$(".navdrawer__group").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sub = btn.nextElementSibling;
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (sub) sub.classList.toggle("is-open", !open);
    });
  });

  /* ---------- Product rendering ---------- */

  function badgeHtml(p) {
    if (p.badge === "sale") return '<span class="badge badge--sale">-' + discount(p) + "%</span>";
    if (p.badge === "new") return '<span class="badge badge--new">New</span>';
    if (p.badge === "best") return '<span class="badge badge--best">Bestseller</span>';
    return "";
  }

  function dotsHtml(p, sizeCls) {
    return '<span class="dots ' + (sizeCls || "") + '">' + p.colors.map(function (c) {
      return '<span class="dot" style="background:' + c + '" aria-hidden="true"></span>';
    }).join("") + "</span>";
  }

  function cardHtml(p, index) {
    var saved = state.wish.indexOf(p.id) !== -1;
    return (
      '<article class="card" style="animation-delay:' + (index * 35) + 'ms">' +
        '<div class="card__media">' +
          '<button class="card__imgbtn" type="button" data-quick="' + p.id + '" aria-label="Quick view: ' + p.name + '">' +
            '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" width="800" height="1000">' +
          "</button>" +
          badgeHtml(p) +
          '<button class="wish" type="button" data-wish="' + p.id + '" aria-pressed="' + saved + '" aria-label="' + (saved ? "Remove " : "Save ") + p.name + (saved ? " from saved pieces" : " to saved pieces") + '">' +
            icon("heart") +
          "</button>" +
          '<button class="quick-add" type="button" data-add="' + p.id + '">' + icon("plus", "icon--sm") + "<span>Add to bag</span></button>" +
        "</div>" +
        '<div class="card__body">' +
          '<div class="card__meta"><span class="card__cat">' + p.catLabel + "</span>" + dotsHtml(p) + "</div>" +
          '<h3 class="card__name"><button type="button" data-quick="' + p.id + '">' + p.name + "</button></h3>" +
          '<div class="card__price"><span>' + money(p.price) + "</span>" + (p.compareAt ? "<s>" + money(p.compareAt) + "</s>" : "") + "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function filteredProducts() {
    if (state.filter === "saved") {
      return PRODUCTS.filter(function (p) { return state.wish.indexOf(p.id) !== -1; });
    }
    if (state.filter === "all") return PRODUCTS.slice();
    return PRODUCTS.filter(function (p) { return p.cat === state.filter; });
  }

  function renderGrid() {
    var list = filteredProducts();
    if (!list.length) {
      grid.innerHTML =
        '<div class="grid-empty">' +
          (state.filter === "saved"
            ? "<strong>No saved pieces yet</strong>Tap the heart on any piece to keep it here."
            : "<strong>Nothing here right now</strong>Try another category.") +
        "</div>";
      return;
    }
    grid.innerHTML = list.map(cardHtml).join("");
  }

  function renderFlash() {
    flashGrid.innerHTML = FLASH_IDS.map(function (id) {
      var p = byId(id);
      if (!p) return "";
      return (
        '<article class="flash-card">' +
          '<div class="flash-card__media">' +
            '<button type="button" data-quick="' + p.id + '" aria-label="Quick view: ' + p.name + '" style="display:block;width:100%;height:100%">' +
              '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" width="800" height="1000" style="height:100%">' +
            "</button>" +
          "</div>" +
          '<div class="flash-card__info">' +
            "<div>" +
              '<span class="flash-card__off">-' + discount(p) + "%</span>" +
              '<h3 class="flash-card__name"><button type="button" data-quick="' + p.id + '">' + p.name + "</button></h3>" +
            "</div>" +
            '<div class="flash-card__row">' +
              '<span class="flash-card__price">' + money(p.price) + (p.compareAt ? "<s>" + money(p.compareAt) + "</s>" : "") + "</span>" +
              '<button class="flash-card__add" type="button" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to bag">' + icon("plus", "icon--sm") + "</button>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- Filters ---------- */

  function setFilter(filter) {
    if (FILTERS.indexOf(filter) === -1) filter = "all";
    state.filter = filter;
    $$(".tab").forEach(function (tab) {
      tab.setAttribute("aria-selected", String(tab.getAttribute("data-filter") === filter));
    });
    renderGrid();
  }

  $$(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () { setFilter(tab.getAttribute("data-filter")); });
  });

  document.addEventListener("click", function (e) {
    var link = e.target.closest("[data-filter-link]");
    if (!link) return;
    var filter = link.getAttribute("data-filter-link");
    if (filter === "sale") {
      if (link.tagName !== "A") {
        e.preventDefault();
        var flash = $("#flash");
        if (flash) flash.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    setFilter(filter);
    if (link.tagName !== "A") {
      var edit = $("#edit");
      if (edit) edit.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ---------- Wishlist ---------- */

  function toggleWish(id) {
    var i = state.wish.indexOf(id);
    var adding = i === -1;
    if (adding) state.wish.push(id); else state.wish.splice(i, 1);
    write(WISH_KEY, state.wish);
    var p = byId(id);
    $$('[data-wish="' + id + '"]').forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(adding));
      btn.setAttribute("aria-label", (adding ? "Remove " : "Save ") + p.name + (adding ? " from saved pieces" : " to saved pieces"));
    });
    updateBadges();
    if (state.filter === "saved") renderGrid();
    toast(adding ? "Saved to your list" : "Removed from saved");
  }

  function updateBadges() {
    var count = Object.keys(state.cart).reduce(function (sum, id) { return sum + state.cart[id]; }, 0);
    var cartCount = $("#cartCount");
    cartCount.textContent = String(count);
    cartCount.hidden = count === 0;
    var wishCount = $("#wishCount");
    wishCount.textContent = String(state.wish.length);
    wishCount.hidden = state.wish.length === 0;
    var savedTabCount = $("#savedTabCount");
    savedTabCount.textContent = String(state.wish.length);
    savedTabCount.hidden = false;
    bump(cartCount);
  }

  function bump(el) {
    el.classList.remove("is-bump");
    void el.offsetWidth;
    el.classList.add("is-bump");
  }

  /* ---------- Cart ---------- */

  function cartCount() {
    return Object.keys(state.cart).reduce(function (sum, id) { return sum + state.cart[id]; }, 0);
  }

  function cartSubtotal() {
    return Object.keys(state.cart).reduce(function (sum, id) {
      var p = byId(id);
      return p ? sum + p.price * state.cart[id] : sum;
    }, 0);
  }

  function addToCart(id, qty) {
    var p = byId(id);
    if (!p) return;
    qty = Math.max(1, parseInt(qty, 10) || 1);
    state.cart[id] = Math.min((state.cart[id] || 0) + qty, 99);
    write(CART_KEY, state.cart);
    renderCart();
    toast(p.name + " added to your bag");
  }

  function setQty(id, qty) {
    if (!state.cart[id]) return;
    if (qty <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(qty, 99);
    write(CART_KEY, state.cart);
    renderCart();
  }

  function cartItemHtml(p, qty) {
    return (
      '<li class="cart-item" data-id="' + p.id + '">' +
        '<button class="cart-item__media" type="button" data-quick="' + p.id + '" aria-label="View ' + p.name + '">' +
          '<img src="' + p.img + '" alt="' + p.name + '" width="78" height="98">' +
        "</button>" +
        '<div class="cart-item__info">' +
          '<div class="cart-item__top">' +
            '<button class="cart-item__name" type="button" data-quick="' + p.id + '">' + p.name + "</button>" +
            '<button class="cart-item__remove" type="button" data-cart="remove" data-id="' + p.id + '" aria-label="Remove ' + p.name + ' from bag">' + icon("trash") + "</button>" +
          "</div>" +
          '<span class="cart-item__cat">' + p.catLabel + "</span>" +
          '<div class="cart-item__bottom">' +
            '<div class="qty" role="group" aria-label="Quantity for ' + p.name + '">' +
              '<button type="button" data-cart="dec" data-id="' + p.id + '" aria-label="Decrease quantity">' + icon("minus", "icon--xs") + "</button>" +
              "<span>" + qty + "</span>" +
              '<button type="button" data-cart="inc" data-id="' + p.id + '" aria-label="Increase quantity">' + icon("plus", "icon--xs") + "</button>" +
            "</div>" +
            '<span class="cart-item__price">' + money(p.price * qty) + (p.compareAt ? "<s>" + money(p.compareAt * qty) + "</s>" : "") + "</span>" +
          "</div>" +
        "</div>" +
      "</li>"
    );
  }

  function renderCart() {
    var ids = Object.keys(state.cart);
    var count = cartCount();
    var subtotal = cartSubtotal();

    cartItemsEl.innerHTML = ids.map(function (id) {
      var p = byId(id);
      return p ? cartItemHtml(p, state.cart[id]) : "";
    }).join("");

    var empty = count === 0;
    cartEmptyEl.hidden = !empty;
    cartItemsEl.hidden = empty;
    cartFootEl.hidden = empty;
    shipEl.hidden = empty;

    $("#cartSubtotal").textContent = money(subtotal);
    $("#cartHeadCount").textContent = empty ? "" : "(" + count + ")";

    if (!empty) {
      var remaining = Math.max(0, FREE_SHIP - subtotal);
      var pct = Math.min(100, Math.round((subtotal / FREE_SHIP) * 100));
      $("#shipMsg").innerHTML = remaining > 0
        ? "Add <strong>" + money(remaining) + "</strong> more for free shipping."
        : "You have unlocked <strong>free shipping</strong>.";
      $("#shipFill").style.width = pct + "%";
      $("#shipBar").setAttribute("aria-valuenow", String(pct));
    }

    updateBadges();
  }

  /* ---------- Quick view ---------- */

  var quickView = $("#quickView");
  var qvEls = {
    img: $("#qvImg"), cat: $("#qvCat"), name: $("#qvName"), price: $("#qvPrice"),
    compare: $("#qvCompare"), desc: $("#qvDesc"), colors: $("#qvColors"), qty: $("#qvQty")
  };

  function renderQvColors() {
    var p = byId(state.qvId);
    if (!p) return;
    qvEls.colors.innerHTML = p.colors.map(function (c, i) {
      return '<button type="button" class="dot' + (i === state.qvColor ? " is-active" : "") + '" style="background:' + c + '" data-qvcolor="' + i + '" aria-label="Colour ' + (i + 1) + '" aria-pressed="' + (i === state.qvColor) + '"></button>';
    }).join("");
  }

  function openQuickView(id) {
    var p = byId(id);
    if (!p) return;
    state.qvId = id;
    state.qvQty = 1;
    state.qvColor = 0;
    qvEls.img.src = p.img;
    qvEls.img.alt = p.name;
    qvEls.cat.textContent = p.catLabel;
    qvEls.name.textContent = p.name;
    qvEls.price.textContent = money(p.price);
    qvEls.compare.hidden = !p.compareAt;
    qvEls.compare.textContent = p.compareAt ? money(p.compareAt) : "";
    qvEls.desc.textContent = p.desc;
    qvEls.qty.textContent = "1";
    renderQvColors();
    openOverlay(quickView, document.activeElement);
  }

  $("#qvMinus").addEventListener("click", function () {
    state.qvQty = Math.max(1, state.qvQty - 1);
    qvEls.qty.textContent = String(state.qvQty);
  });
  $("#qvPlus").addEventListener("click", function () {
    state.qvQty = Math.min(10, state.qvQty + 1);
    qvEls.qty.textContent = String(state.qvQty);
  });
  qvEls.colors.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-qvcolor]");
    if (!btn) return;
    state.qvColor = parseInt(btn.getAttribute("data-qvcolor"), 10) || 0;
    renderQvColors();
  });
  $("#qvAdd").addEventListener("click", function () {
    if (!state.qvId) return;
    var id = state.qvId;
    closeOverlay(false);
    addToCart(id, state.qvQty);
  });

  /* ---------- Delegated clicks: quick view, add, wish, cart controls ---------- */

  document.addEventListener("click", function (e) {
    var quick = e.target.closest("[data-quick]");
    if (quick) {
      e.preventDefault();
      if (state.active && (state.active.el.id === "cartDrawer" || state.active.el.id === "navDrawer")) {
        closeOverlay(false);
      }
      openQuickView(quick.getAttribute("data-quick"));
      return;
    }

    var add = e.target.closest("[data-add]");
    if (add) {
      e.preventDefault();
      var id = add.getAttribute("data-add");
      addToCart(id, 1);
      if (add.classList.contains("quick-add")) {
        add.classList.add("is-added");
        var span = add.querySelector("span");
        var use = add.querySelector("use");
        if (span) span.textContent = "Added to bag";
        if (use) use.setAttribute("href", "#i-check");
        setTimeout(function () {
          add.classList.remove("is-added");
          if (span) span.textContent = "Add to bag";
          if (use) use.setAttribute("href", "#i-plus");
        }, 1300);
      }
      return;
    }

    var wish = e.target.closest("[data-wish]");
    if (wish) {
      e.preventDefault();
      toggleWish(wish.getAttribute("data-wish"));
      return;
    }

    var cartBtn = e.target.closest("[data-cart]");
    if (cartBtn) {
      var cid = cartBtn.getAttribute("data-id");
      var action = cartBtn.getAttribute("data-cart");
      var current = state.cart[cid] || 0;
      if (action === "inc") setQty(cid, current + 1);
      if (action === "dec") setQty(cid, current - 1);
      if (action === "remove") setQty(cid, 0);
      return;
    }
  });

  $("#checkoutBtn").addEventListener("click", function () {
    toast("This is a demo store — checkout is not connected.");
  });

  /* ---------- Flash sale countdown ---------- */

  function startCountdown() {
    var end = new Date();
    end.setHours(24, 0, 0, 0);
    var els = { h: $("#cdHours"), m: $("#cdMinutes"), s: $("#cdSeconds") };
    function pad(n) { return n < 10 ? "0" + n : String(n); }
    function tick() {
      var now = Date.now();
      if (now >= end.getTime()) {
        end = new Date();
        end.setHours(24, 0, 0, 0);
      }
      var diff = Math.max(0, end.getTime() - now);
      var h = Math.floor(diff / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      els.h.textContent = pad(h);
      els.m.textContent = pad(m);
      els.s.textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Search ---------- */

  var searchPanel = $("#searchPanel");
  var searchInput = $("#searchInput");
  var searchResults = $("#searchResults");
  var searchHint = $("#searchHint");
  var HINT_DEFAULT = "Try “trench”, “knit” or “blouse”.";

  function openSearch(opener) {
    openOverlay(searchPanel, opener);
    renderSearch(searchInput.value);
  }

  function renderSearch(query) {
    var q = (query || "").trim().toLowerCase();
    if (!q) {
      searchHint.textContent = HINT_DEFAULT;
      searchResults.innerHTML = "";
      return;
    }
    var matches = PRODUCTS.filter(function (p) {
      return (p.name + " " + p.catLabel + " " + p.desc).toLowerCase().indexOf(q) !== -1;
    });
    searchHint.textContent = matches.length
      ? matches.length + (matches.length === 1 ? " piece" : " pieces") + " found"
      : "No pieces match “" + query.trim() + "”.";
    searchResults.innerHTML = matches.length
      ? matches.map(function (p) {
          return (
            '<button class="search-item" type="button" data-search-id="' + p.id + '">' +
              '<img src="' + p.img + '" alt="" width="52" height="64">' +
              '<span class="search-item__text"><span class="search-item__name">' + p.name + '</span><span class="search-item__cat">' + p.catLabel + "</span></span>" +
              '<span class="search-item__price">' + money(p.price) + "</span>" +
            "</button>"
          );
        }).join("")
      : '<p class="search-empty">Try a broader word, like “shirt” or “coat”.</p>';
  }

  searchInput.addEventListener("input", function () { renderSearch(searchInput.value); });
  searchResults.addEventListener("click", function (e) {
    var item = e.target.closest("[data-search-id]");
    if (!item) return;
    var id = item.getAttribute("data-search-id");
    closeOverlay(false);
    openQuickView(id);
  });

  /* ---------- Newsletter ---------- */

  var newsForm = $("#newsForm");
  var newsEmail = $("#newsEmail");
  var newsNote = $("#newsNote");
  newsEmail.addEventListener("input", function () {
    newsEmail.removeAttribute("aria-invalid");
    newsNote.classList.remove("is-error");
    newsNote.textContent = "10% off your first order. Unsubscribe any time.";
  });
  newsForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!newsEmail.checkValidity()) {
      newsEmail.setAttribute("aria-invalid", "true");
      newsNote.textContent = "Please enter a valid email address.";
      newsNote.classList.add("is-error");
      newsEmail.focus();
      return;
    }
    newsForm.outerHTML =
      '<div class="news__done" role="status">' + icon("check") + "<span>You're on the list. Check your inbox for 10% off your first order.</span></div>";
    newsNote.classList.remove("is-error");
    newsNote.textContent = "Welcome to Kora — see you in your inbox.";
  });

  /* ---------- Reveal on scroll ---------- */

  (function reveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- Init ---------- */

  renderGrid();
  renderFlash();
  renderCart();
  startCountdown();
})();
