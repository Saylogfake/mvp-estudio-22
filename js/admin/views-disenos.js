(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;

  var ASSETS = [
    "dagger-flower", "floral", "moon", "constellation", "snake",
    "cross", "mandala", "geometry", "butterfly", "lettering",
    "lion", "wave", "piercing", "jewelry", "arm"
  ].map(function (n) { return "assets/img/designs/" + n + ".svg"; });

  function priceInputs(d) {
    d = d || {};
    return '<div class="field"><label>Precio (texto)</label><input name="price" value="' + (d.price || "") + '" placeholder="Desde USD 120"></div>' +
      '<div class="field"><label>Precio mínimo (número)</label><input name="priceMin" type="number" min="0" step="10" value="' + (d.priceMin || "") + '" placeholder="120"></div>';
  }

  function assetPicker(images) {
    images = images || [];
    var buttons = ASSETS.map(function (a) {
      var active = images.indexOf(a) !== -1;
      return '<button type="button" class="asset-btn ' + (active ? "is-active" : "") + '" data-asset="' + a + '">' +
        '<img src="' + a + '" alt=""><span class="ap-check">' + ui.icon("check", 12) + "</span></button>";
    }).join("");
    return '<div class="field"><label>Imágenes (activo + secundarias)</label>' +
      '<div class="asset-picker">' + buttons + "</div>" +
      '<div class="selected-imgs" data-selected></div>' +
      '<label class="btn btn--ghost btn--sm" style="margin-top:10px;display:inline-flex;cursor:pointer">' + ui.icon("upload", 14) + " Subir imagen<input type='file' accept='image/*' data-upload hidden></label>" +
      '<p class="upload-hint">La primera seleccionada se usa como imagen principal del catálogo.</p></div>';
  }

  V.disenos = function (content, params) {
    var action = params[0];
    if (action === "nuevo") return openEditor(content, null);
    if (action === "editar" && params[1]) {
      var found = db.getDesign(parseInt(params[1], 10));
      if (found) return openEditor(content, found);
    }

    var designs = db.getDesigns();
    var cats = db.getCategories();

    content.innerHTML =
      '<div class="view-head"><div><h1>Diseños</h1><p class="vh-sub">' + designs.length + " diseños · CRUD completo</p></div>" +
      '<div class="vh-actions"><a class="btn btn--dark btn--sm" href="#/disenos/nuevo">' + ui.icon("plus", 14) + "Nuevo diseño</a></div></div>" +
      '<div class="admin-panel"><table class="admin-table"><thead><tr>' +
      '<th></th><th>Diseño</th><th>Categoría</th><th>Estado</th><th>VIP</th><th>Precio</th><th></th>' +
      "</tr></thead><tbody>" +
      (designs.length ? designs.map(function (d) {
        var cat = cats.find(function (c) { return c.slug === d.category; });
        return "<tr data-row='" + d.id + "'>" +
          "<td><div class='order-btns'>" +
          "<button type='button' data-move='up' title='Subir'>" + ui.icon("chevronUp", 12) + "</button>" +
          "<button type='button' data-move='down' title='Bajar'>" + ui.icon("chevronDown", 12) + "</button>" +
          "</div></td>" +
          "<td><div class='flex gap-1 items-center'><img class='thumb' src='" + d.images[0] + "' alt=''><div><div class='cell-title'>" + d.ref + "</div><div class='cell-sub'>" + d.title + "</div></div></div></td>" +
          "<td>" + (cat ? cat.label : d.category) + "</td>" +
          "<td>" + (d.status === "published" ? '<span class="badge badge--ok">Publicado</span>' : '<span class="badge badge--warn">Borrador</span>') + "</td>" +
          "<td>" + (d.vip ? '<span class="badge badge--vip">VIP</span>' : '<span class="badge badge--off">No</span>') + "</td>" +
          "<td>" + (d.price || "A consultar") + "</td>" +
          "<td><div class='cell-actions'>" +
          "<button class='btn btn--ghost' data-toggle data-id='" + d.id + "'>" + (d.status === "published" ? "Pausar" : "Publicar") + "</button>" +
          "<a class='btn btn--ghost' href='#/disenos/editar/" + d.id + "'>Editar</a>" +
          "<button class='btn btn--danger' data-del data-id='" + d.id + "'>Eliminar</button>" +
          "</div></td></tr>";
      }).join("") : '<tr><td colspan="7" class="empty-row">No hay diseños. Crea el primero.</td></tr>') +
      "</tbody></table></div>";

    content.querySelectorAll("[data-move]").forEach(function (b) {
      b.addEventListener("click", function () {
        var row = b.closest("tr");
        var id = parseInt(row.dataset.row, 10);
        db.moveDesign(id, b.dataset.move === "up" ? -1 : 1);
        V.disenos(content, []);
      });
    });

    content.querySelectorAll("[data-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        db.toggleStatus(parseInt(b.dataset.id, 10));
        ui.toast("Estado actualizado.", "ok");
        V.disenos(content, []);
      });
    });

    content.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = parseInt(b.dataset.id, 10);
        var d = db.getDesign(id);
        window.ADMIN.confirm("¿Eliminar el diseño " + (d ? d.ref : "") + "? Esta acción no se puede deshacer.", function () {
          db.deleteDesign(id);
          ui.toast("Diseño eliminado.", "ok");
          V.disenos(content, []);
        });
      });
    });
  };

  function openEditor(content, d) {
    var cats = db.getCategories();
    var isNew = !d;
    d = d || {};

    var m = window.ADMIN.modal(
      '<div class="am-head"><h3>' + (isNew ? "Nuevo diseño" : "Editar " + (d.ref || "")) + "</h3><button type='button' data-close-modal>" + ui.icon("x", 18) + "</button></div>" +
      '<form class="am-body" data-design-form>' +
      '<div class="form-grid form-grid--3">' +
      '<div class="field"><label>Referencia</label><input name="ref" value="' + (d.ref || db.nextRef()) + '"></div>' +
      '<div class="field" style="grid-column:span 2"><label>Título</label><input name="title" required value="' + (d.title || "") + '" placeholder="Nombre del diseño"></div>' +
      "</div>" +
      '<div class="form-grid form-grid--3">' +
      '<div class="field"><label>Categoría</label><select name="category">' + cats.map(function (c) {
        return '<option value="' + c.slug + '" ' + (d.category === c.slug ? "selected" : "") + ">" + c.label + "</option>";
      }).join("") + "</select></div>" +
      '<div class="field"><label>Estilo</label><input name="style" value="' + (d.style || "") + '" placeholder="Fine Line"></div>' +
      '<div class="field"><label>Slug</label><input name="slug" value="' + (d.slug || "") + '" placeholder="diseno-000"></div>' +
      "</div>" +
      '<div class="form-grid form-grid--2">' + priceInputs(d) + "</div>" +
      '<div class="form-grid form-grid--2">' +
      '<div class="field"><label>Tamaño</label><input name="size" value="' + (d.size || "") + '" placeholder="8 cm"></div>' +
      '<div class="field"><label>Zona</label><input name="zone" value="' + (d.zone || "") + '" placeholder="Antebrazo"></div>' +
      "</div>" +
      '<div class="form-grid form-grid--2">' +
      '<div class="field"><label>Disponibilidad</label><select name="availability">' +
      ["disponible", "bajo-demanda", "reservado"].map(function (a) {
        return '<option value="' + a + '" ' + (d.availability === a ? "selected" : "") + ">" + a.replace("-", " ") + "</option>";
      }).join("") + "</select></div>" +
      '<div class="field"><label>Estado</label><select name="status">' +
      '<option value="published" ' + (d.status === "published" ? "selected" : "") + ">Publicado</option>" +
      '<option value="draft" ' + (d.status === "draft" ? "selected" : "") + ">Borrador</option>" +
      "</select></div>" +
      "</div>" +
      '<div class="field"><label>Descripción</label><textarea name="description" rows="3" placeholder="Descripción corta para el catálogo">' + (d.description || "") + "</textarea></div>" +
      '<div class="field"><label>Tags (separados por coma)</label><input name="tags" value="' + (d.tags || []).join(", ") + '" placeholder="clásico, rosas"></div>' +
      assetPicker(d.images) +
      '<div class="check-grid">' +
      '<label class="toggle"><input type="checkbox" name="vip" ' + (d.vip ? "checked" : "") + '><span class="tk"></span>Diseño VIP</label>' +
      '<label class="toggle"><input type="checkbox" name="exclusive" ' + (d.exclusive ? "checked" : "") + '><span class="tk"></span>Exclusivo</label>' +
      '<label class="toggle"><input type="checkbox" name="featured" ' + (d.featured ? "checked" : "") + '><span class="tk"></span>Destacado</label>' +
      "</div>" +
      "</form>" +
      '<div class="am-foot">' +
      '<button class="btn btn--ghost" type="button" data-close-modal>Cancelar</button>' +
      '<button class="btn btn--dark" type="button" data-save>Guardar diseño</button>' +
      "</div>"
    );

    bindAssets(m, d.images || []);

    m.querySelector("[data-save]").addEventListener("click", function () {
      var form = m.querySelector("[data-design-form]");
      if (!form.reportValidity()) return;
      var images = Array.prototype.slice.call(m.querySelectorAll(".asset-btn.is-active")).map(function (b) { return b.dataset.asset; });
      if (images.length === 0) { ui.toast("Seleccioná al menos una imagen."); return; }

      var payload = {
        id: d.id,
        ref: form.ref.value.trim() || db.nextRef(),
        title: form.title.value.trim(),
        category: form.category.value,
        style: form.style.value.trim(),
        slug: form.slug.value.trim() || window.ADMIN.slugify(form.title.value) || "diseno-" + Date.now(),
        description: form.description.value.trim(),
        size: form.size.value.trim(),
        zone: form.zone.value.trim(),
        price: form.price.value.trim(),
        priceMin: parseInt(form.priceMin.value, 10) || null,
        availability: form.availability.value,
        status: form.status.value,
        tags: form.tags.value.split(",").map(function (t) { return t.trim(); }).filter(Boolean),
        images: images,
        vip: form.vip.checked,
        exclusive: form.exclusive.checked,
        featured: form.featured.checked
      };
      db.saveDesign(payload);
      window.ADMIN.closeModal(m.id);
      ui.toast(isNew ? "Diseño creado." : "Diseño actualizado.", "ok");
      window.location.hash = "#/disenos";
    });
  }

  function bindAssets(m, initial) {
    var selected = initial.slice(0, 3);
    var picker = m.querySelector(".asset-picker");
    var holder = m.querySelector("[data-selected]");

    function render() {
      m.querySelectorAll(".asset-btn").forEach(function (b) {
        b.classList.toggle("is-active", selected.indexOf(b.dataset.asset) !== -1);
      });
      holder.innerHTML = selected.map(function (a) {
        return '<div class="si"><img src="' + a + '" alt=""><button type="button" data-rm-asset="' + a + '">' + ui.icon("x", 12) + "</button></div>";
      }).join("");
      if (!selected.length) holder.innerHTML = '<p class="upload-hint" style="margin:0">Sin imágenes seleccionadas.</p>';
      holder.querySelectorAll("[data-rm-asset]").forEach(function (b) {
        b.addEventListener("click", function () {
          selected = selected.filter(function (a) { return a !== b.dataset.rmAsset; });
          render();
        });
      });
    }

    picker.addEventListener("click", function (e) {
      var b = e.target.closest(".asset-btn");
      if (!b) return;
      var a = b.dataset.asset;
      if (selected.indexOf(a) === -1) {
        if (selected.length >= 3) { ui.toast("Máximo 3 imágenes por diseño."); return; }
        selected.push(a);
      } else {
        selected = selected.filter(function (x) { return x !== a; });
      }
      render();
    });

    var upload = m.querySelector("[data-upload]");
    upload.addEventListener("change", function () {
      var file = upload.files[0];
      if (!file) return;
      if (selected.length >= 3) { ui.toast("Máximo 3 imágenes por diseño."); return; }
      var reader = new FileReader();
      reader.onload = function () {
        selected.push(reader.result);
        render();
        ui.toast("Imagen subida y guardada localmente.", "ok");
      };
      reader.readAsDataURL(file);
    });

    render();
  }
})();
