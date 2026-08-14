document.addEventListener("DOMContentLoaded", function () {
  var store = window.STUDIO_STORE;

  document.querySelectorAll("[data-newsletter-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var data = {
        name: fd.get("name"),
        email: fd.get("email"),
        whatsapp: fd.get("whatsapp"),
        consent: fd.get("consent") === "on"
      };

      if (!data.name || !data.email) return;
      if (!data.consent) {
        window.STUDIO_UI.toast("Debés aceptar recibir novedades para suscribirte.");
        return;
      }

      store.newsletter.subscribe(data);
      form.reset();
      window.STUDIO_UI.toast("¡Gracias por sumarte a las novedades de STUDIO 22!", "ok");
    });
  });
});
