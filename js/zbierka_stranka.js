// Stránky Moja zbierka: zoznam firiem (moja_zbierka.html) a vrecúška jednej firmy
// (moja_zbierka_firma.html?firma=<id>). Údaje sú v js/zbierka.js.
(function () {
  // Skupiny písmen v abecede nad zoznamom firiem.
  var SKUPINY = [["A", "D"], ["E", "J"], ["K", "N"], ["O", "S"], ["T", "Z"]];

  function el(tag, trieda, text) {
    var e = document.createElement(tag);
    if (trieda) e.className = trieda;
    if (text) e.textContent = text;
    return e;
  }

  // 1 vrecúško, 2–4 vrecúška, 5 a viac vrecúšok.
  function vrecusok(n) {
    if (n === 1) return "1 vrecúško";
    if (n >= 2 && n <= 4) return n + " vrecúška";
    return n + " vrecúšok";
  }

  function firmy() {
    return (window.ZBIERKA || []).slice().sort(function (a, b) {
      return a.nazov.localeCompare(b.nazov, "sk");
    });
  }

  function cesta(firma, cislo, strana) {
    return "obrazky/zbierka/" + firma.id + "/" + cislo + "_" + strana + ".jpg";
  }

  function odkazNaFirmu(firma, cislo) {
    return "moja_zbierka_firma.html?firma=" + encodeURIComponent(firma.id) + (cislo ? "#v" + cislo : "");
  }

  // Prvé písmeno bez mäkčeňov a dĺžňov (Č → C), aby sedelo so skupinami.
  function zaciatocne(nazov) {
    return nazov.charAt(0).normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
  }

  // ---- Zoznam firiem ----
  function zoznamFirmiem() {
    var zoznam = document.getElementById("zoznam-firiem");
    if (!zoznam) return;
    var vsetky = firmy();
    var spolu = 0;
    var prvaVSkupine = {};

    vsetky.forEach(function (f) {
      spolu += f.vrecuska.length;
      var li = el("li", "firma");
      var pismeno = zaciatocne(f.nazov);
      SKUPINY.forEach(function (s, i) {
        if (pismeno >= s[0] && pismeno <= s[1] && !prvaVSkupine[i]) { prvaVSkupine[i] = true; li.id = "skupina-" + i; }
      });
      var a = el("a");
      a.href = odkazNaFirmu(f);
      var prve = f.vrecuska[0];
      if (prve) {
        var img = el("img");
        img.src = cesta(f, prve.cislo, "p_male");
        img.alt = "";
        img.width = 300; img.height = 350;
        img.loading = "lazy";
        a.appendChild(img);
      }
      var text = el("span", "firma-text");
      text.appendChild(el("span", "firma-nazov", f.nazov));
      text.appendChild(el("span", "firma-pocet", vrecusok(f.vrecuska.length)));
      a.appendChild(text);
      li.appendChild(a);
      zoznam.appendChild(li);
    });

    var pocet = document.getElementById("pocet-zbierky");
    if (pocet) pocet.textContent = "Zatiaľ naskenovaných: " + vrecusok(spolu) + " z " +
      (vsetky.length === 1 ? "1 firmy" : vsetky.length + " firiem") + ". Ďalšie pribúdajú.";

    var abeceda = document.getElementById("abeceda");
    if (abeceda) {
      SKUPINY.forEach(function (s, i) {
        var text = s[0] + "–" + s[1];
        if (prvaVSkupine[i]) {
          var a = el("a", null, text);
          a.href = "#skupina-" + i;
          abeceda.appendChild(a);
        } else {
          abeceda.appendChild(el("span", "prazdna", text));
        }
      });
    }

    pripravHladanie(vsetky);
  }

  // ---- Hľadanie čaju podľa názvu, prekladu, rastliny alebo firmy ----
  function pripravHladanie(vsetky) {
    var pole = document.getElementById("hladat");
    var vysledky = document.getElementById("vysledky");
    if (!pole || !vysledky) return;

    function bezDiakritiky(t) {
      // ø, æ, ß sa nerozložia samy – preto ich nahradíme ručne (Økologisk = okologisk)
      return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
        .replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ß/g, "ss");
    }

    pole.addEventListener("input", function () {
      var hladane = bezDiakritiky(pole.value.trim());
      vysledky.textContent = "";
      if (hladane.length < 2) return;
      var najdene = 0;
      vsetky.forEach(function (f) {
        f.vrecuska.forEach(function (v) {
          var kde = bezDiakritiky([f.nazov, v.nazov, v.preklad, (v.rastliny || []).join(" ")].join(" "));
          if (kde.indexOf(hladane) === -1) return;
          najdene++;
          var li = el("li");
          var a = el("a", null, f.nazov + " " + v.cislo + " – " + v.nazov);
          a.href = odkazNaFirmu(f, v.cislo);
          li.appendChild(a);
          if (v.preklad) li.appendChild(el("span", "vysledok-preklad", " (" + v.preklad + ")"));
          vysledky.appendChild(li);
        });
      });
      if (!najdene) vysledky.appendChild(el("li", "nic", "Taký čaj v zbierke zatiaľ nemám."));
    });
  }

  // ---- Vrecúška jednej firmy ----
  function stranaFirmy() {
    var box = document.getElementById("firma");
    if (!box) return;
    var id = new URLSearchParams(location.search).get("firma");
    var f = (window.ZBIERKA || []).filter(function (x) { return x.id === id; })[0];
    if (!f) {
      box.appendChild(el("h1", null, "Firma sa nenašla"));
      var p = el("p");
      var spat = el("a", null, "Späť na zoznam firiem");
      spat.href = "moja_zbierka.html";
      p.appendChild(spat);
      box.appendChild(p);
      return;
    }
    document.title = f.nazov + " – Moja zbierka – Svet čajových vrecúšok";
    box.appendChild(el("h1", null, f.nazov));
    box.appendChild(el("p", "uvod", vrecusok(f.vrecuska.length) + " v zbierke. Kliknutím na vrecúško uvidíte prednú aj zadnú stranu."));
    if (f.o_firme) box.appendChild(el("p", "o-firme", f.o_firme));
    if (f.odkaz) {
      var p2 = el("p", "o-firme");
      var a2 = el("a", null, f.odkaz.text);
      a2.href = f.odkaz.subor;
      p2.appendChild(a2);
      box.appendChild(p2);
    }

    var mriezka = el("ul", "vrecuska");
    f.vrecuska.forEach(function (v) {
      var li = el("li");
      var tlacidlo = el("button", "vrecusko");
      tlacidlo.type = "button";
      var img = el("img");
      img.src = cesta(f, v.cislo, "p_male");
      img.alt = "";
      img.width = 300; img.height = 350;
      img.loading = "lazy";
      tlacidlo.appendChild(img);
      tlacidlo.appendChild(el("span", "vrecusko-cislo", v.cislo));
      tlacidlo.appendChild(el("span", "vrecusko-nazov", v.nazov));
      tlacidlo.addEventListener("click", function () { ukaz(f, v); });
      li.appendChild(tlacidlo);
      mriezka.appendChild(li);
    });
    box.appendChild(mriezka);

    // Odkaz z iných stránok môže otvoriť priamo jedno vrecúško: ...?firma=lipton#v002
    var m = location.hash.match(/^#v(\d{3})(?:&kto=.+)?$/);
    if (m) {
      var v = f.vrecuska.filter(function (x) { return x.cislo === m[1]; })[0];
      if (v) ukaz(f, v);
    }
  }

  // Práve otvorené vrecúško – kvôli šípkam na klávesnici a posunu prstom.
  var aktualne = null;

  // Listovanie na susedné vrecúško tej istej firmy (krok -1 alebo +1). Na ďalšiu firmu neskáče.
  function listuj(krok) {
    if (!aktualne) return;
    var i = aktualne.f.vrecuska.indexOf(aktualne.v) + krok;
    if (i < 0 || i >= aktualne.f.vrecuska.length) return;
    ukaz(aktualne.f, aktualne.f.vrecuska[i]);
  }

  // Zväčšené vrecúško v okne nad stránkou.
  function ukaz(f, v) {
    var okno = document.getElementById("okno-vrecuska");
    var obsah = document.getElementById("okno-obsah");
    var nadpis = f.nazov + " " + v.cislo + " – " + v.nazov;
    aktualne = { f: f, v: v };
    // Krížik Zavrieť sa presúva do lišty – odložiť si ho skôr, než sa obsah vymaže.
    var zavriet = document.getElementById("okno-zavriet");
    obsah.textContent = "";
    okno.setAttribute("aria-label", nadpis);

    // Hore lišta, ktorá pri rolovaní ostane na mieste: šípky, počítadlo „3 z 5“ a Zavrieť.
    var poz = f.vrecuska.indexOf(v);
    var viac = f.vrecuska.length > 1;
    var lista = el("div", "okno-lista");
    function krok(text, smer, zakazany, trieda) {
      var b = el("button", trieda, text);
      b.type = "button";
      b.disabled = zakazany;
      b.addEventListener("click", function () { listuj(smer); });
      return b;
    }
    if (viac) {
      lista.appendChild(krok("‹ Predošlé", -1, poz === 0, "okno-krok"));
      lista.appendChild(el("span", "okno-pocet", (poz + 1) + " z " + f.vrecuska.length));
      lista.appendChild(krok("Ďalšie ›", 1, poz === f.vrecuska.length - 1, "okno-krok"));
    }
    lista.appendChild(zavriet);
    obsah.appendChild(lista);

    // Na veľkej obrazovke aj veľké trojuholníky vedľa okienka (na stmavenom okraji).
    if (viac) {
      var bok1 = krok("‹", -1, poz === 0, "okno-bok okno-bok-vlavo");
      bok1.setAttribute("aria-label", "Predošlé vrecúško");
      var bok2 = krok("›", 1, poz === f.vrecuska.length - 1, "okno-bok okno-bok-vpravo");
      bok2.setAttribute("aria-label", "Ďalšie vrecúško");
      obsah.appendChild(bok1);
      obsah.appendChild(bok2);
    }

    obsah.appendChild(el("h2", null, nadpis));
    if (v.preklad) obsah.appendChild(el("p", "okno-preklad", v.preklad));

    var strany = el("div", "okno-strany");
    // zadna: false = zadná strana nie je naskenovaná, ukáže sa len predná
    [["p", "predná strana"], ["z", "zadná strana"]].filter(function (s) { return s[0] === "p" || v.zadna !== false; }).forEach(function (s) {
      var fig = el("figure");
      var a = el("a");
      a.href = cesta(f, v.cislo, s[0]);
      var img = el("img");
      img.src = cesta(f, v.cislo, s[0]);
      img.alt = "Vrecúško " + f.nazov + " " + v.nazov + ", " + s[1];
      a.appendChild(img);
      fig.appendChild(a);
      fig.appendChild(el("figcaption", null, s[1].charAt(0).toUpperCase() + s[1].slice(1)));
      strany.appendChild(fig);
    });
    obsah.appendChild(strany);

    // Malý obrázok krabičky, v ktorej vrecúško býva (len kde máme fotku <cislo>_k.jpg; nápad Uja Ľuba, 2. 1. 2027).
    if (v.krabicka) {
      var kr = el("figure", "okno-krabicka");
      var ka = el("a");
      ka.href = cesta(f, v.cislo, "k");
      var ki = el("img");
      ki.src = cesta(f, v.cislo, "k");
      ki.alt = "Krabička: " + f.nazov + " " + v.nazov;
      ka.appendChild(ki);
      kr.appendChild(ka);
      var kp = el("figcaption");
      kp.appendChild(el("strong", null, "Takto vyzerá krabička"));
      kp.appendChild(el("span", null, v.krabicka));
      kr.appendChild(kp);
      obsah.appendChild(kr);
    }

    var dl = el("dl", "okno-udaje");
    function riadok(nazov, hodnota) {
      if (!hodnota) return;
      dl.appendChild(el("dt", null, nazov));
      var dd = el("dd");
      if (typeof hodnota === "string") dd.textContent = hodnota; else dd.appendChild(hodnota);
      dl.appendChild(dd);
    }
    riadok("Na obale", v.na_obale);
    riadok("Príprava", v.priprava);
    if (v.rastliny && v.rastliny.length) {
      var r = document.createDocumentFragment();
      var stranky = window.RASTLINY_STRANKY || {};
      v.rastliny.forEach(function (meno, i) {
        if (i) r.appendChild(document.createTextNode(", "));
        if (stranky[meno]) {
          var a = el("a", null, meno);
          a.href = stranky[meno];
          r.appendChild(a);
        } else {
          r.appendChild(document.createTextNode(meno));
        }
      });
      riadok("Rastliny", r);
    }
    // Kvet na obale, ktorý nie je v čaji, ale máme o ňom článok (VIVA 001).
    if (v.kvet) {
      var ak = el("a", null, v.kvet.text);
      ak.href = v.kvet.subor;
      riadok("Kvet na obale", ak);
    }
    riadok("Poznámka", v.poznamka);
    // Odkaz pri jednom vrecúšku, napr. na príbeh zo Života zberateľa.
    if (v.odkaz) {
      var ao = el("a", null, v.odkaz.text);
      ao.href = v.odkaz.subor;
      riadok("Príbeh", ao);
    }
    obsah.appendChild(dl);

    // Spodné tlačidlá netreba – lišta hore ostáva stále na očiach (Ujo Lubo, 21. 11. 2026).
    okno.scrollTop = 0;

    zmenAdresu("#v" + v.cislo);
    if (okno.open) return;
    if (okno.showModal) okno.showModal(); else okno.setAttribute("open", "");
  }

  function pripravOkno() {
    var okno = document.getElementById("okno-vrecuska");
    if (!okno) return;
    document.getElementById("okno-zavriet").addEventListener("click", function () { okno.close(); });
    // Klik mimo obsahu okna ho zavrie.
    okno.addEventListener("click", function (e) { if (e.target === okno) okno.close(); });
    okno.addEventListener("close", function () { aktualne = null; zmenAdresu(location.pathname + location.search); });

    // Šípky doľava a doprava na klávesnici.
    document.addEventListener("keydown", function (e) {
      if (!okno.open) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); listuj(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); listuj(1); }
    });

    // Na mobile: posun prstom doľava = ďalšie, doprava = predošlé.
    var zaciatok = null;
    okno.addEventListener("touchstart", function (e) {
      if (e.touches.length === 1) zaciatok = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    okno.addEventListener("touchend", function (e) {
      if (!zaciatok || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - zaciatok.x;
      var dy = e.changedTouches[0].clientY - zaciatok.y;
      zaciatok = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) listuj(dx < 0 ? 1 : -1);
    });
  }

  // Adresa v prehliadači ukazuje otvorené vrecúško (dá sa skopírovať a poslať).
  // Pri otvorení stránky priamo zo súboru to niektoré prehliadače nedovolia – vtedy sa nič nestane.
  function zmenAdresu(adresa) {
    try { history.replaceState(null, "", adresa); } catch (e) { /* stránka otvorená zo súboru */ }
  }

  document.addEventListener("DOMContentLoaded", function () {
    pripravOkno();
    zoznamFirmiem();
    stranaFirmy();
  });
})();
