document.addEventListener("DOMContentLoaded", function () {
  var data = window.STUDIO_DATA;
  var ui = window.STUDIO_UI;
  var accordion = document.getElementById("faq-accordion");

  if (!accordion) return;

  var frag = document.createDocumentFragment();
  data.faqs.forEach(function (faq, i) {
    var isVip = faq.category === "vip";
    var item = document.createElement("div");
    item.className = "acc-item";
    item.id = isVip ? "vip" : "pregunta-" + faq.id;
    item.setAttribute("data-reveal", "");
    item.style.setProperty("--reveal-delay", ((i % 6) * 60) + "ms");

    item.innerHTML =
      '<button class="acc-head" aria-expanded="false" aria-controls="resp-' + faq.id + '">' +
      '<span class="acc-q">' + faq.question + "</span>" +
      '<span class="acc-icon">' + ui.icon("plus") + "</span>" +
      "</button>" +
      '<div class="acc-panel" id="resp-' + faq.id + '" role="region">' +
      '<div class="acc-panel-inner"><p>' + faq.answer + "</p></div>" +
      "</div>";

    var head = item.querySelector(".acc-head");
    head.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      head.setAttribute("aria-expanded", String(open));
    });

    frag.appendChild(item);
  });
  accordion.appendChild(frag);
  accordion.querySelectorAll("[data-reveal]").forEach(function (el) { ui.observe(el); });

  if (window.location.hash === "#vip") {
    var vipItem = document.getElementById("vip");
    if (vipItem) {
      vipItem.classList.add("is-open");
      vipItem.querySelector(".acc-head").setAttribute("aria-expanded", "true");
      vipItem.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});
