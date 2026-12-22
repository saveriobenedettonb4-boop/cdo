/* convenzioni e accordi: loghi dal sito attuale (ordine del sito), ricerca per nome */
const LOGHI = [
  ['AXA', '2026/07/convenzione-axa-cdo.jpg'],
  ['Assidai', '2025/11/cdo-loghi-convenzioni-assidai.jpg'],
  ['IWS', '2025/11/cdo-loghi-convenzioni-iws.jpg'],
  ['Health Assistance', '2024/01/cdo-loghi-convenzioni-health-assistance.jpg'],
  ['WIT', '2024/01/cdo-loghi-convenzioni-wit.jpg'],
  ['UniSalute', '2024/01/cdo-loghi-convenzioni-unisalute.jpg'],
  ['Sara Assicurazioni', '2024/01/cdo-loghi-convenzioni-sara-ssicurazioni.jpg'],
  ['Intesa Sanpaolo RBM Salute', '2024/01/cdo-loghi-convenzioni-rbm-salute.jpg'],
  ['QuAS', '2024/01/cdo-loghi-convenzioni-quas.jpg'],
  ['Previmedical', '2024/01/cdo-loghi-convenzioni-previmedical.jpg'],
  ['Poste Vita Posteassicura', '2024/01/cdo-loghi-convenzioni-postevita-posteassicura.jpg'],
  ['Poste Vita Fondo Salute', '2024/01/cdo-loghi-convenzioni-poste-vita-fondo-salute.jpg'],
  ['PAI', '2024/01/cdo-loghi-convenzioni-P4AII.jpg'],
  ['MyRete', '2024/01/cdo-loghi-convenzioni-My-Rete.jpg'],
  ['MyAssistance', '2024/01/cdo-loghi-convenzioni-my-assistance.jpg'],
  ['Mapfre Assistance', '2024/01/cdo-loghi-convenzioni-Mapfre-Assistance.jpg'],
  ['Ipazia Service', '2024/01/cdo-loghi-convenzioni-Ipazia-Service.jpg'],
  ['Generali', '2024/01/cdo-loghi-convenzioni-generali.jpg'],
  ['Galeno', '2024/01/cdo-loghi-convenzioni-galeno.jpg'],
  ['Fondo Est', '2024/01/cdo-loghi-convenzioni-fondo-est.jpg'],
  ['FISDE', '2024/01/cdo-loghi-convenzioni-fisde.jpg'],
  ['Filo diretto Assistance', '2024/01/cdo-loghi-convenzioni-logo-filodiretto-assistance.jpg'],
  ['FD Service', '2024/01/cdo-loghi-convenzioni-FD-service.jpg'],
  ['FASIIL', '2024/01/cdo-loghi-convenzioni-fasiil.jpg'],
  ['Fasi Open', '2024/01/cdo-loghi-convenzioni-Fasi-Open.jpg'],
  ['Fasi', '2024/01/cdo-loghi-convenzioni-fasi.jpg'],
  ['FASDAC', '2024/01/cdo-loghi-convenzioni-fasdac.jpg'],
  ['Faschim', '2024/01/cdo-loghi-convenzioni-faschim.jpg'],
  ['Coopsalute', '2024/01/cdo-loghi-convenzioni-coopsalute.jpg'],
  ['Casagit Servizi', '2024/01/cdo-loghi-convenzioni-casagit-servizi.jpg'],
  ['Caspie', '2024/01/cdo-loghi-convenzioni-caspie.jpg'],
  ['Blue Assistance', '2024/01/cdo-loghi-convenzioni-blue-assistance.jpg'],
  ['Allianz Worldwide Care', '2024/01/cdo-loghi-convenzioni-allinaz-worldwide-care.jpg'],
  ['Assirete', '2024/01/cdo-loghi-convenzioni-assirete.jpg'],
  ['Cigna', '2024/01/cdo-loghi-convenzioni-cigna.jpg'],
  ['Alleanza Assicurazioni', '2024/01/cdo-loghi-convenzioni-alleanza-assicurazioni.jpg'],
  ['Aon', '2024/01/cdo-loghi-convenzioni-aon.jpg']
];
const piattoL = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
$('#loghi').innerHTML = LOGHI.map(([n, f]) => `<li data-n="${piattoL(n)}"><img src="https://cdostiense.it/wp-content/uploads/${f}" alt="${n}" loading="lazy" width="160" height="96"></li>`).join('');
$('#q-logo').oninput = e => {
  const q = piattoL(e.target.value);
  let n = 0;
  document.querySelectorAll('#loghi li').forEach(li => { li.hidden = !li.dataset.n.includes(q); n += !li.hidden; });
  $('#vuoto-loghi').hidden = n > 0;
};
