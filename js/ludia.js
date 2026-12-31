// Ľudia na našej stránke – zoznam pre cajove_drobnosti_ludia.html
// m = meno ako sa ukáže (priezvisko prvé), k = podľa čoho sa radí, t = skupina,
// p = true, ak o človeku na stránke píšeme viac (zelený riadok), r = rok na zoradenie podľa času
// (približný, null = nevieme), v = krátka veta (začína tým, kto to je), o = odkazy [text, adresa].
// Odkazy do čajového kalendára sem schválne nedávame (rozhodnutie 27. 11. 2026).
(function () {
  var G = ["Granátové jablko", "svet_caju_granatove_jablko.html"],
      I = ["Ibištek sudánsky", "svet_caju_ibistek_sudansky.html"],
      R = ["Ruža šípová", "svet_caju_ruza_sipova.html"],
      M = ["Mäta pieporná", "svet_caju_mata_pieporna.html"],
      V = ["Vanilka voňavá", "svet_caju_vanilka_vonava.html"],
      C = ["Cukor v šálke čaju", "svet_caju_cukor.html"],
      N = ["Kto je pán v medailóne?", "svet_caju_nelson.html"],
      L = ["Thomas Lipton a jeho čaj", "svet_caju_lipton.html"],
      S = ["Neznáma pani a vrecúško v konvičke", "zivot_zberatela_spisska.html"],
      OM = ["Od horiacej jamy k čaju na pumpe", "svet_caju_omv.html"],
      K = ["Knihy o čaji", "cajove_drobnosti_knihy.html"],
      KO = ["Nórsky čaj z Česka", "krabicky_kolonihagen.html"],
      CI = ["Citáty o čaji", "citaty.html"],
      Z = ["Zázvor", "svet_caju_zazvor.html"],
      KA = ["Kamélia japonská", "svet_caju_kamelia.html"],
      SK = ["Pohár plný čajov a konvička s piestom", "zivot_zberatela_skalica.html"],
      MT = ["Mikulášova truhlica s okienkami", "zivot_zberatela_dennik_2026_12_08.html"],
      PO = ["Posledné okienko", "zivot_zberatela_dennik_2026_12_24.html"],
      VK = ["Vianočné krabičky", "krabicky_vianocne.html"],
      J = ["Domček, ktorý si nemohli vziať domov", "svet_caju_jones.html"],     // ide na internet s Jonesom 21. 12. 2026
      TO = ["Tajný čaj v školskej knižnici", "svet_caju_tolkien.html", "2027-01-03"],
      BR = ["Krabička, ktorá sa číta prstami", "krabicky_leros_braill.html", "2027-01-04"],
      O = ["Jedenásť pravidiel pána Orwella", "svet_caju_orwell.html", "2027-01-12"],   // tretí údaj = dátum zverejnenia odkazu
      P3 = ["Tretie pristátie v prístave Meinl", "zivot_zberatela_dennik_2026_12_18.html", "2026-12-22"],
      PA = ["Dedičstvo, ktoré sa nedá minúť", "svet_caju_pa_aj_leng.html", "2027-04-14"];   // Pa Aj Leng – zverejní sa 14. 4. 2027
  function F(id, nazov) { return ["Vrecúška " + nazov, "moja_zbierka_firma.html?firma=" + id]; }

  window.LUDIA_SKUPINY = {
    ludia: "Skutoční ľudia",
    autori: "Autori kníh a kresieb",
    postavy: "Postavy z mýtov, Biblie a rozprávok",
    caj: "Mená na vrecúškach"
  };

  // h = slovo, ktoré sa má v článku nájsť a zafarbiť. Treba ho len vtedy, keď sa tam meno píše inak než tu;
  // "#v001&kto=..." otvorí rovno vrecúško 001. Inak si slovo zoznam odvodí sám z mena.
  // cely = články, ktoré sú celé o tomto človeku; odkaz ich otvorí od začiatku, bez skoku na meno.
  window.LUDIA = [
    // ---- Skutoční ľudia ----
    { t: "ludia", m: "Homér", k: "Homer", r: -750, v: "starogrécky básnik; po ňom nesú meno Homérske hymny", o: [G] },
    { t: "ludia", m: "Ovídius", k: "Ovidius", r: -43, v: "rímsky básnik (43 pred Kr. – asi 17 po Kr.)", o: [G] },
    { t: "ludia", m: "Dioskoridés", k: "Dioskorides", r: 50, v: "grécky lekár z 1. storočia, opísal liečivé rastliny", o: [I] },
    { t: "ludia", m: "Plínius Starší", k: "Plinius", r: 23, v: "rímsky učenec (23 – 79), napísal veľké dielo o prírode", o: [R] },
    { t: "ludia", m: "Matúš, svätý", k: "Matus", r: 30, v: "apoštol a evanjelista; v jeho evanjeliu sa spomína mäta", o: [M] },
    { t: "ludia", m: "Hildegarda z Bingenu, svätá", k: "Hildegarda", r: 1098, v: "nemecká abatiša a znalkyňa bylín (1098 – 1179)", o: [I] },
    { t: "ludia", m: "Po Ťü-i", k: "Po Tu-i", r: 772, v: "čínsky básnik (772 – 846), autor básne o ibišteku", o: [I] },
    { t: "ludia", m: "Meng Čchang", k: "Meng Cchang", r: 930, v: "čínsky panovník z 10. storočia, dal vysadiť ibišteky na hradby", o: [I] },
    { t: "ludia", p: true, m: "Kamel, Jiří Josef", k: "Kamel", r: 1661, v: "lekárnik z Brna (1661 – 1706), dostal sa až do Manily; volá sa po ňom kamélia", o: [KA] },
    { t: "ludia", m: "Linné, Carl", k: "Linne", r: 1707, v: "švédsky prírodovedec (1707 – 1778), dal rastlinám latinské mená", o: [G, KA] },
    { t: "ludia", m: "Dumas, Alexandre mladší", k: "Dumas", r: 1824, v: "francúzsky spisovateľ (1824 – 1895), autor Dámy s kaméliami", o: [KA] },
    { t: "ludia", m: "Duplessis, Marie", k: "Duplessis", r: 1824.1, v: "Parížanka (1824 – 1847), skutočná Dáma s kaméliami", o: [KA] },
    { t: "autori", m: "Lee, Harper", k: "Lee", r: 1926, v: "americká spisovateľka (1926 – 2016), autorka románu Nezabíjajte vtáčika", o: [KA] },
    { t: "ludia", m: "Verdi, Giuseppe", k: "Verdi", r: 1813, v: "taliansky skladateľ (1813 – 1901), autor opery La traviata", o: [KA] },
    { t: "ludia", m: "Ray, John", k: "Ray", r: 1627, v: "anglický prírodovedec (1627 – 1705), prvý opísal mätu piepornú", o: [M] },
    { t: "ludia", m: "Mičurin, Ivan", k: "Micurin", r: 1855, v: "ruský šľachtiteľ ovocia (1855 – 1935)", o: [V] },
    { t: "ludia", m: "Blanárik, Peter", k: "Blanarik", r: null, v: "slovenský vedec, učil pestovať rastliny v skúmavke", o: [V] },
    { t: "ludia", m: "Rudolf II.", k: "Rudolf", r: 1552, v: "cisár (1552 – 1612), sídlil v Prahe a miloval drahé kamene", o: [G] },
    { t: "ludia", m: "Mária Terézia", k: "Maria Terezia", r: 1717, v: "panovníčka (1717 – 1780), zakázala vyvážať surové české granáty", o: [G] },
    { t: "ludia", m: "Izabela Kastílska", h: "Izabela", k: "Izabela", r: 1451, v: "španielska kráľovná (1451 – 1504), dala granátové jablko do erbu", o: [G] },
    { t: "ludia", m: "Ferdinand Aragónsky", h: "Ferdinand", k: "Ferdinand", r: 1452, v: "španielsky kráľ (1452 – 1516), manžel kráľovnej Izabely", o: [G] },
    { t: "ludia", m: "Alžbeta II.", h: "Alžbety II", k: "Alzbeta", r: 1926, v: "britská kráľovná (1926 – 2022); Twinings bol jej dvorným dodávateľom", o: [F("twinings", "Twinings")] },
    { t: "ludia", m: "Ján z Boha, svätý", k: "Jan z Boha", r: 1495, v: "portugalský svätec (1495 – 1550), zakladateľ milosrdných bratov", o: [G] },
    { t: "ludia", m: "Boodt, Anselmus Boëtius de", k: "Boodt", r: 1550, v: "flámsky lekár cisára Rudolfa II. a znalec drahokamov (asi 1550 – 1632)", o: [G] },
    { t: "ludia", m: "Nelson, Horatio", cely: ["svet_caju_nelson.html"], k: "Nelson Horatio", p: true, r: 1758, v: "britský admirál (1758 – 1805)", o: [N] },
    { t: "ludia", m: "Nelson a Moate", h: "Nelson, Moate", k: "Nelson a Moate", p: true, r: 1880, v: "obchodníci s čajom z mesta Christchurch na Novom Zélande (19. storočie)", o: [N] },
    { t: "ludia", m: "Hanway, Jonas", k: "Hanway", r: 1712, v: "londýnsky obchodník a cestovateľ (1712 – 1786)", o: [C] },
    { t: "ludia", m: "Twining, Richard", k: "Twining", r: 1749, v: "londýnsky obchodník s čajom (1749 – 1824)", o: [C] },
    { t: "ludia", m: "Rad, Jakub Kryštof", k: "Rad", p: true, r: 1799, v: "riaditeľ cukrovaru v Dačiciach (1799 – 1871), vynálezca kocky cukru", o: [C] },
    { t: "ludia", m: "Albius, Edmond", h: "Edmond", k: "Albius", p: true, r: 1829, v: "chlapec z ostrova Réunion (1829 – 1880), naučil svet opeľovať vanilku", o: [V] },
    { t: "ludia", m: "Lipton, Thomas", cely: ["svet_caju_lipton.html"], h: "Thomas Lipton", k: "Lipton", p: true, r: 1848, v: "škótsky obchodník s čajom (1848 – 1931)", o: [L, F("lipton", "Lipton")] },
    { t: "ludia", m: "Meinl, Julius", k: "Meinl", r: 1862, v: "viedenský obchodník, jeho firma je z roku 1862", o: [F("julius_meinl", "Julius Meinl"), S, P3] },
    { t: "ludia", m: "Eilles, Joseph", k: "Eilles", r: 1873, v: "mníchovský obchodník, podľa firmy založil značku Eilles v roku 1873", o: [F("eilles", "Eilles")] },
    { t: "ludia", m: "Meßmer, Eduard", k: "Messmer", r: 1852, v: "nemecký obchodník, v roku 1852 otvoril v Baden-Badene obchod s čajom", o: [F("messmer", "Meßmer")] },
    { t: "ludia", m: "Harney, John", k: "Harney", r: 1970, v: "americký majster miešania čajov, v roku 1970 založil Harney & Sons", o: [F("harney_and_sons", "Harney & Sons")] },
    { t: "ludia", m: "Fredsted, Valdemar", k: "Fredsted", r: null, v: "zakladateľ dánskeho čajového domu Fredsted", o: [F("fredsted", "Fredsted")] },
    { t: "ludia", m: "Okakura Kakuzó", k: "Okakura", r: 1863, v: "japonský znalec umenia (1863 – 1913), autor Knihy o čaji", o: [CI, K, KA] },
    { t: "ludia", m: "Johnson, Samuel", k: "Johnson", r: 1709, v: "anglický spisovateľ (1709 – 1784), autor slovníka angličtiny", o: [CI] },
    { t: "ludia", m: "Boswell, James", k: "Boswell", r: 1740, v: "škótsky spisovateľ (1740 – 1795), životopisec Samuela Johnsona", o: [CI] },
    { t: "ludia", m: "Smith, Sydney", k: "Smith", r: 1771, v: "anglický kňaz a spisovateľ (1771 – 1845), známy svojím vtipom", o: [CI] },
    { t: "ludia", m: "Orwell, George", cely: ["svet_caju_orwell.html"], k: "Orwell", p: "2027-01-12", r: 1903, v: "anglický spisovateľ (1903 – 1950), autor kníh Zvieracia farma a 1984", o: [O, CI] },   // zelený riadok až od 12. 1. 2027
    { t: "ludia", m: "Lewis, C. S.", k: "Lewis", r: 1898, v: "britský spisovateľ (1898 – 1963), autor Letopisov Narnie", o: [CI] },
    { t: "ludia", m: "Hooper, Walter", k: "Hooper", r: 1931, v: "americký spisovateľ (1931 – 2020), tajomník a priateľ C. S. Lewisa", o: [CI] },
    { t: "ludia", m: "Pinero, Arthur Wing", k: "Pinero", r: 1855, v: "anglický divadelný autor (1855 – 1934)", o: [CI] },
    { t: "ludia", m: "Seton, Ernest Thompson", k: "Seton", r: 1860, v: "spisovateľ, maliar a prírodovedec (1860 – 1946)", o: [CI] },
    // doplnené 19. 12. 2026 – už na internete
    { t: "ludia", m: "Konfucius", k: "Konfucius", r: -551, v: "čínsky mudrc (551 – 479 pred n. l.), zázvor mal rád", o: [Z] },
    { t: "ludia", m: "Alžbeta I.", k: "Alzbeta I", p: true, r: 1533, v: "anglická kráľovná (1533 – 1603), dala piecť perníkových panáčikov", o: [Z] },
    { t: "ludia", m: "Čajkovskij, Piotr Iľjič", h: "Čajkovsk", k: "Cajkovskij", r: 1840, v: "ruský skladateľ (1840 – 1893), autor symfónie Zimné sny", o: [PO] },
    { t: "ludia", m: "Mecková, Nadežda von", k: "Meckova", r: 1831, v: "ruská podporovateľka hudby (1831 – 1894), dlhé roky pomáhala Čajkovskému", o: [PO] },
    { t: "ludia", m: "Plicka, Karol", k: "Plicka", r: 1894, v: "slovenský fotograf a filmár (1894 – 1987), nakrútil film Zem spieva", o: [MT] },
    // ide na internet s Jonesom 21. 12. 2026
    { t: "ludia", m: "Taylor, James", k: "Taylor", r: 1835, v: "škótsky plantážnik (1835 – 1892), začal na Cejlóne pestovať čaj", o: [J] },
    { t: "ludia", m: "Jones, Arthur Frederick", h: { "svet_caju_jones.html": "Arthur", "moja_zbierka_firma.html?firma=jones": "Jones" }, k: "Jones Arthur", p: true, r: 1912, v: "britský obchodník, v roku 1912 založil v Colombe čajovú firmu", o: [J, F("jones", "Jones")] },
    { t: "ludia", m: "Jones, Dennis a Alan", h: "Dennis", k: "Jones Dennis", p: true, r: null, v: "synovia A. F. Jonesa, spolu s otcom viedli čajovú firmu", o: [J] },
    { t: "ludia", m: "Fernando, Merrill J.", h: "Merrill", k: "Fernando Merrill", p: true, r: 1930, v: "srílanský ochutnávač čaju (1930 – 2023), zakladateľ čaju Dilmah", o: [J] },
    { t: "ludia", m: "Fernando, Dilhan a Malik", h: "Dilhan", k: "Fernando Dilhan", r: null, v: "synovia Merrilla Fernanda, z ich mien vzniklo meno Dilmah", o: [J] },
    // doplnené 20. 12. 2026 – plavčík v prístave Meinl
    { t: "ludia", m: "Kolschitzky, Georg Franz", od: "2026-12-22", k: "Kolschitzky", p: true, r: 1640, v: "posol pri obliehaní Viedne (1640 – 1694), podľa legendy otvoril prvú kaviareň", o: [P3] },
    { t: "ludia", m: "Diodato, Johannes", od: "2026-12-22", k: "Diodato", r: 1685, v: "arménsky obchodník, v roku 1685 otvoril vo Viedni kaviareň", o: [P3] },
    { t: "ludia", m: "Thun, Matteo", od: "2026-12-22", k: "Thun", r: 1952, v: "taliansky dizajnér (nar. 1952), v roku 2004 zjednodušil logo Julius Meinl na červenú siluetu", o: [P3] },
    // doplnené 29. 12. 2026 – rozhovor o OMV
    { t: "ludia", m: "Medlen, Ján", k: "Medlen", p: true, r: 1913, v: "roľník z Gbelov (zomrel 1944), pri kopaní kanálov objavil zemný plyn", o: [OM] },
    { t: "ludia", m: "Vetters, Hermann", k: "Vetters", r: 1914, v: "viedenský geológ, v roku 1914 písal o ropnom náleze v Gbeloch", o: [OM] },
    { t: "ludia", m: "Ottillingerová, Margarethe", k: "Ottillingerova", p: true, r: 1919, v: "rakúska manažérka (1919 – 1992), jediná žena vo vedení firmy ÖMV", o: [OM] },
    // ide na internet s Orwellom 12. 1. 2027
    { t: "ludia", m: "Tolkien, J. R. R.", cely: ["svet_caju_tolkien.html"], od: "2027-01-03", k: "Tolkien", p: true, r: 1892, v: "anglický spisovateľ (1892 – 1973), autor Hobita a Pána prsteňov", o: [TO] },
    { t: "ludia", m: "Brattová, Edith", od: "2027-01-03", k: "Brattova", v: "Tolkienova manželka, spolu hádzali kocky cukru do klobúkov", o: [TO] },
    { t: "ludia", m: "Gilson, Rob", od: "2027-01-03", k: "Gilson", v: "syn riaditeľa školy, člen Tolkienovho čajového klubu", o: [TO] },
    { t: "ludia", m: "Wiseman, Christopher", od: "2027-01-03", k: "Wiseman", v: "člen Tolkienovho čajového klubu, Tolkien po ňom pomenoval syna", o: [TO] },
    { t: "ludia", m: "Smith, Geoffrey Bache", od: "2027-01-03", k: "Smith", v: "básnik, člen Tolkienovho čajového klubu", o: [TO] },
    { t: "ludia", m: "Barnsley, Thomas", od: "2027-01-03", k: "Barnsley", v: "člen Tolkienovho čajového klubu s prezývkou Čajový koláčik", o: [TO] },
    { t: "ludia", m: "Braille, Louis", h: "Louis Braille", od: "2027-01-04", k: "Braille", p: true, r: 1809, v: "Francúz (1809 – 1852), vymyslel písmo pre nevidiacich z vypuklých bodiek", o: [BR] },
    { t: "ludia", m: "Barbier, Charles", od: "2027-01-04", k: "Barbier", r: 1767, v: "Francúz (1767 – 1841), vymyslel písmo z dvanástich bodiek", o: [BR] },
    { t: "ludia", m: "Fryc, Adolf", od: "2027-01-04", k: "Fryc", v: "zakladateľ ústavu pre nevidiacich v Levoči, doplnil do Braillovho písma slovenské písmená", o: [BR] },
    { t: "ludia", m: "Fisher, Ronald", od: "2027-01-12", k: "Fisher", r: 1890, v: "britský štatistik (1890 – 1962), skúšal ochutnávanie čaju na ôsmich šálkach", o: [O] },
    { t: "ludia", m: "Bristolová, Muriel", od: "2027-01-12", k: "Bristolova", r: 1888, v: "britská vedkyňa (1888 – 1950), spoznala, čo sa nalialo prvé: čaj či mlieko", o: [O] },

    // ---- Autori kníh a kresieb ----
    { t: "autori", m: "Roussin, Antoine", k: "Roussin", r: 1819, v: "litograf z ostrova Réunion (1819 – 1894), nakreslil Edmonda", o: [V] },
    { t: "autori", m: "Thomé, Otto Wilhelm", k: "Thome", r: 1840, v: "nemecký botanik a kresliar rastlín (1840 – 1925)", o: [R] },
    { t: "autori", m: "Köhler, Hermann Adolph", k: "Kohler", r: 1834, v: "nemecký lekár a chemik (1834 – 1879), podľa neho sa volá kniha kresieb liečivých rastlín", o: [M, V, KA] },
    { t: "autori", m: "Čtvrtek, Václav", h: "#v001&kto=Václava Čtvrtka", k: "Ctvrtek", r: 1911, v: "český spisovateľ rozprávok (1911 – 1976), vymyslel Kremienka a Vochomúrku", o: [F("veltatea", "VeltaTea")] },
    { t: "autori", m: "Smetana, Zdeněk", k: "Smetana", r: 1925, v: "český ilustrátor (1925 – 2016), nakreslil Kremienka a Vochomúrku", o: [F("veltatea", "VeltaTea")] },
    { t: "autori", m: "Mozoláková, Diana", k: "Mozolakova", r: null, v: "autorka knihy Liečivá sila divokých byliniek", o: [K] },
    { t: "autori", m: "Dugasová, Aurélia", k: "Dugasova", r: null, v: "spoluautorka atlasu Babkine bylinky", o: [K] },
    { t: "autori", m: "Dugas, Dionýz", h: "Dionýz", k: "Dugas", r: null, v: "spoluautor atlasu Babkine bylinky", o: [K] },
    { t: "autori", m: "Chaudhuri, K. N.", k: "Chaudhuri", r: null, v: "historik, písal o obchode Východoindickej spoločnosti", o: [C] },
    { t: "autori", m: "Richardson, D.", k: "Richardson", r: null, v: "historik, písal o cukre a obchode v 18. storočí", o: [C] },
    { t: "autori", m: "Hutková", k: "Hutkova", r: null, v: "historička, písala o predaji čaju v Británii", o: [C] },
    // doplnené 19. 12. 2026 – už na internete
    { t: "autori", m: "Brezina, Peter", k: "Brezina", r: null, v: "spoluautor článku Záhorského múzea o skalickom zázvorníku", o: [SK] },
    { t: "autori", m: "Drahošová, Viera", k: "Drahosova", r: null, v: "spoluautorka článku Záhorského múzea o skalickom zázvorníku", o: [SK] },
    { t: "autori", m: "Kunec, Patrik", k: "Kunec", r: null, v: "autor fotografie skalického Kostola Najsvätejšej Trojice", o: [SK] },

    { t: "autori", m: "Binder, Joseph", od: "2026-12-22", k: "Binder", r: 1898, v: "viedenský grafik (1898 – 1972), v roku 1924 nakreslil chlapca s fezom pre Julius Meinl", o: [P3] },

    // ---- Postavy z mýtov, Biblie a rozprávok ----
    { t: "postavy", m: "Hádes", k: "Hades", v: "grécky boh podsvetia", o: [G, M] },
    { t: "postavy", m: "Perzefona", h: { "svet_caju_mata_pieporna.html": "Persefón" }, k: "Perzefona", p: true, v: "grécka bohyňa, dcéra Deméter; zjedla zrnká granátového jablka", o: [G, M] },
    { t: "postavy", m: "Deméter", k: "Demeter", v: "grécka bohyňa úrody, matka Perzefony", o: [G] },
    { t: "postavy", m: "Pa Aj Leng", od: "2027-04-14", k: "Pa Aj Leng", p: true, v: "čajový predok národa Blangov z povestí; svojim potomkom nechal čajové stromy", o: [PA] },
    { t: "postavy", m: "Minthé", k: "Minthe", p: true, v: "nymfa z gréckej povesti, premenená na mätu", o: [M] },
    { t: "postavy", m: "Adam", k: "Adam", v: "biblická postava, prvý človek", o: [G] },
    { t: "postavy", m: "Eva", k: "Eva", v: "biblická postava, prvá žena", o: [G] },
    { t: "postavy", m: "Xanat, princezná", k: "Xanat", p: true, v: "postava z legendy Totonakov o vanilke", o: [V] },
    { t: "postavy", m: "Krakonoš", k: "Krakonos", v: "vládca Krkonôš z českých povestí", o: [F("krakonosovo", "Krakonošovo čarobejlí")] },
    { t: "postavy", m: "Kremienok", h: "#v001&kto=Kremienok", k: "Kremienok", v: "rozprávková postavička Václava Čtvrtka", o: [F("veltatea", "VeltaTea")] },
    { t: "postavy", m: "Vochomúrka", h: "#v001&kto=Vochomúrka", k: "Vochomurka", v: "rozprávková postavička Václava Čtvrtka", o: [F("veltatea", "VeltaTea")] },
    { t: "postavy", m: "Perníček", k: "Pernicek", p: true, v: "rozprávkový perníkový panáčik, v Shrekovi sa volá Gingy", o: [Z] },
    { t: "postavy", m: "Santa Claus", k: "Santa Claus", v: "vianočný starček s darčekmi, máva pred domčekom Jones", o: [VK, J] },   // J až 21. 12.

    // ---- Mená na vrecúškach ----
    { t: "caj", m: "Earl Grey", k: "Earl Grey", v: "meno čaju podľa britského premiéra Charlesa Greya, grófa Greya (1764 – 1845)", o: [F("twinings", "Twinings"), F("sonnentor", "Sonnentor"), F("pickwick", "Pickwick"), F("teekanne", "Teekanne")] },
    { t: "caj", m: "Mary Grey", k: "Mary Grey", v: "meno čaju Sonnentor, ovocná obdoba čaju Earl Grey", o: [F("sonnentor", "Sonnentor")] },
    { t: "caj", m: "Lord Nelson", cely: ["svet_caju_nelson.html"], k: "Lord Nelson", p: true, v: "meno značky čaju obchodov Lidl", o: [N, F("lord_nelson", "Lord Nelson"), KO] },
    { t: "caj", m: "Sir Winston", k: "Sir Winston", v: "meno značky čaju; na logu je pán v cylindri", o: [F("sir_winston", "Sir Winston Tea")] },
    { t: "caj", m: "Pickwick", k: "Pickwick", v: "meno značky čaju podľa pána Pickwicka z románu Charlesa Dickensa", o: [F("pickwick", "Pickwick")] }
  ];
  // Dátum zverejnenia (pomocník je v sekcie.js): riadok s od: sa ukáže až v ten deň,
  // odkaz s tretím údajom (dátum) tiež, a p: "RRRR-MM-DD" znamená zelený riadok až od toho dňa.
  if (window.ZVEREJNI) {
    window.LUDIA = window.ZVEREJNI(window.LUDIA);
    window.LUDIA.forEach(function (x) {
      if (typeof x.p === "string") x.p = window.ZVEREJNENE(x.p);
      if (x.o) x.o = x.o.filter(function (a) { return window.ZVEREJNENE(a[2]); });
    });
  }
})();
