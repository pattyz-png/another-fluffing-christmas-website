/* Theodyssey: rendering. All content comes from the data/ files; text is escaped before use in markup. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NOW = new Date().getFullYear();

const FAM = {
  early:{n:"Early Christianity"}, east:{n:"Eastern churches"}, cath:{n:"Catholic and medieval Western"},
  prot:{n:"Lutheran and Reformed"}, rad:{n:"Anabaptist, Baptist and Quaker"}, angl:{n:"Anglican and Methodist"},
  evan:{n:"Evangelical and Pentecostal"}, rest:{n:"Restorationist and other movements"}
};
const FAMS = Object.keys(FAM);
const fc = f => `var(--${f})`;

/* ---------- icons: 24×24 monoline glyphs ---------- */
const P = d => `<path d="${d}"/>`, C = (x,y,r,f) => `<circle cx="${x}" cy="${y}" r="${r}"${f?' fill="currentColor"':''}/>`;
const orth = "M12 2v20M9 5h6M5 9.5h14M8 17.5l8-3";
const book = "M12 7c-2-1.6-5-1.8-8-1v13c3-.8 6-.6 8 1 2-1.6 5-1.8 8-1V6c-3-.8-6-.6-8 1zM12 7v13";
const flame = "M12 21c-3.6 0-6-2.6-6-6 0-3.6 2.6-5.4 3.6-9 1.8 1.6 2.6 3.4 2.6 5.2.9-.8 1.7-1.9 1.8-3.6 2.6 2.6 4 4.7 4 7.4 0 3.4-2.4 6-6 6z";
const ICONS = {
  fish:P("M2.5 12c3.5-5.5 10.5-6 15.5 0-5 6-12 5.5-15.5 0zM18 12l3.5-3.5M18 12l3.5 3.5")+C(7,11,.9,1),
  lamp:P("M3 14h11c3 0 5-1.8 6-4h-6c-1.5 0-2.5-1.5-4.5-1.5S5.5 10.5 3 14zM6 14l1 3h6l1-3M17.5 7c0-1.5.8-2.5 1.5-3.5.7 1 1.5 2 1.5 3.5a1.5 1.5 0 0 1-3 0z"),
  scroll:P("M7 4h11a2 2 0 0 1 0 4h-2v10a2 2 0 0 1-2 2H5a2 2 0 0 1 0-4h2zM7 16V4a2 2 0 0 0-2 2v2h2M10 9h3M10 12h3"),
  scroll2:P("M7 4h11a2 2 0 0 1 0 4h-2v10a2 2 0 0 1-2 2H5a2 2 0 0 1 0-4h2zM7 16V4"),
  chirho:P("M12 3v18M12 3h3.2a3 3 0 0 1 0 6H12M7.5 11l9 8M16.5 11l-9 8"),
  labarum:C(12,12,9.5)+P("M12 5v14M12 5h2.4a2.3 2.3 0 0 1 0 4.6H12M8.5 11l7 6.5M15.5 11l-7 6.5"),
  monad:C(12,12,9)+C(12,12,2.4,1),
  bookslash:P(book+"M3 21L21 3"),
  spark:P("M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"),
  shield:P("M12 3l8 3v6c0 5-3.6 8-8 9-4.4-1-8-4-8-9V6z"),
  hier:C(12,6.5,3.5)+C(6,17.5,2.5)+C(18,17.5,2.5)+P("M10 9.5l-2.6 5.8M14 9.5l2.6 5.8"),
  twocircles:C(9,12,6)+C(15,12,6),
  lotuscross:P("M12 2.5v11M8 6.5h8M4 14c2.5 5 13.5 5 16 0M8 14.5c.8 3 7.2 3 8 0M12 13.5v3.5"),
  coptcross:C(12,12,3.2)+P("M12 2v6.8M12 15.2V22M2 12h6.8M15.2 12H22M10 2h4M10 22h4M2 10v4M22 10v4"),
  orthcross:P(orth), orthdot:C(12,12,10.5)+P("M12 4v16M10 6.5h4M7 10h10M9 16.5l6-2.5"),
  halfmoon:C(12,12,9)+`<path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>`,
  keys:P("M6.6 17.4L18 6M18 6h-3.2M18 6v3.2M17.4 17.4L6 6M6 6h3.2M6 6v3.2")+C(5,19,2.2)+C(19,19,2.2),
  keyscross:C(12,12,10.5)+P("M12 4v16M10 6.5h4M7 10h10M9 16.5l6-2.5"),
  mitre:P("M6 21V10.5L12 3l6 7.5V21zM6 15h12M12 8v13"),
  candle:P("M8 21h8M10 21V11h4v10M12 11V9M12 9c-1.6-1.4-1.2-3.6 0-5.5 1.2 1.9 1.6 4.1 0 5.5zM5 6l2 1M19 6l-2 1M5 11h2M17 11h2"),
  dove:P("M3 14c4 .5 6.5-1.5 8-6 1 3 4 4.5 8.5 4-2 4.5-6 7-11 6.5L6 21M15 8.5l2.5-2.5"),
  dovedown:P("M12 21c-1.5-3-1-6 0-8M12 13c-3-.5-6-3-7.5-7 3.5 0 6 1.5 7.5 4.5 1.5-3 4-4.5 7.5-4.5-1.5 4-4.5 6.5-7.5 7M12 3v2M4 9H2M22 9h-2"),
  openbook:P(book), openbook2:P(book+"M6 10h3M15 10h3M6 13h3M15 13h3"),
  chalice:P("M6.5 3h11c0 5-2.4 8-5.5 8s-5.5-3-5.5-8zM12 11v6M8 21h8M9.5 17h5"),
  chalicex:P("M6.5 3h11c0 5-2.4 8-5.5 8s-5.5-3-5.5-8zM12 11v6M8 21h8M9.5 17h5M9.5 4.5l5 4M14.5 4.5l-5 4"),
  banner:P("M7 21V3M7 4h11l-3 4 3 4H7M11 6v4M9.5 7.5h3"),
  rose:C(12,12,9.5)+P("M12 17s-4.5-3-4.5-6.2A2.2 2.2 0 0 1 12 9.6a2.2 2.2 0 0 1 4.5 1.2C16.5 14 12 17 12 17zM12 9v5.5M10.2 11h3.6"),
  heart:P("M12 20s-8-5-8-11a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z"),
  bush:P("M12 21v-4.5M8 21h8M12 16.5c-4.5 0-6.5-3.5-5-7.5 1 1.2 2 1.8 3 1.2-1-3.2.6-6 2-7.7 1.4 1.7 3 4.5 2 7.7 1 .6 2-.1 3-1.2 1.5 4-.5 7.5-5 7.5z"),
  quill:P("M20 3C12 5 7.5 11 5 21M20 3c-1 6.5-5.5 9.5-12 10.5M9 9.5c2.5.5 4.5 0 6.5-1"),
  meeting:P("M4 21V11l8-6 8 6v10zM12 5V2M10.5 3.2h3M10 21v-5h4v5"),
  compass:C(12,12,5.5)+P("M12 1.5l1.8 8.7 8.7 1.8-8.7 1.8L12 22.5l-1.8-8.7L1.5 12l8.7-1.8z"),
  pitcher:P("M7 5h8v4c0 6-1.8 9-4 9s-4-3-4-9zM15 7h2.5a2.2 2.2 0 0 1 0 4.4H15M7 5l-1.5-2M19 15c0 1.5-.7 3-1.5 4M20 18v3"),
  wheat:P("M12 21V5M12 8.5c-2.2-.5-3.4-2.5-3.4-5 2.2.4 3.4 2.4 3.4 5zM12 8.5c2.2-.5 3.4-2.5 3.4-5-2.2.4-3.4 2.4-3.4 5zM12 13.5c-2.2-.5-3.4-2.5-3.4-5 2.2.4 3.4 2.4 3.4 5zM12 13.5c2.2-.5 3.4-2.5 3.4-5-2.2.4-3.4 2.4-3.4 5zM12 18.5c-2.2-.5-3.4-2.5-3.4-5 2.2.4 3.4 2.4 3.4 5zM12 18.5c2.2-.5 3.4-2.5 3.4-5-2.2.4-3.4 2.4-3.4 5z"),
  wheel:C(12,12,9)+C(12,12,2)+P("M12 3v7M12 14v7M3 12h7M14 12h7M5.6 5.6l5 5M13.4 13.4l5 5M18.4 5.6l-5 5M10.6 13.4l-5 5"),
  basin:P("M3 11h18c0 4.5-4 7.5-9 7.5S3 15.5 3 11zM9 18.5V21h6v-2.5M7 4c1 1.5 1 3 0 4.5M12 3c1 1.5 1 3 0 4.5M17 4c1 1.5 1 3 0 4.5"),
  drop:P("M12 2.5c4.2 5 6.3 8.4 6.3 11.5a6.3 6.3 0 0 1-12.6 0c0-3.1 2.1-6.5 6.3-11.5zM9 14.5a3 3 0 0 0 3 3"),
  circle:[0,1,2,3,4,5,6,7].map(k=>C((12+8*Math.cos(k*Math.PI/4)).toFixed(2),(12+8*Math.sin(k*Math.PI/4)).toFixed(2),1.8)).join(''),
  onecircle:C(12,12,8.5)+P("M12 7.5v9"),
  flamechalice:P("M5.5 13h13c0 4-2.9 6.5-6.5 6.5S5.5 17 5.5 13zM12 19.5V22M9 22h6M12 11.5c-2.8-1.6-2.4-4.6 0-8.5 2.4 3.9 2.8 6.9 0 8.5z")+C(12,12,10.5),
  sunrise:P("M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 6v3.5M4.5 10.5l2.3 2.3M19.5 10.5l-2.3 2.3M7 21h10"),
  crossflame:P("M9 3v18M4.5 8h9M16.5 20c-2.4 0-4-1.7-4-4 0-2.4 1.8-3.6 2.4-6 1.2 1 1.7 2.2 1.7 3.4.6-.5 1.1-1.2 1.2-2.4 1.7 1.7 2.7 3.1 2.7 4.9 0 2.3-1.6 4.1-4 4.1z"),
  crest:P("M12 3l8 3v6c0 5-3.6 8-8 9-4.4-1-8-4-8-9V6zM12 8l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z"),
  ascent:P("M3 20h4.5v-4.5H12V11h4.5V6.5H21M18 3.5l3 3-3 3"),
  bookcross:P("M12 2v5.5M9.5 3.8h5M12 10c-2-1.4-5-1.6-8-.8v10.6c3-.7 6-.5 8 .9 2-1.4 5-1.6 8-.9V9.2c-3-.8-6-.6-8 .8zM12 10v10.7"),
  pillar:P("M4 21h16M5.5 18h13M7 18V9M12 18V9M17 18V9M4 9h16L12 3z"),
  loaf:P("M3.5 16c0-5.5 3.8-9 8.5-9s8.5 3.5 8.5 9v2.5h-17zM8.5 10.5l-1 3M12 9.5v3.5M15.5 10.5l1 3"),
  flame:P(flame), flamecircle:C(12,12,10.5)+P("M12 18.5c-2.6 0-4.3-1.9-4.3-4.3 0-2.6 1.9-3.9 2.6-6.5 1.3 1.2 1.9 2.5 1.9 3.8.6-.6 1.2-1.4 1.3-2.6 1.9 1.9 2.9 3.4 2.9 5.3 0 2.4-1.8 4.3-4.4 4.3z"),
  onedot:C(12,12,9)+C(12,12,3.2,1),
  rays:C(12,12,3.2)+P("M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M18.7 5.3l-2.8 2.8M8.1 15.9l-2.8 2.8"),
  staff:P("M10 21.5V7.5M10 7.5a3.5 3.5 0 1 1 3.5 3.5M6.5 21.5h7M10 13.5h3"),
  road:P("M8.5 21l3-18M15.5 21l-3-18M12 18v2.5M12 12.5v2.5M12 7.5v2"),
  hourglass:P("M6 3h12M6 21h12M7 3c0 5.5 10 5 10 9s-10 3.5-10 9M17 3c0 5.5-10 5-10 9s10 3.5 10 9M9.5 18.5h5"),
  bookflame:P("M12 11c-2-1.4-5-1.6-8-.8v9.6c3-.7 6-.5 8 .9 2-1.4 5-1.6 8-.9v-9.6c-3-.8-6-.6-8 .8zM12 11v9.7M12 8.5c-1.7-1-1.5-3 0-5.5 1.5 2.5 1.7 4.5 0 5.5z"),
  tower:P("M8.5 21l1.5-12h4l1.5 12M7.5 9h9M9 9V5.5h6V9M12 5.5V2.5M6 21h12M10.5 14h3"),
  plates:P("M5 5h14v14H5zM5 9h14M5 13h14M5 17h14M8 3v4M16 3v4"),
  beehive:P("M7.5 21c-4-4.5-3-15 4.5-15s8.5 10.5 4.5 15zM5 10.5h14M4.6 14.5h14.8M5.8 18h12.4M12 3v3M10 21v-3h4v3"),
  lamb:P("M4.5 13.5a4 4 0 0 1 4-4h5.5a4 4 0 0 1 0 8H8.5a4 4 0 0 1-4-4zM17.5 10.5c1.8 0 3-1 3-2.5S19 5.5 17.5 6M8 17.5V21M14 17.5V21"),
  crosscrown:P("M12 2.5v11M8.5 6h7M4.5 21l1.2-6 3.3 2.4L12 13l3 4.4 3.3-2.4 1.2 6z")
};
const icon = (name, fam) => `<span class="ic" style="background:${fc(fam)}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.chirho}</svg></span>`;

/* ---------- data indexes ---------- */
const T = TRAD; const byId = Object.fromEntries(T.map(t => [t.id, t]));
const kids = {}; T.forEach(t => { if (t.p) (kids[t.p] = kids[t.p] || []).push(t); });
const peopleById = Object.fromEntries(PEOPLE.map(p => [p[0], p]));
const yr = y => y < 0 ? `${-y} BCE` : (y < 300 ? `${y} CE` : `${y}`);
const tlink = id => byId[id] ? `<a class="chip" href="#${id}"><i style="background:${fc(byId[id].f)}"></i>${esc(byId[id].n)}</a>` : '';
$('#nTrad').textContent = T.length;

/* order: depth-first from roots, children by start date */
const order = [];
const size = t => 1 + (kids[t.id] || []).reduce((n,c) => n + size(c), 0);
(function walk(list, root){ list.sort((a,b)=> root ? a.s-b.s : size(a)-size(b) || a.s-b.s).forEach(t => { order.push(t); if (kids[t.id]) walk(kids[t.id]); }); })(T.filter(t => !t.p || !byId[t.p]), true);

/* piecewise time scale shared by the tree, map slider and currents */
const mkScale = br => {
  const f = y => { y = Math.max(br[0][0], Math.min(br[br.length-1][0], y));
    for (let i = 1; i < br.length; i++) if (y <= br[i][0]) { const [a,pa] = br[i-1], [b,pb] = br[i]; return pa + (pb-pa)*(y-a)/(b-a); } return 1; };
  f.inv = p => { for (let i = 1; i < br.length; i++) if (p <= br[i][1]) { const [a,pa] = br[i-1], [b,pb] = br[i]; return a + (b-a)*(p-pa)/(pb-pa); } return br[br.length-1][0]; };
  return f; };
const SC = mkScale([[20,0],[1000,.26],[1500,.43],[1800,.66],[NOW,1]]);
const ERAS = [[20,100,"Apostolic"],[100,451,"Patristic"],[451,1054,"Early medieval"],[1054,1517,"Later medieval"],[1517,1700,"Reformation"],[1700,1900,"Modern"],[1900,NOW,"20th–21st c."]];
const eraOf = y => (ERAS.find(e => y >= e[0] && y < e[1]) || ERAS[ERAS.length-1])[2];

/* ---------- tooltip ---------- */
const tip = $('#tip');
const showTip = (e, html) => { tip.innerHTML = html; tip.style.opacity = 1; const r = tip.getBoundingClientRect();
  let x = e.clientX + 14, y = e.clientY + 14; if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14; if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
  tip.style.left = x + 'px'; tip.style.top = y + 'px'; };
const hideTip = () => { tip.style.opacity = 0; };

/* ---------- family legend (filters the tree) ---------- */
const famOn = new Set(FAMS);
$('#famLegend').innerHTML = FAMS.map(f => `<button class="fam" aria-pressed="true" data-f="${f}"><i style="background:${fc(f)}"></i>${esc(FAM[f].n)}</button>`).join('');
$('#famLegend').addEventListener('click', e => { const b = e.target.closest('.fam'); if (!b) return;
  const f = b.dataset.f; famOn.has(f) ? famOn.delete(f) : famOn.add(f); if (!famOn.size) FAMS.forEach(x => famOn.add(x));
  document.querySelectorAll('#famLegend .fam').forEach(x => x.setAttribute('aria-pressed', famOn.has(x.dataset.f))); drawTree(); });

/* ---------- family tree ---------- */
const svg = $('#treeSvg'); let hilite = null;
function drawTree(){
  const W = Math.max(svg.clientWidth || 1000, 1000), RH = 25, TOP = 58, L = 10, R = 14;
  const x = y => L + SC(y) * (W - L - R);
  const row = {}; order.forEach((t,i) => row[t.id] = TOP + 14 + i * RH);
  const H = TOP + order.length * RH + 24;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
  let s = '';
  ERAS.forEach((e,i) => { s += `<rect x="${x(e[0])}" y="0" width="${x(e[1])-x(e[0])}" height="${H}" fill="${i%2?'var(--soft)':'transparent'}"/>`;
    s += i ? `<text class="era" x="${(x(e[0])+x(e[1]))/2}" y="18" text-anchor="middle">${esc(e[2])}</text>` : `<text class="era" x="${L}" y="18">${esc(e[2])}</text>`; });
  [100,300,500,700,900,1054,1200,1400,1517,1600,1700,1800,1850,1900,1950,2000].forEach(y => {
    s += `<line x1="${x(y)}" x2="${x(y)}" y1="40" y2="${H}" stroke="var(--line)" stroke-width="1"/><text class="tick" x="${x(y)}" y="36" text-anchor="middle">${y}</text>`; });
  const on = t => famOn.has(t.f) && (!hilite || hilite === t.id);
  // connectors
  order.forEach(t => { if (!t.p || !byId[t.p]) return; const px = x(t.s), y1 = row[t.p], y2 = row[t.id];
    s += `<path d="M${px} ${y1} V${y2 - 6} Q${px} ${y2} ${px + 6} ${y2}" fill="none" stroke="${fc(t.f)}" stroke-width="1.6" class="${on(t)?'':'dim'}"/>`; });
  if ($('#showLinks').checked) LINKS.forEach(([a,b]) => { const A = byId[a], B = byId[b]; if (!A || !B) return;
    const xx = x(Math.max(B.s, A.s)), y1 = row[a], y2 = row[b];
    s += `<path d="M${xx} ${y1} C${xx + 40} ${y1}, ${xx + 40} ${y2}, ${x(B.s) + 4} ${y2}" fill="none" stroke="var(--ink)" stroke-dasharray="4 4" stroke-width="1.3" opacity=".6"/>`; });
  // bars and labels
  order.forEach(t => { const x1 = x(t.s), x2 = x(t.e ?? NOW), y = row[t.id], cls = on(t) ? '' : 'dim';
    const lw = t.n.length * 7.2, anchorEnd = x1 + lw > W - 6;
    s += `<g class="node ${cls}" data-id="${t.id}" tabindex="0" role="link" aria-label="${esc(t.n)}, ${esc(t.d)}">`;
    s += `<rect x="${Math.min(x1, anchorEnd ? W - lw - 8 : x1) - 4}" y="${y - 19}" width="${Math.max(x2 - x1, lw) + 12}" height="${RH}" fill="transparent"/>`;
    s += `<line x1="${x1}" x2="${Math.max(x2, x1 + 3)}" y1="${y}" y2="${y}" stroke="${fc(t.f)}" stroke-width="6" stroke-linecap="round"/>`;
    if (t.e == null) s += `<path d="M${x2 - 1} ${y - 6} l7 6 -7 6" fill="none" stroke="${fc(t.f)}" stroke-width="2"/>`;
    s += anchorEnd ? `<text x="${W - 8}" y="${y - 7}" text-anchor="end">${esc(t.n)}</text>` : `<text x="${x1 + 2}" y="${y - 7}">${esc(t.n)}</text>`;
    s += `</g>`; });
  svg.innerHTML = s;
}
svg.addEventListener('click', e => { const g = e.target.closest('.node'); if (g) go(g.dataset.id); });
svg.addEventListener('keydown', e => { const g = e.target.closest('.node'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(g.dataset.id); } });
svg.addEventListener('mousemove', e => { const g = e.target.closest('.node'); if (!g) return hideTip(); const t = byId[g.dataset.id];
  showTip(e, `<b>${esc(t.n)}</b>${esc(t.d)}<br>${esc(t.sh)}`); });
svg.addEventListener('mouseleave', hideTip);
$('#showLinks').addEventListener('change', drawTree);
$('#tradNames').innerHTML = T.map(t => `<option value="${esc(t.n)}">`).join('');
$('#treeFind').addEventListener('input', e => { const v = e.target.value.trim().toLowerCase();
  const t = v && T.find(t => t.n.toLowerCase() === v) || (v.length > 2 && T.find(t => t.n.toLowerCase().includes(v) || (t.aka||'').toLowerCase().includes(v)));
  hilite = t ? t.id : null; drawTree();
  if (t) { const g = svg.querySelector(`[data-id="${t.id}"]`); const box = $('.treebox'); const r = g.getBBox();
    box.scrollTo({left: Math.max(0, r.x - 40), behavior: 'smooth'}); } });
const roTree = new ResizeObserver(() => drawTree()); roTree.observe(svg);

function go(id){ const el = document.getElementById(id); if (!el) return; history.replaceState(null, '', '#' + id); el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }

/* ---------- traditions index and profiles ---------- */
const byFam = f => order.filter(t => t.f === f);
$('#tradIndex').innerHTML = FAMS.map(f => `<div class="famhead"><i style="background:${fc(f)}"></i>${esc(FAM[f].n)}</div><div class="tgrid">${
  byFam(f).map(t => `<a class="tcard" href="#${t.id}">${icon(t.i, t.f)}<div><b>${esc(t.n)}</b><span>${esc(t.d)}</span></div></a>`).join('')}</div>`).join('');

const infIn = id => LINKS.filter(l => l[1] === id), infOut = id => LINKS.filter(l => l[0] === id);
$('#profiles').innerHTML = FAMS.flatMap(byFam).map(t => {
  const ch = (kids[t.id] || []).slice().sort((a,b) => a.s - b.s);
  const facts = [
    ['Adherents', esc(t.ad)],
    t.p && byId[t.p] ? ['Emerged from', tlink(t.p)] : ['Emerged from', 'No single parent church; see overview'],
    ch.length ? ['Gave rise to', `<span class="chips">${ch.map(c => tlink(c.id)).join('')}</span>`] : null,
    infIn(t.id).length ? ['Also influenced by', `<span class="chips">${infIn(t.id).map(l => tlink(l[0])).join('')}</span>`] : null,
    infOut(t.id).length ? ['Influenced', `<span class="chips">${infOut(t.id).map(l => tlink(l[1])).join('')}</span>`] : null,
    t.src ? ['Further reading', esc(t.src)] : null
  ].filter(Boolean);
  const figs = (t.fig || []).map(id => peopleById[id]).filter(Boolean);
  return `<article class="prof" id="${t.id}" style="--fc:${fc(t.f)}">
   <header>${icon(t.i, t.f)}<div><h3>${esc(t.n)}</h3><div class="meta">${esc(t.d)} · ${esc(FAM[t.f].n)}</div></div></header>
   ${t.aka ? `<div class="aka">Also: ${esc(t.aka)}</div>` : ''}
   <p class="sh">${esc(t.sh)}</p>
   <div class="pgrid">
    <div>
     <h4>Overview</h4><p>${esc(t.ov)}</p>
     <h4>Beliefs and teaching</h4>
     <dl class="bel">${t.b.map(([k,v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
     ${t.pr ? `<h4>Worship and practice</h4><p>${esc(t.pr)}</p>` : ''}
    </div>
    <div>
     <h4>Key facts</h4>
     <div class="facts">${facts.map(([k,v]) => `<div><b>${esc(k)}</b>${v}</div>`).join('')}</div>
     <h4>Timeline</h4>
     <ol class="hist">${t.h.map(([y,v]) => `<li><b>${esc(y)}</b>${esc(v)}</li>`).join('')}</ol>
     ${figs.length ? `<h4>Key figures</h4><div class="chips">${figs.map(p => `<a class="chip" href="#figures" data-fig="${p[0]}">${esc(p[1])}</a>`).join('')}</div>` : ''}
    </div>
   </div>
   <p class="top" style="margin-top:14px"><a href="#tree">Back to the tree</a> · <a href="#traditions">All traditions</a></p>
  </article>`; }).join('');
document.addEventListener('click', e => { const a = e.target.closest('[data-fig]'); if (!a) return; e.preventDefault();
  $('#figFind').value = peopleById[a.dataset.fig][1]; era = 'all'; renderFigs(); go('figures'); });

/* ---------- map ---------- */
const msvg = $('#mapSvg');
const land = topojson.feature(LAND, LAND.objects.land);
const VIEWS = {auto:["Follow the year",null], world:["World",null], west:["Europe & Near East",[[-12,25],[52,62]]], med:["Mediterranean",[[-8,28],[44,48]]], am:["Americas",[[-130,-45],[-30,60]]], af:["Africa",[[-20,-36],[52,30]]], as:["Asia & Pacific",[[40,-40],[180,62]]]};
let view = 'auto', mapP = 0, playing = false, mapT = '';
$('#mapView').innerHTML = Object.entries(VIEWS).map(([k,v]) => `<button class="btn" data-v="${k}" aria-pressed="${k===view}">${esc(v[0])}</button>`).join('');
$('#mapView').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; view = b.dataset.v;
  document.querySelectorAll('#mapView .btn').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === view)); drawMap(); });
const sel = $('#mapTrad');
sel.innerHTML += FAMS.map(f => `<optgroup label="${esc(FAM[f].n)}">${byFam(f).filter(t => MAP.some(m => m[0] === t.id)).map(t => `<option value="${t.id}">${esc(t.n)}</option>`).join('')}</optgroup>`).join('');
sel.addEventListener('change', () => { mapT = sel.value; if (mapT) { const t = byId[mapT]; if (SC(mapYear()) < SC(t.s)) setP(SC(t.s)); } drawMap(); });
$('#ghosts').addEventListener('change', drawMap);
// offsets so points sharing a place stay visible
const offs = {}; { const g = {}; MAP.forEach((m,i) => { const k = m[1].toFixed(1) + ',' + m[2].toFixed(1); (g[k] = g[k] || []).push(i); });
  Object.values(g).forEach(list => list.forEach((i,k) => { offs[i] = list.length < 2 ? [0,0] : [7*Math.cos(k*2*Math.PI/list.length), 7*Math.sin(k*2*Math.PI/list.length)]; })); }
const mapYear = () => Math.round(SC.inv(mapP));
const live = (m, y) => { const t = byId[m[0]]; return t && y >= Math.max(m[3], t.s) && y < Math.min(m[5] ?? 1e9, t.e ?? 1e9); };
const ended = (m, y) => { const t = byId[m[0]]; return t && y >= Math.max(m[3], t.s) && !live(m, y); };
function drawMap(){
  const y0 = mapYear(), v = view === 'auto' ? (y0 < 1480 ? 'west' : 'world') : view;
  const W = msvg.clientWidth || 800, H = Math.round(W * (v === 'world' ? .5 : .62));
  const pr = d3.geoNaturalEarth1();
  const box = VIEWS[v][1];
  pr.fitExtent([[6, 6], [W - 6, H - 6]], box ? {type:"MultiPoint", coordinates:[box[0], box[1], [box[0][0], box[1][1]], [box[1][0], box[0][1]]]} : {type:"Sphere"});
  const path = d3.geoPath(pr), y = mapYear();
  msvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  let s = `<path class="grat" d="${path(d3.geoGraticule10())}"/><path class="land" d="${path(land)}"/>`;
  const one = !!mapT, r = one ? 6.5 : (W < 560 ? 3.6 : 4.6);
  if ($('#ghosts').checked) MAP.forEach((m,i) => { if ((one && m[0] !== mapT) || !ended(m, y)) return; const p = pr([m[1], m[2]]); if (!p) return;
    s += `<circle class="ghost" cx="${p[0] + offs[i][0]}" cy="${p[1] + offs[i][1]}" r="${r - 1}" data-i="${i}"/>`; });
  MAP.forEach((m,i) => { if ((one && m[0] !== mapT) || !live(m, y)) return; const p = pr([m[1], m[2]]); if (!p) return; const t = byId[m[0]];
    const cx = p[0] + offs[i][0], cy = p[1] + offs[i][1], fresh = playing && y - Math.max(m[3], t.s) < Math.max(10, (SC.inv(Math.min(1, mapP + .03)) - y) * 2);
    if (fresh) s += `<circle class="ring" cx="${cx}" cy="${cy}" r="${r + 4}" stroke="${fc(t.f)}"/>`;
    s += `<circle class="pt" cx="${cx}" cy="${cy}" r="${r}" fill="${fc(t.f)}" data-i="${i}"/>`; });
  msvg.innerHTML = s;
  $('#mapYear').textContent = yr(y); $('#mapEra').textContent = eraOf(y) + (mapT ? ' · ' + byId[mapT].n : '');
  $('#mapSlider').value = Math.round(mapP * 1000);
  // side panel
  const counts = {}; MAP.forEach(m => { if (live(m, y)) counts[m[0]] = (counts[m[0]] || 0) + 1; });
  const ids = order.filter(t => counts[t.id]).map(t => t.id);
  $('#presentH').textContent = `Traditions present in ${yr(y)} (${ids.length})`;
  $('#present').innerHTML = ids.map(id => `<button class="chip" data-t="${id}" aria-pressed="${mapT===id}"><i style="background:${fc(byId[id].f)}"></i>${esc(byId[id].n)}</button>`).join('') || '<span class="muted small">None yet</span>';
  const rec = MAP.map((m,i) => [m,i]).filter(([m]) => (!one || m[0] === mapT) && live(m, y)).sort((a,b) => Math.max(b[0][3], byId[b[0][0]].s) - Math.max(a[0][3], byId[a[0][0]].s)).slice(0, 7);
  $('#recent').innerHTML = rec.map(([m]) => `<li><i style="background:${fc(byId[m[0]].f)}"></i><span>${esc(m[4])} <span class="muted">· ${esc(byId[m[0]].n)}</span></span><em>${esc(yr(Math.max(m[3], byId[m[0]].s)))}</em></li>`).join('');
}
$('#present').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; mapT = mapT === b.dataset.t ? '' : b.dataset.t; sel.value = mapT; drawMap(); });
msvg.addEventListener('mousemove', e => { const c = e.target.closest('circle[data-i]'); if (!c) return hideTip(); const m = MAP[+c.dataset.i], t = byId[m[0]];
  showTip(e, `<b>${esc(m[4])}</b>${esc(t.n)} · from ${esc(yr(Math.max(m[3], t.s)))}${m[5] ? ' to ' + esc(yr(m[5])) : (t.e ? ' to ' + esc(yr(t.e)) : '')}`); });
msvg.addEventListener('mouseleave', hideTip);
msvg.addEventListener('click', e => { const c = e.target.closest('circle[data-i]'); if (c) { mapT = MAP[+c.dataset.i][0]; sel.value = mapT; drawMap(); } });
function setP(p){ mapP = Math.max(0, Math.min(1, p)); drawMap(); }
$('#mapSlider').addEventListener('input', e => { stop(); setP(e.target.value / 1000); });
let last = 0;
function frame(ts){ if (!playing) return; const dt = last ? (ts - last) / 1000 : 0; last = ts; setP(mapP + dt / 36);
  if (mapP >= 1) return stop(); requestAnimationFrame(frame); }
function stop(){ playing = false; last = 0; $('#playIcon').setAttribute('d', 'M7 4l13 8-13 8z'); $('#play').setAttribute('aria-label', 'Play time-lapse'); }
$('#play').addEventListener('click', () => { if (playing) return stop(); if (mapP >= 1) mapP = 0; playing = true;
  $('#playIcon').setAttribute('d', 'M6 4h4v16H6zM14 4h4v16h-4z'); $('#play').setAttribute('aria-label', 'Pause time-lapse'); requestAnimationFrame(frame); });
$('#mapSlider').addEventListener('keydown', () => stop());
mapP = SC(325);
const roMap = new ResizeObserver(() => drawMap()); roMap.observe(msvg);

/* ---------- compare ---------- */
const CT = CMP_TRADS.filter(id => byId[id] && POS[id]);
const SHORT = {coe:"Church of the East",oo:"Oriental Orthodox",eo:"Eastern Orthodox",rc:"Catholic",oldcath:"Old Catholic",luth:"Lutheran",reformed:"Reformed",angl:"Anglican",menno:"Mennonite",baptist:"Baptist",quaker:"Quaker",meth:"Methodist",pent:"Pentecostal",oneness:"Oneness Pentecostal",sda:"Adventist",coc:"Churches of Christ",jw:"Jehovah’s Witnesses",lds:"Latter-day Saints",uu:"Unitarian Universalist"};
const nm = id => SHORT[id] || byId[id].n;
let doc = 0;
$('#docTabs').innerHTML = DOCS.map((d,i) => `<button class="btn" role="tab" data-d="${i}" aria-selected="${i===doc}" aria-pressed="${i===doc}">${esc(d.q)}</button>`).join('');
$('#docTabs').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; doc = +b.dataset.d;
  document.querySelectorAll('#docTabs .btn').forEach(x => { const on = +x.dataset.d === doc; x.setAttribute('aria-pressed', on); x.setAttribute('aria-selected', on); }); renderDoc(); });
function renderDoc(){ const d = DOCS[doc];
  $('#cmpGroups').innerHTML = Object.entries(d.o).map(([code, label]) => { const who = CT.filter(id => POS[id][doc] === code); if (!who.length) return '';
    return `<div class="posrow"><div><div class="lab">${esc(label)}</div><div class="cnt">${who.length} of ${CT.length} traditions</div><div class="bar" style="width:${who.length / CT.length * 100}%"></div></div>
     <div class="chips">${who.map(id => { const n = POS_NOTE[id + '.' + d.id]; return `<a class="chip" href="#${id}" ${n ? `title="${esc(n)}"` : ''}><i style="background:${fc(byId[id].f)}"></i>${esc(nm(id))}${n ? ' *' : ''}</a>`; }).join('')}</div></div>`; }).join('')
   + (CT.some(id => POS_NOTE[id + '.' + d.id]) ? `<p class="small muted" style="margin-top:10px">${CT.filter(id => POS_NOTE[id + '.' + d.id]).map(id => `* ${esc(nm(id))}: ${esc(POS_NOTE[id + '.' + d.id])}`).join('<br>')}</p>` : ''); }
const sim = (a,b) => POS[a].reduce((n,c,i) => n + (c === POS[b][i] ? 1 : 0), 0);
{ const n = CT.length; let h = `<div></div>` + CT.map(id => `<div class="cl">${esc(nm(id))}</div>`).join('');
  CT.forEach(a => { h += `<div class="rl">${esc(nm(a))}</div>` + CT.map(b => { const v = sim(a,b);
    return `<div class="hc" data-a="${a}" data-b="${b}" style="background:${a===b ? 'var(--ink)' : `color-mix(in oklab, var(--seq) ${Math.round(6 + 94 * v / DOCS.length)}%, var(--card))`}"></div>`; }).join(''); });
  const heat = $('#heat'); heat.style.gridTemplateColumns = `auto repeat(${n}, 24px)`; heat.innerHTML = h;
  heat.addEventListener('mousemove', e => { const c = e.target.closest('.hc'); if (!c) return hideTip(); const {a,b} = c.dataset;
    showTip(e, a === b ? `<b>${esc(nm(a))}</b>` : `<b>${esc(nm(a))} and ${esc(nm(b))}</b>${sim(a,b)} of ${DOCS.length} positions in common`); });
  heat.addEventListener('mouseleave', hideTip);
  heat.addEventListener('click', e => { const c = e.target.closest('.hc'); if (!c || c.dataset.a === c.dataset.b) return; $('#pairA').value = c.dataset.a; $('#pairB').value = c.dataset.b; renderPair(); }); }
const opts = CT.map(id => `<option value="${id}">${esc(nm(id))}</option>`).join('');
$('#pairA').innerHTML = opts; $('#pairB').innerHTML = opts; $('#pairA').value = 'luth'; $('#pairB').value = 'rc';
function renderPair(){ const a = $('#pairA').value, b = $('#pairB').value, v = sim(a,b);
  const near = CT.filter(x => x !== a).map(x => [x, sim(a,x)]).sort((p,q) => q[1] - p[1]).slice(0,3);
  $('#pairN').textContent = v; $('#pairTxt').textContent = `of ${DOCS.length} coded positions shared by ${nm(a)} and ${nm(b)}. Closest to ${nm(a)} by this measure: ${near.map(([x,n]) => `${nm(x)} (${n})`).join(', ')}.`;
  $('#pairHA').textContent = nm(a); $('#pairHB').textContent = nm(b);
  $('#pairTable tbody').innerHTML = DOCS.map((d,i) => { const ca = POS[a][i], cb = POS[b][i], same = ca === cb;
    return `<tr><td>${esc(d.q)} ${same ? '<span class="tag s">Same</span>' : '<span class="tag">Differs</span>'}</td><td class="${same?'same':''}">${esc(d.o[ca])}</td><td class="${same?'same':''}">${esc(d.o[cb])}</td></tr>`; }).join(''); }
$('#pairA').addEventListener('change', renderPair); $('#pairB').addEventListener('change', renderPair);
renderDoc(); renderPair();

/* ---------- figures ---------- */
const ERAF = [["all","All",-1e4,1e4],["early","To 325",-1e4,300],["late","325–700",300,700],["med","700–1500",700,1450],["ref","1450–1700",1450,1680],["mod","1680–1880",1680,1860],["c20","Since 1860",1860,1e4]];
let era = 'all';
$('#eraTabs').innerHTML = ERAF.map(e => `<button class="btn" data-e="${e[0]}" aria-pressed="${e[0]===era}">${esc(e[1])}</button>`).join('');
$('#eraTabs').addEventListener('click', e => { const b = e.target.closest('[data-e]'); if (!b) return; era = b.dataset.e; renderFigs(); });
$('#figFind').addEventListener('input', renderFigs);
const PS = PEOPLE.slice().sort((a,b) => a[4] - b[4]);
function renderFigs(){ const [, , lo, hi] = ERAF.find(e => e[0] === era), q = $('#figFind').value.trim().toLowerCase();
  document.querySelectorAll('#eraTabs .btn').forEach(x => x.setAttribute('aria-pressed', x.dataset.e === era));
  const list = PS.filter(p => p[4] >= lo && p[4] < hi && (!q || (p[1] + ' ' + p[5] + ' ' + (byId[p[3]]?.n || '')).toLowerCase().includes(q)));
  $('#figCount').textContent = `${list.length} of ${PEOPLE.length} figures`;
  $('#figList').innerHTML = list.map(p => `<div class="fcard"><h4>${esc(p[1])}</h4><div class="yrs">${esc(p[2])}</div>${tlink(p[3])}<p>${esc(p[5])}</p></div>`).join(''); }
renderFigs();

/* ---------- influences ---------- */
const CS = mkScale([[-300,0],[0,.1],[1000,.36],[1500,.52],[1800,.72],[NOW,1]]);
$('#curAxis').innerHTML = [-300,0,500,1000,1500,1800,1900,NOW].map(y => `<span>${y < 0 ? -y + ' BCE' : y}</span>`).join('');
$('#curAxis').style.position = 'relative';
{ const ax = [-300,0,500,1000,1500,1800,1900,NOW]; $('#curAxis').style.display = 'block'; $('#curAxis').style.height = '20px';
  $('#curAxis').innerHTML = ax.map(y => `<span style="position:absolute;left:${CS(y)*100}%;transform:translateX(${y===NOW?'-100%':y===-300?'0':'-50%'})">${y < 0 ? -y + ' BCE' : y}</span>`).join(''); }
$('#currents').innerHTML = CURRENTS.slice().sort((a,b) => a.s - b.s).map(c => `<div class="cur"><div><b>${esc(c.n)}</b><div class="small muted">${esc(yr(c.s))} – ${c.e >= NOW ? 'present' : esc(yr(c.e))}</div></div>
  <div><div class="track" aria-hidden="true"><b style="left:${CS(c.s)*100}%;width:${Math.max(1,(CS(c.e)-CS(c.s))*100)}%"></b></div><p>${esc(c.d)}</p><div class="chips">${c.t.map(tlink).join('')}</div></div></div>`).join('');
$('#linkList').innerHTML = LINKS.map(([a,b,n]) => `<li><b>${esc(byId[a].n)} → ${esc(byId[b].n)}</b><br><span class="muted">${esc(n)}</span></li>`).join('');

/* ---------- export of filtered lists, and hash routing ---------- */
addEventListener('claude:export', e => {
  e.detail.setRows('#figList', PS.map(p => ({Name:p[1], Years:p[2], Tradition:byId[p[3]]?.n || '', Significance:p[5]})));
  e.detail.setRows('#cmpGroups', CT.map(id => Object.fromEntries([['Tradition', nm(id)], ...DOCS.map((d,i) => [d.q, d.o[POS[id][i]]])])));
});
const route = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id && document.getElementById(id)) document.getElementById(id).scrollIntoView(); };
addEventListener('hashchange', route); if (location.hash) setTimeout(route, 60);
}
