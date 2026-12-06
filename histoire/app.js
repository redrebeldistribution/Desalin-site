/* Qui est qui de l'histoire d'Haïti — moteur commun (fr / ht / en). Données : DATA.hist_A … DATA.hist_E. */
(function () {
var U = {
fr: {title:"Qui est qui : l'histoire d'Haïti", sub:"Des Taïnos à aujourd'hui : les femmes et les hommes qui ont fait Haïti, ce qu'ils ont fait et comment tout est lié.", home:"/", hist:"/histoire/",
 search:"Chercher un nom, un lieu, un mot…", all:"Toutes les périodes", people:"personnes", timeline:"Chronologie complète", back:"← Retour", born:"Né(e)", died:"Mort(e)", did:"Ce qu'il ou elle a fait", links:"Liens avec d'autres personnes", era:"Période", same:"À la même période", events:"Événements", none:"Aucun résultat.", map:"Carte des liens", srcs:"Sources", linkedFrom:"cité par",
 tags:{liberator:"Libérateurs",leader:"Dirigeants",woman:"Femmes",culture:"Culture",foreign:"Acteurs étrangers",resistance:"Résistance",intellectual:"Penseurs",religious:"Religion"}, note:"Contenu en cours de relecture. Signalez une erreur à info@redrebel.us."},
ht: {title:"Kiyès ki kiyès : istwa Ayiti", sub:"Depi Tayino yo jouk jodi a : fanm ak gason ki fè Ayiti, sa yo te fè ak kijan tout bagay konekte.", home:"/ht/", hist:"/ht/istwa/",
 search:"Chèche yon non, yon kote, yon mo…", all:"Tout peryòd yo", people:"moun", timeline:"Tout kronoloji a", back:"← Retounen", born:"Fèt", died:"Mouri", did:"Sa li te fè", links:"Lyen ak lòt moun", era:"Peryòd", same:"Nan menm peryòd la", events:"Evènman", none:"Pa gen rezilta.", map:"Kat lyen yo", srcs:"Sous", linkedFrom:"site pa",
 tags:{liberator:"Liberatè",leader:"Dirijan",woman:"Fanm",culture:"Kilti",foreign:"Etranje",resistance:"Rezistans",intellectual:"Entelektyèl",religious:"Relijyon"}, note:"Tèks la poko fin revize. Si w wè yon erè, ekri info@redrebel.us."},
en: {title:"Who's who: the history of Haiti", sub:"From the Taíno to today: the women and men who made Haiti, what they did and how it all connects.", home:"/en/", hist:"/en/history/",
 search:"Search a name, place or word…", all:"All periods", people:"people", timeline:"Full timeline", back:"← Back", born:"Born", died:"Died", did:"What they did", links:"Connections", era:"Period", same:"Same period", events:"Events", none:"No results.", map:"Connection map", srcs:"Sources", linkedFrom:"mentioned by",
 tags:{liberator:"Liberators",leader:"Leaders",woman:"Women",culture:"Culture",foreign:"Foreign actors",resistance:"Resistance",intellectual:"Thinkers",religious:"Religion"}, note:"Content under review. Report a mistake to info@redrebel.us."},
es: {title:"Quién es quién: la historia de Haití", sub:"De los taínos a hoy: las mujeres y los hombres que hicieron Haití, lo que hicieron y cómo todo está conectado.", home:"/es/", hist:"/es/historia/",
 search:"Buscar un nombre, un lugar, una palabra…", all:"Todos los períodos", people:"personas", timeline:"Cronología completa", back:"← Volver", born:"Nació", died:"Murió", did:"Lo que hizo", links:"Conexiones con otras personas", era:"Período", same:"En el mismo período", events:"Acontecimientos", none:"Sin resultados.", map:"Mapa de conexiones", srcs:"Fuentes", linkedFrom:"mencionado por",
 tags:{liberator:"Libertadores",leader:"Dirigentes",woman:"Mujeres",culture:"Cultura",foreign:"Actores extranjeros",resistance:"Resistencia",intellectual:"Pensadores",religious:"Religión"}, note:"Contenido en revisión. Informe un error a info@redrebel.us."},
pt: {title:"Quem é quem: a história do Haiti", sub:"Dos taínos até hoje: as mulheres e os homens que fizeram o Haiti, o que fizeram e como tudo se conecta.", home:"/pt/", hist:"/pt/historia/",
 search:"Buscar um nome, um lugar, uma palavra…", all:"Todos os períodos", people:"pessoas", timeline:"Cronologia completa", back:"← Voltar", born:"Nasceu", died:"Morreu", did:"O que fez", links:"Conexões com outras pessoas", era:"Período", same:"No mesmo período", events:"Acontecimentos", none:"Nenhum resultado.", map:"Mapa de conexões", srcs:"Fontes", linkedFrom:"citado por",
 tags:{liberator:"Libertadores",leader:"Líderes",woman:"Mulheres",culture:"Cultura",foreign:"Atores estrangeiros",resistance:"Resistência",intellectual:"Pensadores",religious:"Religião"}, note:"Conteúdo em revisão. Informe um erro para info@redrebel.us."}
};
var L = window.LANG || "fr", T = U[L], ERAS = [], PEOPLE = [], EVENTS = [], BY = {}, BACK = {};
["A","B","C","D","E","F","G","H","I"].forEach(function (k) { var d = (window.DATA || {})["hist_" + k]; if (!d) return;
  ERAS = ERAS.concat(d.eras || []); PEOPLE = PEOPLE.concat(d.people || []); EVENTS = EVENTS.concat(d.events || []) });
PEOPLE.forEach(function (p) { if (!BY[p.id]) BY[p.id] = p });
PEOPLE.forEach(function (p) { (p.links || []).forEach(function (l) { (BACK[l[0]] = BACK[l[0]] || []).push([p.id, l[1]]) }) });
function yr(s) { var m = String(s).match(/-?\d{3,4}/); return m ? +m[0] : 9999 }
EVENTS.sort(function (a, b) { return yr(a.y) - yr(b.y) });
var EB = {}; ERAS.forEach(function (e) { EB[e.id] = e });
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;") }
function strip(s) { return String(s).replace(/<[^>]+>/g, " ") }
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") }
var V, state = { era: "", tag: "", q: "" };

function shell() {
  document.body.insertAdjacentHTML("afterbegin",
    '<header class="hd"><div class="wrap">' + SITE.bar("history", L) + '<h1>' + T.title + '</h1><p>' + T.sub + '</p></div></header><nav class="eras"><div class="wrap" id="eras"></div></nav><main><div class="wrap" id="v"></div></main><footer>' + T.note + '</footer>');
  V = document.getElementById("v");
  var w = document.getElementById("eras");
  w.appendChild(chip(T.all, "", function () { location.hash = "" }));
  ERAS.forEach(function (e) { w.appendChild(chip(e.name + ' <small>' + esc(e.years) + '</small>', e.id, function () { location.hash = "e=" + e.id })) });
  w.appendChild(chip(T.timeline, "tl", function () { location.hash = "tl" }));
}
function chip(html, id, fn) { var b = document.createElement("button"); b.innerHTML = html; b.dataset.id = id; b.onclick = fn; return b }
function markEra(id) { document.querySelectorAll("#eras button").forEach(function (b) { b.className = b.dataset.id === id ? "on" : "" }) }

function card(p) {
  var a = document.createElement("a"); a.className = "pc"; a.href = "#p=" + p.id;
  a.innerHTML = "<b>" + esc(p.name) + "</b><span class=d>" + esc([p.born, p.died].filter(Boolean).join(" – ")) + "</span><small>" + esc(p.role) + "</small>"; return a;
}
function listView(eraId) {
  markEra(eraId); var e = EB[eraId];
  V.innerHTML = (e ? '<section class="era"><h2>' + esc(e.name) + ' <small>' + esc(e.years) + '</small></h2><div class="sum">' + e.summary + '</div></section>' : "") +
    '<div class="tools"><input type="search" placeholder="' + T.search + '" value="' + esc(state.q) + '"><div class="tags"></div></div><p class="count"></p><div class="grid"></div>' +
    (e ? '<h3>' + T.events + '</h3><ol class="tl" id="tl"></ol>' : "");
  var tg = V.querySelector(".tags"); tg.appendChild(chip(T.all, "", function () { state.tag = ""; fill() }));
  Object.keys(T.tags).forEach(function (k) { tg.appendChild(chip(T.tags[k], k, function () { state.tag = state.tag === k ? "" : k; fill() })) });
  var inp = V.querySelector("input"); inp.oninput = function () { state.q = inp.value; fill() };
  function fill() {
    tg.querySelectorAll("button").forEach(function (b) { b.className = b.dataset.id === state.tag ? "on" : "" });
    var q = norm(state.q.trim()), seen = {}, out = PEOPLE.filter(function (p) {
      if (seen[p.id]) return false; seen[p.id] = 1;
      if (eraId && p.era !== eraId) return false;
      if (state.tag && (p.tags || []).indexOf(state.tag) < 0) return false;
      return !q || norm([p.name, p.also, p.role, p.place, strip(p.bio)].join(" ")).indexOf(q) >= 0;
    });
    var g = V.querySelector(".grid"); g.innerHTML = ""; out.forEach(function (p) { g.appendChild(card(p)) });
    V.querySelector(".count").textContent = out.length ? out.length + " " + T.people : T.none;
  }
  fill(); if (e) events(V.querySelector("#tl"), EVENTS.filter(function (x) { return eraOf(x) === eraId }));
}
function eraOf(ev) { var ids = ev.who || []; for (var i = 0; i < ids.length; i++) if (BY[ids[i]]) return BY[ids[i]].era; return ev.era || "" }
function events(ol, list) {
  list.forEach(function (ev) { var li = document.createElement("li");
    li.innerHTML = '<span class="y">' + esc(ev.y) + "</span> " + esc(ev.t) + " " + (ev.who || []).filter(function (i) { return BY[i] }).map(function (i) { return '<a class="mini" href="#p=' + i + '">' + esc(BY[i].name) + "</a>" }).join(" ");
    ol.appendChild(li) });
}
function timeline() {
  markEra("tl"); V.innerHTML = "<h2>" + T.timeline + '</h2><ol class="tl" id="tl"></ol>';
  var ol = V.querySelector("#tl"), last = "";
  EVENTS.forEach(function (ev) { var er = eraOf(ev); if (er && er !== last && EB[er]) { last = er; var h = document.createElement("li"); h.className = "eh"; h.innerHTML = '<a href="#e=' + er + '">' + esc(EB[er].name) + " · " + esc(EB[er].years) + "</a>"; ol.appendChild(h) } events(ol, [ev]) });
}
function person(id) {
  var p = BY[id]; if (!p) return listView(""); markEra(p.era); var e = EB[p.era] || {};
  var out = (p.links || []).filter(function (l) { return BY[l[0]] }), inc = (BACK[id] || []).filter(function (l) { return BY[l[0]] && !out.some(function (o) { return o[0] === l[0] }) });
  V.innerHTML = '<article class="pp"><a class="back" href="#e=' + p.era + '">' + T.back + "</a><h2>" + esc(p.name) + "</h2>" +
    (p.also ? '<p class="also">' + esc(p.also) + "</p>" : "") + '<p class="meta">' + [p.born ? T.born + " : " + esc(p.born) + (p.place ? " · " + esc(p.place) : "") : "", p.died ? T.died + " : " + esc(p.died) : "", T.era + ' : <a href="#e=' + p.era + '">' + esc(e.name || "") + "</a>"].filter(Boolean).join(" — ") + "</p>" +
    '<p class="role">' + esc(p.role) + '</p><div class="tagrow">' + (p.tags || []).map(function (t) { return "<span>" + esc(T.tags[t] || t) + "</span>" }).join("") + "</div>" +
    '<div class="bio">' + p.bio + "</div>" + ((p.did || []).length ? "<h3>" + T.did + "</h3><ul>" + p.did.map(function (d) { return "<li>" + esc(d) + "</li>" }).join("") + "</ul>" : "") +
    ((out.length || inc.length) ? "<h3>" + T.links + '</h3><div class="links">' + out.map(function (l) { return '<a href="#p=' + l[0] + '"><b>' + esc(BY[l[0]].name) + "</b><small>" + esc(l[1]) + "</small></a>" }).join("") +
      inc.map(function (l) { return '<a class="in" href="#p=' + l[0] + '"><b>' + esc(BY[l[0]].name) + "</b><small>" + T.linkedFrom + " · " + esc(l[1]) + "</small></a>" }).join("") + "</div><h3>" + T.map + '</h3><div id="net"></div>' : "") +
    ((p.src || []).length ? "<h3>" + T.srcs + '</h3><ol class="srcs">' + p.src.map(function (x) { return "<li>" + esc(x.label) + (x.url ? ' <a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.url.replace(/^https:\/\/(www\.)?/, "").split("/")[0]) + " ↗</a>" : "") + "</li>" }).join("") + "</ol>" : "") + "<h3>" + T.events + '</h3><ol class="tl" id="tl"></ol><h3>' + T.same + '</h3><div class="grid" id="same"></div></article>';
  events(V.querySelector("#tl"), EVENTS.filter(function (ev) { return (ev.who || []).indexOf(id) >= 0 }));
  var sm = V.querySelector("#same"), seen = {}; PEOPLE.forEach(function (q) { if (q.era === p.era && q.id !== id && !seen[q.id]) { seen[q.id] = 1; sm.appendChild(card(q)) } });
  if (out.length || inc.length) net(V.querySelector("#net"), p, out.concat(inc));
  window.scrollTo(0, 0);
}
function net(box, p, ls) {
  var n = ls.length, W = 900, H = 300 + n * 16, cx = W / 2, cy = H / 2, rx = W / 2 - 170, ry = H / 2 - 50, lab = n <= 10, s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
  ls.forEach(function (l, i) { var a = 2 * Math.PI * i / n - Math.PI / 2, c = Math.cos(a), x = cx + rx * c, y = cy + ry * Math.sin(a), q = BY[l[0]],
      anc = c > 0.15 ? "start" : c < -0.15 ? "end" : "middle", tx = x + (c > 0.15 ? 12 : c < -0.15 ? -12 : 0), ty = y + (anc === "middle" ? (Math.sin(a) < 0 ? -12 : 20) : 4);
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '"/>' + (lab ? '<text class="rel" x="' + ((cx + x) / 2) + '" y="' + ((cy + y) / 2 - 4) + '">' + esc(l[1]) + "</text>" : "") +
      '<a href="#p=' + q.id + '"><title>' + esc(l[1]) + '</title><circle cx="' + x + '" cy="' + y + '" r="7"/><text style="text-anchor:' + anc + '" x="' + tx + '" y="' + ty + '">' + esc(q.name) + "</text></a>" });
  s += '<circle class="me" cx="' + cx + '" cy="' + cy + '" r="13"/><text class="me" x="' + cx + '" y="' + (cy + 34) + '">' + esc(p.name) + "</text></svg>"; box.innerHTML = s;
}
function route() { var h = decodeURIComponent(location.hash.slice(1));
  if (h.indexOf("p=") === 0) return person(h.slice(2)); if (h.indexOf("e=") === 0) return listView(h.slice(2)); if (h === "tl") return timeline(); listView("") }
shell(); window.onhashchange = route; route();
})();
