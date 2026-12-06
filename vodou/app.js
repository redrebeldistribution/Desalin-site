/* Page Vodou — moteur (fr, ht, en, es, pt). Données : DATA.vodou_H (histoire), vodou_S (société), vodou_P (religion). */
(function () {
var U = {
fr: { title: "Le Vodou et Haïti", sub: "Des Taïnos à aujourd'hui : comment le Vodou est lié à chaque partie de la vie haïtienne, preuve à l'appui.", tabs: { map: "Carte des liens", H: "Histoire", S: "Dans la société", P: "La religion", src: "Sources" }, intro: "Le Vodou haïtien est né de la rencontre des religions d'Afrique de l'Ouest et du Centre, des survivances taïnos et du catholicisme colonial. Il a accompagné la Révolution, a été persécuté par les lois et l'Église, utilisé par des dictateurs, puis reconnu officiellement. Chaque lien ci-dessous renvoie à ses sources.", search: "Chercher dans tous les liens…", links: "liens", sources: "sources", see: "Voir aussi", people: "Personnes", back: "← Retour", none: "Aucun résultat.", center: "Vodou", note: "Page de référence fondée sur des travaux publiés. Signalez une erreur à info@redrebel.us." },
ht: { title: "Vodou ak Ayiti", sub: "Depi Tayino yo jouk jodi a : kijan Vodou mare ak chak pati nan lavi ayisyen, ak prèv.", tabs: { map: "Kat lyen yo", H: "Istwa", S: "Nan sosyete a", P: "Relijyon an", src: "Sous" }, intro: "Vodou ayisyen fèt lè relijyon Afrik Lwès ak Afrik Santral, sa ki rete nan kilti Tayino yo, ak katolisis kolonyal la te kontre. Li te akonpaye Revolisyon an, lwa ak Legliz te pèsekite l, diktatè te sèvi avè l, epi Leta rekonèt li ofisyèlman. Chak lyen anba a gen sous li.", search: "Chèche nan tout lyen yo…", links: "lyen", sources: "sous", see: "Gade tou", people: "Moun", back: "← Retounen", none: "Pa gen rezilta.", center: "Vodou", note: "Paj referans ki baze sou travay ki pibliye. Si w wè yon erè, ekri info@redrebel.us." },
en: { title: "Vodou and Haiti", sub: "From the Taíno to today: how Vodou is woven into every part of Haitian life, with the evidence.", tabs: { map: "Map of links", H: "History", S: "In society", P: "The religion", src: "Sources" }, intro: "Haitian Vodou grew from the meeting of West and Central African religions, Taíno survivals and colonial Catholicism. It stood with the Revolution, was persecuted by law and Church, exploited by dictators, and finally recognised by the state. Every link below points to its sources.", search: "Search all the links…", links: "links", sources: "sources", see: "See also", people: "People", back: "← Back", none: "No results.", center: "Vodou", note: "Reference page based on published research. Report a mistake to info@redrebel.us." },
es: { title: "El vudú y Haití", sub: "De los taínos a hoy: cómo el vudú está entretejido con cada parte de la vida haitiana, con pruebas.", tabs: { map: "Mapa de vínculos", H: "Historia", S: "En la sociedad", P: "La religión", src: "Fuentes" }, intro: "El vudú haitiano nació del encuentro de las religiones de África occidental y central, las supervivencias taínas y el catolicismo colonial. Acompañó la Revolución, fue perseguido por las leyes y la Iglesia, utilizado por dictadores y finalmente reconocido por el Estado. Cada vínculo remite a sus fuentes.", search: "Buscar en todos los vínculos…", links: "vínculos", sources: "fuentes", see: "Ver también", people: "Personas", back: "← Volver", none: "Sin resultados.", center: "Vudú", note: "Página de referencia basada en investigaciones publicadas. Informe un error a info@redrebel.us." },
pt: { title: "O vodu e o Haiti", sub: "Dos taínos até hoje: como o vodu está entrelaçado com cada parte da vida haitiana, com provas.", tabs: { map: "Mapa de ligações", H: "História", S: "Na sociedade", P: "A religião", src: "Fontes" }, intro: "O vodu haitiano nasceu do encontro das religiões da África Ocidental e Central, das sobrevivências taínas e do catolicismo colonial. Acompanhou a Revolução, foi perseguido por leis e pela Igreja, usado por ditadores e por fim reconhecido pelo Estado. Cada ligação remete às suas fontes.", search: "Buscar em todas as ligações…", links: "ligações", sources: "fontes", see: "Veja também", people: "Pessoas", back: "← Voltar", none: "Nenhum resultado.", center: "Vodu", note: "Página de referência baseada em pesquisas publicadas. Informe um erro para info@redrebel.us." }
};
var L = window.LANG || "fr", T = U[L], PARTS = ["H", "S", "P"], B = {}, BL = { H: [], S: [], P: [] }, SRC = [], SN = {}, P = {};
PARTS.forEach(function (k) { var d = (window.DATA || {})["vodou_" + k]; if (!d) return;
  d.sources.forEach(function (s) { if (!SN[s.id]) { SRC.push(s); SN[s.id] = SRC.length } });
  d.blocks.forEach(function (b) { b.part = k; B[b.id] = b; BL[k].push(b) }) });
["A","B","C","D","E"].forEach(function (k) { var h = (window.DATA || {})["hist_" + k]; if (h) (h.people || []).forEach(function (p) { P[p.id] = p.name }) });
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;") }
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") }
function fn(ids) { return (ids || []).map(function (i) { return SN[i] ? '<a class="fn" href="#src-' + SN[i] + '" title="' + esc(SRC[SN[i] - 1].cite) + '">' + SN[i] + "</a>" : "" }).join("") }
var total = 0; PARTS.forEach(function (k) { BL[k].forEach(function (b) { total += (b.links || []).length }) });
document.title = T.title + " | Desalin";
document.body.insertAdjacentHTML("afterbegin", '<header class="hd"><div class="wrap">' + SITE.bar("vodou", L) + "<h1>" + T.title + "</h1><p>" + T.sub + '</p><p class="stats">' + total + " " + T.links + " · " + SRC.length + " " + T.sources + '</p></div></header><nav class="eras"><div class="wrap" id="tb"></div></nav><main><div class="wrap" id="v"></div></main><footer>' + T.note + "</footer>");
var V = document.getElementById("v"), tb = document.getElementById("tb");
["map", "H", "S", "P", "src"].forEach(function (k) { var b = document.createElement("button"); b.textContent = T.tabs[k]; b.dataset.id = k; b.onclick = function () { location.hash = k }; tb.appendChild(b) });
function mark(k) { tb.querySelectorAll("button").forEach(function (b) { b.className = b.dataset.id === k ? "on" : "" }) }
function blockHTML(b) {
  return '<section class="vb" id="b-' + b.id + '"><h2>' + esc(b.name) + (b.years ? " <small>" + esc(b.years) + "</small>" : "") + '</h2><div class="sum">' + b.summary + '</div><ol class="vl">' +
    (b.links || []).map(function (k) { return "<li><b>" + esc(k.what) + "</b> " + esc(k.detail) + " " + fn(k.src) + "</li>" }).join("") + "</ol>" +
    ((b.see || []).filter(function (i) { return B[i] }).length ? '<p class="seeal">' + T.see + " : " + b.see.filter(function (i) { return B[i] }).map(function (i) { return '<a class="mini" href="#' + B[i].part + "/" + i + '">' + esc(B[i].name) + "</a>" }).join(" ") + "</p>" : "") +
    ((b.people || []).filter(function (i) { return P[i] }).length ? '<p class="seeal">' + T.people + " : " + b.people.filter(function (i) { return P[i] }).map(function (i) { return '<a class="mini" href="' + SITE.paths.history[L] + "#p=" + i + '">' + esc(P[i]) + "</a>" }).join(" ") + "</p>" : "") + "</section>";
}
function part(k, focus) {
  mark(k); var list = BL[k];
  V.innerHTML = '<div class="tools"><input type="search" placeholder="' + T.search + '"></div><div class="toc">' + list.map(function (b) { return '<a href="#' + k + "/" + b.id + '">' + esc(b.name) + (b.years ? " · " + esc(b.years) : "") + "</a>" }).join("") + '</div><div id="bl">' + list.map(blockHTML).join("") + "</div>";
  search(); if (focus) { var el = document.getElementById("b-" + focus); if (el) setTimeout(function () { el.scrollIntoView() }, 30) } else window.scrollTo(0, 0);
}
function search() {
  var inp = V.querySelector("input"); inp.oninput = function () { var q = norm(inp.value.trim());
    V.querySelectorAll(".vl li").forEach(function (li) { li.style.display = !q || norm(li.textContent).indexOf(q) >= 0 ? "" : "none" });
    V.querySelectorAll(".vb").forEach(function (s) { var any = Array.prototype.some.call(s.querySelectorAll(".vl li"), function (li) { return li.style.display !== "none" }); s.style.display = !q || any || norm(s.querySelector("h2").textContent).indexOf(q) >= 0 ? "" : "none" }) };
}
function map() {
  mark("map"); window.scrollTo(0, 0);
  var nodes = BL.S, n = nodes.length, W = 1100, H = 760, cx = W / 2, cy = H / 2, rx = 320, ry = 290, s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + T.tabs.map + '">';
  nodes.forEach(function (b, i) { var a = 2 * Math.PI * i / n - Math.PI / 2, c = Math.cos(a), x = cx + rx * c, y = cy + ry * Math.sin(a), r = 9 + Math.min(14, (b.links || []).length * 1.2), anc = c > .2 ? "start" : c < -.2 ? "end" : "middle", tx = x + (c > .2 ? r + 6 : c < -.2 ? -r - 6 : 0), ty = y + (anc === "middle" ? (Math.sin(a) < 0 ? -r - 8 : r + 18) : 5);
    (b.see || []).forEach(function (j) { var k = nodes.indexOf(B[j]); if (k > i) { var a2 = 2 * Math.PI * k / n - Math.PI / 2; s += '<path class="cross" d="M' + x + " " + y + " Q" + cx + " " + cy + " " + (cx + rx * Math.cos(a2)) + " " + (cy + ry * Math.sin(a2)) + '"/>' } });
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '"/><a href="#S/' + b.id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><text style="text-anchor:' + anc + '" x="' + tx + '" y="' + ty + '">' + esc(b.name.split(/\s*[:—]\s*/)[0]) + " (" + (b.links || []).length + ")</text></a>" });
  s += '<circle class="me" cx="' + cx + '" cy="' + cy + '" r="46"/><text class="me" x="' + cx + '" y="' + (cy + 7) + '">' + T.center + "</text></svg>";
  V.innerHTML = '<p class="lead">' + T.intro + '</p><div id="vmap">' + s + '</div><div class="toc">' + BL.S.map(function (b) { return '<a href="#S/' + b.id + '">' + esc(b.name.split(/\s*[:—]\s*/)[0]) + ' (' + (b.links || []).length + ')</a>' }).join('') + '</div><div class="cards">' + PARTS.map(function (k) { return '<a class="pc" href="#' + k + '"><b>' + T.tabs[k] + "</b><small>" + BL[k].length + " · " + BL[k].reduce(function (n, b) { return n + (b.links || []).length }, 0) + " " + T.links + "</small></a>" }).join("") + "</div>";
}
function sources() { mark("src"); window.scrollTo(0, 0);
  V.innerHTML = '<h2>' + T.tabs.src + '</h2><ol class="srcs">' + SRC.map(function (s, i) { return '<li id="src-' + (i + 1) + '">' + esc(s.cite) + (s.url ? ' <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url.replace(/^https:\/\/(www\.)?/, "").split("/")[0]) + " ↗</a>" : "") + "</li>" }).join("") + "</ol>" }
function route() { var h = decodeURIComponent(location.hash.slice(1));
  if (h.indexOf("src-") === 0) { sources(); var el = document.getElementById(h); if (el) { el.scrollIntoView(); el.className = "hl" } return }
  var m = h.split("/"); if (BL[m[0]]) return part(m[0], m[1]); if (h === "src") return sources(); map() }
document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a.fn"); var box = document.getElementById("fnbox");
  if (!a) { if (box && !e.target.closest("#fnbox")) box.remove(); return }
  e.preventDefault(); var s = SRC[+a.textContent - 1]; if (box) box.remove();
  document.body.insertAdjacentHTML("beforeend", '<div id="fnbox"><b>' + a.textContent + ".</b> " + esc(s.cite) + (s.url ? ' <a href="' + esc(s.url) + '" target="_blank" rel="noopener">↗</a>' : "") + ' <a href="#src-' + a.textContent + '">' + T.tabs.src + " →</a></div>") });
window.onhashchange = route; route();
})();
