// Kontaktfenster, sanftes Erscheinen beim Scrollen, Stundenwahl auf „Preise“
(() => {
  // Das Kontaktfenster wächst aus dem Button heraus und zieht sich beim Schließen wieder hinein.
  const fenster = document.querySelector('dialog'), knopf = document.querySelector('.kontakt');
  const innen = fenster.querySelector('.innen'), marke = fenster.querySelector('.marke');
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)');
  let laeuft = [], zu = false, nochmal = false, offenSeit = 0;

  // Der Rahmen um den Button gilt nur für die Tastatur, nicht nach Tippen oder Mausklick.
  const wurzel = document.documentElement;
  addEventListener('pointerdown', () => wurzel.classList.add('zeiger'), true);
  addEventListener('keydown', () => wurzel.classList.remove('zeiger'), true);

  const bewege = (auf) => {
    // Bei verkleinerter Seite (zoom) liefert der Browser Bildschirmmaße, CSS braucht Seitenmaße.
    const z = knopf.getBoundingClientRect().width / knopf.offsetWidth;
    const mass = r => ({ left: r.left / z, top: r.top / z, width: r.width / z, height: r.height / z });
    const von = mass(knopf.getBoundingClientRect()), nach = mass(fenster.getBoundingClientRect());
    const px = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v + 'px']));
    const fest = { margin: '0', right: 'auto', bottom: 'auto', maxWidth: 'none', maxHeight: 'none', minHeight: '0' };
    const klein = { ...fest, ...px(von), borderRadius: '10px', backgroundColor: '#684c33', boxShadow: '0 0 0 #291f1700' };
    const gross = { ...fest, ...px(nach), borderRadius: '18px', backgroundColor: '#fffdf9', boxShadow: '0 18px 48px #291f173d' };
    const zeit = { duration: auf ? 600 : 420, easing: auf ? 'cubic-bezier(.32,.72,0,1)' : 'cubic-bezier(.4,.1,.1,1)', fill: 'both' };
    const reihe = (a, b) => auf ? [a, b] : [b, a];
    laeuft = [
      fenster.animate(reihe(klein, gross), zeit),
      innen.animate(reihe({ transform: `scale(${von.width / nach.width})` }, { transform: 'scale(1)' }), zeit),
      innen.animate(auf ? [{ opacity: 0 }, { opacity: 0, offset: .15 }, { opacity: 1, offset: .6 }, { opacity: 1 }]
                        : [{ opacity: 1 }, { opacity: 0, offset: .55 }, { opacity: 0 }], { duration: zeit.duration, fill: 'both' }),
      marke.animate(auf ? [{ opacity: 1 }, { opacity: 0, offset: .25 }, { opacity: 0 }]
                        : [{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], { duration: zeit.duration, fill: 'both' }),
      fenster.animate(reihe({ backgroundColor: '#29211c00' }, { backgroundColor: '#29211c4a' }), { duration: zeit.duration, fill: 'both', pseudoElement: '::backdrop' }),
    ];
    // Hängt eine Animation (z. B. Tab im Hintergrund), geht es nach kurzer Zeit trotzdem weiter.
    return Promise.race([Promise.all(laeuft.map(a => a.finished)), new Promise(ok => setTimeout(ok, zeit.duration + 200))]);
  };
  const fertig = () => { laeuft.forEach(a => a.cancel()); laeuft = []; };
  const ohneBewegung = () => [fenster, innen, marke].forEach(el => el.getAnimations().forEach(a => a.cancel()));

  const oeffnen = () => {
    if (fenster.open) return;
    fenster.showModal();
    offenSeit = performance.now();
    if (ruhig.matches) return;
    let lauf;
    try { lauf = bewege(true); } catch { return ohneBewegung(); }
    const meine = laeuft;
    knopf.style.visibility = 'hidden';
    lauf.then(() => { if (!zu && laeuft === meine) fertig(); }, () => {});
  };
  const schliessen = () => {
    if (!fenster.open || zu) return;
    const ende = () => {
      fenster.close(); fertig(); knopf.style.visibility = ''; zu = false; knopf.focus({ preventScroll: true });
      if (nochmal) { nochmal = false; oeffnen(); }
    };
    if (ruhig.matches) return ende();
    zu = true;
    fertig();
    try { bewege(false).then(ende, ende); } catch { ohneBewegung(); ende(); }
  };
  knopf.addEventListener('click', oeffnen);
  fenster.querySelector('button').addEventListener('click', schliessen);
  const trifft = (e, el) => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  fenster.addEventListener('click', e => {
    // Klick auf „Kontakt“, während sich das Fenster noch schließt: danach gleich wieder öffnen
    if (zu) { if (trifft(e, knopf)) nochmal = true; return; }
    // Klick neben das Fenster schließt es; der zweite Klick eines Doppelklicks auf „Kontakt“ zählt nicht
    if (e.target === fenster && !trifft(e, fenster) && performance.now() - offenSeit > 500) schliessen();
  });
  fenster.addEventListener('cancel', e => { e.preventDefault(); schliessen(); });

  // Menü auf dem Handy
  const kopf = document.querySelector('.nav'), menue = kopf.querySelector('.menue');
  const menueSetzen = auf => {
    kopf.classList.toggle('offen', auf);
    menue.setAttribute('aria-expanded', auf);
    menue.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü');
    document.documentElement.classList.toggle('menue-offen', auf);
  };
  menue.addEventListener('click', () => menueSetzen(!kopf.classList.contains('offen')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && kopf.classList.contains('offen')) { menueSetzen(false); menue.focus(); }
  });
  // Tipp neben das Menü schließt es wieder
  kopf.addEventListener('click', e => { if (e.target === kopf) menueSetzen(false); });
  matchMedia('(min-width:740px)').addEventListener('change', () => menueSetzen(false));
  window.addEventListener('pageshow', e => { if (e.persisted) menueSetzen(false); });

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('bewegt');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('an'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.da').forEach(el => io.observe(el));
  }

  const knoepfe = document.querySelectorAll('[data-stunden]');
  knoepfe.forEach(k => k.addEventListener('click', () => {
    const std = +k.dataset.stunden, zeit = std * 95, gesamt = 100 + zeit + 150;
    knoepfe.forEach(x => x.setAttribute('aria-pressed', x === k));
    document.getElementById('beispiel').innerHTML =
      `${std} Stunden mit bis zu 100 Getränken: 100\u00a0€ + ${zeit}\u00a0€ + 150\u00a0€ = <b>${gesamt}\u00a0€</b>`;
  }));
})();
