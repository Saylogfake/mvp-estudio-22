(function () {
  var V = (window.ADMIN_VIEWS = window.ADMIN_VIEWS || {});
  var ui = window.STUDIO_UI;
  var db = window.ADMIN_DB;

  var FAQ_CATS = [
    { slug: "agenda", label: "Agenda" },
    { slug: "proceso", label: "Proceso" },
    { slug: "precio", label: "Precio" },
    { slug: "materiales", label: "Materiales" },
    { slug: "piercing", label: "Piercing" },
    { slug: "diseño", label: "Diseño" },
    { slug: "vip", label: "Club VIP" }
  ];

  V.faq = function (content) {
    var faqs = db.getFaqs();

    content.innerHTML =
      '<div class="view-head"><div><h1>Preguntas frecuentes</h1><p class="vh-sub">' + faqs.length + " preguntas en el FAQ</p></div>" +
      '<div class="vh-actions"><button class="btn btn--dark btn--sm" data-new>' + ui.icon("plus", 14) + "Nueva pregunta</button></div></div>" +
      '<div class="admin-panel"><table class="admin-table"><thead><tr><th></th><th>Pregunta</th><th>Categoría</th><th></th></tr></thead><tbody>' +
      (faqs.length ? faqs.map(function (f) {
        return "<tr data-row='" + f.id + "'>" +
          "<td><div class='order-btns'>" +
          "<button type='button' data-move='up' title='Subir'>" + ui.icon("chevronUp", 12) + "</button>" +
          "<button type='button' data-move='down' title='Bajar'>" + ui.icon("chevronDown", 12) + "</button>" +
          "</div></td>" +
          "<td><div class='cell-title'>" + f.question + "</div><div class='cell-sub'>" + (f.answer.length > 90 ? f.answer.slice(0, 90) + "…" : f.answer) + "</div></td>" +
          "<td><span class='badge badge--off'>" + (FAQ_CATS.find(function (c) { return c.slug === f.category; }) || {}).label || f.category + "</span></td>" +
          "<td><div class='cell-actions'>" +
          "<button class='btn btn--ghost' data-edit data-id='" + f.id + "'>Editar</button>" +
          "<button class='btn btn--danger' data-del data-id='" + f.id + "'>Eliminar</button>" +
          "</div></td></tr>";
      }).join("") : '<tr><td colspan="4" class="empty-row">Sin preguntas.</td></tr>') +
      "</tbody></table></div>";

    content.querySelectorAll("[data-move]").forEach(function (b) {
      b.addEventListener("click", function () {
        db.moveFaq(parseInt(b.closest("tr").dataset.row, 10), b.dataset.move === "up" ? -1 : 1);
        V.faq(content);
      });
    });

    content.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = db.getFaqs().find(function (x) { return x.id === parseInt(b.dataset.id, 10); });
        window.ADMIN.confirm('¿Eliminar la pregunta "' + f.question + '"?', function () {
          db.deleteFaq(f.id);
          ui.toast("Pregunta eliminada.", "ok");
          V.faq(content);
        });
      });
    });

    content.querySelectorAll("[data-edit]").forEach(function (b) {
      b.addEventListener("click", function () {
        openEditor(content, db.getFaqs().find(function (x) { return x.id === parseInt(b.dataset.id, 10); }));
      });
    });

    content.querySelector("[data-new]").addEventListener("click", function () { openEditor(content, null); });
  };

  function openEditor(content, f) {
    f = f || {};
    var isNew = !f.id;
    var m = window.ADMIN.modal(
      '<div class="am-head"><h3>' + (isNew ? "Nueva pregunta" : "Editar pregunta") + "</h3><button type='button' data-close-modal>" + ui.icon("x", 18) + "</button></div>" +
      '<form class="am-body">' +
      '<div class="field"><label>Categoría</label><select name="category">' +
      FAQ_CATS.map(function (c) {
        return '<option value="' + c.slug + '" ' + (f.category === c.slug ? "selected" : "") + ">" + c.label + "</option>";
      }).join("") +
      "</select></div>" +
      '<div class="field"><label>Pregunta</label><input name="question" required value="' + (f.question || "") + '" placeholder="¿Cómo puedo agendar una cita?"></div>' +
      '<div class="field"><label>Respuesta</label><textarea name="answer" rows="4" required placeholder="Explicación para los visitantes">' + (f.answer || "") + "</textarea></div>" +
      "</form>" +
      '<div class="am-foot">' +
      '<button class="btn btn--ghost" type="button" data-close-modal>Cancelar</button>' +
      '<button class="btn btn--dark" type="button" data-save>' + (isNew ? "Crear" : "Guardar") + "</button>" +
      "</div>"
    );

    m.querySelector("[data-save]").addEventListener("click", function () {
      var form = m.querySelector("form");
      if (!form.reportValidity()) return;
      db.saveFaq({
        id: f.id,
        category: form.category.value,
        question: form.question.value.trim(),
        answer: form.answer.value.trim()
      });
      window.ADMIN.closeModal(m.id);
      ui.toast(isNew ? "Pregunta creada." : "Pregunta actualizada.", "ok");
      V.faq(content);
    });
  }
})();
