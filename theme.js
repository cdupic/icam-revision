(function () {
  var NAMES = { couleur: "Couleur", blanc: "Noir sur blanc", noir: "Blanc sur noir" };
  var root = document.documentElement;
  var current = "couleur";
  try { current = localStorage.getItem("icam-theme") || current; } catch (e) {}
  if (!NAMES[current]) current = "couleur";
  root.dataset.theme = current;

  function apply(name) {
    current = name;
    root.dataset.theme = name;
    try { localStorage.setItem("icam-theme", name); } catch (e) {}
    refresh();
  }
  function refresh() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = { couleur: "#0f6b52", blanc: "#000000", noir: "#000000" }[current];
    document.querySelectorAll(".themes button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.value === current);
    });
    var small = document.querySelector(".bar button");
    if (small) small.setAttribute("aria-label", "Affichage : " + NAMES[current] + ". Changer");
  }
  function button(text, onclick) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.onclick = onclick;
    return b;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var keys = Object.keys(NAMES);
    var box = document.querySelector(".themes");
    if (box) keys.forEach(function (k) {
      var b = button(NAMES[k], function () { apply(k); });
      b.value = k;
      box.appendChild(b);
    });
    var bar = document.querySelector(".bar");
    if (bar) bar.appendChild(button("\u25d0", function () { apply(keys[(keys.indexOf(current) + 1) % keys.length]); }));
    refresh();
  });
  addEventListener("pageshow", function () {
    try { var saved = localStorage.getItem("icam-theme"); if (saved && saved !== current) apply(saved); } catch (e) {}
  });
})();
