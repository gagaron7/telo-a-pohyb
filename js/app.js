(function () {
  "use strict";

  var fakta = window.FAKTA;
  var faktEl = document.getElementById("fakt");
  var kategorieEl = document.getElementById("kategorie");
  var datumEl = document.getElementById("datum");
  var tlacitko = document.getElementById("vic");
  var podrobnosti = document.getElementById("podrobnosti");
  var vysvetleniEl = document.getElementById("vysvetleni");
  var tipEl = document.getElementById("tip");
  var zdrojeEl = document.getElementById("zdroje");
  var obsah = document.getElementById("obsah");

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function praha(date) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Prague",
      year: "numeric",
      month: "numeric",
      day: "numeric"
    });
    var parts = fmt.formatToParts(date);
    var get = function (type) {
      for (var i = 0; i < parts.length; i += 1) {
        if (parts[i].type === type) return Number(parts[i].value);
      }
      return NaN;
    };
    return { y: get("year"), m: get("month"), d: get("day") };
  }

  function indexProDen(pocet, date) {
    var den = praha(date);
    var cislo = Math.floor(Date.UTC(den.y, den.m - 1, den.d) / 86400000);
    return ((cislo % pocet) + pocet) % pocet;
  }

  function odstavce(text) {
    return String(text)
      .split(/\n\s*\n/)
      .map(function (cast) { return cast.trim(); })
      .filter(Boolean);
  }

  function zobraz(fakt, den) {
    document.title = "Fakt dne · " + den.d + ". " + den.m + ". " + den.y;
    datumEl.textContent = "Fakt dne · " + den.d + ". " + den.m + ". " + den.y;
    kategorieEl.textContent = fakt.category;
    faktEl.textContent = fakt.teaser;

    vysvetleniEl.innerHTML = odstavce(fakt.explanation)
      .map(function (cast) { return "<p>" + esc(cast) + "</p>"; })
      .join("");

    if (fakt.tip) {
      tipEl.hidden = false;
      tipEl.innerHTML = "<strong>Tip pro praxi. </strong>" + esc(fakt.tip);
    } else {
      tipEl.hidden = true;
      tipEl.textContent = "";
    }

    zdrojeEl.innerHTML = (fakt.sources || []).map(function (zdroj) {
      return "<li><a href=\"" + esc(zdroj.url) + "\" target=\"_blank\" rel=\"noopener noreferrer\" referrerpolicy=\"no-referrer\">" +
        esc(zdroj.name) + "<span class=\"sr\"> (otevře se na nové kartě)</span></a></li>";
    }).join("");

    tlacitko.hidden = false;
  }

  function selhalo(zprava) {
    faktEl.textContent = zprava;
    tlacitko.hidden = true;
  }

  if (!Array.isArray(fakta) || fakta.length === 0) {
    selhalo("Banka faktů se nenačetla.");
    return;
  }

  var ted = new Date();
  var den;
  try {
    den = praha(ted);
    if (!den.y || !den.m || !den.d) throw new Error("datum");
  } catch (chyba) {
    selhalo("Nepodařilo se zjistit dnešní datum v Česku.");
    return;
  }

  zobraz(fakta[indexProDen(fakta.length, ted)], den);

  tlacitko.addEventListener("click", function () {
    var otevreno = tlacitko.getAttribute("aria-expanded") === "true";
    var dalsi = !otevreno;
    tlacitko.setAttribute("aria-expanded", dalsi ? "true" : "false");
    tlacitko.textContent = dalsi ? "Skrýt podrobnosti" : "Zjistit víc";
    podrobnosti.hidden = !dalsi;
    obsah.classList.toggle("otevreno", dalsi);
    if (dalsi) {
      var snizit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      podrobnosti.scrollIntoView({ behavior: snizit ? "auto" : "smooth", block: "nearest" });
    }
  });
})();
