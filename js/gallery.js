document.addEventListener("DOMContentLoaded", function () {
  var data = window.STUDIO_DATA;
  var ui = window.STUDIO_UI;

  var chipsWrap = document.getElementById("gallery-chips");
  var grid = document.getElementById("gallery-grid");
  var emptyEl = document.getElementById("gallery-empty");
  var state = { category: "todos" };

  var lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML =
    '<button class="lb-btn lb-close" data-lb="close" aria-label="Cerrar">' + ui.icon("close") + "</button>" +
    '<button class="lb-btn lb-prev" data-lb="prev" aria-label="Anterior">' + ui.icon("arrowLeft") + "</button>" +
    '<img src="" alt="Vista ampliada">' +
    '<button class="lb-btn lb-next" data-lb="next" aria-label="Siguiente">' + ui.icon("arrowRight") + "</button>" +
    '<span class="lb-cap"></span>';
  document.body.appendChild(lightbox);

  var current = [];

  function openLb(index) {
    var item = current[index];
    if (!item) return;
    lightbox.classList.add("is-open");
    lightbox.querySelector("img").src = item.img;
    lightbox.querySelector("img").alt = item.title + " — STUDIO 22";
    lightbox.querySelector(".lb-cap").textContent = item.title + " · " + item.category;
    lightbox.dataset.index = String(index);
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function step(dir) {
    var i = (parseInt(lightbox.dataset.index, 10) + dir + current.length) % current.length;
    openLb(i);
  }

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) { closeLb(); return; }
    var btn = e.target.closest("[data-lb]");
    if (!btn) return;
    if (btn.dataset.lb === "close") closeLb();
    else if (btn.dataset.lb === "prev") step(-1);
    else if (btn.dataset.lb === "next") step(1);
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  function renderChips() {
    var frag = document.createDocumentFragment();
    data.galleryCategories.forEach(function (c) {
      var btn = document.createElement("button");
      btn.className = "chip" + (state.category === c.slug ? " is-active" : "");
      btn.textContent = c.label;
      btn.dataset.slug = c.slug;
      frag.appendChild(btn);
    });
    chipsWrap.innerHTML = "";
    chipsWrap.appendChild(frag);

    chipsWrap.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      state.category = chip.dataset.slug;
      renderChips();
      renderGrid();
    });
  }

  function renderGrid() {
    var list = data.gallery.filter(function (g) {
      return state.category === "todos" || g.category === state.category;
    });
    current = list;
    grid.innerHTML = "";
    emptyEl.hidden = list.length > 0;

    var frag = document.createDocumentFragment();
    list.forEach(function (g, i) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "gallery-item" + (g.ratio === "wide" ? " gallery-item--wide" : "");
      el.style.textAlign = "left";
      el.dataset.index = String(i);
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", ((i % 8) * 50) + "ms");
      el.innerHTML =
        '<div class="gi-media"><img src="' + g.img + '" alt="' + g.title + ' — trabajo de STUDIO 22" loading="lazy">' +
        '<div class="gi-overlay"><span class="gi-cap">' + g.title + '</span><span class="gi-cat">' + g.category + "</span></div></div>";
      el.addEventListener("click", function () { openLb(parseInt(el.dataset.index, 10)); });
      frag.appendChild(el);
    });
    grid.appendChild(frag);
    grid.querySelectorAll("[data-reveal]").forEach(function (el) { ui.observe(el); });
  }

  renderChips();
  renderGrid();
});
