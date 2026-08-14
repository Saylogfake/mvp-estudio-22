document.addEventListener("DOMContentLoaded", function () {
  var cfg = window.STUDIO_CONFIG;
  var ui = window.STUDIO_UI;
  var wa = window.STUDIO_WA;

  var cardsWrap = document.getElementById("contact-cards");
  if (cardsWrap) {
    var cards = [
      { icon: "whatsapp", title: "WhatsApp", body: "<a href='" + wa.url(wa.cfg.defaultMessage) + "' target='_blank' rel='noopener'>Escribinos directo</a>", sub: "Respuesta en el día" },
      { icon: "instagram", title: "Instagram", body: "<a href='" + cfg.contact.instagram + "' target='_blank' rel='noopener'>" + cfg.contact.instagramHandle + "</a>", sub: "Trabajos y novedades" },
      { icon: "mail", title: "Email", body: "<a href='mailto:" + cfg.contact.email + "'>" + cfg.contact.email + "</a>", sub: "Consultas generales" },
      { icon: "pin", title: "Ubicación", body: cfg.contact.address, sub: "<a href='" + cfg.contact.mapsUrl + "' target='_blank' rel='noopener'>Cómo llegar</a>" },
      { icon: "clock", title: "Horarios", body: "<ul class='hours-list'>" + cfg.contact.hours.map(function (h) { return "<li><span>" + h.day + "</span><span>" + h.time + "</span></li>"; }).join("") + "</ul>", sub: "" },
      { icon: "shield", title: "Privacidad", body: "Tu información se usa solo para responder y coordinar tu cita.", sub: "Nunca la compartimos." }
    ];

    var frag = document.createDocumentFragment();
    cards.forEach(function (c, i) {
      var el = document.createElement("div");
      el.className = "contact-card";
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", ((i % 3) * 80) + "ms");
      el.innerHTML =
        '<span class="cc-ic">' + ui.icon(c.icon) + "</span>" +
        "<div><h3>" + c.title + "</h3><p>" + c.body + "</p>" +
        (c.sub ? "<p class='tiny' style='margin-top:4px'>" + c.sub + "</p>" : "") +
        "</div>";
      frag.appendChild(el);
    });
    cardsWrap.appendChild(frag);
    cardsWrap.querySelectorAll("[data-reveal]").forEach(function (el) { ui.observe(el); });
  }

  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var message =
        "Hola, STUDIO22. Quiero hacer una consulta:\n\n" +
        "• Nombre: " + (fd.get("name") || "") + "\n" +
        "• Tema: " + (fd.get("topic") || "") + "\n" +
        "• WhatsApp: " + (fd.get("whatsapp") || "-") + "\n" +
        "• Email: " + (fd.get("email") || "") + "\n\n" +
        (fd.get("message") || "");
      wa.open(message);
      ui.toast("Abriendo WhatsApp con tu consulta...", "wa");
    });
  }
});
