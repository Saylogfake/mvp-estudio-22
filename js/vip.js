document.addEventListener("DOMContentLoaded", function () {
  var data = window.STUDIO_DATA;
  var store = window.STUDIO_STORE;
  var ui = window.STUDIO_UI;

  var plan = data.vipPlans[0];
  var benefitMeta = [
    { h: "Diseños exclusivos", p: "Piezas que solo ves y reservás siendo miembro." },
    { h: "Acceso anticipado", p: "Nuevos diseños antes que el público general." },
    { h: "Promociones especiales", p: "Descuentos y beneficios por fechas clave." },
    { h: "Novedades", p: "Lanzamientos y contenido en primicia." },
    { h: "Invitaciones a eventos", p: "Citas del club y eventos del estudio." },
    { h: "Contenido exclusivo", p: "Proceso, avances y material solo VIP." }
  ];

  var benefitsEl = document.getElementById("vip-benefits");
  if (benefitsEl) {
    var bfrag = document.createDocumentFragment();
    benefitMeta.forEach(function (b, i) {
      var el = document.createElement("div");
      el.className = "vip-benefit";
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", (i * 70) + "ms");
      el.innerHTML =
        '<span class="vb-ic">' + ui.icon("check") + "</span>" +
        "<div><h4>" + b.h + "</h4><p>" + b.p + "</p></div>";
      bfrag.appendChild(el);
    });
    benefitsEl.appendChild(bfrag);
    benefitsEl.querySelectorAll("[data-reveal]").forEach(function (el) { ui.observe(el); });
  }

  var isVip = store.auth.isVip();
  var user = store.auth.getUser();

  var planEl = document.getElementById("vip-plan");
  if (planEl) {
    var features = plan.features.map(function (f) {
      return '<li class="flex gap-2 items-center" style="padding-block:8px;border-bottom:1px solid var(--c-line-dark)">' +
        '<span style="color:var(--c-wa)">' + ui.icon("check") + "</span>" + f + "</li>";
    }).join("");

    planEl.innerHTML =
      '<div class="vip-banner" data-reveal>' +
      '<div class="vb-rings" aria-hidden="true"></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:var(--space-2);flex-wrap:wrap;margin-bottom:var(--space-3)">' +
      '<span class="badge badge--dark badge--vip">' + ui.icon("star") + " Plan " + plan.name + "</span>" +
      (isVip ? '<span class="badge badge--dark badge--vip">Estado: ACTIVO</span>' : "") +
      "</div>" +
      '<div style="display:grid;gap:var(--space-4);grid-template-columns:1fr" class="vip-plan-grid">' +
      '<div>' +
      '<h2 id="vip-plan-title" style="font-size:var(--fs-3xl)">' + plan.name + "</h2>" +
      '<p style="margin-top:var(--space-1);color:var(--c-wa);font-family:var(--font-display);font-weight:700;font-size:var(--fs-2xl)">' + plan.price + "</p>" +
      '<p style="color:rgba(255,255,255,0.6);font-size:var(--fs-sm)">' + plan.billing + "</p>" +
      "</div>" +
      '<ul style="list-style:none">' + features + "</ul>" +
      "</div>" +
      '<div class="flex gap-2 flex-wrap" style="margin-top:var(--space-3)">' +
      '<button class="btn btn--light btn--lg" data-vip-join>' + (isVip ? "Renovar membresía" : "Unirme al Club VIP") + "</button>" +
      '<a class="btn btn--ghost" href="#" data-wa-booking>' + ui.icon("whatsapp") + "Consultar por WhatsApp</a>" +
      "</div>" +
      '<p class="tiny" style="margin-top:var(--space-2);color:rgba(255,255,255,0.45)">Sin permanencia. Podés cancelar cuando quieras. El estado VIP se valida en el backend al confirmar tu suscripción.</p>' +
      "</div>";

    ui.observe(planEl.querySelector("[data-reveal]"));

    var joinBtn = planEl.querySelector("[data-vip-join]");
    joinBtn.addEventListener("click", function () {
      if (!store.auth.isLoggedIn()) {
        ui.toast("Creá tu cuenta para unirte al Club VIP.");
        setTimeout(function () { window.location.href = "auth.html?next=vip.html"; }, 900);
        return;
      }
      store.auth.makeVip(plan);
      ui.toast("¡Bienvenido al Club VIP de STUDIO 22!", "ok");
      setTimeout(function () { window.location.href = "cuenta.html?tab=vip"; }, 1200);
    });
  }

  var promosEl = document.getElementById("vip-promos");
  if (promosEl) {
    var pfrag = document.createDocumentFragment();
    data.promotions.forEach(function (p, i) {
      var el = document.createElement("article");
      el.className = "vip-banner";
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", (i * 100) + "ms");
      el.innerHTML =
        '<div class="vb-rings" aria-hidden="true"></div>' +
        '<span class="badge badge--dark' + (p.vipOnly ? " badge--vip" : "") + '">' + p.badge + "</span>" +
        '<h2 style="font-size:var(--fs-xl);margin-top:var(--space-2)">' + p.title + "</h2>" +
        '<p style="color:rgba(255,255,255,0.7);margin-bottom:var(--space-2)">' + p.text + "</p>" +
        '<p class="tiny" style="color:var(--c-gray-2)">Válido hasta ' + p.validUntil + (p.vipOnly ? " · Solo miembros VIP" : "") + "</p>";
      pfrag.appendChild(el);
    });
    promosEl.appendChild(pfrag);
    promosEl.querySelectorAll("[data-reveal]").forEach(function (el) { ui.observe(el); });
  }
});
