/* Luans Feuerzangenbowle: Menü, News und Jahreszahl.
   Die News-Inhalte selbst stehen in js/news.js. */

(function () {
  "use strict";

  /* ---------- Menü am Handy/Tablet ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* ---------- Jahreszahl im Footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- News ---------- */
  var data = window.LFZB_NEWS;
  if (!data) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function isExternal(url) {
    return /^https?:\/\//.test(url || "");
  }

  function setLink(a, url) {
    a.href = url;
    if (isExternal(url)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }

  function meta(item) {
    return [item.datum, item.quelle].filter(Boolean).join(" · ");
  }

  function image(item, className) {
    var img = el("img", className);
    img.src = item.bild;
    img.alt = item.bildBeschreibung || "";
    img.loading = "lazy";
    return img;
  }

  // Rote Leiste
  var ticker = document.getElementById("ticker");
  if (ticker && data.leiste && data.leiste.text) {
    document.getElementById("tickerText").textContent = data.leiste.text;
    document.getElementById("tickerTextKurz").textContent = data.leiste.textKurz || data.leiste.text;
    if (data.leiste.link) setLink(ticker, data.leiste.link);
    ticker.hidden = false;
  }

  var grid = document.getElementById("newsGrid");
  var items = data.meldungen || [];
  if (!grid || !items.length) return;

  // Große Karte
  var feature = items.filter(function (i) { return i.gross; })[0];
  if (feature) {
    var card = el("article", "news-feature");
    if (feature.bild) card.appendChild(image(feature));
    var body = el("div", "news-feature__body");
    body.appendChild(el("p", "news-meta", meta(feature)));
    body.appendChild(el("h3", null, feature.titel));
    if (feature.text) body.appendChild(el("p", "news-feature__text", feature.text));
    if (feature.link) {
      var more = el("a", "news-feature__link", (feature.linkText || "Mehr lesen") + " →");
      setLink(more, feature.link);
      body.appendChild(more);
    }
    card.appendChild(body);
    grid.appendChild(card);
  }

  // Kleine Karten
  var rest = items.filter(function (i) { return i !== feature; });
  if (rest.length) {
    var side = el("div", "news__side");
    rest.forEach(function (item) {
      var box = el(item.link ? "a" : "div", "news-item");
      if (item.link) setLink(box, item.link);
      if (item.dunkel) box.classList.add("news-item--dunkel");
      if (item.bild) {
        box.classList.add("news-item--bild");
        if (item.hochkant) box.classList.add("news-item--hochkant");
        box.appendChild(image(item));
      }
      var text = el("div");
      text.appendChild(el("p", "news-meta", meta(item)));
      text.appendChild(el("p", "news-item__title", item.titel));
      box.appendChild(text);
      side.appendChild(box);
    });
    grid.appendChild(side);
  }
})();
