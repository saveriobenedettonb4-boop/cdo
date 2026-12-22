/* archivio di visite ed esami: ricerca per nome, una colonna, a pagine */
const piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const PER_PAGINA = 20;
let pagina = 1;
// ?gruppo=… arriva dal "Vedi tutti" del mega menu
let scelto = new URLSearchParams(location.search).get('gruppo');
if (!GRUPPI.some(([g]) => g === scelto)) scelto = '';
const freccia = '<svg class="freccia" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// numeri da mostrare: prima, ultima, quella aperta e le vicine; '…' per i salti
const numeri = (p, tot) => [...new Set([1, p - 1, p, p + 1, tot])].filter(n => n >= 1 && n <= tot).sort((a, b) => a - b)
  .flatMap((n, i, a) => i && n - a[i - 1] > 1 ? ['…', n] : [n]);

function mostra() {
  // le parole valgono in qualsiasi ordine: "ginocchio rx" trova "RX ginocchio"
  const parole = piatto($('#q').value).split(/\s+/).filter(Boolean);
  // sigle e parole brevi (rm, tac, eco) valgono solo a inizio parola: "rm" non deve trovare "morfologica"
  const trova = (n, p) => p.length > 3 ? piatto(n).includes(p) : piatto(n).split(/[^a-z0-9]+/).some(w => w.startsWith(p));
  const tutti = VISITE.filter(([n]) => (!scelto || gruppo(n) === scelto) && parole.every(p => trova(n, p)));
  const tot = Math.max(1, Math.ceil(tutti.length / PER_PAGINA));
  pagina = Math.min(pagina, tot);
  const lista = tutti.slice((pagina - 1) * PER_PAGINA, pagina * PER_PAGINA);
  $('#elenco').innerHTML = lista.length ? `<ul class="griglia visite">${lista.map(([n, u]) => `<li><a class="area" href="${LOCALI[u] || `https://cdostiense.it/visite-ed-esami/${u}/`}"${LOCALI[u] ? '' : ' target="_blank" rel="noopener"'}><span>${n}</span>${freccia}</a></li>`).join('')}</ul>`
    : '<p class="vuoto">Nessuna visita o esame trovato. Controlla il nome o mostra tutto.</p>';
  $('#pagine').innerHTML = tot < 2 ? '' :
    `<button type="button" data-p="${pagina - 1}" aria-label="Pagina precedente"${pagina === 1 ? ' disabled' : ''}>‹</button>` +
    numeri(pagina, tot).map(n => n === '…' ? '<span aria-hidden="true">…</span>' : `<button type="button" data-p="${n}" aria-label="Pagina ${n}"${n === pagina ? ' aria-current="page"' : ''}>${n}</button>`).join('') +
    `<button type="button" data-p="${pagina + 1}" aria-label="Pagina successiva"${pagina === tot ? ' disabled' : ''}>›</button>`;
  const filtrato = parole.length || scelto;
  $('#esito').textContent = !filtrato || !tutti.length ? '' : tutti.length + (tutti.length === 1 ? ' risultato' : ' risultati') + (scelto ? ' in ' + scelto : '');
  $('#azzera').hidden = !filtrato;
}
const vaiAiRisultati = () => $('#risultati').scrollIntoView();
// ?q=… arriva dai servizi delle pagine delle aree mediche
$('#q').value = new URLSearchParams(location.search).get('q') || '';
$('#q').oninput = () => { pagina = 1; mostra(); };
$('#cerca').onsubmit = e => { e.preventDefault(); vaiAiRisultati(); };
$('#pagine').onclick = e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  pagina = +b.dataset.p; mostra(); vaiAiRisultati();
};
$('#azzera').onclick = () => { scelto = ''; pagina = 1; history.replaceState(null, '', location.pathname); $('#q').value = ''; mostra(); };
mostra();
