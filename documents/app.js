/* Archives : documents importants d'Haïti — moteur commun (fr / ht / en). Données : DATA.docs_K1, K2, L, F. */
(function () {
var U = {
fr: {title:"Documents d'Haïti", sub:"Constitutions, codes, actes fondateurs, traités et symboles : les textes qui ont fait Haïti, expliqués et reliés aux personnes.", home:"/", who:"/histoire/",
 search:"Chercher un document, une année, un mot…", all:"Tout", docs:"documents", back:"← Retour", by:"Par", date:"Date", status:"Statut", key:"Points clés", people:"Personnes liées", sources:"Lire le texte et les sources", none:"Aucun résultat.", nolink:"Aucun lien vérifié pour l'instant.",
 st:{"in force":"En vigueur","partly in force":"Partiellement en vigueur","repealed":"Abrogé","historical":"Historique","not yet in force":"Pas encore en vigueur"}, kind:{text:"Texte",scan:"Fac-similé",info:"Présentation"}, sorted:"Du plus ancien au plus récent", note:"Les liens mènent vers des archives externes vérifiées. Signalez une erreur à info@redrebel.us.", whoL:"Qui est qui"},
ht: {title:"Dokiman Ayiti", sub:"Konstitisyon, kòd, ak fondatè, trete ak senbòl : tèks ki fè Ayiti, eksplike epi konekte ak moun yo.", home:"/ht/", who:"/ht/istwa/",
 search:"Chèche yon dokiman, yon ane, yon mo…", all:"Tout", docs:"dokiman", back:"← Retounen", by:"Pa", date:"Dat", status:"Estati", key:"Pwen kle", people:"Moun ki konekte", sources:"Li tèks la ak sous yo", none:"Pa gen rezilta.", nolink:"Poko gen lyen ki verifye.",
 st:{"in force":"An vigè","partly in force":"An vigè an pati","repealed":"Aboli","historical":"Istorik","not yet in force":"Poko an vigè"}, kind:{text:"Tèks",scan:"Kopi orijinal",info:"Prezantasyon"}, sorted:"Depi pi ansyen jouk pi resan", note:"Lyen yo mennen nan achiv deyò ki verifye. Si w wè yon erè, ekri info@redrebel.us.", whoL:"Kiyès ki kiyès"},
en: {title:"Documents of Haiti", sub:"Constitutions, codes, founding acts, treaties and symbols: the texts that made Haiti, explained and linked to the people behind them.", home:"/en/", who:"/en/history/",
 search:"Search a document, year or word…", all:"All", docs:"documents", back:"← Back", by:"By", date:"Date", status:"Status", key:"Key points", people:"People involved", sources:"Read the text and sources", none:"No results.", nolink:"No verified link yet.",
 st:{"in force":"In force","partly in force":"Partly in force","repealed":"Repealed","historical":"Historical","not yet in force":"Not yet in force"}, kind:{text:"Text",scan:"Scan",info:"Overview"}, sorted:"Oldest to newest", note:"Links go to verified external archives. Report a mistake to info@redrebel.us.", whoL:"Who's who"},
es: {title:"Documentos de Haití", sub:"Constituciones, códigos, actas fundacionales, tratados y símbolos: los textos que hicieron Haití, explicados y vinculados a las personas.", home:"/es/", who:"/es/historia/",
 search:"Buscar un documento, un año, una palabra…", all:"Todo", docs:"documentos", back:"← Volver", by:"Por", date:"Fecha", status:"Estado", key:"Puntos clave", people:"Personas relacionadas", sources:"Leer el texto y las fuentes", none:"Sin resultados.", nolink:"Aún no hay enlace verificado.",
 st:{"in force":"Vigente","partly in force":"Parcialmente vigente","repealed":"Derogado","historical":"Histórico","not yet in force":"Aún no vigente"}, kind:{text:"Texto",scan:"Facsímil",info:"Presentación"}, sorted:"Del más antiguo al más reciente", note:"Los enlaces llevan a archivos externos verificados. Informe un error a info@redrebel.us.", whoL:"Quién es quién"},
pt: {title:"Documentos do Haiti", sub:"Constituições, códigos, atos fundadores, tratados e símbolos: os textos que fizeram o Haiti, explicados e ligados às pessoas.", home:"/pt/", who:"/pt/historia/",
 search:"Buscar um documento, um ano, uma palavra…", all:"Tudo", docs:"documentos", back:"← Voltar", by:"Por", date:"Data", status:"Situação", key:"Pontos-chave", people:"Pessoas ligadas", sources:"Ler o texto e as fontes", none:"Nenhum resultado.", nolink:"Ainda não há link verificado.",
 st:{"in force":"Em vigor","partly in force":"Parcialmente em vigor","repealed":"Revogado","historical":"Histórico","not yet in force":"Ainda não em vigor"}, kind:{text:"Texto",scan:"Fac-símile",info:"Apresentação"}, sorted:"Do mais antigo ao mais recente", note:"Os links levam a arquivos externos verificados. Informe um erro para info@redrebel.us.", whoL:"Quem é quem"}
};
var L = window.LANG || "fr", T = U[L], G = [], D = [], GB = {}, DB = {}, P = {};
["K1","K2","L","F"].forEach(function (k) { var d = (window.DATA || {})["docs_" + k]; if (!d) return;
  (d.groups || []).forEach(function (g) { if (!GB[g.id]) { GB[g.id] = g; G.push(g) } }); D = D.concat(d.docs || []) });
var ORDER = ["const","codes","founding","treaties","symbols"]; G.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id) });
D.sort(function (a, b) { return a.year - b.year }); D.forEach(function (d) { DB[d.id] = d });
["A","B","C","D","E"].forEach(function (k) { var h = (window.DATA || {})["hist_" + k]; if (h) (h.people || []).forEach(function (p) { P[p.id] = p.name }) });
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;") }
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") }
var V, st = { g: "", q: "" };
function shell() {
  document.body.insertAdjacentHTML("afterbegin", '<header class="hd"><div class="wrap">' + SITE.bar("docs", L) + '<h1>' + T.title + "</h1><p>" + T.sub + '</p></div></header><nav class="eras"><div class="wrap" id="gs"></div></nav><main><div class="wrap" id="v"></div></main><footer>' + T.note + "</footer>");
  V = document.getElementById("v"); var w = document.getElementById("gs");
  [{ id: "", name: T.all }].concat(G).forEach(function (g) { var b = document.createElement("button"); b.textContent = g.name; b.dataset.id = g.id; b.onclick = function () { location.hash = g.id ? "g=" + g.id : "" }; w.appendChild(b) });
}
function mark(id) { document.querySelectorAll("#gs button").forEach(function (b) { b.className = b.dataset.id === id ? "on" : "" }) }
function list(gid) {
  mark(gid); st.g = gid; var g = GB[gid];
  V.innerHTML = (g ? '<section class="era"><h2>' + esc(g.name) + '</h2><div class="sum">' + g.intro + "</div></section>" : "") +
    '<div class="tools"><input type="search" placeholder="' + T.search + '" value="' + esc(st.q) + '"></div><p class="count"></p><ol class="dl"></ol>';
  var inp = V.querySelector("input"); inp.oninput = function () { st.q = inp.value; fill() }; fill();
  function fill() { var q = norm(st.q.trim()), out = D.filter(function (d) { return (!gid || d.group === gid) && (!q || norm([d.title, d.date, d.by, d.summary.replace(/<[^>]+>/g, " "), (d.key || []).join(" ")].join(" ")).indexOf(q) >= 0) });
    V.querySelector(".count").textContent = out.length ? out.length + " " + T.docs + " · " + T.sorted : T.none;
    var ol = V.querySelector(".dl"); ol.innerHTML = "";
    out.forEach(function (d) { var li = document.createElement("li"); li.innerHTML = '<a href="#d=' + d.id + '"><span class="yr">' + d.year + '</span><span class="tt"><b>' + esc(d.title) + "</b><small>" + esc(d.date) + (d.by ? " · " + esc(d.by) : "") + '</small></span><span class="st s-' + d.status.replace(/ /g, "-") + '">' + esc(T.st[d.status] || d.status) + "</span></a>"; ol.appendChild(li) }) }
}
function doc(id) {
  var d = DB[id]; if (!d) return list(""); mark(d.group); window.scrollTo(0, 0);
  V.innerHTML = '<article class="pp"><a class="back" href="#g=' + d.group + '">' + T.back + "</a><h2>" + esc(d.title) + '</h2><p class="meta">' + T.date + " : " + esc(d.date) + (d.by ? " — " + T.by + " : " + esc(d.by) : "") +
    ' — <span class="st s-' + d.status.replace(/ /g, "-") + '">' + esc(T.st[d.status] || d.status) + '</span></p><div class="bio">' + d.summary + "</div>" +
    ((d.key || []).length ? "<h3>" + T.key + "</h3><ul>" + d.key.map(function (k) { return "<li>" + esc(k) + "</li>" }).join("") + "</ul>" : "") +
    "<h3>" + T.sources + "</h3>" + ((d.links || []).length ? '<div class="links">' + d.links.map(function (k) { return '<a href="' + esc(k.url) + '" target="_blank" rel="noopener"><b>' + esc(k.label) + "</b><small>" + esc(T.kind[k.kind] || "") + (k.lang ? " · " + esc(k.lang.toUpperCase()) : "") + " · " + esc(k.url.replace(/^https:\/\/(www\.)?/, "").split("/")[0]) + "</small></a>" }).join("") + "</div>" : '<p class="meta">' + T.nolink + "</p>") +
    ((d.people || []).length ? "<h3>" + T.people + '</h3><div class="links">' + d.people.map(function (p) { return '<a class="in" href="' + T.who + "#p=" + p + '"><b>' + esc(P[p] || p) + "</b><small>" + T.whoL + " →</small></a>" }).join("") + "</div>" : "") + "</article>";
}
function route() { var h = decodeURIComponent(location.hash.slice(1)); if (h.indexOf("d=") === 0) return doc(h.slice(2)); if (h.indexOf("g=") === 0) return list(h.slice(2)); list("") }
shell(); window.onhashchange = route; route();
})();
