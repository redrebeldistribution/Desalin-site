/* Sections thématiques (culture, cuisine, Haïti dans le monde) — moteur commun, 5 langues. Page : var LANG, KIND. */
(function () {
var U = {
fr: { all: "Tout", search: "Chercher…", back: "← Retour", facts: "À retenir", people: "Personnes liées", links: "Pour aller plus loin", none: "Aucun résultat.", items: "fiches", recipe: "Recette", serves: "Portions", time: "Temps", ing: "Ingrédients", steps: "Préparation", note: "Contenu en cours de relecture. Signalez une erreur à info@redrebel.us." },
ht: { all: "Tout", search: "Chèche…", back: "← Retounen", facts: "Sa pou w sonje", people: "Moun ki konekte", links: "Pou w konn plis", none: "Pa gen rezilta.", items: "fich", recipe: "Resèt", serves: "Pòsyon", time: "Tan", ing: "Engredyan", steps: "Preparasyon", note: "Tèks la poko fin revize. Si w wè yon erè, ekri info@redrebel.us." },
en: { all: "All", search: "Search…", back: "← Back", facts: "Key facts", people: "People involved", links: "Learn more", none: "No results.", items: "entries", recipe: "Recipe", serves: "Serves", time: "Time", ing: "Ingredients", steps: "Method", note: "Content under review. Report a mistake to info@redrebel.us." },
es: { all: "Todo", search: "Buscar…", back: "← Volver", facts: "Datos clave", people: "Personas relacionadas", links: "Para saber más", none: "Sin resultados.", items: "fichas", recipe: "Receta", serves: "Porciones", time: "Tiempo", ing: "Ingredientes", steps: "Preparación", note: "Contenido en revisión. Informe un error a info@redrebel.us." },
pt: { all: "Tudo", search: "Buscar…", back: "← Voltar", facts: "Para lembrar", people: "Pessoas ligadas", links: "Para saber mais", none: "Nenhum resultado.", items: "fichas", recipe: "Receita", serves: "Porções", time: "Tempo", ing: "Ingredientes", steps: "Modo de preparo", note: "Conteúdo em revisão. Informe um erro para info@redrebel.us." }
};
var L = window.LANG || "fr", K = window.KIND, T = U[L], D = (window.DATA || {})["topic_" + K] || { title: "", sub: "", sections: [], items: [] };
var SEC = { culture: "culture", cuisine: "cuisine", monde: "world" }[K], WHO = SITE.paths.history[L], P = {}, SB = {}, IB = {};
["A","B","C","D","E"].forEach(function (k) { var h = (window.DATA || {})["hist_" + k]; if (h) (h.people || []).forEach(function (p) { P[p.id] = p.name }) });
D.sections.forEach(function (s) { SB[s.id] = s }); D.items.forEach(function (i) { IB[i.id] = i });
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;") }
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") }
var V, q = "";
document.title = D.title + " | Desalin";
document.body.insertAdjacentHTML("afterbegin", '<header class="hd"><div class="wrap">' + SITE.bar(SEC, L) + "<h1>" + esc(D.title) + "</h1><p>" + esc(D.sub) + '</p></div></header><nav class="eras"><div class="wrap" id="gs"></div></nav><main><div class="wrap" id="v"></div></main><footer>' + T.note + "</footer>");
V = document.getElementById("v");
var gs = document.getElementById("gs");
[{ id: "", name: T.all }].concat(D.sections).forEach(function (s) { var b = document.createElement("button"); b.textContent = s.name; b.dataset.id = s.id; b.onclick = function () { location.hash = s.id ? "s=" + s.id : "" }; gs.appendChild(b) });
function mark(id) { gs.querySelectorAll("button").forEach(function (b) { b.className = b.dataset.id === id ? "on" : "" }) }
function list(sid) {
  mark(sid); var s = SB[sid];
  V.innerHTML = (s ? '<section class="era"><h2>' + esc(s.name) + '</h2><div class="sum">' + s.intro + "</div></section>" : "") + '<div class="tools"><input type="search" placeholder="' + T.search + '" value="' + esc(q) + '"></div><p class="count"></p><div class="grid"></div>';
  var inp = V.querySelector("input"); inp.oninput = function () { q = inp.value; fill() }; fill();
  function fill() { var n = norm(q.trim()), out = D.items.filter(function (i) { return (!sid || i.section === sid) && (!n || norm([i.title, i.sub, i.year, i.body.replace(/<[^>]+>/g, " "), (i.facts || []).join(" ")].join(" ")).indexOf(n) >= 0) });
    V.querySelector(".count").textContent = out.length ? out.length + " " + T.items : T.none; var g = V.querySelector(".grid"); g.innerHTML = "";
    out.forEach(function (i) { var a = document.createElement("a"); a.className = "pc"; a.href = "#i=" + i.id; a.innerHTML = "<b>" + esc(i.title) + "</b>" + (i.year ? "<span class=d>" + esc(i.year) + "</span>" : "") + "<small>" + esc(i.sub || "") + "</small>" + (i.recipe ? '<span class="rb">' + T.recipe + "</span>" : ""); g.appendChild(a) }) }
}
function item(id) {
  var i = IB[id]; if (!i) return list(""); mark(i.section); window.scrollTo(0, 0); var r = i.recipe;
  V.innerHTML = '<article class="pp"><a class="back" href="#s=' + i.section + '">' + T.back + "</a><h2>" + esc(i.title) + "</h2>" + (i.sub || i.year ? '<p class="meta">' + esc([i.sub, i.year].filter(Boolean).join(" · ")) + "</p>" : "") +
    '<div class="bio">' + i.body + "</div>" + ((i.facts || []).length ? "<h3>" + T.facts + "</h3><ul>" + i.facts.map(function (f) { return "<li>" + esc(f) + "</li>" }).join("") + "</ul>" : "") +
    (r ? '<section class="recipe"><h3>' + T.recipe + '</h3><p class="meta">' + (r.serves ? T.serves + " : " + esc(r.serves) : "") + (r.time ? " · " + T.time + " : " + esc(r.time) : "") + "</p><h4>" + T.ing + "</h4><ul>" + (r.ingredients || []).map(function (x) { return "<li>" + esc(x) + "</li>" }).join("") + "</ul><h4>" + T.steps + "</h4><ol>" + (r.steps || []).map(function (x) { return "<li>" + esc(x) + "</li>" }).join("") + "</ol></section>" : "") +
    ((i.people || []).length ? "<h3>" + T.people + '</h3><div class="links">' + i.people.map(function (p) { return '<a class="in" href="' + WHO + "#p=" + p + '"><b>' + esc(P[p] || p) + "</b><small>" + SITE.names.history[L] + " →</small></a>" }).join("") + "</div>" : "") +
    ((i.links || []).length ? "<h3>" + T.links + '</h3><div class="links">' + i.links.map(function (k) { return '<a href="' + esc(k.url) + '" target="_blank" rel="noopener"><b>' + esc(k.label) + "</b><small>" + esc(k.url.replace(/^https:\/\/(www\.)?/, "").split("/")[0]) + "</small></a>" }).join("") + "</div>" : "") + "</article>";
}
function route() { var h = decodeURIComponent(location.hash.slice(1)); if (h.indexOf("i=") === 0) return item(h.slice(2)); if (h.indexOf("s=") === 0) return list(h.slice(2)); list("") }
window.onhashchange = route; route();
})();
