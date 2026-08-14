(function () {
  var DB = window.ADMIN_DB;
  var ui = window.STUDIO_UI;
  var root = document.getElementById("admin-root");

  var NAV = [
    { sec: "Contenido" },
    { route: "dashboard", label: "Dashboard", icon: "sparkle" },
    { route: "disenos", label: "Diseños", icon: "sparkle" },
    { route: "categorias", label: "Categorías", icon: "sparkle" },
    { route: "faq", label: "Preguntas frecuentes", icon: "sparkle" },
    { sec: "Comunidad" },
    { route: "clientes", label: "Clientes", icon: "user" },
    { route: "vip", label: "Club VIP", icon: "star" },
    { route: "promos", label: "Promociones", icon: "sparkle" }
  ];

  function currentRoute() {
    var h = window.location.hash.replace(/^#/, "");
    if (!h || h === "/") h = "/dashboard";
    var parts = h.split("/").filter(Boolean);
    return { base: parts[0] || "dashboard", params: parts.slice(1) };
  }

  function viewFor(route) {
    return window.ADMIN_VIEWS[route.base];
  }

  function renderShell() {
    var nav = NAV.map(function (n) {
      if (n.sec) return '<div class="side-sec">' + n.sec + "</div>";
      return '<a href="#/' + n.route + '" data-route="' + n.route + '">' + n.label + "</a>";
    }).join("");

    root.innerHTML =
      '<div class="admin-shell">' +
      '<aside class="admin-side"><nav>' + nav + "</nav></aside>" +
      '<main class="admin-content" id="admin-content"></main>' +
      "</div>";

    document.querySelector("[data-admin-user]").hidden = false;
    document.querySelector("[data-logout]").hidden = false;

    root.querySelectorAll("[data-route]").forEach(function (a) {
      a.addEventListener("click", function () {
        root.querySelectorAll("[data-route]").forEach(function (x) { x.classList.remove("is-active"); });
        a.classList.add("is-active");
      });
    });

    document.querySelector("[data-logout]").addEventListener("click", function (e) {
      e.preventDefault();
      DB.logout();
      window.location.hash = "";
      renderLogin();
    });
  }

  function renderLogin() {
    root.innerHTML =
      '<div class="admin-login"><div class="al-card">' +
      '<h1>Acceso administrativo</h1>' +
      '<p class="al-sub">Solo personal autorizado de STUDIO 22.</p>' +
      '<form data-admin-login novalidate>' +
      '<div class="field">' +
      '<label for="ad-email">Email</label>' +
      '<input id="ad-email" name="email" type="email" autocomplete="username" placeholder="admin@studio22.com" required>' +
      "</div>" +
      '<div class="field">' +
      '<label for="ad-pass">Contraseña</label>' +
      '<input id="ad-pass" name="password" type="password" autocomplete="current-password" placeholder="••••••••" required>' +
      "</div>" +
      '<button class="btn btn--dark btn--block" type="submit">Ingresar</button>' +
      "</form>" +
      '<p class="al-hint">Demo: <strong>admin@studio22.com</strong> / <strong>admin123</strong>. En producción, el acceso se valida contra el backend con roles.</p>' +
      "</div></div>";

    document.querySelector("[data-admin-user]").hidden = true;
    document.querySelector("[data-logout]").hidden = true;

    root.querySelector("[data-admin-login]").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = this.email.value.trim();
      var password = this.password.value;
      if (DB.login(email, password)) {
        window.location.hash = "#/dashboard";
        renderShell();
        route();
        ui.toast("Bienvenido al panel de STUDIO 22.", "ok");
      } else {
        ui.toast("Credenciales incorrectas.");
      }
    });
  }

  function route() {
    var r = currentRoute();
    var fn = viewFor(r);
    var content = document.getElementById("admin-content");
    if (!content) return;
    document.querySelectorAll(".admin-modal").forEach(function (m) { m.remove(); });
    if (!fn) {
      content.innerHTML = '<div class="empty-row">Sección no encontrada.</div>';
      return;
    }
    root.querySelectorAll("[data-route]").forEach(function (a) {
      a.classList.toggle("is-active", a.dataset.route === r.base);
    });
    content.innerHTML = "";
    try {
      fn(content, r.params);
    } catch (err) {
      content.innerHTML = '<div class="empty-row">Error al renderizar la sección: ' + (err && err.message || err) + "</div>";
    }
  }

  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.add("is-open");
  }

  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.remove("is-open");
  }

  function modal(html) {
    var m = document.createElement("div");
    m.className = "admin-modal";
    m.id = "am-" + Date.now();
    m.innerHTML = '<div class="am-card">' + html + "</div>";
    m.addEventListener("click", function (e) {
      if (e.target === m) m.classList.remove("is-open");
    });
    document.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add("is-open"); });
    return m;
  }

  function confirmDialog(message, onOk) {
    var m = modal(
      '<div class="am-head"><h3>Confirmar</h3></div>' +
      '<div class="am-body"><p style="color:var(--admin-muted)">' + message + "</p></div>" +
      '<div class="am-foot">' +
      '<button class="btn btn--ghost" data-cancel type="button">Cancelar</button>' +
      '<button class="btn btn--danger" data-ok type="button">Confirmar</button>' +
      "</div>"
    );
    m.querySelector("[data-ok]").addEventListener("click", function () {
      closeModal(m.id);
      onOk && onOk();
    });
    m.querySelector("[data-cancel]").addEventListener("click", function () { closeModal(m.id); });
  }

  function slugify(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function fmtDate(d) {
    if (!d) return "-";
    return String(d).split("-").reverse().join("/");
  }

  function bindModalClose(scope) {
    scope.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var m = btn.closest(".admin-modal");
        if (m) closeModal(m.id);
      });
    });
  }

  function init() {
    window.addEventListener("hashchange", route);
    if (DB.isAdmin()) {
      window.location.hash = window.location.hash || "#/dashboard";
      renderShell();
      route();
    } else {
      renderLogin();
    }
  }

  window.ADMIN = {
    route: route,
    modal: modal,
    openModal: openModal,
    closeModal: closeModal,
    confirm: confirmDialog,
    bindModalClose: bindModalClose,
    slugify: slugify,
    fmtDate: fmtDate,
    toast: function (msg, type) { ui.toast(msg, type); },
    db: DB,
    getRoute: currentRoute
  };

  init();
})();
