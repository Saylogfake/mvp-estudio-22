(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;
  var fmt = function (d) { return window.ADMIN.fmtDate(d); };

  V.vip = function (content) {
    var clients = db.getClients();
    var members = clients.filter(function (c) { return c.vip || c.vipStatus === "vencido"; });
    var active = members.filter(function (c) { return c.vipStatus === "activo"; });
    var expired = members.filter(function (c) { return c.vipStatus === "vencido"; });
    var plans = (window.STUDIO_DATA && window.STUDIO_DATA.vipPlans) || [];

    content.innerHTML =
      '<div class="view-head"><div><h1>Club VIP</h1><p class="vh-sub">' + active.length + " activos · " + expired.length + " vencidos · " + members.length + " miembros</p></div>" +
      '<div class="vh-actions"><select data-filter class="btn btn--ghost" style="height:42px">' +
      '<option value="todos">Todos</option><option value="activo">Activos</option><option value="vencido">Vencidos</option><option value="inactivo">Inactivos</option>' +
      "</select></div></div>" +
      '<div class="admin-panel"><div class="ap-head"><h2>Planes vigentes</h2></div><div class="am-body">' +
      (plans.length ? '<div class="form-grid form-grid--3">' + plans.map(function (p) {
        return '<div class="admin-panel" style="margin:0"><div class="am-body">' +
          '<div class="cell-title">' + p.name + "</div><div class='cell-sub'>" + p.price + " · " + p.billing + "</div>" +
          '<div style="margin-top:8px;font-size:var(--fs-sm);color:var(--admin-muted)">' + p.features.length + " beneficios incluidos</div>" +
          "</div></div>";
      }).join("") + "</div>" : '<p class="empty-row">Sin planes definidos.</p>') +
      "</div></div>" +
      '<div class="admin-panel"><div class="ap-head"><h2>Miembros</h2></div>' +
      '<table class="admin-table"><thead><tr><th>Miembro</th><th>Plan</th><th>Desde</th><th>Hasta</th><th>Estado</th><th></th></tr></thead><tbody data-body>' +
      "</tbody></table></div>";

    function badge(c) {
      if (c.vipStatus === "activo") return '<span class="badge badge--ok">Activo</span>';
      if (c.vipStatus === "vencido") return '<span class="badge badge--warn">Vencido</span>';
      return '<span class="badge badge--off">Inactivo</span>';
    }

    function renderRows(list) {
      var body = content.querySelector("[data-body]");
      body.innerHTML = list.length ? list.map(function (c) {
        return "<tr>" +
          "<td><div class='cell-title'>" + c.name + "</div><div class='cell-sub'>" + c.email + "</div></td>" +
          "<td>" + (c.vipPlan || "-") + "</td>" +
          "<td>" + fmt(c.vipSince) + "</td>" +
          "<td>" + fmt(c.vipUntil) + "</td>" +
          "<td>" + badge(c) + "</td>" +
          "<td><div class='cell-actions'>" +
          (c.vipStatus !== "activo" ? '<button class="btn btn--ghost" data-renew data-email="' + c.email + '">Reactivar +1 mes</button>' : "") +
          '<button class="btn btn--ghost" data-deact data-email="' + c.email + '">Desactivar</button>' +
          "</div></td></tr>";
      }).join("") : '<tr><td colspan="6" class="empty-row">Sin miembros.</td></tr>';

      body.querySelectorAll("[data-renew]").forEach(function (b) {
        b.addEventListener("click", function () {
          db.renewVip(b.dataset.email);
          ui.toast("Vigencia renovada.", "ok");
          V.vip(content);
        });
      });
      body.querySelectorAll("[data-deact]").forEach(function (b) {
        b.addEventListener("click", function () {
          db.deactivateVip(b.dataset.email);
          ui.toast("VIP desactivado.", "ok");
          V.vip(content);
        });
      });
    }

    content.querySelector("[data-filter]").addEventListener("change", function (e) {
      var f = e.target.value;
      renderRows(f === "todos" ? members : members.filter(function (c) { return c.vipStatus === f; }));
    });

    renderRows(members);
  };
})();
