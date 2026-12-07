/* Navigation commune de desalin.org : sections × langues (fr, ht, en, es, pt). */
(function () {
var P = {
  home:     { fr: "/", ht: "/ht/", en: "/en/", es: "/es/", pt: "/pt/" },
  history:  { fr: "/histoire/", ht: "/ht/istwa/", en: "/en/history/", es: "/es/historia/", pt: "/pt/historia/" },
  docs:     { fr: "/documents/", ht: "/ht/dokiman/", en: "/en/documents/", es: "/es/documentos/", pt: "/pt/documentos/" },
  culture:  { fr: "/culture/", ht: "/ht/kilti/", en: "/en/culture/", es: "/es/cultura/", pt: "/pt/cultura/" },
  cuisine:  { fr: "/cuisine/", ht: "/ht/manje/", en: "/en/cuisine/", es: "/es/cocina/", pt: "/pt/culinaria/" },
  world:    { fr: "/monde/", ht: "/ht/mond/", en: "/en/world/", es: "/es/mundo/", pt: "/pt/mundo/" },
  speeches: { fr: "/discours/", ht: "/ht/diskou/", en: "/en/speeches/", es: "/es/discursos/", pt: "/pt/discursos/" },
  vodou:    { fr: "/vodou/", ht: "/ht/vodou/", en: "/en/vodou/", es: "/es/vudu/", pt: "/pt/vodu/" },
  learn:    { fr: "/academy/", ht: "/academy/", en: "/academy/", es: "/academy/", pt: "/academy/" }
};
var N = {
  history: { fr: "Qui est qui", ht: "Kiyès ki kiyès", en: "Who's who", es: "Quién es quién", pt: "Quem é quem" },
  docs:    { fr: "Documents", ht: "Dokiman", en: "Documents", es: "Documentos", pt: "Documentos" },
  culture: { fr: "Culture", ht: "Kilti", en: "Culture", es: "Cultura", pt: "Cultura" },
  cuisine: { fr: "Cuisine", ht: "Manje", en: "Cuisine", es: "Cocina", pt: "Culinária" },
  world:   { fr: "Haïti dans le monde", ht: "Ayiti nan mond lan", en: "Haiti in the world", es: "Haití en el mundo", pt: "Haiti no mundo" },
  speeches: { fr: "Discours", ht: "Diskou", en: "Speeches", es: "Discursos", pt: "Discursos" },
  vodou:   { fr: "Vodou", ht: "Vodou", en: "Vodou", es: "Vudú", pt: "Vodu" },
  learn:   { fr: "Apprendre", ht: "Aprann", en: "Learn", es: "Aprender", pt: "Aprender" }
};
var LG = [["fr", "FR"], ["ht", "KR"], ["en", "EN"], ["es", "ES"], ["pt", "PT"]];
window.SITE = {
  paths: P, names: N,
  bar: function (section, lang) {
    var langs = LG.map(function (x) { return x[0] === lang ? "<b>" + x[1] + "</b>" : '<a href="' + P[section][x[0]] + location.hash + '" hreflang="' + x[0] + '">' + x[1] + "</a>" }).join(" · ");
    var links = ["history", "speeches", "docs", "culture", "cuisine", "vodou", "world", "learn"].map(function (k) { return k === section ? "<b>" + N[k][lang] + "</b>" : '<a href="' + P[k][lang] + '">' + N[k][lang] + "</a>" }).join("");
    return '<div class="hrow"><a href="' + P.home[lang] + '">← desalin.org</a><span class="lg">' + langs + '</span></div><div class="snav">' + links + "</div>";
  }
};
})();
