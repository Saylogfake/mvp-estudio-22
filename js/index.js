document.addEventListener("DOMContentLoaded", function () {
  var ui = window.STUDIO_UI;
  var data = window.STUDIO_DATA;

  var featuredGrid = document.getElementById("featured-grid");
  if (featuredGrid) {
    var frag = document.createDocumentFragment();
    data.featuredSelection.forEach(function (id, i) {
      var design = data.designs.find(function (d) { return d.id === id; });
      if (!design) return;
      var card = window.DESIGN_CARD.render(design);
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--reveal-delay", (i * 90) + "ms");
      frag.appendChild(card);
    });
    featuredGrid.appendChild(frag);
  }

  var galleryPreview = document.getElementById("gallery-preview");
  if (galleryPreview) {
    var items = data.gallery.slice(0, 6);
    var gfrag = document.createDocumentFragment();
    items.forEach(function (g) {
      var el = document.createElement("a");
      el.className = "gallery-item" + (g.ratio === "wide" ? " gallery-item--wide" : "");
      el.href = "galeria.html";
      el.setAttribute("data-reveal", "");
      el.innerHTML =
        '<div class="gi-media"><img src="' + g.img + '" alt="' + g.title + ' — trabajo de STUDIO 22" loading="lazy">' +
        '<div class="gi-overlay"><span class="gi-cap">' + g.title + '</span><span class="gi-cat">' + g.category + "</span></div></div>";
      gfrag.appendChild(el);
    });
    galleryPreview.appendChild(gfrag);
  }

  var testimonials = document.getElementById("testimonials-grid");
  if (testimonials) {
    var tfrag = document.createDocumentFragment();
    data.testimonials.forEach(function (t, i) {
      var el = document.createElement("figure");
      el.className = "testimonial";
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", (i * 100) + "ms");
      el.innerHTML =
        '<blockquote class="quote">"' + t.text + '"</blockquote>' +
        '<figcaption class="t-author">' +
        '<span class="t-avatar">' + t.name.charAt(0) + "</span>" +
        "<div><div class='t-name'>" + t.name + '</div><div class="t-tag">' + (t.vip ? "Miembro VIP" : "Cliente") + "</div></div>" +
        "</figcaption>";
      tfrag.appendChild(el);
    });
    testimonials.appendChild(tfrag);
  }

  document.querySelectorAll("[data-vb-ic]").forEach(function (el) {
    el.innerHTML = ui.icon("sparkle");
  });
});
