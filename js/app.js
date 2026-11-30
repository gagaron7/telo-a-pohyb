(function () {
  "use strict";

  var banka = window.FAKT_DNE;
  var veta = document.getElementById("veta");
  var obrazek = document.getElementById("obrazek");
  var ohlas = document.getElementById("ohlas");
  var detailTelo = document.getElementById("detail-telo");
  var zdrojeTelo = document.getElementById("zdroje-telo");
  var mriz = document.getElementById("mriz");
  var mesicNazev = document.getElementById("mesic-nazev");
  var mesice = ["leden", "únor", "březen", "duben", "květen", "červen", "červenec", "srpen", "září", "říjen", "listopad", "prosinec"];
  var posledni = null;
  var pohled = null;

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

  function otevri(dialog, tlacitko) {
    posledni = tlacitko || document.activeElement;
    if (tlacitko) tlacitko.setAttribute("aria-expanded", "true");
    dialog.showModal();
    var zavri = dialog.querySelector("[data-zavri]");
    if (zavri) zavri.focus();
  }

  function zavri(dialog) {
    dialog.close();
    document.querySelectorAll("[aria-expanded='true']").forEach(function (el) {
      el.setAttribute("aria-expanded", "false");
    });
    if (posledni && posledni.focus) posledni.focus();
  }

  function ukaz(iso) {
    var id = idProDen(iso);
    var fakt = banka.items[id];
    var k = rozpad(iso);
    document.title = "Fakt dne · " + k.d + ". " + k.m + ". " + k.y;
    veta.textContent = fakt.claim;
    obrazek.src = fakt.image;
    document.getElementById("btn-kalendar").setAttribute("aria-label", "Kalendář a archiv, " + k.d + ". " + k.m + ". " + k.y);

    var html = "";
    if (fakt.kind === "mytus" && fakt.myth) {
      html += "<p class=\"mytus\"><strong>Mýtus. </strong>" + esc(fakt.myth) + "</p>";
      html += "<p class=\"pravda\"><strong>Jak to je doopravdy. </strong>" + esc(fakt.claim) + "</p>";
    }
    html += "<h3>Co to znamená</h3><p>" + esc(fakt.means) + "</p>";
    html += "<h3>Proč to tak je</h3><p>" + esc(fakt.why) + "</p>";
    html += "<h3>Co z toho plyne</h3><p>" + esc(fakt.leads) + "</p>";
    if (fakt.tip) html += "<p class=\"tip\"><strong>Tip pro rodinu. </strong>" + esc(fakt.tip) + "</p>";
    detailTelo.innerHTML = html;

    zdrojeTelo.innerHTML = (fakt.sources || []).map(function (z) {
      return "<li><a href=\"" + esc(z[1]) + "\" target=\"_blank\" rel=\"noopener noreferrer\" referrerpolicy=\"no-referrer\">" +
        esc(z[0]) + "<span class=\"sr\"> (otevře se na nové kartě)</span></a></li>";
    }).join("");
  }

  function nastavAdresu(iso, push) {
    var url = new URL(location.href);
    url.searchParams.set("d", iso);
    url.hash = "";
    var fn = push ? "pushState" : "replaceState";
    history[fn]({ d: iso }, "", url.pathname + url.search);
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

  document.querySelectorAll("dialog").forEach(function (dialog) {
    dialog.querySelector("[data-zavri]").addEventListener("click", function () { zavri(dialog); });
    dialog.addEventListener("cancel", function () {
      document.querySelectorAll("[aria-expanded='true']").forEach(function (el) {
        el.setAttribute("aria-expanded", "false");
      });
    });
    dialog.addEventListener("close", function () {
      document.querySelectorAll("[aria-expanded='true']").forEach(function (el) {
        el.setAttribute("aria-expanded", "false");
      });
    });
  });

  document.getElementById("btn-detail").addEventListener("click", function () {
    otevri(document.getElementById("dialog-detail"), this);
  });
  document.getElementById("btn-zdroje").addEventListener("click", function () {
    otevri(document.getElementById("dialog-zdroje"), this);
  });
  document.getElementById("btn-kalendar").addEventListener("click", function () {
    var ted = rozpad(new URLSearchParams(location.search).get("d") || prahaDnes());
    pohled = ted;
    kresliMesic();
    otevri(document.getElementById("dialog-kalendar"), this);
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
    zavri(document.getElementById("dialog-kalendar"));
  });

  document.getElementById("btn-sdilet").addEventListener("click", function () {
    var url = new URL(location.href);
    var iso = url.searchParams.get("d") || prahaDnes();
    url.searchParams.set("d", iso);
    url.hash = "";
    var cil = url.toString();
    var hotovo = function () { ohlas.textContent = "Odkaz na tento den je zkopírovaný."; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cil).then(hotovo).catch(function () {
        ohlas.textContent = cil;
      });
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
  ukaz(start);
  nastavAdresu(start, false);
  pohled = rozpad(start);
})();
