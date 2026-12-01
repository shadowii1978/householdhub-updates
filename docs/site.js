// ===== The only things you need to edit =====
// Your Gumroad product link (from Gumroad: Products -> your product -> Share). Leave "" until you have it.
var BUY_URL = "";
// The price as you want it shown, e.g. "$39 one time". Leave "" to hide it.
var PRICE = "";
// ============================================
(function () {
  document.querySelectorAll("[data-buy]").forEach(function (a) {
    if (BUY_URL) { a.href = BUY_URL; } else { a.removeAttribute("href"); a.textContent = "Coming soon"; a.setAttribute("aria-disabled", "true"); a.style.opacity = ".6"; }
  });
  document.querySelectorAll("[data-price]").forEach(function (e) { if (PRICE) e.textContent = PRICE; else e.hidden = true; });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
