(function () {
  "use strict";

  var banka = window.FAKT_DNE;
  var veta = document.getElementById("veta");
  var ramObrazku = document.getElementById("ram-obrazku");
  var obrazek = document.getElementById("obrazek");
  var lice = document.getElementById("lice");
  var rub = document.getElementById("rub");
  var rubScroll = document.getElementById("rub-scroll");
  var karta = document.getElementById("karta");
  var ohlas = document.getElementById("ohlas");
  var toast = document.getElementById("toast");
  var mriz = document.getElementById("mriz");
  var mesicNazev = document.getElementById("mesic-nazev");
  var btnDnes = document.getElementById("btn-dnes");
  var mesice = ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"];
  var mesiceMale = ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"];
  var posledni = null;
  var pohled = null;
  var aktualniId = "";
  var aktualniIso = "";
  var toastTimer = null;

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
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    var k = rozpad(iso);
    var test = new Date(Date.UTC(k.y, k.m - 1, k.d));
    return test.getUTCFullYear() === k.y && test.getUTCMonth() === k.m - 1 && test.getUTCDate() === k.d;
  }

  function zAdresy() {
    var q = new URLSearchParams(location.search).get("d");
    if (q && platne(q)) return q;
    var h = (location.hash || "").replace("#", "");
    if (platne(h)) return h;
    return null;
  }

  function ukazToast(text) {
    ohlas.textContent = text;
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("videt");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("videt");
    }, 2400);
  }

  function jeOtocena() {
    return karta.classList.contains("otocena");
  }

  function otoc(naRub) {
    var chci = typeof naRub === "boolean" ? naRub : !jeOtocena();
    karta.classList.toggle("otocena", chci);
    lice.setAttribute("aria-expanded", chci ? "true" : "false");
    lice.setAttribute("aria-label", chci ? "Otočit kartu zpět na fakt" : "Otočit kartu a zobrazit vysvětlení");
    if (chci) {
      lice.tabIndex = -1;
      rub.tabIndex = 0;
      rubScroll.scrollTop = 0;
      rub.focus();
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
    var zavriBtn = dialog.querySelector("[data-zavri]");
    if (zavriBtn) zavriBtn.focus();
  }

  function zavri(dialog) {
    if (dialog.open) dialog.close();
    document.querySelectorAll(".ikona[aria-expanded='true']").forEach(function (el) {
      el.setAttribute("aria-expanded", "false");
    });
    if (posledni && posledni.focus) posledni.focus();
  }

  function nastavObrazek(id) {
    obrazek.classList.remove("nacteno");
    ramObrazku.hidden = false;
    var kandidati = ["images/" + id + ".webp", "images/" + id + ".jpg"];
    function zkus(i) {
      if (i >= kandidati.length) {
        if (aktualniId === id) {
          ramObrazku.hidden = true;
          obrazek.removeAttribute("src");
        }
        return;
      }
      if (aktualniId !== id) return;
      var test = new Image();
      test.onload = function () {
        if (aktualniId !== id) return;
        obrazek.src = kandidati[i];
        ramObrazku.hidden = false;
        requestAnimationFrame(function () {
          if (aktualniId === id) obrazek.classList.add("nacteno");
        });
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
    aktualniIso = iso;
    var k = rozpad(iso);
    document.title = "Fakt dne · " + k.d + ". " + k.m + ". " + k.y;
    veta.textContent = fakt.claim;
    document.getElementById("btn-kalendar").setAttribute(
      "aria-label",
      "Kalendář a archiv, " + k.d + ". " + mesiceMale[k.m - 1] + " " + k.y
    );
    nastavObrazek(id);
    if (jeOtocena()) otoc(false);
    var datumText = k.d + ". " + k.m + ". " + k.y;
    var jeArchiv = iso !== prahaDnes();
    var stitek = document.getElementById("archiv-stitek");
    document.getElementById("archiv-datum").textContent = datumText;
    stitek.hidden = !jeArchiv;
    document.body.classList.toggle("v-archivu", jeArchiv);
    document.getElementById("tisk-datum").textContent = "Fakt dne · " + k.d + ". " + mesiceMale[k.m - 1] + " " + k.y;

    var html = (fakt.body || []).map(function (odstavec) {
      return "<p>" + esc(odstavec) + "</p>";
    }).join("");
    html += "<h2>Zdroje</h2><ul>" + (fakt.sources || []).map(function (z) {
      return "<li><a href=\"" + esc(z[1]) + "\" target=\"_blank\" rel=\"noopener noreferrer\" referrerpolicy=\"no-referrer\">" +
        "<span>" + esc(z[0]) + "</span><span class=\"ext-sipka\" aria-hidden=\"true\">↗</span>" +
        "<span class=\"sr\"> (otevře se na nové kartě)</span></a></li>";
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
    var ted = rozpad(dnes);
    mesicNazev.textContent = mesice[m - 1] + " " + y;

    if (btnDnes) {
      var jeDnesZobrazen = aktualniIso === dnes && y === ted.y && m === ted.m;
      btnDnes.hidden = jeDnesZobrazen;
    }

    var prvni = new Date(Date.UTC(y, m - 1, 1));
    var start = (prvni.getUTCDay() + 6) % 7;
    var pocet = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var html = "";
    for (var i = 0; i < start; i += 1) html += "<span class=\"den prazdny\" aria-hidden=\"true\"></span>";
    for (var den = 1; den <= pocet; den += 1) {
      var iso = sloz(y, m, den);
      var mimo = iso < banka.launch || iso > dnes;
      var vybrany = aktualniIso === iso;
      var trida = "den" + (iso === dnes ? " dnes" : "") + (vybrany ? " vybrany" : "");
      var vetaDne = mimo ? "" : banka.items[idProDen(iso)].claim;
      html += "<button type=\"button\" class=\"" + trida + "\" data-den=\"" + iso + "\"" +
        (mimo ? " disabled" : "") +
        (vybrany ? " aria-current=\"date\"" : "") +
        " aria-label=\"" + esc(den + ". " + mesiceMale[m - 1] + " " + y + (vetaDne ? ", " + vetaDne : ", mimo archiv")) + "\">" +
        "<span class=\"cislo\">" + den + "</span>" +
        (vetaDne ? "<small>" + esc(vetaDne) + "</small>" : "") + "</button>";
    }
    mriz.innerHTML = html;
    var launch = rozpad(banka.launch);
    document.getElementById("mesic-zpet").disabled = y < launch.y || (y === launch.y && m <= launch.m);
    document.getElementById("mesic-dal").disabled = y > ted.y || (y === ted.y && m >= ted.m);
  }

  if (!banka || !banka.order || !banka.order.length) {
    veta.textContent = "Fakty se nepodařilo načíst.";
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

  // Klepnutí vs. posun: kartu otočí jen čisté klepnutí, ne tah nebo scroll.
  var dotyk = null;
  var posunuto = false;
  rub.addEventListener("pointerdown", function (e) {
    dotyk = { x: e.clientX, y: e.clientY, s: rubScroll.scrollTop, t: Date.now() };
    posunuto = false;
  });
  rub.addEventListener("pointermove", function (e) {
    if (!dotyk) return;
    if (Math.abs(e.clientX - dotyk.x) > 8 || Math.abs(e.clientY - dotyk.y) > 8) posunuto = true;
  });
  rub.addEventListener("pointercancel", function () { posunuto = true; });
  rubScroll.addEventListener("scroll", function () { if (dotyk) posunuto = true; }, { passive: true });
  rub.addEventListener("click", function (e) {
    var d = dotyk;
    dotyk = null;
    if (e.target.closest("a, button")) return;
    if (d && (posunuto || Math.abs(rubScroll.scrollTop - d.s) > 2 || Date.now() - d.t > 600)) return;
    var vyber = window.getSelection && String(window.getSelection());
    if (vyber) return;
    otoc(false);
  });

  rub.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a, button")) {
      e.preventDefault();
      otoc(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (dialog.open) return;
    if (jeOtocena()) {
      e.preventDefault();
      otoc(false);
    }
  });

  var dialog = document.getElementById("dialog-kalendar");
  dialog.querySelector("[data-zavri]").addEventListener("click", function () { zavri(dialog); });
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) zavri(dialog);
  });
  dialog.addEventListener("close", function () {
    document.getElementById("btn-kalendar").setAttribute("aria-expanded", "false");
  });

  document.getElementById("btn-kalendar").addEventListener("click", function () {
    pohled = rozpad(aktualniIso || prahaDnes());
    kresliMesic();
    kresliPrehled();
    otevri(dialog, this);
  });

  if (btnDnes) {
    btnDnes.addEventListener("click", function () {
      vyber(prahaDnes(), true);
      zavri(dialog);
    });
  }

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
    zavri(dialog);
  });

  function zkopirujOdkaz(cil) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cil).then(function () {
        ukazToast("Odkaz zkopírován");
      }).catch(function () {
        ukazToast("Odkaz připraven v adresním řádku");
      });
    } else {
      ukazToast("Odkaz připraven v adresním řádku");
    }
  }

  document.getElementById("btn-sdilet").addEventListener("click", function () {
    var url = new URL(location.href);
    var iso = aktualniIso || prahaDnes();
    url.searchParams.set("d", iso);
    url.hash = "";
    var cil = url.toString();
    var fakt = banka.items[aktualniId];

    if (navigator.share) {
      navigator.share({
        title: "Fakt dne · Tělo a pohyb",
        text: fakt ? fakt.claim : "Fakt dne o těle a pohybu",
        url: cil
      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        zkopirujOdkaz(cil);
      });
    } else {
      zkopirujOdkaz(cil);
    }
  });

  // ---- Přehled: hledání a témata (jen zveřejněné dny) ----
  var hledat = document.getElementById("hledat");
  var temataEl = document.getElementById("temata");
  var seznam = document.getElementById("seznam");
  var pocetEl = document.getElementById("pocet");
  var tabK = document.getElementById("tab-kalendar");
  var tabP = document.getElementById("tab-prehled");
  var panelK = document.getElementById("panel-kalendar");
  var panelP = document.getElementById("panel-prehled");
  var tema = "";

  function bezDiakritiky(t) {
    return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function zverejnene() {
    var dnes = prahaDnes();
    var out = [];
    var n = dnuMezi(banka.launch, dnes);
    for (var i = n; i >= 0; i -= 1) {
      var L = rozpad(banka.launch);
      var dt = new Date(Date.UTC(L.y, L.m - 1, L.d + i));
      var iso = sloz(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
      if (iso > dnes) continue;
      var id = idProDen(iso);
      var f = banka.items[id];
      out.push({ iso: iso, id: id, fakt: f, text: bezDiakritiky([f.claim, f.topic, id].concat(f.body || []).join(" ")) });
    }
    return out;
  }

  function sklonujFakt(n) {
    if (n === 1) return "1 fakt";
    if (n >= 2 && n <= 4) return n + " fakty";
    return n + " faktů";
  }

  function kresliPrehled() {
    var vse = zverejnene();
    var temata = [];
    vse.forEach(function (x) { if (x.fakt.topic && temata.indexOf(x.fakt.topic) < 0) temata.push(x.fakt.topic); });
    temata.sort(function (a, b) { return a.localeCompare(b, "cs"); });
    if (tema && temata.indexOf(tema) < 0) tema = "";
    temataEl.innerHTML = [""].concat(temata).map(function (t) {
      return "<button type=\"button\" class=\"tema\" data-tema=\"" + esc(t) + "\" aria-pressed=\"" + (t === tema ? "true" : "false") + "\">" + esc(t || "Vše") + "</button>";
    }).join("");
    var slova = bezDiakritiky(hledat.value).trim().split(/\s+/).filter(Boolean);
    var vysledek = vse.filter(function (x) {
      if (tema && x.fakt.topic !== tema) return false;
      return slova.every(function (s) { return x.text.indexOf(s) >= 0; });
    });
    pocetEl.textContent = vysledek.length ? sklonujFakt(vysledek.length) : "";
    if (!vysledek.length) {
      seznam.innerHTML = "<li class=\"prazdno\">Nic jsme nenašli. Zkuste jiné slovo nebo téma.</li>";
      return;
    }
    seznam.innerHTML = vysledek.map(function (x) {
      var k = rozpad(x.iso);
      return "<li><button type=\"button\" class=\"polozka" + (x.iso === aktualniIso ? " aktivni" : "") + "\" data-den=\"" + x.iso + "\" data-id=\"" + esc(x.id) + "\">" +
        "<span class=\"polozka-hlava\"><time datetime=\"" + x.iso + "\">" + k.d + ". " + k.m + ". " + k.y + (x.iso === prahaDnes() ? " · dnes" : "") + "</time>" +
        (x.fakt.topic ? "<span class=\"stitek-tema\">" + esc(x.fakt.topic) + "</span>" : "") + "</span>" +
        "<span class=\"polozka-veta\">" + esc(x.fakt.claim) + "</span></button></li>";
    }).join("");
  }

  function prepniTab(naPrehled, fokus) {
    tabK.setAttribute("aria-selected", naPrehled ? "false" : "true");
    tabP.setAttribute("aria-selected", naPrehled ? "true" : "false");
    tabK.tabIndex = naPrehled ? -1 : 0;
    tabP.tabIndex = naPrehled ? 0 : -1;
    panelK.hidden = naPrehled;
    panelP.hidden = !naPrehled;
    dialog.classList.toggle("rezim-prehled", naPrehled);
    if (naPrehled) kresliPrehled();
    if (fokus) (naPrehled ? tabP : tabK).focus();
  }

  tabK.addEventListener("click", function () { prepniTab(false); });
  tabP.addEventListener("click", function () { prepniTab(true); });
  [tabK, tabP].forEach(function (t) {
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        prepniTab(t === tabK, true);
      }
    });
  });
  hledat.addEventListener("input", kresliPrehled);
  temataEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-tema]");
    if (!b) return;
    tema = b.getAttribute("data-tema");
    kresliPrehled();
    var akt = temataEl.querySelector("[aria-pressed='true']");
    if (akt && akt.scrollIntoView) akt.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  seznam.addEventListener("click", function (e) {
    var b = e.target.closest("[data-den]");
    if (!b) return;
    vyber(b.getAttribute("data-den"), true);
    zavri(dialog);
  });

  document.getElementById("btn-zpet-dnes").addEventListener("click", function () {
    vyber(prahaDnes(), true);
    lice.focus();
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

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
