/* archivio di visite ed esami: filtro per nome e per lettera, come nella pagina Medici */
const piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
let lettera = '';
// ?gruppo=… arriva dal "Vedi tutti" del mega menu
let scelto = new URLSearchParams(location.search).get('gruppo');
if (!GRUPPI.some(([g]) => g === scelto)) scelto = '';
$('#indice').innerHTML = `<button type="button" class="tutti" data-l="">Tutti</button>` + [...new Set(VISITE.map(v => v[0][0]))].map(l => `<button type="button" data-l="${l}" aria-label="Visite ed esami con la lettera ${l}">${l}</button>`).join('');
const freccia = '<svg class="freccia" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function mostra() {
  // le parole valgono in qualsiasi ordine: "ginocchio rx" trova "RX ginocchio"
  const parole = piatto($('#q').value).split(/\s+/).filter(Boolean);
  const tutti = VISITE.filter(([n]) => (!scelto || gruppo(n) === scelto) && parole.every(p => piatto(n).includes(p)));
  const presenti = new Set(tutti.map(([n]) => n[0]));
  if (!presenti.has(lettera)) lettera = '';
  const lista = lettera ? tutti.filter(([n]) => n[0] === lettera) : tutti;
  const gruppi = {};
  lista.forEach(v => (gruppi[v[0][0]] ??= []).push(v));
  $('#elenco').innerHTML = Object.entries(gruppi).map(([l, vs]) => `<section class="gruppo"><h3>${l}</h3><ul class="griglia visite">${vs.map(([n, u]) => `<li><a class="area" href="${LOCALI[u] || `https://cdostiense.it/visite-ed-esami/${u}/`}"${LOCALI[u] ? '' : ' target="_blank" rel="noopener"'}><span>${n}</span>${freccia}</a></li>`).join('')}</ul></section>`).join('')
    || '<p class="vuoto">Nessuna visita o esame trovato. Controlla il nome o mostra tutto.</p>';
  const filtrato = parole.length || lettera || scelto;
  $('#esito').textContent = !filtrato || !lista.length ? '' : lista.length + (lista.length === 1 ? ' risultato' : ' risultati') + (scelto ? ' in ' + scelto : '');
  $('#azzera').hidden = !filtrato;
  document.querySelectorAll('#indice button').forEach(b => { b.disabled = b.dataset.l && !presenti.has(b.dataset.l); b.setAttribute('aria-pressed', b.dataset.l === lettera); });
}
const vaiAiRisultati = () => $('#risultati').scrollIntoView();
$('#q').oninput = mostra;
$('#cerca').onsubmit = e => { e.preventDefault(); vaiAiRisultati(); };
$('#indice').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  lettera = b.dataset.l; mostra();
  // se l'indice è agganciato in alto, l'elenco più corto riparte dall'inizio
  if ($('.indice').getBoundingClientRect().top <= 12) vaiAiRisultati();
};
$('#azzera').onclick = () => { lettera = scelto = ''; history.replaceState(null, '', location.pathname); $('#q').value = ''; mostra(); };
mostra();
