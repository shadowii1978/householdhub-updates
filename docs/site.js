// ===== The only things you need to edit =====
// Your Gumroad product link (from Gumroad: Products -> your product -> Share). Leave "" until you have it.
var BUY_URL = "";
// Your free-trial download link (a $0 Gumroad product with the same installers; SELLER-GUIDE 4e). Leave "" until you have it.
var TRIAL_URL = "";
// The price as you want it shown, e.g. "$39 one time". Leave "" to hide it.
var PRICE = "$39";
// Reviews: your Google Form for reviews (SELLER-GUIDE 4g). Leave url "" until you have it; the form stays hidden.
var REVIEW_FORM = {url: "https://docs.google.com/forms/d/e/1FAIpQLSeV6MG6kXGPn8gAlf2vlaC9QgB5Hcg0W3aOahzIfBk0Rq5D9Q/formResponse", rating: "entry.1296465324", text: "entry.287816150", name: "entry.456286172", email: "entry.876923293", how: "entry.1573009511"};
// Waitlist: your Google Form for "tell me when it's ready" emails (email question only). Leave url "" to show the email button instead.
var WAITLIST_FORM = {url: "https://docs.google.com/forms/d/e/1FAIpQLSfjY4RJ5xH0-whj5Vp2t0UYLTrNf2jGpVQkSlw8YS2aavVnng/formResponse", email: "entry.1678599630"};
// Your YouTube tour, once it's up (the link from YouTube's Share button). Leave "" to hide the button.
// It's a plain link that opens YouTube: nothing from YouTube is loaded on this site.
var VIDEO_URL = "https://www.youtube.com/shorts/EbAVaTlxVy4";
// ============================================
// Show the waitlist card, scroll to it, focus its button and flash it.
function hhShowWaitlist(ev) {
  if (ev) ev.preventDefault();
  var card = document.querySelector("[data-waitlist]");
  if (!card) return;
  card.hidden = false;
  try { history.replaceState(null, "", "#waitlist"); } catch (e) {}
  var target = card.querySelector("[data-waitlist-mail]:not([hidden]) a") || card.querySelector("[data-waitlist-form]:not([hidden]) input");
  card.scrollIntoView({behavior: "smooth", block: "center"});
  card.classList.remove("wlflash"); void card.offsetWidth; card.classList.add("wlflash");
  clearTimeout(hhShowWaitlist._t);
  hhShowWaitlist._t = setTimeout(function () { card.classList.remove("wlflash"); }, 2400);
  if (target) setTimeout(function () { try { target.focus({preventScroll: true}); } catch (e) { target.focus(); } }, 400);
}
(function () {
  var wlLink = document.querySelector("[data-waitlist]") ? "#waitlist" : "./#waitlist";
  // Until the shop links are set: the trial buttons go to the free demo (the trial is open now),
  // and the buy buttons open the "buying opens soon" card. The nav keeps its short "Buy" label.
  var demoLink = document.getElementById("try-demo") ? "#try-demo" : "./#try-demo";
  document.querySelectorAll("[data-buy]").forEach(function (a) {
    if (BUY_URL) { a.href = BUY_URL; a.hidden = false; }
    else {
      a.href = wlLink;
      if (!(a.closest && a.closest(".nav"))) a.textContent = "Tell me when buying opens";
      if (wlLink === "#waitlist") a.addEventListener("click", hhShowWaitlist);
    }
  });
  document.querySelectorAll("[data-trial]").forEach(function (a) {
    if (TRIAL_URL) { a.href = TRIAL_URL; a.hidden = false; }
    else { a.href = demoLink; a.textContent = "Download the free demo"; }
  });
  document.querySelectorAll("[data-price]").forEach(function (e) { if (PRICE) e.textContent = PRICE; else e.hidden = true; });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  document.querySelectorAll("[data-video]").forEach(function (e) { if (VIDEO_URL) { e.hidden = false; var a = e.querySelector("a"); if (a) a.href = VIDEO_URL; } });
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
        c.appendChild(st); c.appendChild(t); c.appendChild(who);
        if (rv.disclosure) { var how = document.createElement("p"); how.textContent = rv.disclosure; how.style.cssText = "margin:4px 0 0;font-size:14px;opacity:.8"; c.appendChild(how); }
        box.appendChild(c);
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
    var sink = document.querySelector('iframe[name="hh_rv_sink"]');
    var sending = false, timer = null;
    function sent() {
      if (!sending) return;
      sending = false; clearTimeout(timer);
      f.reset(); paint(0); f.hidden = true; if (th) th.hidden = false;
    }
    f.addEventListener("submit", function () {
      sending = true;
      clearTimeout(timer); timer = setTimeout(sent, 10000);  // wait for the form's hidden page; show the thanks after 10 s at most
    });
    if (sink) sink.addEventListener("load", sent);
    var again = document.querySelector("[data-reviewagain]");
    if (again) again.addEventListener("click", function () { if (th) th.hidden = true; f.hidden = false; f.reset(); paint(0); stars[0].focus(); });
  }
})();
// Email links: a choice of Gmail, Outlook.com, copying the address, or the computer's email program.
// (A plain mailto link does nothing useful for someone who only uses Gmail in a web browser.)
(function () {
  var box = null;
  function parse(href) {
    var m = href.replace(/^mailto:/i, "").split("?"), q = {};
    (m[1] || "").split("&").forEach(function (kv) { var p = kv.split("="); if (p[0]) q[p[0].toLowerCase()] = decodeURIComponent((p[1] || "").replace(/\+/g, " ")); });
    return {to: decodeURIComponent(m[0]), subject: q.subject || "", body: q.body || ""};
  }
  function enc(s) { return encodeURIComponent(s); }
  function close() { if (box) { box.remove(); box = null; } }
  function open(a) {
    close();
    var e = parse(a.getAttribute("href"));
    var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(e.to) + "&su=" + enc(e.subject) + "&body=" + enc(e.body);
    var outlook = "https://outlook.live.com/mail/0/deeplink/compose?to=" + enc(e.to) + "&subject=" + enc(e.subject) + "&body=" + enc(e.body);
    box = document.createElement("div");
    box.className = "mailpick"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Send an email");
    box.innerHTML = '<div class="mp-card"><h3 style="margin:0 0 4px">Send an email</h3>' +
      '<p style="margin:0 0 12px">To <b class="mp-to"></b>' + (e.subject ? '<br><span class="mp-sub"></span>' : "") + '</p>' +
      '<a class="btn mp-g" target="_blank" rel="noopener">Open in Gmail</a>' +
      '<a class="btn alt mp-o" target="_blank" rel="noopener">Open in Outlook.com</a>' +
      '<button type="button" class="btn alt mp-c">Copy the email address</button>' +
      '<a class="btn alt mp-m">Use my email app</a>' +
      '<p class="mp-done" role="status" style="margin:8px 0 0;min-height:1.4em"></p>' +
      '<button type="button" class="mp-x" aria-label="Close">✕</button></div>';
    box.querySelector(".mp-to").textContent = e.to;
    if (e.subject) box.querySelector(".mp-sub").textContent = "Subject: " + e.subject;
    box.querySelector(".mp-g").href = gmail;
    box.querySelector(".mp-o").href = outlook;
    box.querySelector(".mp-m").href = a.getAttribute("href");
    box.querySelector(".mp-c").onclick = function () {
      var done = box.querySelector(".mp-done"), text = e.to;
      function ok() { done.textContent = "Copied " + text + ". Paste it into your email."; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, function () { done.textContent = text; });
      else { done.textContent = text; }
    };
    box.querySelector(".mp-x").onclick = close;
    box.addEventListener("click", function (ev) { if (ev.target === box) close(); });
    document.body.appendChild(box);
    box.querySelector(".mp-g").focus();
  }
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(); });
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="mailto:"]');
    if (!a || (box && box.contains(a))) return;
    ev.preventDefault(); open(a);
  });
})();
// Tap a picture to see it bigger: phones show the screenshots small.
(function () {
  var shots = Array.prototype.slice.call(document.querySelectorAll("img.shot")).filter(function (img) {
    return !/\.svg(\?|$)/i.test(img.getAttribute("src") || "");
  });
  if (!shots.length) return;
  var box = null, last = null;
  function close() {
    if (!box) return;
    box.remove(); box = null;
    document.documentElement.style.overflow = "";
    if (last && last.focus) last.focus();
  }
  function open(img) {
    close();
    last = img;
    box = document.createElement("div"); box.className = "zoombox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Large picture");
    var top = document.createElement("div"); top.className = "zoomtop";
    var tip = document.createElement("span"); tip.textContent = "Pinch or scroll to look around";
    var x = document.createElement("button"); x.type = "button"; x.className = "zoomx"; x.setAttribute("aria-label", "Close"); x.textContent = "\u2715";
    top.appendChild(tip); top.appendChild(x);
    var sc = document.createElement("div"); sc.className = "zoomscroll";
    var big = document.createElement("img"); big.src = img.currentSrc || img.src; big.alt = img.alt || "";
    big.style.width = (img.naturalWidth || img.width || 600) + "px";
    sc.appendChild(big);
    box.appendChild(top); box.appendChild(sc);
    box.addEventListener("click", function (ev) { if (ev.target === box || ev.target === sc) close(); });
    x.addEventListener("click", close);
    document.body.appendChild(box);
    document.documentElement.style.overflow = "hidden";
    x.focus();
  }
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(); });
  shots.forEach(function (img) {
    var wrap = document.createElement("span"); wrap.className = "zoomwrap";
    img.parentNode.insertBefore(wrap, img); wrap.appendChild(img);
    img.setAttribute("role", "button"); img.setAttribute("tabindex", "0"); img.setAttribute("aria-label", "Enlarge picture. " + (img.alt || ""));
    img.addEventListener("click", function () { open(img); });
    img.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(img); } });
    var b = document.createElement("button"); b.type = "button"; b.className = "zoombtn"; b.textContent = "Tap to enlarge"; b.tabIndex = -1;
    b.addEventListener("click", function (ev) { ev.stopPropagation(); open(img); });
    wrap.appendChild(b);
  });
})();
// The "buying opens soon" card (waitlist): shown while the buy or trial links are not set yet.
(function () {
  var card = document.querySelector("[data-waitlist]");
  if (!card) return;
  var on = !BUY_URL || !TRIAL_URL;
  card.hidden = !on;
  if (!on) return;
  var form = card.querySelector("[data-waitlist-form]"), mail = card.querySelector("[data-waitlist-mail]"), thanks = card.querySelector("[data-waitlist-thanks]");
  if (location.hash === "#waitlist") setTimeout(function () { hhShowWaitlist(); }, 60);
  if (!WAITLIST_FORM.url || !form) { if (form) form.hidden = true; if (mail) mail.hidden = false; return; }
  if (mail) mail.hidden = true;
  form.hidden = false;
  form.action = WAITLIST_FORM.url;
  var inp = form.querySelector("[data-wl-email]");
  if (inp && WAITLIST_FORM.email) inp.name = WAITLIST_FORM.email;
  var sink = card.querySelector('iframe[name="hh_wl_sink"]');
  var sending = false, timer = null;
  function done() {
    if (!sending) return;
    sending = false; clearTimeout(timer); form.reset(); form.hidden = true;
    if (thanks) {
      thanks.hidden = false;
      try { thanks.focus({preventScroll: true}); } catch (e) { thanks.focus(); }
      thanks.scrollIntoView({behavior: "smooth", block: "center"});
    }
  }
  form.addEventListener("submit", function () { sending = true; clearTimeout(timer); timer = setTimeout(done, 10000); });
  if (sink) sink.addEventListener("load", done);
})();
// Days until buying opens for 3.0: same date as the feature freeze (January 12, 2027).
(function () {
  var el = document.querySelector("[data-launch-days]");
  if (!el) return;
  var target = new Date(2027, 0, 12);
  var now = new Date();
  var days = Math.round((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  if (days < 0) { var line = el.closest("[data-launch-line]"); if (line) line.hidden = true; return; }
  el.textContent = days === 0 ? "That is today!" : days === 1 ? "That is 1 day away." : "That is " + days + " days away.";
})();
// Tabs on the "Take a look inside" page.
(function () {
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function pick(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { pick(tab, false); });
      tab.addEventListener("keydown", function (ev) {
        var n = null;
        if (ev.key === "ArrowRight" || ev.key === "ArrowDown") n = tabs[(i + 1) % tabs.length];
        if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (ev.key === "Home") n = tabs[0];
        if (ev.key === "End") n = tabs[tabs.length - 1];
        if (n) { ev.preventDefault(); pick(n, true); }
      });
    });
    var first = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0];
    if (first) pick(first, false);
  });
})();
