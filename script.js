/* ---------- elenco medici ---------- */
// \b davanti a "urolog": senza, "neurologia" finirebbe in Urologia
const SPECIALITA = {
  'Agopuntura': /agopuntura/i, 'Allergologia': /allergolog/i, 'Andrologia': /andrologia/i, 'Anestesia e rianimazione': /anestesia/i, 'Angiologia': /angiologia/i,
  'Cardiologia': /cardiologia/i, 'Chirurgia': /chirurg/i, 'Dermatologia': /dermatologia/i, 'Endocrinologia e diabetologia': /endocrin|diabetolog/i,
  'Fisiatria': /fisiatria/i, 'Fisioterapia': /fisioterap/i, 'Gastroenterologia': /gastroenterolog/i, 'Ginecologia e ostetricia': /\bginecolog|ostetric/i,
  'Igiene dentale': /igien/i, 'Medicina del lavoro': /del lavoro/i, 'Medicina dello sport': /sport/i, 'Medicina estetica': /estetica/i,
  'Medicina interna': /medicina interna/i, 'Medicina manuale e posturologia': /manuale/i, 'Neurologia e neurochirurgia': /neurolog|neurochir|neurofisio|neuropsichiatria/i,
  'Nutrizione': /nutrizion/i, 'Oculistica': /oculistica/i, 'Odontoiatria': /odontoiatria/i, 'Oncologia': /oncolog/i, 'Ortopedia': /ortopedia/i,
  'Ortottica': /ortottica/i, 'Osteopatia': /osteopatia/i, 'Otorinolaringoiatria': /otorino/i, 'Pneumologia': /pneumolog/i, 'Psicologia': /psicolog/i,
  'Reumatologia': /reumatolog/i, 'Radiodiagnostica': /radiodiagnostica|per immagini/i, 'Senologia': /senolog/i, 'Urologia': /\burolog/i,
};
const piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
const medici = MEDICI.map(m => ({ ...m, lettera: m.cognome[0].toUpperCase(), testo: piatto(`${m.nome} ${m.cognome} ${m.nome}`) }))
  .sort((a, b) => a.cognome.localeCompare(b.cognome, 'it') || a.nome.localeCompare(b.nome, 'it'));
let q = new URLSearchParams(location.search).get('q') || '', spec = '', sesso = '', lettera = '';

const nomi = Object.keys(SPECIALITA).filter(s => medici.some(m => SPECIALITA[s].test(m.spec)));
$('#indice').innerHTML = '<button type="button" class="tutti" data-l="">Tutti</button>' + [...new Set(medici.map(m => m.lettera))].map(l => `<button type="button" data-l="${l}" aria-label="Cognomi con la lettera ${l}">${l}</button>`).join('');

// segnaposto neutro per chi non ha la foto (o se la foto non si carica)
const SAGOMA = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 76"><rect width="76" height="76" fill="#E6F0F8"/><g fill="#A9BFD3"><circle cx="38" cy="30" r="13"/><path d="M12 76c0-16 11-26 26-26s26 10 26 26z"/></g></svg>');
const freccia = '<svg class="freccia" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const scheda = m => {
  const dentro = `<img class="foto" src="${m.foto || SAGOMA}" alt="" loading="lazy" width="80" height="80"><div><strong>${m.titolo === 'Prof.' ? 'Prof. ' : ''}${m.cognome} ${m.nome}</strong><p>${m.spec || 'Specialità non indicata'}</p></div>`;
  return '<li>' + (m.profilo ? `<a class="scheda" href="${m.profilo}"${m.profilo.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${dentro}${freccia}</a>` : `<div class="scheda">${dentro}</div>`) + '</li>';
};
$('#elenco').addEventListener('error', e => { if (e.target.src !== SAGOMA) e.target.src = SAGOMA; }, true);

const trovati = () => {
  const t = piatto(q.trim());
  return medici.filter(m => m.testo.includes(t) && (!sesso || m.sesso === sesso) && (!spec || SPECIALITA[spec].test(m.spec)));
};
function mostra() {
  const tutti = trovati(), presenti = new Set(tutti.map(m => m.lettera));
  if (!presenti.has(lettera)) lettera = '';
  const lista = lettera ? tutti.filter(m => m.lettera === lettera) : tutti;
  const gruppi = {};
  lista.forEach(m => (gruppi[m.lettera] ??= []).push(m));
  $('#elenco').innerHTML = Object.entries(gruppi).map(([l, ms]) =>
    `<section class="gruppo" id="lettera-${l}"><h3>${l}</h3><ul class="griglia">${ms.map(scheda).join('')}</ul></section>`).join('')
    || '<p class="vuoto">Nessun medico trovato. Controlla il cognome o rimuovi i filtri.</p>';
  const [uno, molti] = { F: ['dottoressa', 'dottoresse'], M: ['dottore', 'dottori'] }[sesso] || ['medico', 'medici'];
  const n = lista.length + ' ' + (lista.length === 1 ? uno : molti);
  // il totale non si mostra: il numero compare solo quando c'è un filtro
  const filtrato = q.trim() || spec || sesso || lettera;
  $('#esito').textContent = filtrato ? n + (spec ? ' in ' + spec : '') + (lettera ? ' con la ' + lettera : '') : '';
  $('#azzera').hidden = !filtrato;
  $('#mostra').textContent = !lista.length ? 'Nessun medico' : filtrato ? 'Mostra ' + n : 'Mostra i medici';
  document.querySelectorAll('#indice button').forEach(b => { b.disabled = b.dataset.l && !presenti.has(b.dataset.l); b.setAttribute('aria-pressed', b.dataset.l === lettera); });
}
// riempie i campi: serve all'avvio e quando si azzera
function campi() {
  $('#sel').innerHTML = `<option value="">Tutte</option>` + nomi.map(s => `<option>${s}</option>`).join('');
  $('#q').value = q; $('#sel').value = spec;
  document.querySelectorAll('[name=sesso]').forEach(e => e.checked = e.value === sesso);
  mostra();
}
const vaiAiRisultati = () => $('#risultati').scrollIntoView();
$('#cerca').oninput = e => {
  if (e.target.name === 'q') q = e.target.value;
  if (e.target.name === 'spec') spec = e.target.value;
  if (e.target.name === 'sesso') sesso = e.target.value;
  mostra();
};
$('#cerca').onsubmit = e => { e.preventDefault(); vaiAiRisultati(); };
$('#azzera').onclick = () => { q = spec = sesso = lettera = ''; campi(); };
$('#indice').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  lettera = b.dataset.l; mostra();
  if ($('.indice').getBoundingClientRect().top <= 12) vaiAiRisultati();
};
campi();
