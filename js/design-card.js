window.DESIGN_CARD = (function () {
  var ui = window.STUDIO_UI;
  var store = window.STUDIO_STORE;
  var data = window.STUDIO_DATA;
  var wa = window.STUDIO_WA;

  function availabilityLabel(d) {
    return d.availability === "disponible" ? "Disponible" : d.availability === "reservado" ? "Reservado" : "Bajo demanda";
  }

  function render(design) {
    var card = document.createElement("article");
    card.className = "design-card";
    card.dataset.slug = design.slug;

    var tags = [];
    if (design.vip) tags.push('<span class="badge badge--vip">VIP</span>');
    if (design.exclusive) tags.push('<span class="badge badge--exclusive">Exclusivo</span>');

    var favState = store.favorites.has(design.slug);
    var selState = store.selection.has(design.slug);

    card.innerHTML =
      '<div class="card-media">' +
      '<img src="' + design.images[0] + '" alt="' + design.title + ' — ' + design.ref + ' de STUDIO 22" loading="lazy">' +
      '<div class="card-tags">' + tags.join("") + "</div>" +
      '<button class="card-fav' + (favState ? " is-active" : "") + '" data-fav="' + design.slug + '" aria-label="Guardar en favoritos" aria-pressed="' + favState + '">' +
      (favState ? ui.icon("heartFill") : ui.icon("heart")) +
      "</button>" +
      "</div>" +
      '<div class="card-body">' +
      '<div class="card-title-row">' +
      '<span class="card-ref">' + design.ref + "</span>" +
      '<span class="card-cat">' + data.categoryLabel(design.category) + "</span>" +
      "</div>" +
      '<div class="card-price">' + (design.vip && !store.auth.isVip() ? "Exclusivo VIP" : design.price || "Consultar precio") + "</div>" +
      '<div class="card-actions">' +
      '<a class="btn btn--ghost btn--sm" href="diseno.html?slug=' + design.slug + '">Ver diseño</a>' +
      '<button class="btn btn--ghost btn--sm btn--icon-only' + (selState ? " is-active" : "") + '" data-add-selection="' + design.slug + '" aria-label="' + (selState ? "Quitar de la selección" : "Agregar a la selección") + '" aria-pressed="' + selState + '">' +
      (selState ? ui.icon("check") : ui.icon("plus")) +
      "</button>" +
      '<a class="btn btn--wa btn--sm btn--icon-only" href="' + wa.url(wa.designMessage(design)) + '" target="_blank" rel="noopener" aria-label="Consultar ' + design.ref + ' por WhatsApp">' + ui.icon("whatsapp") + "</a>" +
      "</div>" +
      "</div>";

    return card;
  }

  function syncCardSelection(btn, design) {
    var active = store.selection.has(design.slug);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.setAttribute("aria-label", active ? "Quitar de la selección" : "Agregar a la selección");
    btn.innerHTML = active ? ui.icon("check") : ui.icon("plus");
  }

  function bindGlobal() {
    document.addEventListener("click", function (e) {
      var fav = e.target.closest("[data-fav]");
      if (fav) {
        e.preventDefault();
        var slug = fav.getAttribute("data-fav");
        var design = data.bySlug(slug);
        if (!design) return;
        if (!store.auth.isLoggedIn()) {
          ui.toast("Creá tu cuenta para guardar favoritos.");
          setTimeout(function () { window.location.href = "auth.html?next=" + encodeURIComponent(window.location.href); }, 900);
          return;
        }
        var active = store.favorites.toggle(slug);
        fav.classList.toggle("is-active", active);
        fav.setAttribute("aria-pressed", String(active));
        fav.innerHTML = active ? ui.icon("heartFill") : ui.icon("heart");
        ui.toast(active ? design.ref + " guardado en favoritos" : design.ref + " removido de favoritos", "ok");
        return;
      }

      var sel = e.target.closest("[data-add-selection]");
      if (sel) {
        e.preventDefault();
        var slug = sel.getAttribute("data-add-selection");
        var design = data.bySlug(slug);
        if (!design) return;
        var list = store.selection.toggle(slug);
        ui.updateSelectionUI();
        var added = list.indexOf(slug) !== -1;
        ui.toast(added ? design.ref + " agregado a tu selección" : design.ref + " removido de tu selección", "ok");
        var card = sel.closest(".design-card");
        if (card && card.dataset.slug === slug) {
          syncCardSelection(sel, design);
        }
      }
    });
  }

  return {
    render: render,
    bindGlobal: bindGlobal,
    availabilityLabel: availabilityLabel
  };
})();
