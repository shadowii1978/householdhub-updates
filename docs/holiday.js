// Holiday colors for the website: sets data-holiday on <html> for the day.
// The same 7 days as the Hub's holiday themes. Loaded early so the colors do not flash.
(function () {
  function easter(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }
  function thanksgiving(year) {
    var first = new Date(year, 10, 1);
    return new Date(year, 10, 1 + ((4 - first.getDay() + 7) % 7) + 21);
  }
  var now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  var key = "";
  if ((m === 12 && d === 31) || (m === 1 && d === 1)) key = "newyear";
  else if (m === 2 && d === 14) key = "valentine";
  else if (m === 7 && d === 4) key = "july4";
  else if (m === 10 && d === 31) key = "halloween";
  else if (m === 12 && (d === 24 || d === 25)) key = "christmas";
  else {
    var es = easter(y), tg = thanksgiving(y);
    if (m === es.getMonth() + 1 && d === es.getDate()) key = "easter";
    else if (m === tg.getMonth() + 1 && d === tg.getDate()) key = "thanksgiving";
  }
  if (key) document.documentElement.setAttribute("data-holiday", key);
})();
