(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;
  var fmt = function (d) { return window.ADMIN.fmtDate(d); };

  V.promos = function (content, params) {
    var action = params[0];
    if (action === "nuevo") return openEditor(content, null);

    var promos = db.getPromotions();

    content.innerHTML =
      '<div class="view-head"><div><h1>Promociones</h1><p class="vh-sub">' + promos.filter(function (p) { return p.active; }).length + " de " + promos.length + " activas</p></div>" +
      '<div class="vh-actions"><a class="btn btn--dark btn--sm" href="#/promos/nuevo">' + ui.icon("plus", 14) + "Nueva promoción</a></div></div>" +
      '<div class="admin-panel"><table class="admin-table"><thead><tr><th>Promoción</th><th>Badge</th><th>Vigencia</th><th>VIP only</th><th>Activa</th><th></th></tr></thead><tbody>' +
      (promos.length ? promos.map(function (p) {
        return "<tr>" +
          "<td><div class='cell-title'>" + p.title + "</div><div class='cell-sub'>" + p.text + "</div></td>" +
          "<td><span class='badge badge--off'>" + (p.badge || "-") + "</span></td>" +
          "<td>" + fmt(p.validUntil) + "</td>" +
          "<td>" + (p.vipOnly ? '<span class="badge badge--vip">VIP</span>' : '<span class="badge badge--off">Público</span>') + "</td>" +
          "<td><label class='toggle'><input type='checkbox' data-toggle data-id='" + p.id + "' " + (p.active ? "checked" : "") + "><span class='tk'></span></label></td>" +
          "<td><div class='cell-actions'>" +
          "<a class='btn btn--ghost' href='#/promos/editar/" + p.id + "'>Editar</a>" +
          "<button class='btn btn--danger' data-del data-id='" + p.id + "'>Eliminar</button>" +
          "</div></td></tr>";
      }).join("") : '<tr><td colspan="6" class="empty-row">Sin promociones.</td></tr>') +
      "</tbody></table></div>";

    content.querySelectorAll("[data-toggle]").forEach(function (t) {
      t.addEventListener("change", function () {
        var p = db.getPromotions().find(function (x) { return x.id === parseInt(t.dataset.id, 10); });
        if (p) { p.active = t.checked; db.save(); }
        ui.toast(t.checked ? "Promoción activada." : "Promoción pausada.", "ok");
      });
    });

    content.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.ADMIN.confirm("¿Eliminar esta promoción?", function () {
          db.deletePromotion(parseInt(b.dataset.id, 10));
          ui.toast("Promoción eliminada.", "ok");
          V.promos(content, []);
        });
      });
    });

    if (params[1]) {
      var found = db.getPromotions().find(function (x) { return x.id === parseInt(params[1], 10); });
      if (found) openEditor(content, found);
    }
  };

  function openEditor(content, p) {
    p = p || {};
    var isNew = !p.id;
    var m = window.ADMIN.modal(
      '<div class="am-head"><h3>' + (isNew ? "Nueva promoción" : "Editar promoción") + "</h3><button type='button' data-close-modal>" + ui.icon("x", 18) + "</button></div>" +
      '<form class="am-body">' +
      '<div class="field"><label>Título</label><input name="title" required value="' + (p.title || "") + '" placeholder="Lanzamiento: Constelación"></div>' +
      '<div class="form-grid form-grid--2">' +
      '<div class="field"><label>Badge</label><input name="badge" value="' + (p.badge || "") + '" placeholder="Solo VIP"></div>' +
      '<div class="field"><label>Vigencia (hasta)</label><input name="validUntil" type="date" value="' + (p.validUntil || "") + '"></div>' +
      "</div>" +
      '<div class="field"><label>Descripción</label><textarea name="text" rows="3" required placeholder="Texto visible en el sitio">' + (p.text || "") + "</textarea></div>" +
      '<div class="check-grid">' +
      '<label class="toggle"><input type="checkbox" name="vipOnly" ' + (p.vipOnly ? "checked" : "") + '><span class="tk"></span>Exclusiva VIP</label>' +
      '<label class="toggle"><input type="checkbox" name="active" ' + (p.active !== false ? "checked" : "") + '><span class="tk"></span>Activa</label>' +
      "</div>" +
      "</form>" +
      '<div class="am-foot">' +
      '<button class="btn btn--ghost" type="button" data-close-modal>Cancelar</button>' +
      '<button class="btn btn--dark" type="button" data-save>' + (isNew ? "Crear" : "Guardar") + "</button>" +
      "</div>"
    );

    m.querySelector("[data-save]").addEventListener("click", function () {
      var form = m.querySelector("form");
      if (!form.reportValidity()) return;
      db.savePromotion({
        id: p.id,
        title: form.title.value.trim(),
        badge: form.badge.value.trim(),
        text: form.text.value.trim(),
        validUntil: form.validUntil.value,
        vipOnly: form.vipOnly.checked,
        active: form.active.checked
      });
      window.ADMIN.closeModal(m.id);
      ui.toast(isNew ? "Promoción creada." : "Promoción actualizada.", "ok");
      window.location.hash = "#/promos";
    });
  }
})();
