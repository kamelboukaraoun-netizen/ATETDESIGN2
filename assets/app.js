// À modifier ici : numéro WhatsApp, teintes, plans de travail et photos du salon.
const WHATSAPP = '213660215722';
const TEINTES = {
  Mat: { 'Vert profond': '#1f4a40', Graphite: '#3a3d40', Sable: '#cdbfa8', Argile: '#a65f45' },
  Brillant: { Blanc: '#f1f3f2', 'Gris perle': '#b7bfc1', Bordeaux: '#6b1c2c', Noir: '#1d2022' },
  Bois: { 'Chêne clair': '#c99a63', Noyer: '#7a4d32', 'Chêne fumé': '#54402f' },
};
const PLANS = { 'Pierre claire': '#ddd6c9', 'Marbre blanc': '#f4f4f2', 'Granit noir': '#26292a', Béton: '#92989a' };
const BASE = 'https://customer-assets-eiarnc6j.emergentagent.net/job_atet-design--8nul7qqm/artifacts/';
const SALON = [
  'effd483e7a1e585a_DSC03246.webp', '79d7aac669a797c8_DSC03224.webp', '3355bc108ec61580_DSC03212.webp',
  '06cc1d4ea33bd133_DSC03182.webp', '6f114b9f7426fbd2_DSC03495.webp', '489cb98e6e70ed68_DSC03747.webp',
];

const $ = (id) => document.getElementById(id);
const choix = { finition: 'Mat', teinte: 'Vert profond', plan: 'Pierre claire' };

/* Élévation : [x, y, largeur, hauteur, côté de la poignée] */
const facades = [
  [60, 60, 110, 270], [174, 60, 110, 110], [60, 334, 110, 156], [174, 334, 110, 156],
  [420, 60, 116, 150], [540, 60, 116, 150], [840, 60, 116, 150], [960, 60, 116, 150],
  [288, 330, 128, 160], [420, 330, 116, 160], [540, 330, 116, 160],
  [660, 330, 176, 50], [660, 384, 176, 50], [660, 438, 176, 52],
  [840, 330, 116, 160], [960, 330, 116, 160],
];
const r = (x, y, w, h, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;

function dessiner() {
  const c = TEINTES[choix.finition][choix.teinte];
  const p = PLANS[choix.plan];
  const cadre = `style="fill:color-mix(in srgb, ${c} 60%, #000)"`;
  const surface = { Mat: '', Brillant: 'url(#reflet)', Bois: 'url(#veines)' }[choix.finition];
  const titre = $('plan').querySelector('title').outerHTML;
  $('plan').innerHTML = titre + `
  <defs>
    <linearGradient id="reflet" x1="0" y1="0" x2="1" y2="1">
      <stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".3" stop-color="#fff" stop-opacity=".55"/>
      <stop offset=".44" stop-color="#fff" stop-opacity=".12"/><stop offset=".46" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".14"/>
    </linearGradient>
    <pattern id="veines" width="58" height="540" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#2a1508" stroke-opacity=".24">
        <path d="M5 0C9 130 1 260 6 540M15 0C11 170 20 330 14 540M37 0C42 120 32 300 39 540M51 0C47 200 55 380 50 540"/>
        <path stroke-width="2.5" stroke-opacity=".14" d="M25 0C31 160 20 330 27 540M45 0C41 200 49 350 44 540"/>
      </g>
    </pattern>
  </defs>
  ${r(-28, 0, 1200, 500, 'fill="#eef1ee"')}${r(-28, 500, 1200, 40, 'fill="#c9cfca"')}
  ${r(56, 56, 232, 438, cadre)}${r(284, 326, 796, 168, cadre)}
  ${r(416, 56, 244, 158, cadre)}${r(836, 56, 244, 158, cadre)}
  ${r(70, 494, 1000, 8, cadre)}
  ${r(288, 214, 792, 100, `fill="${p}" opacity=".55"`)}
  ${facades.map(([x, y, w, h]) => r(x, y, w, h, `class="front" fill="${c}"`) + (surface ? r(x, y, w, h, `fill="${surface}"`) : '')).join('')}
  ${r(174, 174, 110, 156, 'fill="#202526"')}${r(186, 206, 86, 100, 'fill="#3a4244"')}${r(186, 190, 86, 4, 'fill="#aeb6b6"')}
  ${r(284, 312, 804, 14, `class="top-slab" fill="${p}"`)}${r(284, 325, 804, 2, 'fill="#0004"')}
  <path d="M664 210h168l-22-36H686zM722 56h52v118h-52z" fill="#aab2b2"/>
  ${r(690, 308, 116, 4, 'fill="#111"')}
  <path d="M478 312v-52q0-16 16-16t16 16v8" fill="none" stroke="#59615f" stroke-width="6"/>
  <g><path d="M902 292h56q-4 20-28 20t-28-20z" fill="#b98247"/><circle cx="918" cy="286" r="9" fill="#e6c23c"/><circle cx="934" cy="284" r="10" fill="#efd050"/><circle cx="948" cy="288" r="8" fill="#e6c23c"/></g>
  ${r(330, 246, 42, 66, 'rx="4" fill="#c69560"')}`;
  const resume = `${choix.finition}, ${choix.teinte.toLowerCase()}, plan ${choix.plan.toLowerCase()}`;
  $('resume').textContent = resume;
  $('choix').textContent = resume;
}

const pastilles = (nom, liste) => Object.entries(liste).map(([n, c]) =>
  `<label><input type="radio" name="${nom}" value="${n}" ${choix[nom] === n ? 'checked' : ''}><i style="background:${c}"></i>${n}</label>`).join('');
const teintes = () => { $('c-teinte').innerHTML = pastilles('teinte', TEINTES[choix.finition]); };

$('c-finition').innerHTML = Object.keys(TEINTES).map((f) =>
  `<label><input type="radio" name="finition" value="${f}" ${f === choix.finition ? 'checked' : ''}><span>${f}</span></label>`).join('');
$('c-plan').innerHTML = pastilles('plan', PLANS);
teintes();
dessiner();

$('controls').addEventListener('change', ({ target }) => {
  choix[target.name] = target.value;
  if (target.name === 'finition') {
    choix.teinte = Object.keys(TEINTES[choix.finition])[0];
    teintes();
  }
  dessiner();
});
$('controls').addEventListener('submit', (e) => e.preventDefault());

SALON.forEach((f, i) => {
  const a = document.createElement('a');
  a.href = BASE + f;
  a.target = '_blank';
  a.rel = 'noopener';
  const img = new Image();
  img.loading = 'lazy';
  img.alt = `Stand ATET Design au salon 2026, photo ${i + 1}`;
  // Une photo indisponible est retirée ; sans aucune photo, la section disparaît.
  img.onerror = () => { a.remove(); if (!$('salon-grid').children.length) $('salon').hidden = true; };
  img.src = a.href;
  a.append(img);
  $('salon-grid').append(a);
});

// Le bouton « Haut » est masqué tant que la première image est visible.
new IntersectionObserver(([e]) => $('up').classList.toggle('off', e.isIntersecting)).observe(document.querySelector('.hero'));

document.querySelector('.menu nav').addEventListener('click', () => { document.querySelector('.menu').open = false; });

$('demande').addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const message = d.get('message').trim();
  const texte = [
    'Bonjour ATET Design, voici mon projet de cuisine.',
    `Nom : ${d.get('nom').trim()}`,
    `Ville : ${d.get('ville').trim()}`,
    `Profil : ${d.get('profil')}`,
    `Forme : ${d.get('forme')}`,
    `Façades : ${$('choix').textContent}`,
    message && `Précisions : ${message}`,
  ].filter(Boolean).join('\n');
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`;
});
