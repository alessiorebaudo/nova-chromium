'use strict';
const EN = document.documentElement.lang === 'en';
// ultima versione da GitHub; se non risponde restano i collegamenti alla pagina delle versioni
const $ = s => document.querySelector(s);
const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.chrome) document.documentElement.classList.add('rifrange');

// apertura: finestre e gocce seguono il mouse
if (!fermo) addEventListener('pointermove', e => {
  $('#scena').style.setProperty('--x', (e.clientX / innerWidth - .5).toFixed(3));
  $('#scena').style.setProperty('--y', (e.clientY / innerHeight - .5).toFixed(3));
}, { passive: true });

// le parole dei titoli salgono una alla volta
for (const s of document.querySelectorAll('.funzione')) {
  const h = s.querySelector('h2');
  h.setAttribute('aria-label', h.textContent);
  h.replaceChildren(...h.textContent.split(' ').flatMap((p, i) => { const e = document.createElement('span'); e.className = 'parola'; e.style.setProperty('--i', i); e.textContent = p; e.setAttribute('aria-hidden', 'true'); return [e, ' ']; }));
  if (!fermo) s.classList.add('attesa');
}
// la sezione in vista dà il colore alle luci, fa entrare il titolo e avvia il filmato
const guarda = new IntersectionObserver(voci => {
  for (const { target, isIntersecting } of voci) {
    const v = target.querySelector('video');
    if (isIntersecting) { target.classList.remove('attesa'); document.documentElement.style.setProperty('--tinta', target.dataset.tinta); if (!fermo) v?.play().catch(() => {}); }
    else v?.pause();
  }
}, { threshold: .35 });
for (const s of document.querySelectorAll('.funzione')) guarda.observe(s);
for (const v of document.querySelectorAll('video')) v.controls = fermo;

fetch('https://api.github.com/repos/alessiorebaudo/nova-chromium/releases/latest')
  .then(r => (r.ok ? r.json() : Promise.reject()))
  .then(v => {
    for (const [id, re] of [['#dl-arm64', /arm64.*\.dmg$/], ['#dl-intel', /(intel|x64).*\.dmg$/]]) { const f = v.assets.find(a => re.test(a.name)); if (f) $(id).href = f.browser_download_url; }
  })
  .catch(() => {});

/* il sito è Nova: passata la copertina, compaiono la barra delle schede e la cornice colorata */
const barra = document.createElement('nav');
barra.className = 'lato'; barra.setAttribute('aria-label', EN ? 'Page sections' : 'Sezioni della pagina');
barra.innerHTML = '<a class="lato-marchio" href="' + (EN ? './' : 'it.html') + '"><img src="img/logo.png" alt="">Nova</a><div class="lato-schede"></div><div class="lato-piede"><a href="' + (EN ? 'guide.html">Guide' : 'guida.html">Guida') + '</a><a href="https://github.com/alessiorebaudo/nova-chromium">GitHub</a><a href="' + (EN ? 'it.html">IT' : './">EN') + '</a></div>';
const parti = [...document.querySelectorAll('.funzione, .chicche, .storia, .trasloco, .scarica')];
const schede = parti.map(p => {
  const a = document.createElement('a');
  a.href = '#'; a.textContent = p.querySelector('h2').textContent;
  a.style.setProperty('--c', p.dataset.tinta || '#8f7dff');
  a.onclick = e => {
    e.preventDefault();
    // le carte sono "sticky": la posizione vera si calcola dal mazzo, non da dove si trovano ora
    const mazzo = p.closest('.mazzo');
    let y = p.getBoundingClientRect().top + scrollY - 80;
    if (mazzo && getComputedStyle(p).position === 'sticky') {
      y = mazzo.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(p).top);
      for (let s = p.previousElementSibling; s; s = s.previousElementSibling) y += s.offsetHeight + parseFloat(getComputedStyle(s).marginBottom);
    }
    scrollTo({ top: y, behavior: fermo ? 'auto' : 'smooth' });
  };
  barra.querySelector('.lato-schede').append(a);
  return a;
});
document.body.append(barra);

const carte = [...document.querySelectorAll('.mazzo .funzione')];
let attesa = false;
function scorri() {
  attesa = false;
  const dentro = parti[0].getBoundingClientRect().top < innerHeight * .55;
  document.documentElement.classList.toggle('dentro', dentro);
  // scheda attiva: l'ultima parte che ha passato metà schermo
  const att = parti.reduce((u, p, i) => (p.getBoundingClientRect().top < innerHeight * .5 ? i : u), 0);
  schede.forEach((a, i) => a.classList.toggle('attiva', i === att));
  document.documentElement.style.setProperty('--tinta', parti[att].dataset.tinta || '#8f7dff');
  // le carte coperte arretrano e si scuriscono
  carte.forEach((c, i) => {
    const dopo = carte[i + 1];
    let q = 0;
    if (!fermo && dopo && getComputedStyle(c).position === 'sticky') q = Math.min(1, Math.max(0, 1 - (dopo.getBoundingClientRect().top - c.getBoundingClientRect().top) / c.offsetHeight));
    c.style.scale = q ? 1 - q * .07 : '';
    c.style.filter = q ? `brightness(${1 - q * .5})` : '';
  });
}
addEventListener('scroll', () => { if (!attesa) { attesa = true; requestAnimationFrame(scorri); } }, { passive: true });
addEventListener('resize', scorri);
scorri();

// una luce segue il mouse su carte e riquadri
for (const e of document.querySelectorAll('.mazzo .funzione, .chicche li')) e.addEventListener('pointermove', ev => {
  const r = e.getBoundingClientRect();
  e.style.setProperty('--mx', (ev.clientX - r.left) / r.width * 100 + '%');
  e.style.setProperty('--my', (ev.clientY - r.top) / r.height * 100 + '%');
}, { passive: true });

/* ---- chicche visive ---- */
// cielo stellato in copertina e nel finale, con una stella cadente ogni tanto
for (const cielo of document.querySelectorAll('.cielo, .scarica')) {
  const s = document.createElement('div'); s.className = 'stelle'; s.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 80}%;--d:${(2 + Math.random() * 4).toFixed(1)}s;--r:${(-Math.random() * 5).toFixed(1)}s;--g:${Math.random() < .12 ? 3 : 1.6}px`;
    s.append(p);
  }
  s.insertAdjacentHTML('beforeend', '<b></b>');
  cielo.prepend(s);
}
// due righe di parole giganti che scorrono in versi opposti con la pagina
const nastro = document.createElement('div'); nastro.className = 'nastro'; nastro.setAttribute('aria-hidden', 'true');
nastro.innerHTML = (EN ? [['Side tabs', 'Spaces', 'Split view', 'Reader', 'Boost'], ['Notes', 'Graph', 'Translation', 'Private', 'Peek']] : [['Schede di lato', 'Spazi', 'Vista divisa', 'Lettura', 'Boost'], ['Note', 'Grafo', 'Traduzione', 'Incognito', 'Anteprima']])
  .map(r => '<p>' + [...r, ...r].map(w => `<span>${w}</span><em>✦</em>`).join('') + '</p>').join('');
document.querySelector('.chicche').before(nastro);
const scorriNastro = () => {
  if (fermo) return;
  const d = nastro.getBoundingClientRect().top - innerHeight;
  nastro.children[0].style.translate = `${d * .35}px`;
  nastro.children[1].style.translate = `${-900 - d * .35}px`;
};
addEventListener('scroll', scorriNastro, { passive: true }); scorriNastro();
// i disegni delle chicche si tracciano quando arrivano in vista
if (!fermo) {
  const disegna = new IntersectionObserver(v => { for (const e of v) if (e.isIntersecting) { e.target.classList.add('disegnato'); disegna.unobserve(e.target); } }, { threshold: .4 });
  for (const li of document.querySelectorAll('.chicche li')) {
    for (const f of li.querySelectorAll('svg > *')) f.setAttribute('pathLength', '1');
    li.classList.add('da-disegnare'); disegna.observe(li);
  }
}
// il bordo dei riquadri si accende vicino al mouse, anche in quelli accanto
document.querySelector('.chicche').addEventListener('pointermove', e => {
  for (const li of document.querySelectorAll('.chicche li')) { const r = li.getBoundingClientRect(); li.style.setProperty('--bx', e.clientX - r.left + 'px'); li.style.setProperty('--by', e.clientY - r.top + 'px'); }
}, { passive: true });
// la stella del finale sprizza scintille
const astro = document.querySelector('.astro');
function scintille(x, y, quante = 26) {
  if (fermo) return;
  if (x === undefined) { const r = astro.getBoundingClientRect(); x = r.left + r.width / 2 + scrollX; y = r.top + r.height / 2 + scrollY; }
  for (let i = 0; i < quante; i++) {
    const s = document.createElement('i'), a = Math.random() * 7, l = 80 + Math.random() * 130;
    s.className = 'scintilla'; s.style.left = x + 'px'; s.style.top = y + 'px';
    document.body.append(s);
    s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * l}px, ${Math.sin(a) * l}px) scale(.2)`, opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => s.remove();
  }
}
astro.addEventListener('pointerenter', () => scintille()); astro.addEventListener('click', () => scintille());

/* un clic nel cielo accende una nova */
for (const c of document.querySelectorAll('.cielo, .scarica')) c.addEventListener('click', e => {
  if (fermo || e.target.closest('a, .lastra, .astro')) return;
  const o = document.createElement('i'); o.className = 'onda'; o.style.left = e.pageX + 'px'; o.style.top = e.pageY + 'px';
  document.body.append(o);
  o.animate([{ scale: 0, opacity: 1 }, { scale: 1, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => o.remove();
  scintille(e.pageX, e.pageY, 18);
});

/* la cometa in alto segna quanto hai letto */
const cometa = document.createElement('i'); cometa.className = 'cometa'; cometa.setAttribute('aria-hidden', 'true'); document.body.append(cometa);

/* la storia si accende parola per parola mentre la leggi */
const parole = [];
if (!fermo) for (const p of document.querySelectorAll('.storia p')) {
  const nodi = [], w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodi.push(w.currentNode);
  for (const n of nodi) n.replaceWith(...n.textContent.split(/(\s+)/).map(t => {
    if (!t.trim()) return t;
    const s = document.createElement('span'); s.className = 'detta'; s.textContent = t; parole.push(s); return s;
  }));
}
function leggi() {
  cometa.style.width = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100 + '%';
  for (const s of parole) s.classList.toggle('accesa', s.getBoundingClientRect().top < innerHeight * .72);
}
addEventListener('scroll', leggi, { passive: true }); leggi();

/* le finestre nelle carte si inclinano col mouse, i pulsanti lo inseguono */
if (!fermo && matchMedia('(pointer: fine)').matches) {
  for (const c of document.querySelectorAll('.mazzo .funzione')) {
    const l = c.querySelector('.lastra');
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      l.style.transform = `perspective(1300px) rotateY(${x * 9}deg) rotateX(${y * -9}deg) scale(1.015)`;
    });
    c.addEventListener('pointerleave', () => (l.style.transform = ''));
  }
  for (const t of document.querySelectorAll('.tasto')) {
    t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.translate = `${(e.clientX - r.left - r.width / 2) * .2}px ${(e.clientY - r.top - r.height / 2) * .35}px`; });
    t.addEventListener('pointerleave', () => (t.style.translate = ''));
  }
}

/* la finestra da provare: la scheda scelta colora la barra di Nova, e tutto il sito */
const finta = document.querySelector('.prova-nova');
if (finta) {
  const carta = finta.closest('.funzione'), tasti = [...finta.querySelectorAll('.pn-schede button')], pagine = finta.querySelectorAll('.pg');
  const punto = schede[parti.indexOf(carta)];
  let scelta = 0, giro;
  const apri = i => {
    scelta = i;
    const c = tasti[i].dataset.c;
    tasti.forEach((t, n) => t.setAttribute('aria-pressed', n === i));
    pagine.forEach((p, n) => (p.hidden = n !== i));
    finta.querySelector('.pn-url').textContent = tasti[i].dataset.u;
    finta.style.setProperty('--s', c);
    finta.style.setProperty('--l', tasti[i].dataset.l);
    carta.style.setProperty('--c', c); carta.dataset.tinta = c; punto.style.setProperty('--c', c);
    if (punto.classList.contains('attiva')) document.documentElement.style.setProperty('--tinta', c);
  };
  tasti.forEach((t, i) => (t.onclick = () => { clearInterval(giro); giro = null; finta.dataset.mia = 1; apri(i); }));
  // finché non clicchi, le schede si alternano da sole per far vedere l'effetto
  if (!fermo) new IntersectionObserver(([v]) => {
    clearInterval(giro);
    if (v.isIntersecting && !finta.dataset.mia) giro = setInterval(() => apri((scelta + 1) % tasti.length), 2200);
  }, { threshold: .6 }).observe(finta);
}
;
// Effetti: riflesso sulle finestre, costellazione. Ogni blocco si toglie da solo.
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (calmo) return;

  // 2. un riflesso attraversa la finestra ogni volta che entra in scena
  const luce = new IntersectionObserver(v => { for (const e of v) e.target.classList.toggle('riflesso', e.isIntersecting); }, { threshold: .6 });
  for (const l of document.querySelectorAll('.lastra')) luce.observe(l);

  // 3. le stelle vicine al mouse si uniscono
  for (const cielo of document.querySelectorAll('.cielo, .scarica')) {
    const stelle = cielo.querySelector('.stelle'), tela = document.createElement('canvas');
    stelle.append(tela);
    const x = tela.getContext('2d');
    const pulisci = () => x.clearRect(0, 0, tela.width, tela.height);
    cielo.addEventListener('pointermove', e => {
      if (tela.width !== stelle.clientWidth || tela.height !== stelle.clientHeight) { tela.width = stelle.clientWidth; tela.height = stelle.clientHeight; }
      pulisci();
      const r = stelle.getBoundingClientRect(), m = [e.clientX - r.left, e.clientY - r.top];
      const vicine = [...stelle.querySelectorAll(':scope > i')].map(s => [s.offsetLeft, s.offsetTop]).filter(s => Math.hypot(s[0] - m[0], s[1] - m[1]) < 180).sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1])).slice(0, 4);
      const tratto = (a, b, forza) => { x.strokeStyle = `rgba(190,180,255,${forza})`; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); };
      vicine.forEach((a, i) => {
        tratto(a, m, .5 * (1 - Math.hypot(a[0] - m[0], a[1] - m[1]) / 180));
        const b = vicine[i + 1]; if (b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 160) tratto(a, b, .25);
        x.fillStyle = '#fff'; x.beginPath(); x.arc(a[0], a[1], 2, 0, 7); x.fill();
      });
    }, { passive: true });
    cielo.addEventListener('pointerleave', pulisci);
  }
})();

// Effetti: accensione, nastro di finestre.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // accensione: buio, la stella, poi la luce scopre la pagina (un clic salta)
  if (scrollY < 40) {
    const buio = document.createElement('div'); buio.className = 'accensione'; buio.setAttribute('aria-hidden', 'true');
    buio.innerHTML = '<div></div><img src="img/logo.png" alt="">';
    document.body.append(buio);
    document.documentElement.classList.add('accendendo');
    const via = () => buio.remove();
    buio.onclick = via; setTimeout(via, 1900);
  }

  // nastro di finestre in prospettiva, prima del finale
  const foto = ['schede-chiaro', 'divisa-chiaro', 'home-blocchi', 'comandi-chiaro', 'lettura-chiaro'];
  const fila = document.createElement('div'); fila.className = 'sfilata'; fila.setAttribute('aria-hidden', 'true');
  fila.innerHTML = '<div>' + [...foto, ...foto].map(f => `<img src="img/${EN ? 'en/' : ''}${f}.jpg?v=3" alt="">`).join('') + '</div>';
  document.querySelector('.scarica').before(fila);
})();
