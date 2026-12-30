'use strict';
const piatto = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const voci = [...document.querySelectorAll('details')];
document.querySelector('#cerca').oninput = e => {
  const q = piatto(e.target.value.trim());
  for (const d of voci) { d.hidden = !piatto(d.textContent).includes(q); if (q) d.open = !d.hidden; }
  for (const g of document.querySelectorAll('.gruppo')) g.hidden = !g.querySelector('details:not([hidden])');
  document.querySelector('#niente').hidden = voci.some(d => !d.hidden);
};
