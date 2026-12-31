// Čajový kalendár. Poradie v zozname nevadí, stránka si ho zoradí sama.
// rok: ak nie je známy alebo nejde o výročie, nechať null.
// priblizne: true, ak presný deň nie je známy.
// vlastny: true pri našich vlastných vymyslených sviatkoch (dostanú hviezdičku).
// druh: aký je to deň – jedno zo slov v zozname KALENDAR_DRUHY nižšie.
// odkaz: stránka, kde je o tom dni viac (ak taká je), napr. "moja_zbierka_firma.html?firma=lipton".
// odkaz_text: čo sa napíše na odkaz.
window.KALENDAR = [
  {
    den: 8, mesiac: 12, rok: 1958,
    nazov: "Strieborná plaketa z Moskvy",
    popis: "Na striebornej plakete je ruský nápis MOCKBA (Moskva) a dátum 8. decembra 1958. Z vďaky ju dostal Merrill Fernando od rodiny Jonesovcov – chlapec, ktorého kedysi prijali za učňa. V tom čase firma Jones ako jediná vyvážala cejlónsky čaj do Sovietskeho zväzu. Plaketa potom visela v Merrillovej kancelárii.",
    priblizne: false, vlastny: false, druh: "predmet",
    odkaz: "svet_caju_jones.html", odkaz_text: "Príbeh firmy Jones a Merrilla"
  },
  {
    den: 10, mesiac: 5, rok: 1848,
    nazov: "Narodil sa Thomas Lipton",
    popis: "V škótskom Glasgowe sa narodil obchodník Thomas Lipton. Jeho meno dodnes nesie jedna z najznámejších čajových značiek na svete.",
    priblizne: false, vlastny: false, druh: "osobnost",
    odkaz: "svet_caju_lipton.html#thomas", odkaz_text: "Príbeh Thomasa Liptona"
  },
  {
    den: 3, mesiac: 1, rok: 1892,
    nazov: "Narodil sa J. R. R. Tolkien",
    popis: "Autor Hobita a Pána prsteňov mal ako žiak s kamarátmi tajný čajový klub. Tretieho januára o deviatej večer mu ľudia na celom svete pripíjajú na počesť. Alkohol to byť nemusí, pokojne aj čaj.",
    priblizne: false, vlastny: false, druh: "osobnost",
    odkaz: "svet_caju_tolkien.html", odkaz_text: "Tajný čaj v školskej knižnici", odkaz_od: "2027-01-03"   // odkaz sa ukáže až 3. 1. 2027 (v deň narodenín)
  },
  {
    den: 4, mesiac: 1, rok: 1809,
    nazov: "Narodil sa Louis Braille",
    popis: "Na jeho narodeniny pripadá Svetový deň Braillovho písma. Písmo z vypuklých bodiek čítajú nevidiaci prstami. Vedeli ste, že ho nájdete aj na niektorých krabičkách čaju?",
    priblizne: false, vlastny: false, druh: "osobnost",
    odkaz: "krabicky_leros_braill.html", odkaz_text: "Krabička, ktorá sa číta prstami", odkaz_od: "2027-01-04"   // odkaz sa ukáže až 4. 1. 2027 (v deň sviatku)
  },
  {
    den: 12, mesiac: 1, rok: 1946,
    nazov: "Orwell a jedenásť pravidiel čaju",
    popis: "George Orwell, autor kníh Zvieracia farma a 1984, uverejnil v londýnskych novinách jedenásť rád, ako pripraviť dokonalý čaj. Viete, ako znie tá posledná?",
    priblizne: false, vlastny: false, druh: "osobnost",
    odkaz: "svet_caju_orwell.html", odkaz_text: "Jedenásť pravidiel pána Orwella", odkaz_od: "2027-01-12"   // odkaz sa ukáže až 12. 1. 2027 (dátum zverejnenia)
  },
  {
    den: 23, mesiac: 1, rok: 1843,
    nazov: "Narodila sa kocka cukru",
    popis: "Jakub Kryštof Rad, riaditeľ cukrovaru v Dačiciach na Morave, dostal patent na lis na kocky cukru. Predával ich ako „čajový cukor“. Podľa rozprávania ho k tomu priviedla manželka, ktorá sa porezala pri sekaní cukrovej homole.",
    priblizne: false, vlastny: false, druh: "predmet",
    odkaz: "svet_caju_cukor.html#kocka", odkaz_text: "Cukor v šálke čaju"
  },
  {
    den: 18, mesiac: 1, rok: 1946,
    nazov: "Do kín prišli Harveyho dievčatá",
    popis: "V amerických kinách mal premiéru film „The Harvey Girls“ s Judy Garlandovou. Rozpráva o čašníčkach, ktoré obsluhovali v jedálňach pri železnici na Divokom západe. Hovorí sa, že mali tajný kód: podľa toho, ako položili šálku, vedela kolegyňa, či naliať kávu, horúci čaj, ľadový čaj alebo mlieko.",
    priblizne: false, vlastny: false, druh: "historia"
  },
  {
    den: 9, mesiac: 2, rok: 1901,
    nazov: "Zomrel Fred Harvey",
    popis: "Zomrel Fred Harvey, muž, ktorý na Divokom západe otvoril sieť jedální pri železnici. Od roku 1883 v nich obsluhovali čašníčky, ktorým sa hovorilo Harveyho dievčatá. Vraveli o ňom, že dal západu jedlo aj manželky.",
    priblizne: false, vlastny: false, druh: "osobnost"
  },
  {
    den: 21, mesiac: 5, rok: null,
    nazov: "Medzinárodný deň čaju",
    popis: "Deň čaju vyhlásila Organizácia Spojených národov. Prvýkrát sa oslavoval v roku 2020.",
    priblizne: false, vlastny: false, druh: "sviatok", den_caju: true
  },
  // Shankang – nápad Uja Ľuba 22. 12. 2026. Deň sa riadi mesačným kalendárom; v roku 2027 to je 14.–17. 4.
  // Článok o Pa Aj Lengovi vyjde v deň sviatku 14. 4. 2027 (rozhodol Ujo Ľubo 22. 12. 2026).
  {
    den: 14, mesiac: 4, rok: null,
    nazov: "Shankang – sviatok čajového predka",
    popis: "Na čajovej hore Ťing-maj v čínskej provincii Jün-nan slávia Blangovia štyri dni sviatok svojho čajového predka Pa Aj Lenga. Podľa povesti im pred tisíc rokmi zanechal dedičstvo, ktoré ich živí dodnes. Viete aké?",
    priblizne: true, vlastny: false, druh: "sviatok",
    odkaz: "svet_caju_pa_aj_leng.html", odkaz_text: "Dedičstvo, ktoré sa nedá minúť", odkaz_od: "2027-04-14"   // odkaz sa ukáže až 14. 4. 2027 (v deň sviatku)
  },
  {
    den: 2, mesiac: 10, rok: 1931,
    nazov: "Zomrel Thomas Lipton",
    popis: "Zakladateľ čajovej značky Lipton zomrel v Londýne. Pochovaný je v rodnom Glasgowe. Celý život túžil vyhrať slávne preteky jácht – päťkrát to skúsil a päťkrát prehral, no vždy s úsmevom.",
    priblizne: false, vlastny: false, druh: "osobnost",
    odkaz: "svet_caju_lipton.html#thomas", odkaz_text: "Príbeh Thomasa Liptona"
  },
  {
    den: 15, mesiac: 12, rok: null,
    nazov: "Deň čaju v krajinách, kde čaj rastie",
    popis: "Pamätný deň ľudí, ktorí čaj pestujú a oberajú. V roku 2005 sa v Naí Dillí prihlásilo k spoločnému vyhláseniu jedenásť čajových krajín, medzi nimi India, Srí Lanka či Nepál.",
    priblizne: false, vlastny: false, druh: "sviatok", den_caju: true,
    odkaz: "svet_caju_den_caju.html", odkaz_text: "Deň čaju, ktorý patrí oberačom"
  },
  {
    den: 16, mesiac: 12, rok: 1773,
    nazov: "Bostonské pitie čaju",
    popis: "Americkí osadníci na protest proti britským daniam vysypali do bostonského prístavu stovky truhlíc čaju. Udalosť patrí k začiatkom americkej revolúcie.",
    priblizne: false, vlastny: false, druh: "historia",
    odkaz: "svet_caju_boston.html", odkaz_text: "Mimoriadne vydanie: Čaj v mori!"
  }
  // Náš sviatok – stránka prvý raz vyšla na internete 8. 11. 2026
  ,{
    den: 8, mesiac: 11, rok: 2026,
    nazov: "Narodeniny Sveta čajových vrecúšok",
    popis: "V tento deň sa táto stránka prvý raz ukázala na internete. Všetko najlepšie – a dajme si na to šálku čaju!",
    priblizne: false, vlastny: true, druh: "vlastny"
  }
  // Edmond – deň narodenia nepoznáme, pripomíname si ho na meniny Edmunda (rozhodol Ujo Lubo 28. 11. 2026)
  ,{
    den: 1, mesiac: 12, rok: null,
    nazov: "Meniny Edmunda – spomíname na Edmonda",
    popis: "Kedy sa Edmond z ostrova Réunion narodil, nevie nikto. Tak si ho pripomíname aspoň v deň, keď má u nás meniny Edmund. Ako dvanásťročný chlapec, ktorý žil na plantáži ako otrok, vymyslel v roku 1841 jednoduchý spôsob, ako ručne opeliť kvet vanilky.",
    priblizne: false, vlastny: false, druh: "osobnost",
    odkaz: "svet_caju_vanilka_vonava.html#edmond", odkaz_text: "Chlapec, ktorý naučil svet pestovať vanilku"
  }
];

// Druhy dní: značka, ktorá sa ukáže pred názvom, a jej vysvetlenie v legende.
window.KALENDAR_DRUHY = {
  historia: { znacka: "📜", nazov: "historická udalosť" },
  osobnost: { znacka: "👤", nazov: "osobnosť" },
  sviatok:  { znacka: "🍵", nazov: "čajový sviatok" },
  firma:    { znacka: "🏭", nazov: "firma a značka" },
  rastlina: { znacka: "🌿", nazov: "rastlina a zber" },
  predmet:  { znacka: "🫖", nazov: "predmet a vynález" },
  vlastny:  { znacka: "⭐", nazov: "náš vlastný sviatok" }
};
// Dátum zverejnenia (pomocník je v sekcie.js): deň s od: sa ukáže až v ten deň,
// odkaz s odkaz_od: sa pridá až v ten deň (dovtedy je deň v kalendári len ako upútavka).
if (window.ZVEREJNI) {
  window.KALENDAR = window.ZVEREJNI(window.KALENDAR);
  window.KALENDAR.forEach(function (u) {
    if (u.odkaz_od && !window.ZVEREJNENE(u.odkaz_od)) { delete u.odkaz; delete u.odkaz_text; }
  });
}
