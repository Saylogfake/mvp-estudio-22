document.addEventListener("DOMContentLoaded", function () {
  var store = window.STUDIO_STORE;
  var data = window.STUDIO_DATA;
  var ui = window.STUDIO_UI;
  var wa = window.STUDIO_WA;
  var root = document.getElementById("account-root");

  var user = store.auth.getUser();
  if (!user) {
    root.innerHTML =
      '<div class="empty-state">' +
      "<p>Iniciá sesión para ver tu cuenta, favoritos y selecciones.</p>" +
      '<div class="flex gap-2" style="justify-content:center;margin-top:var(--space-2)">' +
      '<a class="btn btn--dark" href="auth.html?mode=login">Ingresar</a>' +
      '<a class="btn btn--ghost" href="auth.html?mode=register">Crear cuenta</a>' +
      "</div></div>";
    return;
  }

  var params = new URLSearchParams(window.location.search);
  var tab = params.get("tab") || "perfil";

  var TABS = [
    { id: "perfil", label: "Perfil" },
    { id: "seleccion", label: "Mis selecciones" },
    { id: "favoritos", label: "Mis favoritos" },
    { id: "vip", label: "Estado VIP" },
    { id: "preferencias", label: "Comunicaciones" }
  ];

  function refreshSidebar() {
    var nav = root.querySelector(".account-side nav");
    if (!nav) return;
    var favCount = store.favorites.count();
    var selCount = store.selection.count();
    nav.innerHTML = TABS.map(function (t) {
      var count = t.id === "favoritos" ? favCount : t.id === "seleccion" ? selCount : null;
      return '<a href="cuenta.html?tab=' + t.id + '" class="' + (t.id === tab ? "is-active" : "") + '">' +
        t.label + (count !== null ? '<span class="cnt">' + count + "</span>" : "") + "</a>";
    }).join("");
  }

  function buildLayout() {
    root.innerHTML =
      '<div class="account-layout">' +
      '<aside class="account-side">' +
      '<div class="as-head">' +
      '<div class="as-name">' + user.name + "</div>" +
      '<div class="as-email">' + user.email + "</div>" +
      (user.vip ? '<span class="badge badge--vip" style="margin-top:8px">VIP · Activo</span>' : "") +
      "</div>" +
      "<nav></nav>" +
      "</aside>" +
      '<div class="account-body" id="account-body"></div>' +
      "</div>";
    refreshSidebar();
  }

  function fmtDate(d) {
    if (!d) return "-";
    return d.split("-").reverse().join("/");
  }

  function renderPerfil() {
    var body = document.getElementById("account-body");
    body.innerHTML =
      "<h2>Perfil</h2>" +
      '<div class="panel" data-profile-form>' +
      '<div class="form-row form-row--2">' +
      '<div class="field"><label for="pf-name">Nombre</label><input id="pf-name" type="text" value="' + user.name + '"></div>' +
      '<div class="field"><label for="pf-email">Email</label><input id="pf-email" type="email" value="' + user.email + '"></div>' +
      "</div>" +
      '<div class="field"><label for="pf-wa">WhatsApp <span class="hint">(opcional)</span></label><input id="pf-wa" type="tel" value="' + (user.whatsapp || "") + '" placeholder="+54 9 11 ..."></div>' +
      '<button class="btn btn--dark" type="button" data-save-profile>Guardar cambios</button>' +
      "</div>" +
      '<div class="panel">' +
      "<p class='small muted'>Fecha de registro: <strong>" + fmtDate(user.registeredAt) + "</strong></p>" +
      '<button class="btn btn--ghost btn--sm" type="button" data-logout>Desconectarme</button>' +
      "</div>";

    body.querySelector("[data-save-profile]").addEventListener("click", function () {
      var name = body.querySelector("#pf-name").value.trim();
      var email = body.querySelector("#pf-email").value.trim();
      var whatsapp = body.querySelector("#pf-wa").value.trim();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        ui.toast("Revisá nombre y email.");
        return;
      }
      store.auth.updateProfile({ name: name, email: email, whatsapp: whatsapp });
      ui.toast("Perfil actualizado.", "ok");
      setTimeout(function () { window.location.reload(); }, 800);
    });

    body.querySelector("[data-logout]").addEventListener("click", function () {
      store.auth.logout();
      ui.toast("Sesión cerrada.");
      setTimeout(function () { window.location.href = "index.html"; }, 700);
    });
  }

  function selectionDesigns() {
    return store.selection.list().map(function (s) { return data.bySlug(s); }).filter(Boolean);
  }

  function renderSeleccion() {
    var body = document.getElementById("account-body");
    var list = selectionDesigns();

    body.innerHTML = "<h2>Mis selecciones</h2>";

    if (list.length === 0) {
      body.insertAdjacentHTML("beforeend",
        '<div class="empty-state"><p>Todavía no seleccionaste diseños.</p>' +
        '<a class="btn btn--dark btn--sm" href="catalogo.html">Explorar catálogo</a></div>');
      return;
    }

    var rows = list.map(function (d) {
      return '<div class="selection-row" data-row="' + d.slug + '">' +
        '<img src="' + d.images[0] + '" alt="' + d.ref + '">' +
        "<div><div class='sr-title'>" + d.ref + " — " + d.title + '</div><div class="sr-cat">' + data.categoryLabel(d.category) + " · " + (d.price || "A consultar") + "</div></div>" +
        '<div class="sr-actions">' +
        '<a class="btn btn--ghost btn--sm" href="diseno.html?slug=' + d.slug + '">Ver</a>' +
        '<button class="icon-btn" type="button" data-remove="' + d.slug + '" aria-label="Quitar ' + d.ref + '">' + ui.icon("trash") + "</button>" +
        "</div></div>";
    }).join("");

    body.insertAdjacentHTML("beforeend",
      '<div class="selection-list">' + rows + "</div>" +
      '<div class="flex gap-2 flex-wrap" style="margin-top:var(--space-3)">' +
      '<a class="btn btn--wa" href="' + wa.url(wa.selectionMessage(list)) + '" target="_blank" rel="noopener">' + ui.icon("whatsapp") + "Consultar selección por WhatsApp</a>" +
      '<button class="btn btn--ghost" type="button" data-clear-selection>Vaciar selección</button>' +
      "</div>" +
      '<p class="tiny muted" style="margin-top:var(--space-2)">El mensaje de WhatsApp se genera automáticamente con tus diseños.</p>');

    body.querySelector("[data-clear-selection]").addEventListener("click", function () {
      store.selection.clear();
      ui.updateSelectionUI();
      ui.toast("Selección vaciada.");
      renderSeleccion();
      refreshSidebar();
    });

    body.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        store.selection.remove(btn.dataset.remove);
        ui.updateSelectionUI();
        ui.toast("Diseño removido de tu selección.");
        renderSeleccion();
        refreshSidebar();
      });
    });
  }

  function renderFavoritos() {
    var body = document.getElementById("account-body");
    var list = store.favorites.list().map(function (s) { return data.bySlug(s); }).filter(Boolean);

    body.innerHTML = "<h2>Mis favoritos</h2>";

    if (list.length === 0) {
      body.insertAdjacentHTML("beforeend",
        '<div class="empty-state"><p>Guardá diseños tocando el corazón en las cards del catálogo.</p>' +
        '<a class="btn btn--dark btn--sm" href="catalogo.html">Descubrir diseños</a></div>');
      return;
    }

    var grid = document.createElement("div");
    grid.className = "grid-designs";
    var frag = document.createDocumentFragment();
    list.forEach(function (d) {
      frag.appendChild(window.DESIGN_CARD.render(d));
    });
    grid.appendChild(frag);
    body.appendChild(grid);
  }

  function renderVip() {
    var body = document.getElementById("account-body");
    var plan = data.vipPlans[0];

    if (user.vip && user.vipStatus === "activo") {
      body.innerHTML =
        "<h2>Estado VIP</h2>" +
        '<div class="vip-status-card">' +
        '<div class="vs-top"><span class="badge badge--vip">STUDIO22 VIP</span><span class="vs-state is-active">● Activo</span></div>' +
        "<dl>" +
        "<div><span>Plan</span><b>" + (user.vipPlan || plan.name) + "</b></div>" +
        "<div><span>Desde</span><b>" + fmtDate(user.vipSince) + "</b></div>" +
        "<div><span>Vence</span><b>" + fmtDate(user.vipUntil) + "</b></div>" +
        "<div><span>Estado</span><b>ACTIVO</b></div>" +
        "</dl>" +
        '<div class="flex gap-2 flex-wrap">' +
        '<button class="btn btn--light btn--sm" data-renew-vip>Renovar membresía</button>' +
        "</div>" +
        "</div>" +
        '<p class="tiny muted" style="margin-top:var(--space-2)">El estado VIP se validará contra el backend al integrar pagos.</p>';

      body.querySelector("[data-renew-vip]").addEventListener("click", function () {
        store.auth.makeVip(plan);
        ui.toast("Membresía renovada por 1 mes.", "ok");
        setTimeout(function () { renderVip(); }, 800);
      });
    } else {
      body.innerHTML =
        "<h2>Estado VIP</h2>" +
        '<div class="vip-status-card">' +
        '<div class="vs-top"><span class="badge badge--dark badge--vip">STUDIO22 VIP</span><span class="vs-state">Inactivo</span></div>' +
        "<p style='color:rgba(255,255,255,0.7);margin-top:var(--space-1)'>Accedé a diseños exclusivos, lanzamientos anticipados y promociones.</p>" +
        '<a class="btn btn--light btn--sm" style="margin-top:var(--space-2);width:max-content" href="vip.html">Unirme al Club VIP</a>' +
        "</div>" +
        '<p class="tiny muted" style="margin-top:var(--space-2)">Solo se muestran los beneficios. El contenido VIP se validará en el backend.</p>';
    }
  }

  function renderPreferencias() {
    var body = document.getElementById("account-body");
    body.innerHTML =
      "<h2>Preferencias de comunicación</h2>" +
      '<div class="panel">' +
      "<label class='check'><input type='checkbox' data-pref='commsEmail'" + (user.commsEmail !== false ? " checked" : "") + "><span>Recibir novedades y promociones por email.</span></label>" +
      "<label class='check'><input type='checkbox' data-pref='commsWhatsapp'" + (user.commsWhatsapp ? " checked" : "") + "><span>Recibir comunicaciones por WhatsApp.</span></label>" +
      '<button class="btn btn--dark" type="button" data-save-prefs>Guardar preferencias</button>' +
      '<p class="tiny muted" style="margin-top:var(--space-2)">Podés actualizar tu consentimiento en cualquier momento. Se aplicará en las campañas del backend.</p>' +
      "</div>";

    body.querySelector("[data-save-prefs]").addEventListener("click", function () {
      store.auth.updateProfile({
        commsEmail: body.querySelector("[data-pref='commsEmail']").checked,
        commsWhatsapp: body.querySelector("[data-pref='commsWhatsapp']").checked
      });
      ui.toast("Preferencias guardadas.", "ok");
    });
  }

  var RENDER = {
    perfil: renderPerfil,
    seleccion: renderSeleccion,
    favoritos: renderFavoritos,
    vip: renderVip,
    preferencias: renderPreferencias
  };

  buildLayout();
  (RENDER[tab] || renderPerfil)();
  refreshSidebar();
});
