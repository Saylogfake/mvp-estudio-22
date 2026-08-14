(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;
  var fmt = function (d) { return window.ADMIN.fmtDate(d); };

  V.clientes = function (content) {
    var clients = db.getClients().slice().sort(function (a, b) {
      return String(a.name).localeCompare(String(b.name));
    });

    function badge(c) {
      if (c.vip && c.vipStatus === "activo") return '<span class="badge badge--vip">VIP</span>';
      if (c.vipStatus === "vencido") return '<span class="badge badge--warn">Vencido</span>';
      return '<span class="badge badge--off">No VIP</span>';
    }

    content.innerHTML =
      '<div class="view-head"><div><h1>Clientes</h1><p class="vh-sub">' + clients.length + " clientes entre registros y suscripciones</p></div>" +
      '<div class="search-box"><span class="sb-ic">' + ui.icon("search", 16) + '</span><input data-search placeholder="Buscar por nombre o email"></div></div>' +
      '<div class="admin-panel"><table class="admin-table"><thead><tr><th>Cliente</th><th>WhatsApp</th><th>Registro</th><th>Estado</th><th>Vigencia VIP</th><th></th></tr></thead><tbody data-body>' +
      "</tbody></table></div>";

    function renderRows(list) {
      var body = content.querySelector("[data-body]");
      body.innerHTML = list.length ? list.map(function (c) {
        return "<tr>" +
          "<td><div class='cell-title'>" + c.name + "</div><div class='cell-sub'>" + c.email + "</div></td>" +
          "<td>" + (c.whatsapp || '-') + "</td>" +
          "<td>" + fmt(c.registeredAt) + "</td>" +
          "<td>" + badge(c) + "</td>" +
          "<td>" + (c.vipUntil ? "hasta " + fmt(c.vipUntil) : "-") + "</td>" +
          "<td><div class='cell-actions'>" +
          "<button class='btn btn--ghost' data-view data-email='" + c.email + "'>Ver</button>" +
          "<button class='btn btn--danger' data-del data-email='" + c.email + "'>Eliminar</button>" +
          "</div></td></tr>";
      }).join("") : '<tr><td colspan="6" class="empty-row">Sin resultados.</td></tr>';

      body.querySelectorAll("[data-view]").forEach(function (b) {
        b.addEventListener("click", function () { openClient(content, b.dataset.email); });
      });
      body.querySelectorAll("[data-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          window.ADMIN.confirm("¿Eliminar al cliente " + b.dataset.email + "?", function () {
            db.deleteClient(b.dataset.email);
            ui.toast("Cliente eliminado.", "ok");
            V.clientes(content);
          });
        });
      });
    }

    content.querySelector("[data-search]").addEventListener("input", function (e) {
      var q = e.target.value.trim().toLowerCase();
      renderRows(clients.filter(function (c) {
        return !q || (c.name + " " + c.email).toLowerCase().indexOf(q) !== -1;
      }));
    });

    renderRows(clients);
  };

  function openClient(content, email) {
    var c = db.getClients().find(function (x) { return x.email === email; });
    if (!c) return;
    var m = window.ADMIN.modal(
      '<div class="am-head"><h3>' + c.name + "</h3><button type='button' data-close-modal>" + ui.icon("x", 18) + "</button></div>" +
      '<div class="am-body">' +
      '<div class="vip-detail">' +
      "<dl>" +
      "<div><span>Email</span><b>" + c.email + "</b></div>" +
      "<div><span>WhatsApp</span><b>" + (c.whatsapp || "-") + "</b></div>" +
      "<div><span>Registro</span><b>" + fmt(c.registeredAt) + "</b></div>" +
      "<div><span>Estado VIP</span><b>" + (c.vipStatus || "inactivo") + "</b></div>" +
      "<div><span>Plan</span><b>" + (c.vipPlan || "-") + "</b></div>" +
      "<div><span>Vigencia</span><b>" + (c.vipUntil ? fmt(c.vipUntil) : "-") + "</b></div>" +
      "</dl>" +
      "</div>" +
      '<div class="field"><label>Marcar / renovar como VIP</label>' +
      '<div class="form-grid form-grid--2">' +
      '<select data-plan>' +
      '<option value="STUDIO22 VIP" ' + (c.vipPlan === "STUDIO22 VIP" ? "selected" : "") + ">STUDIO22 VIP</option>" +
      '<option value="STUDIO22 VIP+" ' + (c.vipPlan === "STUDIO22 VIP+" ? "selected" : "") + ">STUDIO22 VIP+</option>" +
      '<option value="STUDIO22 BLACK" ' + (c.vipPlan === "STUDIO22 BLACK" ? "selected" : "") + ">STUDIO22 BLACK</option>" +
      "</select>" +
      '<select data-months>' +
      '<option value="1">1 mes</option>' +
      '<option value="3">3 meses</option>' +
      '<option value="6">6 meses</option>' +
      '<option value="12">12 meses</option>' +
      "</select>" +
      "</div>" +
      '<div class="flex gap-1" style="margin-top:8px">' +
      '<button class="btn btn--dark btn--sm" type="button" data-vip>Otorgar VIP</button>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-renew>Renovar +1 mes</button>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-deact>Desactivar</button>' +
      "</div>" +
      "</div>" +
      '<div class="field"><label>Preferencias de contacto</label>' +
      '<label class="toggle"><input type="checkbox" data-cemail ' + (c.commsEmail ? "checked" : "") + '><span class="tk"></span>Email</label>' +
      '<label class="toggle" style="margin-top:6px"><input type="checkbox" data-cwa ' + (c.commsWhatsapp ? "checked" : "") + '><span class="tk"></span>WhatsApp</label>' +
      "</div>" +
      "</div>"
    );

    m.querySelector("[data-vip]").addEventListener("click", function () {
      db.setClientVip(c.email, m.querySelector("[data-plan]").value, parseInt(m.querySelector("[data-months]").value, 10));
      ui.toast("VIP otorgado/renovado.", "ok");
      window.ADMIN.closeModal(m.id);
      V.clientes(content);
    });
    m.querySelector("[data-renew]").addEventListener("click", function () {
      db.renewVip(c.email);
      ui.toast("Vigencia renovada +1 mes.", "ok");
      window.ADMIN.closeModal(m.id);
      V.clientes(content);
    });
    m.querySelector("[data-deact]").addEventListener("click", function () {
      db.deactivateVip(c.email);
      ui.toast("VIP desactivado.", "ok");
      window.ADMIN.closeModal(m.id);
      V.clientes(content);
    });
    [m.querySelector("[data-cemail]"), m.querySelector("[data-cwa]")].forEach(function (t) {
      t.addEventListener("change", function () {
        var target = db.getClients().find(function (x) { return x.email === c.email; });
        if (target) {
          target.commsEmail = m.querySelector("[data-cemail]").checked;
          target.commsWhatsapp = m.querySelector("[data-cwa]").checked;
          db.save();
        }
      });
    });
  }
})();
