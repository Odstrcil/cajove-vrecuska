// Kľúčová dierka na komode v izbe (cajove_drobnosti.html), 29. 11. 2026.
// Klik na dierku otvorí pohľad do zásuvky s rámikmi z nášho Instagramu.
// Pohyb myši (bez držania) alebo ťahanie prstom posúva pohľad – malý pohyb, veľký posun,
// ako keď je hlava tesne pri dierke.
(function () {
  var dierka = document.querySelector('.izba .dierka');
  var okno = document.getElementById('zasuvka');
  if (!dierka || !okno) return;
  var otvor = okno.querySelector('.zasuvka-dierka');
  var scena = okno.querySelector('.zasuvka-scena');
  var prst = okno.querySelector('.zasuvka-prst');
  var zavriet = okno.querySelector('.zasuvka-zavriet');
  var pokojne = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var cielX = 0, cielY = 0.5, terazX = 0, terazY = 0.5;
  var beh = null, prstUkazany = false;
  var tah = null; // pri ťahaní prstom: {x, y, cx, cy}

  function obmedz(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

  function krok() {
    var k = pokojne ? 1 : 0.12;
    terazX += (cielX - terazX) * k;
    terazY += (cielY - terazY) * k;
    var rozsahX = scena.offsetWidth - otvor.clientWidth;
    var rozsahY = scena.offsetHeight - otvor.clientHeight;
    scena.style.transform = 'translate(' + (-terazX * rozsahX).toFixed(1) + 'px,' + (-terazY * rozsahY).toFixed(1) + 'px)';
    beh = requestAnimationFrame(krok);
  }

  function otvorit() {
    okno.querySelectorAll('img[data-src]').forEach(function (img) {
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    });
    cielX = terazX = 0; cielY = terazY = 0.5;
    okno.hidden = false;
    document.body.style.overflow = 'hidden';
    if (!prstUkazany) { prst.classList.add('ukaz'); prstUkazany = true; }
    zavriet.focus();
    if (!beh) beh = requestAnimationFrame(krok);
  }

  function zatvorit() {
    okno.hidden = true;
    document.body.style.overflow = '';
    prst.classList.remove('ukaz');
    if (beh) { cancelAnimationFrame(beh); beh = null; }
    dierka.focus();
  }

  dierka.addEventListener('click', otvorit);
  zavriet.addEventListener('click', zatvorit);

  okno.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse') {
      // Stredná časť obrazovky (15 % až 85 %) = celá zásuvka, netreba ísť myšou až na okraj
      cielX = obmedz((e.clientX / window.innerWidth - 0.15) / 0.7);
      cielY = obmedz((e.clientY / window.innerHeight - 0.15) / 0.7);
    } else if (tah) {
      cielX = obmedz(tah.cx - (e.clientX - tah.x) / window.innerWidth * 1.6);
      cielY = obmedz(tah.cy - (e.clientY - tah.y) / window.innerHeight * 1.6);
    }
  });
  okno.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') tah = { x: e.clientX, y: e.clientY, cx: cielX, cy: cielY };
  });
  ['pointerup', 'pointercancel'].forEach(function (t) {
    okno.addEventListener(t, function () { tah = null; });
  });

  document.addEventListener('keydown', function (e) {
    if (okno.hidden) return;
    if (e.key === 'Escape') { zatvorit(); }
    else if (e.key === 'ArrowRight') { cielX = obmedz(cielX + 0.2); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { cielX = obmedz(cielX - 0.2); e.preventDefault(); }
    else if (e.key === 'Tab') {
      // Fokus ostáva v okne (zavrieť a odkaz na Instagram)
      var prvky = okno.querySelectorAll('button, a[href]');
      var prvy = prvky[0], posledny = prvky[prvky.length - 1];
      if (e.shiftKey && document.activeElement === prvy) { posledny.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === posledny) { prvy.focus(); e.preventDefault(); }
    }
  });
})();
