(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;

  V.categorias = function (content) {
    var cats = db.getCategories();
    var designs = db.getDesigns();

    function countIn(slug) {
      return designs.filter(function (d) { return d.category === slug; }).length;
    }

    content.innerHTML =
      '<div class="view-head"><div><h1>Categorías</h1><p class="vh-sub">' + cats.length + " categorías del catálogo</p></div>" +
      '<div class="vh-actions"><button class="btn btn--dark btn--sm" data-new>' + ui.icon("plus", 14) + "Nueva categoría</button></div></div>" +
      '<div class="admin-panel"><table class="admin-table"><thead><tr><th></th><th>Categoría</th><th>Slug</th><th>Diseños</th><th></th></tr></thead><tbody>' +
      (cats.length ? cats.map(function (c) {
        return "<tr data-row='" + c.id + "'>" +
          "<td><div class='order-btns'>" +
          "<button type='button' data-move='up' title='Subir'>" + ui.icon("chevronUp", 12) + "</button>" +
          "<button type='button' data-move='down' title='Bajar'>" + ui.icon("chevronDown", 12) + "</button>" +
          "</div></td>" +
          "<td><div class='cell-title'>" + c.label + "</div></td>" +
          "<td><code>" + c.slug + "</code></td>" +
          "<td><span class='badge badge--off'>" + countIn(c.slug) + "</span></td>" +
          "<td><div class='cell-actions'>" +
          "<button class='btn btn--ghost' data-edit data-id='" + c.id + "'>Editar</button>" +
          "<button class='btn btn--danger' data-del data-id='" + c.id + "' " + (countIn(c.slug) ? "disabled title='Reasigna sus diseños antes de eliminar'" : "") + ">Eliminar</button>" +
          "</div></td></tr>";
      }).join("") : '<tr><td colspan="5" class="empty-row">Sin categorías.</td></tr>') +
      "</tbody></table></div>";

    content.querySelectorAll("[data-move]").forEach(function (b) {
      b.addEventListener("click", function () {
        db.moveCategory(parseInt(b.closest("tr").dataset.row, 10), b.dataset.move === "up" ? -1 : 1);
        V.categorias(content);
      });
    });

    content.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = parseInt(b.dataset.id, 10);
        var c = db.getCategories().find(function (x) { return x.id === id; });
        window.ADMIN.confirm("¿Eliminar la categoría '" + c.label + "'?", function () {
          db.deleteCategory(id);
          ui.toast("Categoría eliminada.", "ok");
          V.categorias(content);
        });
      });
    });

    content.querySelectorAll("[data-edit]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = parseInt(b.dataset.id, 10);
        var c = db.getCategories().find(function (x) { return x.id === id; });
        openEditor(content, c);
      });
    });

    content.querySelector("[data-new]").addEventListener("click", function () { openEditor(content, null); });
  };

  function openEditor(content, c) {
    c = c || {};
    var isNew = !c.id;
    var m = window.ADMIN.modal(
      '<div class="am-head"><h3>' + (isNew ? "Nueva categoría" : "Editar categoría") + "</h3><button type='button' data-close-modal>" + ui.icon("x", 18) + "</button></div>" +
      '<form class="am-body">' +
      '<div class="field"><label>Nombre</label><input name="label" required value="' + (c.label || "") + '" placeholder="Fine Line"></div>' +
      '<div class="field"><label>Slug</label><input name="slug" value="' + (c.slug || "") + '" placeholder="fine-line"></div>' +
      "</form>" +
      '<div class="am-foot">' +
      '<button class="btn btn--ghost" type="button" data-close-modal>Cancelar</button>' +
      '<button class="btn btn--dark" type="button" data-save>' + (isNew ? "Crear" : "Guardar") + "</button>" +
      "</div>"
    );

    m.querySelector("[data-save]").addEventListener("click", function () {
      var form = m.querySelector("form");
      if (!form.reportValidity()) return;
      db.saveCategory({
        id: c.id,
        label: form.label.value.trim(),
        slug: form.slug.value.trim() || window.ADMIN.slugify(form.label.value)
      });
      window.ADMIN.closeModal(m.id);
      ui.toast(isNew ? "Categoría creada." : "Categoría actualizada.", "ok");
      V.categorias(content);
    });
  }
})();
