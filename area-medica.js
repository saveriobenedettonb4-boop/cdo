/* pagina di un'area medica: lo staff viene dall'elenco della pagina Medici, nell'ordine del sito attuale */
const STAFF = [['Maspes', 'Federico'], ['Laghi', 'Francesca'], ['Lippi', 'Basilio'], ['Gimondo', 'Saverio'], ['Cavallo', 'Paola'], ['Fant', 'Valentina'], ['Elia', 'Daniela'], ['Thorel', 'Francesca'], ['Amato', 'Michele'], ['Liberati', 'Stefano'], ['Moffa', 'Giuliana'], ['Pilozzi', 'Silvia'], ['Porfiri', 'Andrea'], ['Lemma', 'Andrea'], ['Rea', 'Franco'], ['Conia', 'Luca'], ['Cicciarelli', 'Federica'], ['De Nardo', 'Chiara'], ['Cavacece', 'Mario'], ['Lippi', 'Marcello']];
const SAGOMA = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 76"><rect width="76" height="76" fill="#E6F0F8"/><g fill="#A9BFD3"><circle cx="38" cy="30" r="13"/><path d="M12 76c0-16 11-26 26-26s26 10 26 26z"/></g></svg>');
const frecciaStaff = '<svg class="freccia" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('#staff').innerHTML = STAFF.map(([c, n]) => MEDICI.find(m => m.cognome === c && m.nome === n)).filter(Boolean).map(m => {
  const dentro = `<img class="foto" src="${m.foto || SAGOMA}" alt="" loading="lazy" width="80" height="80"><div><strong>${m.titolo} ${m.nome} ${m.cognome}</strong><p>${m.spec}</p></div>`;
  return '<li>' + (m.profilo ? `<a class="scheda" href="${m.profilo}" target="_blank" rel="noopener">${dentro}${frecciaStaff}</a>` : `<div class="scheda">${dentro}</div>`) + '</li>';
}).join('');
$('#staff').addEventListener('error', e => { if (e.target.src !== SAGOMA) e.target.src = SAGOMA; }, true);

