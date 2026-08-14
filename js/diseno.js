document.addEventListener("DOMContentLoaded", function () {
  var data = window.STUDIO_DATA;
  var store = window.STUDIO_STORE;
  var ui = window.STUDIO_UI;
  var wa = window.STUDIO_WA;

  var params = new URLSearchParams(window.location.search);
  var slug = params.get("slug");
  var design = slug ? data.bySlug(slug) : null;
  var content = document.getElementById("detail-content");
  var bc = document.getElementById("bc-design");

  if (!design) {
    document.title = "Diseño no encontrado — STUDIO 22";
    bc.textContent = "No encontrado";
    content.innerHTML =
      '<div class="empty-state">' +
      "<p>No encontramos ese diseño.</p>" +
      '<a class="btn btn--dark btn--sm" href="catalogo.html">Volver al catálogo</a>' +
      "</div>";
    return;
  }

  document.title = design.title + " — " + design.ref + " · STUDIO 22";
  bc.textContent = design.ref;

  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", design.description);

  var fav = store.favorites.has(design.slug);
  var isInSelection = store.selection.has(design.slug);
  var isVipMember = store.auth.isVip();

  var badges = [];
  if (design.vip) badges.push('<span class="badge badge--vip">Exclusivo VIP</span>');
  if (design.exclusive) badges.push('<span class="badge badge--exclusive">Diseño exclusivo</span>');

  var availability = {
    "disponible": ["Disponible", "Reservá tu fecha por WhatsApp."],
    "reservado": ["Reservado", "Escribinos para quedar en lista de espera."],
    "bajo-demanda": ["Baja demanda", "Disponible por tiempo limitado."]
  }[design.availability] || ["Disponible", ""];

  var vipNote = "";
  if (design.vip && !isVipMember) {
    vipNote =
      '<div class="legal-note" style="border-color:var(--c-ink);background:var(--c-ink);color:var(--c-white)">' +
      "<strong>Diseño exclusivo del Club VIP.</strong> Unite al club para agendar esta pieza y acceder a lanzamientos anticipados. " +
      '<a href="vip.html" class="text-link" style="color:var(--c-wa)">Ver beneficios</a>' +
      "</div>";
  }

  content.innerHTML =
    '<div class="detail-grid">' +
    '<div>' +
    '<div class="detail-media">' +
    '<img id="detail-main-img" src="' + design.images[0] + '" alt="' + design.title + ' — ' + design.ref + ' de STUDIO 22">' +
    "</div>" +
    '<div class="detail-thumbs" id="detail-thumbs">' +
    design.images.map(function (img, i) {
      return '<button class="' + (i === 0 ? "is-active" : "") + '" data-img="' + img + '" aria-label="Ver imagen ' + (i + 1) + '"><img src="' + img + '" alt="" loading="lazy"></button>';
    }).join("") +
    "</div>" +
    "</div>" +
    '<div class="detail-info">' +
    '<div class="flex gap-1 flex-wrap" style="margin-bottom:10px">' + badges.join("") + "</div>" +
    '<h1>' + design.title + "</h1>" +
    '<span class="detail-ref">' + design.ref + " · " + data.categoryLabel(design.category) + "</span>" +
    '<p class="detail-desc">' + design.description + "</p>" +
    '<div class="detail-meta">' +
    '<div class="dm"><span>Estilo</span><b>' + design.style + "</b></div>" +
    '<div class="dm"><span>Tamaño sugerido</span><b>' + design.size + "</b></div>" +
    '<div class="dm"><span>Zona sugerida</span><b>' + design.zone + "</b></div>" +
    '<div class="dm"><span>Precio orientativo</span><b>' + (design.price || "A consultar") + "</b></div>" +
    '<div class="dm"><span>Disponibilidad</span><b>' + availability[0] + "</b></div>" +
    '<div class="dm"><span>Disponible en</span><b>Palermo, BA</b></div>' +
    "</div>" +
    "<p class='small muted' style='margin-top:12px'>" + availability[1] + "</p>" +
    vipNote +
    '<div class="detail-actions">' +
    '<button class="btn btn--dark" data-add-selection="' + design.slug + '">' + ui.icon("plus") + '<span class="sel-label">' + (isInSelection ? "Ya está en tu selección" : "Agregar a mi selección") + "</span></button>" +
    '<a class="btn btn--wa" href="' + wa.url(wa.designMessage(design)) + '" target="_blank" rel="noopener">' + ui.icon("whatsapp") + "Consultar por WhatsApp</a>" +
    '<button class="icon-btn" data-fav="' + design.slug + '" aria-label="Guardar en favoritos" style="border:1px solid var(--c-line-light);width:52px;height:52px;border-radius:50%" aria-pressed="' + fav + '">' + (fav ? ui.icon("heartFill") : ui.icon("heart")) + "</button>" +
    "</div>" +
    '<div class="detail-tags">' +
    (design.tags || []).map(function (t) { return '<span class="sr-tag">' + t + "</span>"; }).join("") +
    "</div>" +
    "</div>" +
    "</div>";

  var mainImg = document.getElementById("detail-main-img");
  var thumbs = document.getElementById("detail-thumbs");
  thumbs.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-img]");
    if (!btn) return;
    mainImg.src = btn.dataset.img;
    thumbs.querySelectorAll("button").forEach(function (b) { b.classList.remove("is-active"); });
    btn.classList.add("is-active");
  });

  var selBtn = content.querySelector("[data-add-selection]");
  var selLabel = content.querySelector(".sel-label");
  function syncSelectionState() {
    var has = store.selection.has(design.slug);
    selLabel.textContent = has ? "Ya está en tu selección" : "Agregar a mi selección";
  }
  selBtn.addEventListener("click", function () { syncSelectionState(); });

  var relatedGrid = document.getElementById("related-grid");
  var related = data.designs
    .filter(function (d) { return d.slug !== design.slug && (d.category === design.category || d.style === design.style); })
    .concat(data.designs.filter(function (d) { return d.slug !== design.slug && d.category !== design.category && d.style !== design.style; }))
    .slice(0, 4);

  var frag = document.createDocumentFragment();
  related.forEach(function (d, i) {
    var card = window.DESIGN_CARD.render(d);
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--reveal-delay", (i * 80) + "ms");
    frag.appendChild(card);
  });
  relatedGrid.appendChild(frag);
  relatedGrid.querySelectorAll("[data-reveal]").forEach(function (el) { ui.observe(el); });
});
