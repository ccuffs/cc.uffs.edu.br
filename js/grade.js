(function () {
  var root = document.getElementById("grade-app");
  if (!root) return;

  var validPpc = { "2025": true, "2018": true, "2010": true };
  var validTurno = { vespertino: true, noturno: true };
  var params = new URLSearchParams(window.location.search);
  var ppc = params.get("ppc");
  var turno = params.get("turno");
  if (!validPpc[ppc]) ppc = "2025";
  if (!validTurno[turno]) turno = "vespertino";

  function buttonFor(kind, value) {
    return root.querySelector('[data-filter="' + kind + '"][data-value="' + value + '"]');
  }

  function show(nextPpc, nextTurno, updateUrl) {
    ppc = nextPpc;
    turno = nextTurno;

    var panels = root.querySelectorAll(".grade-panel");
    for (var i = 0; i < panels.length; i++) {
      var panel = panels[i];
      var visible = panel.getAttribute("data-ppc") === ppc && panel.getAttribute("data-turno") === turno;
      panel.classList.toggle("is-visible", visible);
    }

    var buttons = root.querySelectorAll("[data-filter]");
    for (var j = 0; j < buttons.length; j++) {
      var button = buttons[j];
      var selected = button.getAttribute("data-value") === (button.getAttribute("data-filter") === "ppc" ? ppc : turno);
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set("ppc", ppc);
      url.searchParams.set("turno", turno);
      window.history.replaceState(null, "", url);
    }
  }

  root.addEventListener("click", function (event) {
    var node = event.target;
    while (node && node !== root) {
      if (node.getAttribute && node.getAttribute("data-filter")) break;
      node = node.parentNode;
    }
    if (!node || node === root) return;
    var kind = node.getAttribute("data-filter");
    var value = node.getAttribute("data-value");
    if (kind === "ppc" && validPpc[value]) show(value, turno, true);
    if (kind === "turno" && validTurno[value]) show(ppc, value, true);
  });

  root.classList.add("is-ready");
  show(ppc, turno, false);
  if (!buttonFor("ppc", ppc) || !buttonFor("turno", turno)) show("2025", "vespertino", false);
})();
