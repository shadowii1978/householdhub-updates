// ===== The only things you need to edit =====
// Your Gumroad product link (from Gumroad: Products -> your product -> Share). Leave "" until you have it.
var BUY_URL = "";
// Your free-trial download link (a $0 Gumroad product with the same installers; SELLER-GUIDE 4e). Leave "" until you have it.
var TRIAL_URL = "";
// The price as you want it shown, e.g. "$39 one time". Leave "" to hide it.
var PRICE = "";
// Reviews: your Google Form for reviews (SELLER-GUIDE 4g). Leave url "" until you have it; the form stays hidden.
var REVIEW_FORM = {url: "https://docs.google.com/forms/d/e/1FAIpQLSeV6MG6kXGPn8gAlf2vlaC9QgB5Hcg0W3aOahzIfBk0Rq5D9Q/formResponse", rating: "entry.1296465324", text: "entry.287816150", name: "entry.456286172", email: "entry.876923293", how: "entry.1573009511"};
// ============================================
(function () {
  document.querySelectorAll("[data-buy]").forEach(function (a) {
    if (BUY_URL) { a.href = BUY_URL; } else { a.removeAttribute("href"); a.textContent = "Coming soon"; a.setAttribute("aria-disabled", "true"); a.style.opacity = ".6"; }
  });
  document.querySelectorAll("[data-trial]").forEach(function (a) {
    if (TRIAL_URL) { a.href = TRIAL_URL; } else { a.removeAttribute("href"); a.textContent = "Free trial coming soon"; a.setAttribute("aria-disabled", "true"); a.style.opacity = ".6"; }
  });
  document.querySelectorAll("[data-price]").forEach(function (e) { if (PRICE) e.textContent = PRICE; else e.hidden = true; });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
// Reviews you've approved (in reviews.json) on the home page; the review form when it's set up.
(function () {
  var box = document.querySelector("[data-reviews]");
  if (box) {
    fetch("reviews.json", {cache: "no-cache"}).then(function (r) { return r.json(); }).then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      box.textContent = "";
      list.forEach(function (rv) {
        var c = document.createElement("div"); c.className = "card";
        var st = document.createElement("div"); st.setAttribute("aria-label", (rv.stars || 5) + " out of 5 stars");
        st.textContent = "\u2605\u2605\u2605\u2605\u2605".slice(0, rv.stars || 5) + "\u2606\u2606\u2606\u2606\u2606".slice(0, 5 - (rv.stars || 5));
        st.style.cssText = "color:#eab308;font-size:20px;letter-spacing:2px";
        var t = document.createElement("p"); t.textContent = "\u201C" + (rv.text || "") + "\u201D"; t.style.cssText = "margin:8px 0;color:inherit";
        var who = document.createElement("p"); who.textContent = rv.name ? "\u2014 " + rv.name : ""; who.style.cssText = "margin:0;font-weight:700";
        c.appendChild(st); c.appendChild(t); c.appendChild(who); box.appendChild(c);
      });
    }).catch(function () {});
  }
  var f = document.querySelector("[data-reviewform]");
  if (f && REVIEW_FORM.url) {
    f.hidden = false; var off = document.querySelector("[data-reviewform-off]"); if (off) off.hidden = true;
    f.action = REVIEW_FORM.url;
    f.querySelectorAll("[data-f]").forEach(function (el) { var id = REVIEW_FORM[el.getAttribute("data-f")]; if (id) el.name = id; });
    var howBox = f.querySelector("[data-howbox]");
    if (howBox) { if (REVIEW_FORM.how) howBox.hidden = false; else howBox.querySelectorAll("input").forEach(function (i) { i.required = false; i.disabled = true; }); }
    // Stars: outlines that fill with gold up to the one picked (and up to the one under the finger or mouse)
    var stars = f.querySelectorAll("[data-stars] input"), labels = f.querySelectorAll("[data-stars] label"), says = f.querySelector("[data-starsays]");
    var words = ["Tap a star", "1 star: not for us", "2 stars: it's OK", "3 stars: good", "4 stars: really good", "5 stars: love it"];
    function paint(n) { labels.forEach(function (l, i) { l.classList.toggle("on", i < n); }); if (says) says.textContent = words[n] || words[0]; }
    function picked() { var n = 0; stars.forEach(function (r) { if (r.checked) n = +r.value; }); return n; }
    stars.forEach(function (r) { r.addEventListener("change", function () { paint(picked()); }); });
    labels.forEach(function (l, i) {
      l.addEventListener("mouseenter", function () { paint(i + 1); });
      l.addEventListener("mouseleave", function () { paint(picked()); });
    });
    var th = document.querySelector("[data-reviewthanks]");
    f.addEventListener("submit", function () {
      setTimeout(function () { f.reset(); paint(0); f.hidden = true; if (th) th.hidden = false; }, 400);  // sent: clear it
    });
    var again = document.querySelector("[data-reviewagain]");
    if (again) again.addEventListener("click", function () { if (th) th.hidden = true; f.hidden = false; f.reset(); paint(0); stars[0].focus(); });
  }
})();
