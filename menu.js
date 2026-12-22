const $ = s => document.querySelector(s);

/* ---------- menu (Proposta B, 7 voci) ---------- */
const MENU = [
  ['Visite ed esami', 'mega'],
  ['Aree mediche', ['Dermatologia', 'Odontoiatria', 'Ginecologia', 'Cardiologia', 'Poli specialistici', 'Tutte le aree mediche']],
  ['Medici'],
  ['Prenotare e convenzioni', ['Come prenotare', 'Regime privato', 'Convenzioni e accordi']],
  ['Promo', ['Promozione del sabato', 'Pacchetti prevenzione']],
  ['Il centro', ['Chi siamo', 'I nostri servizi', 'Magazine e consigli']],
  ['Contatti'],
];
// Mega menu Visite ed esami: le 5 voci di ogni gruppo sono le più viste su Google Analytics (1/1 - 18/12/2026)
const MEGA = {
  gruppi: [
    ["Diagnostica per immagini", 126, [["TAC torace ad alta risoluzione (HRCT)", "tac-torace-ad-alta-risoluzione-hrct-a-roma"], ["Ecografia mammaria bilaterale", "ecografia-mammaria-bilaterale-a-roma"], ["Ecografia addome completo", "ecografia-addome-completo-a-roma"], ["Risonanza magnetica (RM)", "risonanza-magnetica-rm-a-roma"], ["Proiezione di Rosemberg", "proiezione-di-rosemberg-a-roma"]]],
    ["Visite specialistiche", 66, [["Visita dermatologica con mappatura dei nei in epiluminescenza", "visita-dermatologica-con-mappatura-dei-nei-in-epiluminescenza-a-roma"], ["Visita dermatologica", "visita-dermatologica-a-roma"], ["Visita oculistica", "visita-oculistica-a-roma"], ["Visita cardiologica con ECG", "visita-cardiologica-con-ecg-a-roma"], ["Visita otorinolaringoiatrica", "visita-otorinolaringoiatra-a-roma"]]],
    ["Esami strumentali", 31, [["Epiluminescenza-Mappatura dei nei", "epiluminescenza-mappatura-nei-a-roma"], ["Colonscopia", "colonscopia-a-roma"], ["Polisonnografia (polifisiografia del sonno)", "polisonnografia-polifisiografia-del-sonno-a-roma"], ["Esame baropodometrico", "esame-baropodometrico-a-roma"], ["Holter cardiaco ecg 24h", "holter-cardiaco-ecg-24h-a-roma"]]],
    ["Test di laboratorio", 8, [["Breath test per intolleranza al lattosio", "breath-test-per-intolleranza-al-lattosio-a-roma"], ["Urea breath test", "urea-breath-test-a-roma"], ["Spermiogramma", "spermiogrammaa-roma"], ["Patch test", "patch-test-epicutanei-a-roma"], ["Pap test", "pap-test-a-roma"]]],
    ["Fisioterapia e riabilitazione", 62, [["Fisioterapia secondo Souchard", "fisioterapia-secondo-souchard-a-roma"], ["Fisioterapia secondo Mezieres", "fisioterapia-secondo-mezieres-a-roma"], ["Linfodrenaggio manuale", "linfodrenaggio-manuale-a-roma"], ["VISS Vibration Sound System", "viss-vibration-sound-system-a-roma"], ["Seduta di fisioterapia", "seduta-di-fisioterapia-a-roma"]]],
    ["Interventi e trattamenti", 17, [["Asportazione tappo cerume", "asportazione-tappo-cerume-a-roma"], ["Laser vaginale/vulvare/portio", "laser-vaginale-vulvare-portio-a-roma"], ["Mezzo di contrasto e assistenza anestesiologica", "mezzo-di-contrasto-assistenza-anestesiologica-a-roma"], ["Crioterapia", "crioterapia-a-roma"], ["Asportazione nodulo mammario-ascellare sentinella", "asportazione-nodulo-mammario-ascellare-sentinella-a-roma"]]],
  ],
  totale: 310,
};
const PAGINE = { 'Medici': 'medici.html', 'Tutte le aree mediche': 'aree-mediche.html', 'Tutte le visite e gli esami': 'visite-ed-esami.html' };
const link = (t, cls = '') => `<a${cls} href="${PAGINE[t] || '#'}"${PAGINE[t] ? '' : ' data-stub'}>${t}</a>`;
// pagine già rifatte nel prototipo: le altre aprono il sito attuale
const LOCALI = { 'asportazione-nodulo-mammario-ascellare-sentinella-a-roma': 'asportazione-nodulo-mammario-ascellare-sentinella.html' };
const visita = ([n, u]) => `<a href="${LOCALI[u] || `https://cdostiense.it/visite-ed-esami/${u}/`}"${LOCALI[u] ? '' : ' target="_blank" rel="noopener"'}>${n}</a>`;
const archivio = c => 'visite-ed-esami.html?gruppo=' + encodeURIComponent(c);
// card a destra del mega menu: testi presi dalle pagine del sito attuale (22/12/2026)
const SERVIZI = [
  ['Laboratorio analisi', 'Attivo dal lunedì al sabato, 7:00-11:30, per gli esami ematici e di laboratorio.', '2026/05/centro-diagnostico-ostiense-laboratorio-analisi.jpg'],
  ['Check-up center', 'Un percorso di prevenzione completo e personalizzato.', '2025/10/dottoressa-controlla-cartella-clinica-con-paziente.jpg'],
];
const frecciaMenu = '<svg class="freccia" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const mega = id => `<div class="tendina mega" id="${id}"><div class="mega-gruppi">${MEGA.gruppi.map(([c, n, vs]) =>
  `<section><h3><a href="${archivio(c)}">${c}</a></h3><ul>${vs.map(v => '<li>' + visita(v) + '</li>').join('')}</ul><a class="vedi" href="${archivio(c)}">Vedi tutti (${n})</a></section>`).join('')}</div>
  <aside class="mega-lato">${SERVIZI.map(([t, p, foto]) => `<a class="servizio" href="#" data-stub><img src="https://cdostiense.it/wp-content/uploads/${foto}" alt="" loading="lazy"><span><b>${t}</b><small>${p}</small></span>${frecciaMenu}</a>`).join('')}
  <a class="btn pieno" href="visite-ed-esami.html">Tutte le ${MEGA.totale} visite ed esami</a></aside></div>`;
const giu = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
$('#voci').innerHTML = MENU.map(([t, sub], i) => {
  const cls = ` class="voce"${t === document.body.dataset.sezione ? ' aria-current="true"' : ''}`;
  return `<li${t === 'Visite ed esami' ? ' class="con-mega"' : ''}>` + (sub
    ? `<button${cls} aria-expanded="false" aria-controls="t${i}">${t}${giu}</button>` + (t === 'Visite ed esami' ? mega('t' + i) : `<div class="tendina" id="t${i}">${sub.map(s => link(s)).join('')}</div>`)
    : link(t, cls)) + '</li>';
}).join('');

const bottoni = [...document.querySelectorAll('button.voce')];
const apri = b => bottoni.forEach(x => x.setAttribute('aria-expanded', x === b));
const colMouse = matchMedia('(hover:hover) and (min-width:1276px)');
bottoni.forEach(b => {
  b.onclick = e => {
    // con il mouse la tendina è già aperta dal passaggio: il clic non deve richiuderla
    if (colMouse.matches && e.detail) return apri(b);
    apri(b.getAttribute('aria-expanded') === 'true' ? null : b);
  };
  b.parentElement.onmouseenter = () => colMouse.matches && apri(b);
  b.parentElement.onmouseleave = () => colMouse.matches && apri(null);
});
document.addEventListener('keydown', e => e.key === 'Escape' && apri(null));
$('#burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#menu').classList.toggle('aperto'));

let timer;
document.addEventListener('click', e => {
  if (!e.target.closest('#voci')) apri(null);
  if (!e.target.closest('[data-stub]')) return;
  e.preventDefault();
  $('#avviso').textContent = 'Pagina non ancora inclusa nel prototipo';
  $('#avviso').classList.add('su');
  clearTimeout(timer);
  timer = setTimeout(() => $('#avviso').classList.remove('su'), 2200);
});
