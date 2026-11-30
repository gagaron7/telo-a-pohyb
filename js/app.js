(function () {
  "use strict";

  var banka = window.FAKT_DNE;
  var veta = document.getElementById("veta");
  var obrazek = document.getElementById("obrazek");
  var lice = document.getElementById("lice");
  var rub = document.getElementById("rub");
  var rubScroll = document.getElementById("rub-scroll");
  var karta = document.getElementById("karta");
  var ohlas = document.getElementById("ohlas");
  var mriz = document.getElementById("mriz");
  var mesicNazev = document.getElementById("mesic-nazev");
  var mesice = ["leden", "únor", "březen", "duben", "květen", "červen", "červenec", "srpen", "září", "říjen", "listopad", "prosinec"];
  var posledni = null;
  var pohled = null;
  var aktualniId = "";

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function prahaDnes(date) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Prague",
      year: "numeric",
      month: "numeric",
      day: "numeric"
    });
    var parts = fmt.formatToParts(date || new Date());
    var get = function (type) {
      for (var i = 0; i < parts.length; i += 1) {
        if (parts[i].type === type) return Number(parts[i].value);
      }
      return NaN;
    };
    return get("year") + "-" + pad(get("month")) + "-" + pad(get("day"));
  }

  function rozpad(iso) {
    var k = iso.split("-");
    return { y: Number(k[0]), m: Number(k[1]), d: Number(k[2]) };
  }

  function sloz(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }

  function dnuMezi(a, b) {
    var A = rozpad(a);
    var B = rozpad(b);
    return Math.round((Date.UTC(B.y, B.m - 1, B.d) - Date.UTC(A.y, A.m - 1, A.d)) / 86400000);
  }

  function idProDen(iso) {
    var d = dnuMezi(banka.launch, iso);
    if (d < 0) return null;
    var n = banka.order.length;
    if (d < n) return banka.order[d];
    return banka.order[d % n];
  }

  function platne(iso) {
    return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !isNaN(rozpad(iso).y);
  }

  function zAdresy() {
    var q = new URLSearchParams(location.search).get("d");
    if (q && platne(q)) return q;
    var h = (location.hash || "").replace("#", "");
    if (platne(h)) return h;
    return null;
  }

  function dialogOtevreny() {
    return !!document.querySelector("dialog[open]");
  }

  function jeOtocena() {
    return karta.classList.contains("otocena");
  }

  function otoc(naRub) {
    var chci = typeof naRub === "boolean" ? naRub : !jeOtocena();
    karta.classList.toggle("otocena", chci);
    lice.setAttribute("aria-expanded", chci ? "true" : "false");
    lice.setAttribute("aria-label", chci ? "Otočit kartu zpět na výrok" : "Otočit kartu a zobrazit vysvětlení");
    if (chci) {
      lice.tabIndex = -1;
      rub.tabIndex = 0;
      rub.focus();
      rubScroll.scrollTop = 0;
    } else {
      rub.tabIndex = -1;
      lice.tabIndex = 0;
      lice.focus();
    }
  }

  function otevri(dialog, tlacitko) {
    posledni = tlacitko || document.activeElement;
    if (tlacitko) tlacitko.setAttribute("aria-expanded", "true");
    dialog.showModal();
    var zavri = dialog.querySelector("[data-zavri]");
    if (zavri) zavri.focus();
  }

  function zavri(dialog) {
    dialog.close();
    document.querySelectorAll(".ikona[aria-expanded='true']").forEach(function (el) {
      el.setAttribute("aria-expanded", "false");
    });
    if (posledni && posledni.focus) posledni.focus();
  }

  function nastavObrazek(id) {
    obrazek.hidden = true;
    obrazek.removeAttribute("src");
    lice.classList.remove("s-obrazkem");
    var kandidati = ["images/" + id + ".webp", "images/" + id + ".jpg"];
    function zkus(i) {
      if (i >= kandidati.length || aktualniId !== id) return;
      var test = new Image();
      test.onload = function () {
        if (aktualniId !== id) return;
        obrazek.src = kandidati[i];
        obrazek.hidden = false;
        lice.classList.add("s-obrazkem");
      };
      test.onerror = function () { zkus(i + 1); };
      test.src = kandidati[i];
    }
    zkus(0);
  }

  function ukaz(iso) {
    var id = idProDen(iso);
    var fakt = banka.items[id];
    aktualniId = id;
    var k = rozpad(iso);
    document.title = "Fakt dne · " + k.d + ". " + k.m + ". " + k.y;
    veta.textContent = fakt.claim;
    document.getElementById("btn-kalendar").setAttribute("aria-label", "Kalendář a archiv, " + k.d + ". " + k.m + ". " + k.y);
    nastavObrazek(id);
    if (jeOtocena()) otoc(false);

    var html = (fakt.body || []).map(function (odstavec) {
      return "<p>" + esc(odstavec) + "</p>";
    }).join("");
    html += "<h2>Zdroje</h2><ul>" + (fakt.sources || []).map(function (z) {
      return "<li><a href=\"" + esc(z[1]) + "\" target=\"_blank\" rel=\"noopener noreferrer\" referrerpolicy=\"no-referrer\">" +
        esc(z[0]) + "<span class=\"sr\"> (otevře se na nové kartě)</span></a></li>";
    }).join("") + "</ul>";
    rubScroll.innerHTML = html;
  }

  function nastavAdresu(iso, push) {
    var url = new URL(location.href);
    url.searchParams.set("d", iso);
    url.hash = "";
    history[push ? "pushState" : "replaceState"]({ d: iso }, "", url.pathname + url.search);
  }

  function vyber(iso, push) {
    var dnes = prahaDnes();
    if (!platne(iso) || iso < banka.launch || iso > dnes) iso = dnes;
    ukaz(iso);
    nastavAdresu(iso, push);
    pohled = rozpad(iso);
    kresliMesic();
  }

  function kresliMesic() {
    if (!pohled) return;
    var dnes = prahaDnes();
    var y = pohled.y;
    var m = pohled.m;
    mesicNazev.textContent = mesice[m - 1] + " " + y;
    var prvni = new Date(Date.UTC(y, m - 1, 1));
    var start = (prvni.getUTCDay() + 6) % 7;
    var pocet = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var html = "";
    for (var i = 0; i < start; i += 1) html += "<span class=\"den prazdny\"></span>";
    for (var den = 1; den <= pocet; den += 1) {
      var iso = sloz(y, m, den);
      var mimo = iso < banka.launch || iso > dnes;
      var vybrany = new URLSearchParams(location.search).get("d") === iso;
      var trida = "den" + (iso === dnes ? " dnes" : "") + (vybrany ? " vybrany" : "");
      var vetaDne = mimo ? "" : banka.items[idProDen(iso)].claim;
      html += "<button type=\"button\" class=\"" + trida + "\" data-den=\"" + iso + "\"" +
        (mimo ? " disabled" : "") +
        " aria-label=\"" + esc(den + ". " + mesice[m - 1] + (vetaDne ? ", " + vetaDne : ", mimo archiv")) + "\">" +
        den + (vetaDne ? "<small>" + esc(vetaDne) + "</small>" : "") + "</button>";
    }
    mriz.innerHTML = html;
    var launch = rozpad(banka.launch);
    var ted = rozpad(dnes);
    document.getElementById("mesic-zpet").disabled = y < launch.y || (y === launch.y && m <= launch.m);
    document.getElementById("mesic-dal").disabled = y > ted.y || (y === ted.y && m >= ted.m);
  }

  if (!banka || !banka.order || !banka.order.length) {
    veta.textContent = "Banka výroků se nenačetla.";
    return;
  }

  lice.addEventListener("click", function () { otoc(true); });
  lice.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      otoc(true);
    }
  });
  document.getElementById("otoc-zpet").addEventListener("click", function (e) {
    e.stopPropagation();
    otoc(false);
  });
  rub.addEventListener("click", function (e) {
    if (e.target.closest("a, button")) return;
    otoc(false);
  });
  rub.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a")) {
      e.preventDefault();
      otoc(false);
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !jeOtocena()) return;
    if (e.target.closest && e.target.closest("dialog")) return;
    e.preventDefault();
    otoc(false);
  });

  var dialog = document.getElementById("dialog-kalendar");
  dialog.querySelector("[data-zavri]").addEventListener("click", function () { zavri(dialog); });
  dialog.addEventListener("close", function () {
    var btn = document.getElementById("btn-kalendar");
    btn.setAttribute("aria-expanded", "false");
  });

  document.getElementById("btn-kalendar").addEventListener("click", function () {
    pohled = rozpad(new URLSearchParams(location.search).get("d") || prahaDnes());
    kresliMesic();
    otevri(dialog, this);
  });
  document.getElementById("mesic-zpet").addEventListener("click", function () {
    pohled.m -= 1;
    if (pohled.m < 1) { pohled.m = 12; pohled.y -= 1; }
    kresliMesic();
  });
  document.getElementById("mesic-dal").addEventListener("click", function () {
    pohled.m += 1;
    if (pohled.m > 12) { pohled.m = 1; pohled.y += 1; }
    kresliMesic();
  });
  mriz.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-den]");
    if (!btn || btn.disabled) return;
    vyber(btn.getAttribute("data-den"), true);
    kresliMesic();
    zavri(dialog);
  });

  document.getElementById("btn-sdilet").addEventListener("click", function () {
    var url = new URL(location.href);
    var iso = url.searchParams.get("d") || prahaDnes();
    url.searchParams.set("d", iso);
    url.hash = "";
    var cil = url.toString();
    var hotovo = function () { ohlas.textContent = "Odkaz na tento den je zkopírovaný."; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cil).then(hotovo).catch(function () { ohlas.textContent = cil; });
    } else {
      ohlas.textContent = cil;
    }
  });

  window.addEventListener("popstate", function () {
    var iso = zAdresy() || prahaDnes();
    var dnes = prahaDnes();
    if (iso < banka.launch || iso > dnes) iso = dnes;
    ukaz(iso);
  });

  var start = zAdresy();
  var dnes = prahaDnes();
  if (!start || start < banka.launch || start > dnes) start = dnes;
  lice.setAttribute("aria-label", "Otočit kartu a zobrazit vysvětlení");
  ukaz(start);
  nastavAdresu(start, false);
  pohled = rozpad(start);
})();
