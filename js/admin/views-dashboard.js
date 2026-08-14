(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;

  V.dashboard = function (content) {
    var designs = db.getDesigns();
    var clients = db.getClients();
    var promos = db.getPromotions();
    var faqs = db.getFaqs();
    var cats = db.getCategories();

    var published = designs.filter(function (d) { return d.status === "published"; });
    var drafts = designs.filter(function (d) { return d.status === "draft"; });
    var vipDesigns = designs.filter(function (d) { return d.vip; });
    var vipActive = clients.filter(function (c) { return c.vip && c.vipStatus === "activo"; });
    var promosActive = promos.filter(function (p) { return p.active; });

    function stat(num, label, sub) {
      return '<div class="stat-card"><div class="sc-num">' + num + '</div><div class="sc-label">' + label + "</div>" + (sub ? '<div class="sc-sub">' + sub + "</div>" : "") + "</div>";
    }

    var recent = designs.slice(-6).reverse();

    content.innerHTML =
      '<div class="view-head"><div><h1>Dashboard</h1><p class="vh-sub">Resumen general de STUDIO 22</p></div>' +
      '<div class="vh-actions">' +
      '<a class="btn btn--dark btn--sm" href="#/disenos/nuevo">Nuevo diseño</a>' +
      '<a class="btn btn--ghost btn--sm" href="#/promos/nuevo">Nueva promoción</a>' +
      "</div></div>" +
      '<div class="stat-grid">' +
      stat(designs.length, "Diseños", published.length + " publicados · " + drafts.length + " borradores") +
      stat(vipDesigns.length, "Diseños VIP", "Exclusivos del club") +
      stat(clients.length, "Clientes", "Registrados y demo") +
      stat(vipActive.length, "VIP activos", "Suscripciones vigentes") +
      stat(cats.length, "Categorías", "En el catálogo") +
      stat(promosActive.length + "/" + promos.length, "Promos activas", "De " + promos.length + " totales") +
      stat(faqs.length, "Preguntas", "En el FAQ") +
      stat(recent.length > 0 ? "Al día" : "-", "Catálogo", "Sincronizado con el sitio") +
      "</div>" +
      '<div class="admin-panel"><div class="ap-head"><h2>Últimos diseños</h2><a class="at-link" style="color:var(--admin-ink)" href="#/disenos">Ver todos</a></div>' +
      '<table class="admin-table"><thead><tr><th>Diseño</th><th>Categoría</th><th>Estado</th><th>VIP</th><th>Precio</th></tr></thead><tbody>' +
      (recent.length ? recent.map(function (d) {
        return "<tr>" +
          "<td><div class='flex gap-1 items-center'><img class='thumb' src='" + d.images[0] + "' alt=''><div><div class='cell-title'>" + d.ref + "</div><div class='cell-sub'>" + d.title + "</div></div></div></td>" +
          "<td>" + (db.getCategories().find(function (c) { return c.slug === d.category; }) || {}).label || d.category + "</td>" +
          "<td>" + statusBadge(d) + "</td>" +
          "<td>" + (d.vip ? '<span class="badge badge--vip">VIP</span>' : '<span class="badge badge--off">No</span>') + "</td>" +
          "<td>" + (d.price || "A consultar") + "</td>" +
          "</tr>";
      }).join("") : '<tr><td colspan="5" class="empty-row">No hay diseños todavía.</td></tr>') +
      "</tbody></table></div>";

    function statusBadge(d) {
      if (d.status === "published") return '<span class="badge badge--ok">Publicado</span>';
      return '<span class="badge badge--warn">Borrador</span>';
    }
  };
})();
