/* Desalin Learn — moteur commun (fr / ht / en).
 * Chaque page définit LANG puis charge data/<LANG>/*.js (DATA.math, DATA.lang, DATA.sci, DATA.world) et ce fichier.
 * Techniques : maîtrise (80 %), rappel actif en début de leçon, révisions espacées (1-3-7-16-35 jours),
 * pratique mélangée (interleaving), exemples résolus puis guidés, « explique avec tes mots ». */
(function () {
var U = {
fr: {home:"/",title:"Desalin Apprendre",sub:"Programme de Singapour — Secondaire 2 (13-14 ans)",done:"leçons maîtrisées",
 tabs:{today:"Aujourd'hui",math:"Maths",lang:"Français",sci:"Sciences",world:"Monde",ai:"IA",biz:"Argent & entreprise",proj:"Projet",method:"Méthode"},
 blurbs:{math:"Proportions, algèbre, graphiques, géométrie, statistiques",lang:"Lire, résumer, conjuguer, argumenter",sci:"Matière, vivant, forces, énergie, électricité",world:"Histoire et géographie du monde",ai:"Comprendre et bien utiliser l'intelligence artificielle",biz:"Budget, épargne, profit, créer une entreprise",proj:"Créer une chaîne de vidéos pour enfants avec l'IA et une touche humaine"},
 start:"Commencer",mastered:"✓ Maîtrisée",best:"meilleur",back:"← Retour",goals:"Objectifs",warm:"Échauffement : te souviens-tu ?",warmTxt:"Réponds de mémoire avant de lire. Se rappeler renforce la mémoire.",
 check:"Vérifie ta compréhension",right:"Correct ! ",wrong:"Pas tout à fait. ",score:"Score",pass:"Bravo ! Leçon maîtrisée. Prochaine révision dans ",days:" jour(s).",retry:"Il faut 80 % pour maîtriser la leçon. Relis les exemples puis réessaie.",
 again:"Recommencer",next:"Leçon suivante →",explain:"Explique avec tes propres mots",explainPh:"Écris comme si tu l'expliquais à un ami plus jeune…",saved:"Enregistré sur cet appareil",
 dueH:"Révisions du jour",dueNone:"Aucune révision aujourd'hui. Continue une nouvelle leçon !",review:"Réviser",reviewOf:"Révision : ",
 mixH:"Pratique mélangée",mixTxt:"10 questions de toutes les matières déjà vues. Mélanger les sujets aide à retenir plus longtemps.",mixGo:"Lancer la pratique",mixEmpty:"Maîtrise au moins une leçon pour débloquer la pratique mélangée.",
 contH:"Continuer",streak:" jour(s) de suite",reset:"Effacer ma progression",resetQ:"Effacer toute la progression sur cet appareil ?",local:"Progression enregistrée sur cet appareil seulement.",
 genH:"Exercices de maths illimités",genTxt:"Un nouveau problème à chaque fois. Écris le nombre puis vérifie.",genCheck:"Vérifier",genNew:"Nouveau",genNum:"Écris un nombre.",genOk:"✓ Correct !",genNo:"✗ La réponse est ",inRow:" de suite",
 gen:{eq:"Équations",sim:"Systèmes",grad:"Pente (coefficient directeur)",pyth:"Pythagore",exp:"Développer",prop:"Proportion",quad:"Équation du 2nd degré"},
 genQ:{eq:"Trouve x : ",sim:"Trouve x : ",grad:"Pente de la droite passant par ",pyth1:"Côtés de l'angle droit {a} et {b}. Hypoténuse ?",pyth2:"Hypoténuse {c}, un côté {a}. L'autre côté ?",exp:"Dans {e}, quel est le coefficient de x ?",prop:"{a} cahiers coûtent {b} gourdes. Combien coûtent {c} cahiers ?",quad:"Donne la plus grande solution de "},
 methodH:"Comment apprendre (et retenir)",
 method:["<b>Rappel actif.</b> Ferme le cahier et essaie de te souvenir. C'est plus efficace que relire.","<b>Révisions espacées.</b> Revois une leçon après 1, 3, 7, 16 puis 35 jours. Le site te le rappelle dans « Aujourd'hui ».","<b>Pratique mélangée.</b> Mélange les sujets et les types d'exercices au lieu de faire 20 fois le même.","<b>Maîtrise avant d'avancer.</b> Vise 80 % avant de passer à la leçon suivante.","<b>Concret → image → abstrait.</b> En maths, dessine d'abord (modèle en barres), puis écris l'équation.","<b>Explique avec tes mots.</b> Si tu peux l'expliquer simplement, tu l'as compris.","<b>Dors bien.</b> 9 heures de sommeil aident le cerveau à ranger ce que tu as appris.","<b>25 minutes de concentration</b>, 5 minutes de pause, téléphone loin de toi."],
 planH:"Semaine type",plan:[["Lundi","Maths + 10 exercices"],["Mardi","Français + lecture 20 min"],["Mercredi","Sciences + révisions du jour"],["Jeudi","Monde + lecture 20 min"],["Vendredi","IA ou Argent & entreprise + pratique mélangée"],["Samedi","Projet (1 étape) + révisions du jour"],["Dimanche","Repos"]],
 writeH:"Atelier d'écriture",writeTxt:"Choisis un sujet. Plan → brouillon → relecture. Ton texte reste sur cet appareil.",words:" mots",
 prompts:["Faut-il interdire le téléphone portable à l'école ? Donne ton avis avec des arguments et des exemples.","Raconte une journée où tu as dû être courageux ou courageuse.","Quelle invention a le plus changé la vie en Haïti ? Explique.","Écris une lettre à Jean-Jacques Dessalines pour lui raconter Haïti aujourd'hui.","Faut-il plus de sport au collège ? Argumente."],
 linksH:"Autres ressources gratuites"},
ht: {home:"/ht/",title:"Desalin Aprann",sub:"Pwogram Singapou — Segondè 2 (13-14 an)",done:"leson metrize",
 tabs:{today:"Jodi a",math:"Matematik",lang:"Kreyòl",sci:"Syans",world:"Mond lan",ai:"IA",biz:"Lajan & biznis",proj:"Pwojè",method:"Metòd"},
 blurbs:{math:"Pwopòsyon, aljèb, grafik, jeyometri, estatistik",lang:"Li, rezime, ekri, agimante",sci:"Matyè, vivan, fòs, enèji, elektrisite",world:"Istwa ak jewografi mond lan",ai:"Konprann epi itilize entèlijans atifisyèl byen",biz:"Bidjè, ekonomi, pwofi, kreye yon biznis",proj:"Kreye yon chèn videyo pou timoun ak IA epi yon touch moun"},
 start:"Kòmanse",mastered:"✓ Metrize",best:"pi bon",back:"← Retounen",goals:"Objektif",warm:"Chofe tèt ou : èske w sonje?",warmTxt:"Reponn san gade anvan ou li. Lè w chèche sonje, memwa w vin pi fò.",
 check:"Verifye si w konprann",right:"Bon repons! ",wrong:"Pa tout afè. ",score:"Nòt",pass:"Bravo! Ou metrize leson an. Pwochen revizyon nan ",days:" jou.",retry:"Fò w gen 80% pou w metrize leson an. Reli egzanp yo epi eseye ankò.",
 again:"Rekòmanse",next:"Pwochen leson →",explain:"Eksplike l ak pwòp mo pa w",explainPh:"Ekri tankou w ap eksplike l bay yon zanmi ki pi piti…",saved:"Anrejistre sou aparèy sa a",
 dueH:"Revizyon jodi a",dueNone:"Pa gen revizyon jodi a. Kontinye yon nouvo leson!",review:"Revize",reviewOf:"Revizyon : ",
 mixH:"Pratik melanje",mixTxt:"10 kesyon nan tout matyè ou deja wè. Melanje sijè yo ede w sonje pi lontan.",mixGo:"Kòmanse pratik la",mixEmpty:"Metrize omwen yon leson pou w ka fè pratik melanje.",
 contH:"Kontinye",streak:" jou youn dèyè lòt",reset:"Efase pwogrè m",resetQ:"Efase tout pwogrè ki sou aparèy sa a?",local:"Pwogrè a anrejistre sou aparèy sa a sèlman.",
 genH:"Egzèsis matematik san limit",genTxt:"Yon nouvo pwoblèm chak fwa. Ekri nimewo a epi verifye.",genCheck:"Verifye",genNew:"Nouvo",genNum:"Ekri yon nimewo.",genOk:"✓ Bon repons!",genNo:"✗ Repons lan se ",inRow:" youn dèyè lòt",
 gen:{eq:"Ekwasyon",sim:"Sistèm",grad:"Pant",pyth:"Pitagò",exp:"Devlope",prop:"Pwopòsyon",quad:"Ekwasyon dezyèm degre"},
 genQ:{eq:"Jwenn x : ",sim:"Jwenn x : ",grad:"Pant dwat ki pase nan ",pyth1:"De bò ang dwat la se {a} ak {b}. Ipoteniz la?",pyth2:"Ipoteniz la se {c}, yon bò se {a}. Lòt bò a?",exp:"Nan {e}, ki koyefisyan x?",prop:"{a} kaye koute {b} goud. Konbyen {c} kaye koute?",quad:"Bay pi gwo solisyon "},
 methodH:"Kijan pou w aprann (epi sonje)",
 method:["<b>Rapèl aktif.</b> Fèmen kaye a epi eseye sonje. Sa pi efikas pase reli.","<b>Revizyon espase.</b> Revize yon leson apre 1, 3, 7, 16 epi 35 jou. Sit la ap raple w sa nan « Jodi a ».","<b>Pratik melanje.</b> Melanje sijè ak kalite egzèsis olye w fè menm bagay la 20 fwa.","<b>Metrize anvan w avanse.</b> Vize 80% anvan w pase nan pwochen leson.","<b>Konkrè → imaj → abstrè.</b> Nan matematik, desinen anvan (modèl ba), apre sa ekri ekwasyon an.","<b>Eksplike l ak pwòp mo pa w.</b> Si w ka eksplike l fasil, ou konprann li.","<b>Dòmi byen.</b> 9 èdtan dòmi ede sèvo w ranje sa w aprann.","<b>25 minit konsantrasyon</b>, 5 minit poz, telefòn lan lwen ou."],
 planH:"Yon semèn tipik",plan:[["Lendi","Matematik + 10 egzèsis"],["Madi","Kreyòl oswa Fransè + 20 minit lekti"],["Mèkredi","Syans + revizyon jodi a"],["Jedi","Mond lan + 20 minit lekti"],["Vandredi","IA oswa Lajan & biznis + pratik melanje"],["Samdi","Pwojè (1 etap) + revizyon jodi a"],["Dimanch","Repo"]],
 writeH:"Atelye ekriti",writeTxt:"Chwazi yon sijè. Plan → bouyon → reli. Tèks ou a rete sou aparèy sa a.",words:" mo",
 prompts:["Èske yo ta dwe entèdi telefòn nan lekòl? Bay opinyon w ak agiman epi egzanp.","Rakonte yon jou kote ou te oblije gen kouraj.","Ki envansyon ki chanje lavi moun an Ayiti plis? Eksplike.","Ekri yon lèt bay Jan-Jak Desalin pou w rakonte l kijan Ayiti ye jodi a.","Èske lekòl yo ta dwe fè plis espò? Bay agiman w."],
 linksH:"Lòt resous gratis"},
en: {home:"/en/",title:"Desalin Learn",sub:"Singapore curriculum — Secondary 2 (ages 13-14)",done:"lessons mastered",
 tabs:{today:"Today",math:"Math",lang:"English",sci:"Science",world:"World",ai:"AI",biz:"Money & Business",proj:"Project",method:"Method"},
 blurbs:{math:"Proportion, algebra, graphs, geometry, statistics",lang:"Read, summarise, write, argue",sci:"Matter, life, forces, energy, electricity",world:"World history and geography",ai:"Understand and use artificial intelligence well",biz:"Budgeting, saving, profit, starting a business",proj:"Build a kids' video channel with AI and a human touch"},
 start:"Start",mastered:"✓ Mastered",best:"best",back:"← Back",goals:"Goals",warm:"Warm-up: do you remember?",warmTxt:"Answer from memory before you read. Recalling makes memory stronger.",
 check:"Check your understanding",right:"Correct! ",wrong:"Not quite. ",score:"Score",pass:"Well done! Lesson mastered. Next review in ",days:" day(s).",retry:"You need 80% to master the lesson. Reread the examples and try again.",
 again:"Try again",next:"Next lesson →",explain:"Explain it in your own words",explainPh:"Write it as if you were explaining it to a younger friend…",saved:"Saved on this device",
 dueH:"Today's reviews",dueNone:"No reviews due today. Start a new lesson!",review:"Review",reviewOf:"Review: ",
 mixH:"Mixed practice",mixTxt:"10 questions from every subject you've studied. Mixing topics helps you remember longer.",mixGo:"Start practice",mixEmpty:"Master at least one lesson to unlock mixed practice.",
 contH:"Continue",streak:" day(s) in a row",reset:"Reset my progress",resetQ:"Erase all progress on this device?",local:"Progress is saved on this device only.",
 genH:"Unlimited math practice",genTxt:"A new problem every time. Type the number and check.",genCheck:"Check",genNew:"New",genNum:"Type a number.",genOk:"✓ Correct!",genNo:"✗ The answer is ",inRow:" in a row",
 gen:{eq:"Equations",sim:"Simultaneous",grad:"Gradient",pyth:"Pythagoras",exp:"Expanding",prop:"Proportion",quad:"Quadratic equations"},
 genQ:{eq:"Find x: ",sim:"Find x: ",grad:"Gradient of the line through ",pyth1:"Legs {a} and {b}. Hypotenuse?",pyth2:"Hypotenuse {c}, one leg {a}. Other leg?",exp:"In {e}, what is the coefficient of x?",prop:"{a} notebooks cost {b} gourdes. How much do {c} notebooks cost?",quad:"Give the larger solution of "},
 methodH:"How to learn (and remember)",
 method:["<b>Active recall.</b> Close the book and try to remember. It works better than rereading.","<b>Spaced review.</b> Review a lesson after 1, 3, 7, 16 and 35 days. The site reminds you under \"Today\".","<b>Mixed practice.</b> Mix topics and problem types instead of doing the same kind 20 times.","<b>Mastery before moving on.</b> Aim for 80% before the next lesson.","<b>Concrete → pictorial → abstract.</b> In math, draw first (bar model), then write the equation.","<b>Explain it in your own words.</b> If you can explain it simply, you understand it.","<b>Sleep well.</b> 9 hours of sleep helps your brain store what you learned.","<b>25 minutes of focus</b>, 5-minute break, phone out of reach."],
 planH:"A typical week",plan:[["Monday","Math + 10 practice problems"],["Tuesday","English + 20 min reading"],["Wednesday","Science + today's reviews"],["Thursday","World + 20 min reading"],["Friday","AI or Money & Business + mixed practice"],["Saturday","Project (1 stage) + today's reviews"],["Sunday","Rest"]],
 writeH:"Writing workshop",writeTxt:"Pick a prompt. Plan → draft → revise. Your writing stays on this device.",words:" words",
 prompts:["Should phones be banned in school? Give your opinion with reasons and examples.","Tell the story of a day when you had to be brave.","Which invention has changed life in Haiti the most? Explain.","Write a letter to Jean-Jacques Dessalines telling him about Haiti today.","Should schools have more sport? Argue your case."],
 linksH:"More free resources"}
};
var L = window.LANG || "fr", T = U[L], SUBJ = ["math", "lang", "sci", "world", "ai", "biz", "proj"], COL = {math:"#1d4ed8",lang:"#9d174d",sci:"#047857",world:"#b45309",ai:"#6d28d9",biz:"#0e7490",proj:"#c8102e",today:"#c8102e",method:"#111"};
var LANGS = [["fr","FR","/learn/"],["ht","KR","/learn/ht/"],["en","EN","/learn/en/"]];
var IV = [1, 3, 7, 16, 35], KEY = "desalin-learn-v2", P = {};
try { P = JSON.parse(localStorage.getItem(KEY) || "{}") } catch (e) { P = {} }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (e) {} }
function today() { var d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() }
function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() }
function units(s) { return (window.DATA && DATA[s] && DATA[s].units) || [] }
function all() { var a = []; SUBJ.forEach(function (s) { units(s).forEach(function (u) { a.push([s, u]) }) }); return a }
function pr(u) { return P[u.id] || {} }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;") }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
function $(h) { var d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild }
var cur = "today", V;

function shell() {
  document.documentElement.lang = L;
  document.body.insertAdjacentHTML("afterbegin",
    '<header class="hd"><div class="wrap"><div class="hrow"><a class="homel" href="' + T.home + '">← desalin.org</a><span class="langs">' +
    LANGS.map(function (x) { return x[0] === L ? "<b>" + x[1] + "</b>" : '<a href="' + x[2] + '">' + x[1] + "</a>" }).join(" · ") + '</span></div>' +
    '<h1>' + T.title + '</h1><p>' + T.sub + '</p><div class="ov"><span id="ovt"></span><div class="pb"><i id="ovb"></i></div></div></div></header>' +
    '<nav class="tabs"><div class="wrap" id="tabs"></div></nav><main><div class="wrap" id="view"></div></main>' +
    '<footer>' + T.local + ' · <a href="#" id="rst">' + T.reset + '</a></footer>');
  V = document.getElementById("view");
  document.getElementById("rst").onclick = function (e) { e.preventDefault(); if (confirm(T.resetQ)) { P = {}; save(); go("today") } };
}
function overall() {
  var a = all(), d = a.filter(function (x) { return pr(x[1]).done }).length;
  document.getElementById("ovt").textContent = d + " / " + a.length + " " + T.done;
  document.getElementById("ovb").style.width = (a.length ? d / a.length * 100 : 0) + "%";
}
function tabs() {
  var w = document.getElementById("tabs"); w.innerHTML = "";
  ["today"].concat(SUBJ, ["method"]).forEach(function (k) {
    var b = document.createElement("button"); b.textContent = T.tabs[k]; b.style.setProperty("--c", COL[k]);
    if (k === cur) b.className = "on"; b.onclick = function () { go(k) }; w.appendChild(b);
  });
}
function go(k) { cur = k; try { history.replaceState(null, "", "#" + k) } catch (e) {} tabs(); overall(); V.style.setProperty("--c", COL[k]); window.scrollTo(0, 0);
  if (k === "today") return todayView(); if (k === "method") return methodView(); subjectView(k) }

function card(s, u, i) {
  var p = pr(u), b = document.createElement("button"); b.className = "unit"; b.style.setProperty("--c", COL[s]);
  b.innerHTML = "<b>" + (i + 1) + ". " + esc(u.t) + "</b><small>" + esc(u.s) + '</small><span class="badge' + (p.done ? " ok" : "") + '">' +
    (p.done ? T.mastered + " · " + T.best + " " + p.best + "/" + u.quiz.length : T.start) + "</span>";
  b.onclick = function () { lesson(s, u) }; return b;
}
function subjectView(s) {
  var us = units(s), d = us.filter(function (u) { return pr(u).done }).length;
  V.innerHTML = '<div class="sh"><h2>' + T.tabs[s] + '</h2><span>' + T.blurbs[s] + " · " + d + "/" + us.length + '</span></div><div class="grid"></div>';
  var g = V.querySelector(".grid"); us.forEach(function (u, i) { g.appendChild(card(s, u, i)) });
  if (s === "math") V.appendChild(genTool());
}
function todayView() {
  var due = all().filter(function (x) { var p = pr(x[1]); return p.done && p.due && p.due <= today() });
  V.innerHTML = '<div class="tool"><h3>' + T.dueH + '</h3><div id="due"></div></div><div class="tool"><h3>' + T.mixH + '</h3><p class="mut">' + T.mixTxt + '</p><div id="mix"></div></div><div class="tool"><h3>' + T.contH + '</h3><div class="grid" id="cont"></div></div>';
  var dw = V.querySelector("#due");
  if (!due.length) dw.innerHTML = '<p class="mut">' + T.dueNone + "</p>";
  due.forEach(function (x) { var r = $('<div class="row due"><span><b>' + T.tabs[x[0]] + "</b> · " + esc(x[1].t) + '</span><button class="btn">' + T.review + "</button></div>"); r.style.setProperty("--c", COL[x[0]]); r.querySelector("button").onclick = function () { reviewLesson(x[0], x[1]) }; dw.appendChild(r) });
  var mw = V.querySelector("#mix"), pool = all().filter(function (x) { return pr(x[1]).done });
  if (!pool.length) mw.innerHTML = '<p class="mut">' + T.mixEmpty + "</p>"; else { var b = $('<button class="btn">' + T.mixGo + "</button>"); b.onclick = mixed; mw.appendChild(b) }
  var cw = V.querySelector("#cont");
  SUBJ.forEach(function (s) { var us = units(s); for (var i = 0; i < us.length; i++) if (!pr(us[i]).done) { cw.appendChild(card(s, us[i], i)); break } });
}

/* Quiz : options mélangées à chaque affichage, retour immédiat avec explication. */
function quiz(box, qs, onEnd) {
  var right = 0, n = 0;
  qs.forEach(function (q, i) {
    var d = $('<div class="q"><p>' + (i + 1) + ". " + esc(q[0]) + '</p><div class="opts"></div><div class="why"></div></div>'), o = d.querySelector(".opts");
    shuffle(q[1].map(function (t, j) { return [t, j] })).forEach(function (op) {
      var b = document.createElement("button"); b.textContent = op[0]; b.dataset.j = op[1];
      b.onclick = function () {
        o.querySelectorAll("button").forEach(function (x) { x.disabled = true; if (+x.dataset.j === q[2]) x.className = "r" });
        var ok = op[1] === q[2]; if (ok) right++; else b.className = "w"; n++;
        d.querySelector(".why").textContent = (ok ? T.right : T.wrong) + q[3];
        if (n === qs.length && onEnd) onEnd(right, qs.length);
      }; o.appendChild(b);
    }); box.appendChild(d);
  });
}
function lesson(s, u) {
  var p = pr(u), list = units(s), idx = list.indexOf(u); V.style.setProperty("--c", COL[s]); window.scrollTo(0, 0);
  var prev = list.filter(function (x) { return x !== u && pr(x).done });
  V.innerHTML = '<article class="lesson"><button class="back">' + T.back + "</button><h3>" + esc(u.t) + '</h3><div class="goals"><b>' + T.goals + "</b><ul>" +
    u.goals.map(function (g) { return "<li>" + esc(g) + "</li>" }).join("") + "</ul></div>" +
    (prev.length ? '<div class="warm"><h4>' + T.warm + '</h4><p class="mut">' + T.warmTxt + '</p><div id="wq"></div></div>' : "") +
    '<div class="body">' + u.body + "</div><h4>" + T.check + '</h4><div id="qz"></div><div class="score"></div><div class="exp"><h4>' + T.explain +
    '</h4><p class="mut">' + esc(u.explain) + '</p><textarea placeholder="' + T.explainPh + '"></textarea><small class="mut"></small></div></article>';
  V.querySelector(".back").onclick = function () { go(s) };
  if (prev.length) { var wq = []; shuffle(prev).slice(0, 2).forEach(function (x) { wq.push(x.quiz[Math.floor(Math.random() * x.quiz.length)]) }); quiz(V.querySelector("#wq"), wq) }
  var ta = V.querySelector("textarea"); ta.value = p.ex || "";
  ta.oninput = function () { var q = P[u.id] || {}; q.ex = ta.value; P[u.id] = q; save(); V.querySelector(".exp small").textContent = T.saved };
  quiz(V.querySelector("#qz"), u.quiz, function (r, n) {
    var q = P[u.id] || {}; q.best = Math.max(q.best || 0, r); var ok = r / n >= 0.8;
    if (ok && !q.done) { q.done = true; q.step = 0; q.due = addDays(IV[0]) }
    P[u.id] = q; save(); overall();
    var sc = V.querySelector(".score"); sc.innerHTML = T.score + " : " + r + "/" + n + " — " + (ok ? T.pass + IV[q.step || 0] + T.days : T.retry) + "<br><br>";
    var a = $('<button class="btn ghost">' + T.again + "</button>"); a.onclick = function () { lesson(s, u) }; sc.appendChild(a);
    if (idx < list.length - 1) { var b = $('<button class="btn">' + T.next + "</button>"); b.onclick = function () { lesson(s, list[idx + 1]) }; sc.appendChild(b) }
  });
}
function reviewLesson(s, u) {
  V.style.setProperty("--c", COL[s]); window.scrollTo(0, 0);
  V.innerHTML = '<article class="lesson"><button class="back">' + T.back + "</button><h3>" + T.reviewOf + esc(u.t) + '</h3><div id="qz"></div><div class="score"></div></article>';
  V.querySelector(".back").onclick = function () { go("today") };
  quiz(V.querySelector("#qz"), shuffle(u.quiz), function (r, n) {
    var q = P[u.id] || {}, ok = r / n >= 0.8; q.step = ok ? Math.min((q.step || 0) + 1, IV.length - 1) : 0; q.due = addDays(IV[q.step]); P[u.id] = q; save();
    var sc = V.querySelector(".score"); sc.innerHTML = T.score + " : " + r + "/" + n + " — " + (ok ? "✓ " : "") + IV[q.step] + T.days + "<br><br>";
    var b = $('<button class="btn">' + T.tabs.today + "</button>"); b.onclick = function () { go("today") }; sc.appendChild(b);
  });
}
function mixed() {
  var pool = []; all().forEach(function (x) { if (pr(x[1]).done) x[1].quiz.forEach(function (q) { pool.push(q) }) });
  window.scrollTo(0, 0); V.innerHTML = '<article class="lesson"><button class="back">' + T.back + "</button><h3>" + T.mixH + '</h3><div id="qz"></div><div class="score"></div></article>';
  V.querySelector(".back").onclick = function () { go("today") };
  quiz(V.querySelector("#qz"), shuffle(pool).slice(0, 10), function (r, n) { var sc = V.querySelector(".score"); sc.innerHTML = T.score + " : " + r + "/" + n + "<br><br>"; var b = $('<button class="btn">' + T.mixGo + "</button>"); b.onclick = mixed; sc.appendChild(b) });
}

/* Générateur de maths (programme Secondaire 2). */
function ri(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a }
function nz(a, b) { var n = 0; while (!n) n = ri(a, b); return n }
function sg(n) { return n < 0 ? "− " + (-n) : "+ " + n }
function fill(s, o) { return s.replace(/\{(\w)\}/g, function (m, k) { return o[k] }) }
var G = {
  eq: function () { var x = ri(-9, 12), a = ri(4, 9), c = ri(1, a - 1), b = ri(-12, 12), d = a * x + b - c * x; return { q: T.genQ.eq + a + "x " + sg(b) + " = " + c + "x " + sg(d), a: x } },
  sim: function () { var x = ri(-6, 9), y = ri(-6, 9), a = nz(1, 4), b = nz(1, 4), c = nz(1, 4), d = nz(-4, 4); if (a * d - b * c === 0) d++; if (a * d - b * c === 0) d++;
    return { q: T.genQ.sim + a + "x " + sg(b).replace(/ 1$/, " ") + "y = " + (a * x + b * y) + " ; " + c + "x " + sg(d) + "y = " + (c * x + d * y), a: x } },
  grad: function () { var m = nz(-5, 5), x1 = ri(-5, 5), dx = ri(1, 4), y1 = ri(-6, 6); return { q: T.genQ.grad + "(" + x1 + ", " + y1 + ") ; (" + (x1 + dx) + ", " + (y1 + m * dx) + ")", a: m } },
  pyth: function () { var t = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]][ri(0, 4)], k = ri(1, 3), a = t[0] * k, b = t[1] * k, c = t[2] * k;
    return Math.random() < .5 ? { q: fill(T.genQ.pyth1, { a: a, b: b }), a: c } : { q: fill(T.genQ.pyth2, { c: c, a: a }), a: b } },
  exp: function () { var p = nz(-7, 7), q = nz(-7, 7); return { q: fill(T.genQ.exp, { e: "(x " + sg(p) + ")(x " + sg(q) + ")" }), a: p + q } },
  prop: function () { var u = ri(2, 9) * 25, a = ri(2, 6), c = ri(2, 12); return { q: fill(T.genQ.prop, { a: a, b: u * a, c: c }), a: u * c } },
  quad: function () { var r = nz(-8, 8), s = nz(-8, 8); if (r === s) s++; return { q: T.genQ.quad + "x² " + sg(-(r + s)).replace("+ 0", "+ 0") + "x " + sg(r * s) + " = 0", a: Math.max(r, s) } }
};
function genTool() {
  var w = $('<div class="tool"><h3>' + T.genH + '</h3><p class="mut">' + T.genTxt + '</p><div class="row"><select></select><span class="mut st"></span></div><div class="prob"></div><div class="row"><input type="text" inputmode="numeric"><button class="btn">' + T.genCheck + '</button><button class="btn ghost">' + T.genNew + '</button></div><div class="fb"></div></div>');
  var sel = w.querySelector("select"), inp = w.querySelector("input"), fb = w.querySelector(".fb"), bs = w.querySelectorAll(".row .btn"), cp, st = 0;
  Object.keys(G).forEach(function (k) { var o = document.createElement("option"); o.value = k; o.textContent = T.gen[k]; sel.appendChild(o) });
  function nx() { cp = G[sel.value](); w.querySelector(".prob").textContent = cp.q.replace(/\+ -/g, "− ").replace(/([\s(=;,]|^)1x/g, "$1x").replace(/([\s(=;,])-(\d)/g, "$1−$2"); inp.value = ""; fb.textContent = ""; fb.className = "fb" }
  function ck() { var v = parseFloat(inp.value.replace("−", "-").replace(",", ".")); if (isNaN(v)) { fb.textContent = T.genNum; return }
    if (v === cp.a) { st++; fb.textContent = T.genOk; fb.className = "fb ok"; setTimeout(nx, 900) } else { st = 0; fb.textContent = T.genNo + cp.a; fb.className = "fb no" }
    w.querySelector(".st").textContent = st > 1 ? "🔥 " + st + T.inRow : "" }
  sel.onchange = nx; bs[0].onclick = ck; bs[1].onclick = nx; inp.onkeydown = function (e) { if (e.key === "Enter") ck() }; nx(); return w;
}

function methodView() {
  V.innerHTML = '<div class="tool"><h3>' + T.methodH + "</h3><ul>" + T.method.map(function (m) { return "<li>" + m + "</li>" }).join("") + "</ul></div>" +
    '<div class="tool"><h3>' + T.planH + "</h3><table>" + T.plan.map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + r[1] + "</td></tr>" }).join("") + "</table></div>" +
    '<div class="tool"><h3>' + T.writeH + '</h3><p class="mut">' + T.writeTxt + '</p><select id="pp"></select><p id="ppt"><b></b></p><textarea id="wr"></textarea><small class="mut" id="wc"></small></div>' +
    '<div class="tool"><h3>' + T.linksH + '</h3><ul class="links"><li><a href="https://www.khanacademy.org" target="_blank" rel="noopener">Khan Academy</a> (fr · en)</li><li><a href="https://phet.colorado.edu" target="_blank" rel="noopener">PhET</a> (fr · en)</li><li><a href="https://www.ck12.org" target="_blank" rel="noopener">CK-12</a> (en)</li></ul></div>';
  var pp = V.querySelector("#pp"), wr = V.querySelector("#wr");
  T.prompts.forEach(function (t, i) { var o = document.createElement("option"); o.value = i; o.textContent = (i + 1) + ". " + t.slice(0, 48) + "…"; pp.appendChild(o) });
  function ld() { V.querySelector("#ppt b").textContent = T.prompts[pp.value]; wr.value = ((P._w || {})[L + pp.value]) || ""; wc() }
  function wc() { V.querySelector("#wc").textContent = (wr.value.trim().match(/\S+/g) || []).length + T.words }
  pp.onchange = ld; wr.oninput = function () { P._w = P._w || {}; P._w[L + pp.value] = wr.value; save(); wc() }; ld();
}

shell();
var h = location.hash.slice(1); go(T.tabs[h] ? h : "today");
})();
