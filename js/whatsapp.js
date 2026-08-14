window.STUDIO_WA = (function () {
  var cfg = window.STUDIO_CONFIG.whatsapp;

  function url(message) {
    return "https://wa.me/" + cfg.number + "?text=" + encodeURIComponent(message);
  }

  function open(message) {
    window.open(url(message), "_blank", "noopener");
  }

  function designMessage(design) {
    return "Hola, STUDIO22. Quiero consultar por " + design.ref + " — " + design.title + ". ¿Me podés pasar más información?";
  }

  function selectionMessage(designs) {
    var lines = designs.map(function (d) { return "\u2022 " + d.ref + " — " + d.title; });
    return cfg.selectionMessage + lines.join("\n") + "\n\nMe gustaría recibir más información.";
  }

  return {
    cfg: cfg,
    url: url,
    open: open,
    designMessage: designMessage,
    selectionMessage: selectionMessage
  };
})();
