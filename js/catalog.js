document.addEventListener("DOMContentLoaded", function () {
  var data = window.STUDIO_DATA;
  var grid = document.getElementById("catalog-grid");
  var countEl = document.getElementById("catalog-count");
  var emptyEl = document.getElementById("catalog-empty");
  var chipsWrap = document.getElementById("category-chips");

  var state = {
    category: getInitialCategory(),
    query: ""
  };

  function getInitialCategory() {
    var h = window.location.hash.replace("#", "");
    return h && data.categories.some(function (c) { return c.slug === h; }) ? h : "todos";
  }

  function renderChips() {
    var all = [{ slug: "todos", label: "Todos" }].concat(data.categories);
    var frag = document.createDocumentFragment();
    all.forEach(function (c) {
      var btn = document.createElement("button");
      btn.className = "chip" + (state.category === c.slug ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === c.slug));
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
      if (state.category === "todos") history.replaceState(null, "", window.location.pathname);
      else history.replaceState(null, "", window.location.pathname + "#" + state.category);
      renderChips();
      renderGrid();
    });
  }

  function filtered() {
    return data.designs.filter(function (d) {
      if (state.category !== "todos" && d.category !== state.category) return false;
      if (state.query) {
        var q = state.query.toLowerCase();
        var hay = (d.title + " " + d.ref + " " + d.style + " " + d.description + " " + (d.tags || []).join(" ")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderGrid() {
    var list = filtered();
    grid.innerHTML = "";
    countEl.textContent = list.length + (list.length === 1 ? " diseño" : " diseños");
    emptyEl.hidden = list.length > 0;

    var frag = document.createDocumentFragment();
    list.forEach(function (d, i) {
      var card = window.DESIGN_CARD.render(d);
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--reveal-delay", ((i % 8) * 60) + "ms");
      frag.appendChild(card);
    });
    grid.appendChild(frag);
    grid.querySelectorAll("[data-reveal]").forEach(function (el) {
      window.STUDIO_UI.observe(el);
    });
  }

  var searchInput = document.createElement("div");
  searchInput.className = "field";
  searchInput.style.flex = "1 1 260px";
  searchInput.style.margin = "0";
  searchInput.innerHTML =
    '<label for="catalog-search" class="visually-hidden">Buscar diseño</label>' +
    '<input id="catalog-search" type="search" placeholder="Buscar por estilo, palabra o diseño...">';
  chipsWrap.parentElement.insertBefore(searchInput, chipsWrap.nextSibling);

  var input = searchInput.querySelector("input");
  var debounce;
  input.addEventListener("input", function () {
    clearTimeout(debounce);
    debounce = setTimeout(function () {
      state.query = input.value.trim();
      renderGrid();
    }, 220);
  });

  renderChips();
  renderGrid();
});
