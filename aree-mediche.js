/* archivio delle aree: filtro per lettera e per nome */
const piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
let lettera = '';
$('#indice').innerHTML = `<button type="button" class="tutti" data-l="">Tutte</button>` + [...new Set(AREE.map(a => a[0][0]))].map(l => `<button type="button" data-l="${l}" aria-label="Aree con la lettera ${l}">${l}</button>`).join('');
const freccia = '<svg class="freccia" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function mostra() {
  const q = piatto($('#q').value.trim());
  const lista = AREE.filter(([n]) => (!lettera || n[0] === lettera) && piatto(n).includes(q));
  $('#aree').innerHTML = lista.map(([n, u, i]) => `<li><a class="area" href="${u === 'diagnostica-per-immagini-a-roma' ? 'diagnostica-per-immagini.html' : `https://cdostiense.it/aree-mediche/${u}/`}"${u === 'diagnostica-per-immagini-a-roma' ? '' : ' target="_blank" rel="noopener"'}><img src="icone-aree/${i}" alt=""><span>${n}</span>${freccia}</a></li>`).join('');
  const filtrato = q || lettera;
  $('#esito').textContent = !filtrato || !lista.length ? '' : lista.length + (lista.length === 1 ? ' area medica' : ' aree mediche');
  $('#azzera').hidden = !filtrato;
  $('#vuoto').hidden = lista.length > 0;
  document.querySelectorAll('#indice button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lettera));
}
// se l'indice è agganciato in alto, l'elenco più corto riparte dall'inizio
const riparti = () => { if ($('.indice').getBoundingClientRect().top <= 12) $('#risultati').scrollIntoView(); };
$('#q').oninput = () => { lettera = ''; mostra(); };
$('#cerca').onsubmit = e => { e.preventDefault(); $('#risultati').scrollIntoView(); };
$('#indice').onclick = e => { const b = e.target.closest('button'); if (b) { lettera = b.dataset.l; $('#q').value = ''; mostra(); riparti(); } };
$('#azzera').onclick = () => { lettera = ''; $('#q').value = ''; mostra(); };
mostra();
