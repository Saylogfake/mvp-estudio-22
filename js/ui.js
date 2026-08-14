window.STUDIO_UI = (function () {
  var cfg = window.STUDIO_CONFIG;
  var store = window.STUDIO_STORE;

  var ICONS = {
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><polyline points="4,12 10,18 20,6"/></svg>',
    heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFill: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><line x1="4" y1="12" x2="20" y2="12"/><polyline points="13,5 20,12 13,19"/></svg>',
    arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><line x1="20" y1="12" x2="4" y2="12"/><polyline points="11,5 4,12 11,19"/></svg>',
    chevronDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><polyline points="6,9 12,15 18,9"/></svg>',
    instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3,7 12,13 21,7"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12,7 12,12 15.5,14"/></svg>',
    sparkle: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.4L12 17l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M19 3.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>',
    trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><polyline points="4,7 20,7"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><line x1="3" y1="12" x2="21" y2="4"/><path d="M3 12l3 7 5-4"/><line x1="21" y1="4" x2="14" y2="18"/><line x1="14" y1="18" x2="15" y2="12"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><polyline points="8.5,12 11,14.5 15.5,10"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.2" y2="16.2"/></svg>',
    star: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.6 7 .7-5.3 4.7 1.5 6.9L12 17l-6.2 3.9 1.5-6.9L2 9.3l7-.7z"/></svg>',
    x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>',
    upload: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M12 16V4"/><polyline points="7,8 12,3 17,8"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>',
    chevronUp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="6,15 12,9 18,15"/></svg>',
    chevronDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="6,9 12,15 18,9"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  var NAV = [
    { href: "index.html", label: "Inicio" },
    { href: "catalogo.html", label: "Catálogo" },
    { href: "vip.html", label: "VIP" },
    { href: "galeria.html", label: "Galería" },
    { href: "faq.html", label: "FAQ" },
    { href: "contacto.html", label: "Contacto" }
  ];

  function pageName() {
    return (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  }

  function isActive(href) {
    var cur = pageName();
    if (href === "index.html") return cur === "index.html";
    return cur === href;
  }

  function waUrl(message) {
    return window.STUDIO_WA.url(message);
  }

  function buildHeader() {
    var navLinks = NAV.map(function (n) {
      return '<a class="nav-link' + (isActive(n.href) ? " is-active" : "") + '" href="' + n.href + '">' + n.label + "</a>";
    }).join("");

    var mmLinks = NAV.map(function (n, i) {
      return '<a class="mm-link" href="' + n.href + '"><span class="num">0' + (i + 1) + "</span>" + n.label + "</a>";
    }).join("");

    var el = document.createElement("header");
    el.className = "site-header";
    el.innerHTML =
      '<div class="header-inner">' +
      '<button class="menu-toggle" aria-label="Abrir menú" data-menu-toggle>' + icon("menu") + "</button>" +
      '<a class="brand" href="index.html"><span class="brand-mark"><span>22</span></span><span>STUDIO&nbsp;22</span></a>' +
      '<nav class="site-nav" aria-label="Principal">' + navLinks + "</nav>" +
      '<div class="header-actions">' +
      '<a class="selection-pill" href="cuenta.html?tab=seleccion" aria-label="Mi selección"><span>' + icon("plus") + "</span><span class='pill-label'>Mi selección</span><span class='pill-count' data-selection-count>0</span></a>" +
      '<a class="icon-btn" href="cuenta.html" aria-label="Mi cuenta">' + icon("user") + "</a>" +
      '<a class="icon-btn" href="' + waUrl(cfg.whatsapp.defaultMessage) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon("whatsapp") + "</a>" +
      "</div>" +
      "</div>" +
      '<div class="mobile-menu" data-mobile-menu aria-hidden="true">' +
      '<nav class="mm-links" aria-label="Menú móvil">' + mmLinks + "</nav>" +
      '<div class="mm-foot">' +
      '<a class="btn btn--light btn--block" href="' + waUrl(cfg.whatsapp.bookingMessage) + '" target="_blank" rel="noopener">' + icon("whatsapp") + " Agendar por WhatsApp</a>" +
      '<div class="mm-socials">' +
      '<a class="icon-btn" href="' + cfg.contact.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon("instagram") + "</a>" +
      '<a class="icon-btn" href="mailto:' + cfg.contact.email + '" aria-label="Email">' + icon("mail") + "</a>" +
      "</div>" +
      "</div>" +
      "</div>";

    document.body.prepend(el);
  }

  function buildFooter() {
    var el = document.createElement("footer");
    el.className = "site-footer";
    el.innerHTML =
      '<div class="container">' +
      '<div class="footer-top">' +
      '<div class="footer-brand">' +
      '<a class="brand" href="index.html"><span class="brand-mark"><span>22</span></span><span>STUDIO&nbsp;22</span></a>' +
      "<p>" + cfg.brand.tagline + ". " + cfg.brand.taglineAlt + "</p>" +
      "</div>" +
      '<div class="footer-col"><h4>Explorar</h4>' +
      '<a href="catalogo.html">Catálogo</a>' +
      '<a href="galeria.html">Galería</a>' +
      '<a href="vip.html">Club VIP</a>' +
      '<a href="faq.html">FAQ</a>' +
      "</div>" +
      '<div class="footer-col"><h4>Cuenta</h4>' +
      '<a href="cuenta.html">Mi cuenta</a>' +
      '<a href="auth.html">Crear cuenta</a>' +
      '<a href="cuenta.html?tab=seleccion">Mi selección</a>' +
      '<a href="cuenta.html?tab=favoritos">Mis favoritos</a>' +
      "</div>" +
      '<div class="footer-col"><h4>Contacto</h4>' +
      '<a href="' + waUrl(cfg.whatsapp.defaultMessage) + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a href="' + cfg.contact.instagram + '" target="_blank" rel="noopener">' + cfg.contact.instagramHandle + "</a>" +
      '<a href="mailto:' + cfg.contact.email + '">' + cfg.contact.email + "</a>" +
      "<li>" + cfg.contact.address + "</li>" +
      "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<span>© " + new Date().getFullYear() + " " + cfg.brand.name + ". Todos los derechos reservados.</span>" +
      '<span>Diseño y tatuajes por " + cfg.brand.name + "</span>' +
      "</div>" +
      "</div>";

    document.body.appendChild(el);
  }

  function buildWhatsAppFloat() {
    var el = document.createElement("a");
    el.className = "wa-float";
    el.href = waUrl(cfg.whatsapp.defaultMessage);
    el.target = "_blank";
    el.rel = "noopener";
    el.setAttribute("aria-label", "WhatsApp");
    el.innerHTML = '<span class="wa-label">Agendar cita</span>' + '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
    document.body.appendChild(el);
  }

  function buildSelectionTray() {
    var el = document.createElement("div");
    el.className = "selection-tray";
    el.id = "selection-tray";
    el.innerHTML =
      '<div class="tray-info">' +
      '<span class="tray-count" data-tray-count>0 diseños</span>' +
      '<span class="tray-sub" data-tray-sub>Tu selección está lista</span>' +
      "</div>" +
      '<a class="btn btn--sm btn--wa" href="#" data-tray-send>' + icon("whatsapp") + " Enviar</a>" +
      '<a class="icon-btn" href="cuenta.html?tab=seleccion" aria-label="Ver selección" data-tray-view>' + icon("arrowRight") + "</a>";
    document.body.appendChild(el);
  }

  function designBySlug(slug) {
    return window.STUDIO_DATA.bySlug(slug);
  }

  function updateSelectionUI() {
    var list = store.selection.list();
    var countEls = document.querySelectorAll("[data-selection-count]");
    var tray = document.getElementById("selection-tray");

    countEls.forEach(function (el) { el.textContent = list.length; });

    if (tray) {
      var count = tray.querySelector("[data-tray-count]");
      var sub = tray.querySelector("[data-tray-sub]");
      var send = tray.querySelector("[data-tray-send]");
      if (list.length > 0) {
        tray.classList.add("is-visible");
        count.textContent = list.length + (list.length === 1 ? " diseño" : " diseños");
        var refs = list.map(function (s) { var d = designBySlug(s); return d ? d.ref : s; }).join(" · ");
        sub.textContent = refs;
        send.href = waUrl(window.STUDIO_WA.selectionMessage(list.map(function (s) { return designBySlug(s); }).filter(Boolean)));
      } else {
        tray.classList.remove("is-visible");
        count.textContent = "0 diseños";
        sub.textContent = "Tu selección está lista";
      }
    }
  }

  function toast(message, type) {
    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    var t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = '<span class="toast-ic">' + (type === "ok" ? icon("check") : type === "wa" ? icon("whatsapp") : icon("sparkle")) + "</span><span>" + message + "</span>";
    wrap.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("is-in"); });
    setTimeout(function () {
      t.classList.remove("is-in");
      setTimeout(function () { t.remove(); }, 400);
    }, 2600);
  }

  function observe(el) {
    if (el.dataset.revealDelay) el.style.setProperty("--reveal-delay", el.dataset.revealDelay + "ms");
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    if (!observe.io) {
      observe.io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            observe.io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    observe.io.observe(el);
  }

  function initReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    els.forEach(function (el) {
      if (el.getAttribute("data-reveal") !== "" && el.getAttribute("data-reveal") !== "true") return;
      observe(el);
    });
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var theme = document.body.dataset.navTheme || "dark";
    if (theme === "light") header.classList.add("is-light");

    function onScroll() {
      if (window.scrollY > 8) header.classList.add("is-solid");
      else header.classList.remove("is-solid");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.querySelector("[data-mobile-menu]");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        menu.setAttribute("aria-hidden", String(!open));
        toggle.setAttribute("aria-expanded", String(open));
        toggle.innerHTML = open ? icon("close") : icon("menu");
        document.body.style.overflow = open ? "hidden" : "";
      });
      menu.querySelectorAll(".mm-link").forEach(function (a) {
        a.addEventListener("click", function () {
          menu.classList.remove("is-open");
          menu.setAttribute("aria-hidden", "true");
          toggle.innerHTML = icon("menu");
          document.body.style.overflow = "";
        });
      });
    }
  }

  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function init() {
    buildHeader();
    buildFooter();
    buildWhatsAppFloat();
    buildSelectionTray();
    initHeader();
    initReveal();
    updateSelectionUI();

    document.querySelectorAll("[data-wa-default]").forEach(function (el) {
      el.href = waUrl(cfg.whatsapp.defaultMessage);
    });

    document.querySelectorAll("[data-wa-booking]").forEach(function (el) {
      el.href = waUrl(cfg.whatsapp.bookingMessage);
    });
  }

  return {
    icon: icon,
    init: init,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    updateSelectionUI: updateSelectionUI,
    observe: observe,
    isActive: isActive,
    pageName: pageName
  };
})();
