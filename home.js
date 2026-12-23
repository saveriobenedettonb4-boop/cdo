// hero della home: scorre da sola (7 s), si ferma col mouse, col fuoco da tastiera, fuori schermo o col tasto pausa
(() => {
  const hero = document.querySelector('.hero'), vetrina = $('#vetrina');
  const segs = [...hero.querySelectorAll('.seg')], n = segs.length, pausa = $('#pausa');
  let cur = -1, manuale = matchMedia('(prefers-reduced-motion:reduce)').matches, sopra = false, dentro = false, fuori = false;
  const ferma = () => {
    hero.classList.toggle('fermo', manuale || sopra || dentro || fuori);
    pausa.setAttribute('aria-pressed', manuale);
    pausa.setAttribute('aria-label', manuale ? 'Riprendi lo scorrimento' : 'Metti in pausa lo scorrimento');
  };
  const vai = (i, liscio = true) => vetrina.scrollTo({ left: ((i + n) % n) * vetrina.clientWidth, behavior: liscio && i >= 0 && i < n ? 'smooth' : 'auto' });
  const mostra = () => {
    const i = Math.round(vetrina.scrollLeft / vetrina.clientWidth);
    if (i === cur) return;
    cur = i;
    segs.forEach((s, k) => { s.classList.toggle('fatto', k < i); s.classList.toggle('on', k === i); });
  };
  vetrina.addEventListener('scroll', mostra, { passive: true });
  addEventListener('resize', () => vai(cur, false));
  segs.forEach((s, k) => { s.onclick = () => vai(k); s.addEventListener('animationend', e => e.target.tagName === 'I' && vai(cur + 1)); });
  hero.querySelectorAll('[data-verso]').forEach(b => b.onclick = () => vai(cur + +b.dataset.verso));
  pausa.onclick = () => { manuale = !manuale; ferma(); };
  hero.addEventListener('pointerenter', e => { sopra = e.pointerType === 'mouse'; ferma(); });
  hero.addEventListener('pointerleave', () => { sopra = false; ferma(); });
  hero.addEventListener('focusin', () => { dentro = !!hero.querySelector(':focus-visible'); ferma(); });
  hero.addEventListener('focusout', () => { dentro = false; ferma(); });
  new IntersectionObserver(([e]) => { fuori = !e.isIntersecting; ferma(); }, { threshold: .3 }).observe(hero);
  mostra(); ferma();

})();

// ricerca nel benvenuto: tre schede (esami, aree, medico); invio porta alla pagina giusta
(() => {
  const f = $('#trova'), schede = [...f.querySelectorAll('[role=tab]')], pannelli = [...f.querySelectorAll('[role=tabpanel]')];
  const apri = i => { schede.forEach((s, k) => { s.setAttribute('aria-selected', k === i); s.tabIndex = k === i ? 0 : -1; pannelli[k].hidden = k !== i; }); return i; };
  let cur = 0;
  schede.forEach((s, k) => s.onclick = () => cur = apri(k));
  f.querySelector('.schede').onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    cur = apri((cur + d + schede.length) % schede.length); schede[cur].focus();
  };
  const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  f.onsubmit = e => {
    e.preventDefault();
    const v = pannelli[cur].querySelector('input').value.trim();
    if (cur === 0) location.href = 'visite-ed-esami.html' + (v ? '?q=' + encodeURIComponent(v) : '');
    if (cur === 2) location.href = 'medici.html' + (v ? '?q=' + encodeURIComponent(v) : '');
    if (cur === 1) {
      const a = [...pannelli[1].querySelectorAll('.chips a')].find(x => norm(x.textContent).includes(norm(v)) && v);
      a ? a.click() : location.href = 'aree-mediche.html';
    }
  };
})();


// su telefono le istruzioni lunghe non entrano nel campo: versione corta
(() => {
  if (!matchMedia('(max-width:640px)').matches) return;
  $('#c1').placeholder = 'Nome della prestazione';
  $('#c2').placeholder = 'Nome dell’area medica';
})();
