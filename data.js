/* =====================================================================
   DONNÉES DU PORTFOLIO — c'est ici que vous modifiez le contenu.
   Pour ajouter un certificat ou un projet, copiez un bloc existant.
   N'écrivez que des informations vérifiées.
   ===================================================================== */

/* ---------- Coordonnées (à vérifier avant publication) ---------- */
const CONTACT = {
  email: "VOTRE_EMAIL@example.com",          // ← remplacez par votre adresse
  linkedin: "https://www.linkedin.com/",      // ← remplacez par l'URL exacte de votre profil
  whatsapp: "https://wa.me/212629301624",     // WhatsApp : +212 629301624
  telephone: "0629301624",
  github: "https://github.com/elamraouihamza278-commits"
};

/* ---------- Statistiques de visite (optionnel) ----------
   Laissez vide tant que GoatCounter n'est pas configuré.
   Exemple : goatcounter: "hamza-portfolio"  →  https://hamza-portfolio.goatcounter.com  */
const STATS = { goatcounter: "" };

/* ---------- Projets Tinkercad (carrousel) ---------- */
const TINKERCAD = [
  {
    titre: "Powerful Stantia",
    sous: "Circuit Arduino Uno · moteurs, servomoteur et capteurs ultrasoniques",
    texte: "Circuit réalisé sur Tinkercad autour d’une carte Arduino Uno. Il comporte deux moteurs DC, un servomoteur, deux capteurs ultrasoniques HC-SR04, un circuit intégré de pilotage des moteurs, une alimentation par pile 9 V et une LED, avec un programme en C++. D’après les commentaires du code, le premier capteur est lié au servomoteur et le second est placé en bas du robot.",
    tags: ["Arduino Uno", "C / C++", "HC-SR04", "Servomoteur", "Moteurs DC"],
    image: "images/tinkercad-powerful-stantia.jpg",
    alt: "Capture du circuit Powerful Stantia et de son code sur Tinkercad",
    lien: "https://www.tinkercad.com/things/iycOlzD1g6S-powerful-stantia"
  },
  {
    titre: "Epic Kup",
    sous: "Circuit Arduino Uno · écran LCD I²C, clavier 4×4 et servomoteur",
    texte: "Circuit réalisé sur Tinkercad autour d’une carte Arduino Uno. Il associe un écran LCD 16×2 en I²C, un clavier matriciel 4×4, un servomoteur et une LED avec sa résistance. Le programme en C++ utilise les bibliothèques LiquidCrystal_I2C, Wire, Servo et Keypad.",
    tags: ["Arduino Uno", "C / C++", "LCD I²C", "Clavier 4×4", "Servomoteur"],
    image: "images/tinkercad-epic-kup.jpg",
    alt: "Capture du circuit Epic Kup et de son code sur Tinkercad",
    lien: "https://www.tinkercad.com/things/ajVa392noFY-epic-kup"
  }
];

/* ---------- Projets : du plus récent au plus ancien ----------
   Ordre d'affichage sur la page : Missions freelance (carrousel), puis cette liste,
   puis le carrousel Tinkercad en dernier (voir index.html).
   Champs : id, date, type, titre, resume, tags, image, [fit], [galerie], [paragraphes],
            [listes], [video], [liens], [credit], [apercu]                     */
const PROJETS = [
  {
    id: "rf-filtre-2g4",
    top: true,
    cats: ["rf"],
    date: "12/2026",
    type: "CONCEPTION RF · LTSPICE · CST STUDIO SUITE",
    titre: "Conception, Synthèse Théorique et Simulation Électromagnétique 3D d'un Filtre Passe-Bas Microbande (Stepped-Impedance) à 2,4 GHz",
    resume: "Filtre passe-bas de Butterworth d’ordre 5 pour la bande ISM 2,4 GHz : synthèse théorique, validation sous LTspice, puis implémentation microbande et simulation électromagnétique 3D sous CST Studio Suite.",
    paragraphes: [],
    etapes: [
      {
        src: "images/rf-filtre-ltspice-schema.jpg",
        alt: "Schéma LTspice du filtre passe-bas de Butterworth d’ordre 5",
        titre: "1. Cahier des Charges, Synthèse Théorique et Circuit Idéal (LTspice)",
        textes: [
          "Objectif : concevoir un filtre passe-bas RF pour la bande ISM 2,4 GHz (Wi-Fi / Bluetooth), valider sa réponse fréquentielle idéale sous LTspice, puis réaliser son implémentation planaire et sa simulation électromagnétique 3D sous CST Studio Suite afin d’analyser les effets parasites réels.",
          "Architecture : filtre en échelle d’ordre n = 5 (3 capacités parallèles et 2 inductances série, topologie symétrique) avec une approximation de Butterworth, c’est-à-dire une réponse à plat maximal dans la bande passante et une atténuation de −3 dB à la fréquence de coupure.",
          "Synthèse : les coefficients normalisés du prototype de Butterworth (n = 5) sont g1 = g5 = 0,618, g2 = g4 = 1,618 et g3 = 2,000. Leur dénormalisation pour fc = 2,4 GHz (ωc = 1,508 × 10^10 rad/s) et 50 Ω donne C1 = C5 = 0,82 pF, C3 = 2,65 pF et L2 = L4 = 5,36 nH, valeurs utilisées dans le schéma LTspice ci-dessus."
        ],
        tableaux: [
          { titre: "Cahier des charges et paramètres technologiques",
            entetes: ["Paramètre", "Valeur"],
            lignes: [
              ["Architecture", "Passe-bas en échelle, ordre n = 5"],
              ["Approximation", "Butterworth (plat maximal)"],
              ["Fréquence de coupure fc", "2,4 GHz"],
              ["Impédances d’entrée / sortie", "50 Ω"],
              ["Substrat", "FR-4, εr = 4,3, épaisseur h = 0,8 mm"],
              ["Métallisation (PEC)", "t = 0,035 mm (35 µm)"]
            ] }
        ]
      },
      {
        src: "images/rf-filtre-ltspice-sparam.jpg",
        alt: "Paramètres S11 et S21 du filtre idéal sous LTspice",
        titre: "2. Simulation du Circuit Idéal sous LTspice (analyse .ac et .net)",
        textes: [
          "Analyse petits signaux (.ac de 100 kHz à 100 GHz) et extraction des paramètres S avec la directive .net, sur le circuit à éléments localisés."
        ],
        items: [
          "S21 plat à 0 dB dans la bande passante.",
          "Point de coupure à −3,0 dB à 2,40 GHz : S11 et S21 se croisent exactement, ce qui vérifie la conservation de l’énergie (|S11|² + |S21|² = 1).",
          "Adaptation idéale en basse fréquence : S11 inférieur à −50 dB (de l’ordre de −94 dB sur la courbe).",
          "Pente de −100 dB par décade au-delà de la coupure, conforme à un filtre d’ordre 5."
        ]
      },
      {
        src: "images/rf-filtre-cst-3d.jpg",
        alt: "Modèle 3D du filtre microbande sous CST Studio Suite",
        titre: "3. Transposition en Lignes Microbandes et Modèle 3D (CST Studio Suite)",
        textes: [
          "Les capacités sont remplacées par des tronçons larges de faible impédance (Zlow = 10 Ω) et les inductances par des tronçons étroits de forte impédance (Zhigh = 100 Ω) : c’est la technique stepped-impedance.",
          "Le modèle 3D complet de l’empilement est paramétré sous CST (Time Domain Solver), avec des Waveguide Ports étendus (4·W50 latéralement, h vers le plan de masse, 5·h dans l’air) et un maillage hexaédrique d’environ 92 400 cellules (92 394 cellules sur la capture)."
        ],
        tableaux: [
          { titre: "Dimensions géométriques calculées",
            entetes: ["Tronçon", "Largeur", "Longueur"],
            lignes: [
              ["Lignes d’accès (50 Ω)", "W50 = 1,52 mm", "L50 = 10,00 mm"],
              ["Capacitifs C1, C5 (10 Ω, εeff = 3,934)", "W10 = 12,68 mm", "L1 = L5 = 1,24 mm"],
              ["Inductifs L2, L4 (100 Ω, εeff = 2,873)", "W100 = 0,32 mm", "L2 = L4 = 9,49 mm"],
              ["Capacitif central C3 (10 Ω)", "W10 = 12,68 mm", "L3 = 4,01 mm"],
              ["Dimensions totales du circuit", "30,00 mm", "45,47 mm"]
            ] }
        ]
      },
      {
        src: "images/rf-filtre-cst-sparam.jpg",
        alt: "Paramètres S du filtre microbande simulés sous CST",
        titre: "4. Résultats de la Simulation Électromagnétique 3D et Analyse Comparative",
        items: [
          "Croisement des courbes de transmission et de réflexion à environ −3 dB (marqueur : −2,97 dB) à 2,32 GHz.",
          "Adaptation : réflexion comprise entre −14 dB et −21 dB sur la bande passante, soit plus de 96 % de la puissance transmise.",
          "Réjection hors bande : −32 dB à 4 GHz.",
          "Sur la capture, la courbe orange correspond à S2,2 (réflexion au port de sortie, équivalente à S1,1 par symétrie) et la courbe bleue à la transmission S1,2."
        ],
        tableaux: [
          { titre: "Tableau comparatif LTspice (circuit idéal) et CST (3D)",
            entetes: ["Critère", "LTspice (idéal)", "CST (3D)"],
            lignes: [
              ["Point à −3 dB", "2,40 GHz", "2,32 GHz (−2,97 dB)"],
              ["Adaptation (S11)", "< −50 dB en basse fréquence", "−14 dB à −21 dB dans la bande"],
              ["Réjection à 4 GHz", "≈ −22 dB (valeur théorique Butterworth d’ordre 5)", "−32 dB"]
            ] }
        ],
        note: "Analyse critique : le décalage fréquentiel d’environ −80 MHz (2,32 GHz au lieu de 2,40 GHz) et la remontée de S11 s’expliquent par les effets de discontinuité géométrique (step-in-width junctions) entre les lignes de 0,32 mm et 12,68 mm, qui créent des capacités parasites de bord, ainsi que par le couplage électromagnétique en espace libre. Ces effets ne sont pas visibles dans le circuit idéal et justifient la simulation 3D."
      }
    ],
    tags: ["CST Studio Suite", "LTspice", "Filtre Butterworth", "Microbande", "Stepped-Impedance", "Paramètres S"],
    image: "images/rf-filtre-cst-3d.jpg",
    alt: "Modèle 3D du filtre passe-bas microbande sous CST Studio Suite"
  },
  {
    id: "rf-yagi-500",
    top: true,
    cats: ["rf"],
    date: "12/2026",
    type: "CONCEPTION RF · ANTENNE · CST STUDIO SUITE",
    titre: "Conception et Simulation d'une Antenne Yagi-Uda à 5 Éléments à 500 MHz sous CST Studio Suite",
    resume: "Antenne Yagi-Uda à 5 brins modélisée et simulée sous CST Studio Suite : paramètre S11 et diagramme de rayonnement en champ lointain à 500 MHz.",
    paragraphes: [],
    etapes: [
      {
        src: "images/rf-yagi-cst-3d.jpg",
        alt: "Modèle 3D de l’antenne Yagi à 5 éléments sous CST Studio Suite",
        titre: "1. Modèle 3D Paramétré de l’Antenne (CST Studio Suite)",
        textes: [
          "Modélisation 3D d’une antenne Yagi-Uda à 5 éléments sous CST Studio Suite : cinq brins fins parallèles, dont un brin excité par un port discret (repéré en rouge). Dans cette configuration, le brin excité est accompagné d’un réflecteur et de trois directeurs.",
          "La géométrie est entièrement paramétrée à partir de la longueur d’onde (paramètre lamda) : la longueur des brins est définie par L = lamda / 4 et leur rayon par R = lamda / 200. Le maillage compte 300 150 cellules (Meshcells = 300,150 sur la capture)."
        ],
        tableaux: [
          { titre: "Paramètres visibles dans CST",
            entetes: ["Paramètre", "Expression", "Valeur"],
            lignes: [
              ["lamda", "0,54", "0,54 m"],
              ["L (longueur des brins)", "lamda / 4", "0,135 m"],
              ["freq (fréquence de simulation)", "500", "500 MHz"],
              ["R (rayon des brins)", "lamda / 200", "0,0027 m"]
            ] }
        ]
      },
      {
        src: "images/rf-yagi-s11.jpg",
        alt: "Paramètre S11 de l’antenne Yagi entre 200 et 800 MHz",
        titre: "2. Adaptation de l’Antenne : Paramètre S11",
        textes: [
          "Paramètre S1,1 (réflexion à l’entrée de l’antenne) tracé de 200 MHz à 800 MHz."
        ],
        items: [
          "Minimum de S11 d’environ −10,6 dB autour de 500 MHz, c’est-à-dire à la fréquence de conception : l’antenne résonne bien à la fréquence visée.",
          "La résonance est étroite : hors de cette zone, S11 remonte vers −2 dB, ce qui signifie qu’une grande partie de la puissance est réfléchie.",
          "Un S11 de −10,6 dB correspond à une adaptation correcte mais perfectible (valeurs lues sur la courbe, approximatives)."
        ]
      },
      {
        src: "images/rf-yagi-diagramme.jpg",
        alt: "Diagramme de directivité en champ lointain à 500 MHz",
        titre: "3. Rayonnement en Champ Lointain : Directivité à 500 MHz",
        textes: [
          "Diagramme de directivité (Farfield Directivity, plan Phi = 90°) à 500 MHz, tracé en dBi en fonction de l’angle Theta."
        ],
        items: [
          "Directivité du lobe principal : 9,5 dBi.",
          "Direction du lobe principal : 90°.",
          "Largeur angulaire à −3 dB : 56°.",
          "Niveau des lobes secondaires : −9,2 dB.",
          "L’antenne rayonne donc de façon directive, ce qui est le comportement attendu d’une antenne Yagi-Uda."
        ],
        note: "Valeurs relevées dans l’encadré de résultats de CST. Il s’agit de directivité (rayonnement concentré dans une direction), et non du gain mesuré."
      }
    ],
    tags: ["CST Studio Suite", "Antenne Yagi-Uda", "Paramètre S11", "Champ lointain", "Directivité", "500 MHz"],
    image: "images/rf-yagi-diagramme.jpg",
    alt: "Diagramme de directivité de l’antenne Yagi-Uda à 500 MHz"
  },
  {
    id: "ldo-1v2-1v0",
    cats: ["analog"],
    top: true,
    date: "12/2026",
    type: "CONCEPTION ANALOGIQUE · CADENCE VIRTUOSO",
    titre: "Étude, Implémentation et Caractérisation par Simulation (DC, AC, STB, Transient et Noise) d'un Régulateur Capless LDO 1,2 V → 1,0 V à Compensation Miller (Rz-Cm) en Technologie CMOS 90 nm (GPDK090)",
    resume: "Régulateur LDO sans condensateur externe (capless) construit autour de l’Op-Amp à deux étages, avec transistor de passage PMOS et compensation de Miller ; simulé sous Cadence Spectre (GPDK090).",
    paragraphes: [],
    etapes: [
      {
        src: "images/ldo-schema.jpg",
        alt: "Schéma du banc de test LDO_tb : Op-Amp, transistor de passage PMOS, compensation Cm/Rz et pont diviseur R1/R2",
        titre: "1. Architecture, Cahier des Charges et Dimensionnement (GPDK 90nm)",
        textes: [
          "Architecture : un amplificateur d’erreur à deux étages (Op-Amp à compensation de Miller) compare la tension de référence Vref = 0,6 V à la tension de contre-réaction issue du pont diviseur R1/R2 et commande la grille du transistor de passage PMOS (PM0). La sortie est chargée par la capacité intégrée Cout = 100 pF et par la charge R3.",
          "Calcul du pont diviseur : avec un courant de pont Idiv = 20 µA, R2 = Vref / Idiv = 0,6 V / 20 µA = 30 kΩ et R1 = (Vout − Vref) / Idiv = (1,0 V − 0,6 V) / 20 µA = 20 kΩ. Le facteur de contre-réaction vaut β = R2 / (R1 + R2) = 30 kΩ / 50 kΩ = 0,6."
        ],
        tableaux: [
          { titre: "Tableau 1 — Cahier des charges cible et résultats obtenus en simulation",
            entetes: ["Paramètre", "Cible", "Résultat obtenu"],
            lignes: [
              ["Tension d’alimentation VDD", "1,2 V (plage 1,15 V à 1,40 V)", "1,2 V (plage testée 1,15 V à 1,40 V)"],
              ["Tension de sortie Vout", "1,0 V ± 1 %", "1,00021 V (erreur 0,021 %)"],
              ["Tension de référence Vref", "0,6 V", "0,6 V (VFB = 600,125 mV)"],
              ["Tension de dropout", "≤ 200 mV", "33 mV"],
              ["Courant de charge", "20 mA (jusqu’à 50 mA)", "20 mA (balayage jusqu’à 50 mA)"],
              ["Capacité de charge intégrée Cout", "100 pF", "100 pF"],
              ["Marge de phase (PM)", "≥ 60°", "64,86° à 17,73 MHz"],
              ["Marge de gain (GM)", "≥ 10 dB", "18,61 dB à 120,93 MHz"],
              ["Rendement en courant", "≥ 98 %", "99,16 %"],
              ["Courant de repos Iq", "—", "170,1 µA"],
              ["Régulation de ligne (LNR)", "—", "0,72 mV/V"],
              ["Régulation de charge (LDR)", "—", "0,0107 mV/mA (10,7 µV/mA)"]
            ] },
          { titre: "Tableau 2 — Dimensionnement final retenu",
            entetes: ["Élément", "Valeur finale"],
            lignes: [
              ["R1", "20 kΩ"],
              ["R2", "30 kΩ"],
              ["PM0 (pmos1v), transistor de passage", "W total = 1000 µm (50 doigts de 20 µm), L = 120 nm"],
              ["Cm (C0), capacité de Miller", "40 pF"],
              ["Rz (R0), résistance d’annulation de zéro", "800 Ω"],
              ["Cout (C1)", "100 pF"],
              ["Ibias de l’amplificateur d’erreur", "12 µA"]
            ] }
        ],
        note: "Les dimensions de PM0, Cm et Rz ont été ajustées après simulation afin d’obtenir un dropout faible et une marge de phase supérieure à 60°."
      },
      {
        src: "images/ldo-op.jpg",
        alt: "Schéma du banc de test LDO_tb avec point de fonctionnement DC annoté",
        titre: "2. Banc de Test (LDO_tb) et Point de Fonctionnement DC (Analyse OP)",
        textes: [
          "Simulation DC sous VDD = 1,2 V, Vref = 0,6 V et charge nominale Iload = 20 mA (R3 = 50 Ω). Les tensions et courants de chaque branche sont annotés sur le schéma."
        ],
        items: [
          "Tension de sortie régulée : Vout = 1,00021 V, soit une erreur statique de 0,021 % (VFB = 600,125 mV).",
          "Courant total consommé sur VDD : 20,1743 mA, soit un courant de repos Iq = 170,1 µA.",
          "Rendement en courant : ηI = 20,0042 / 20,1743 = 99,16 %.",
          "PM0 est polarisé en saturation (Vgs = −478,2 mV, gm = 182,1 mS)."
        ]
      },
      {
        src: "images/ldo-stabilite.jpg",
        alt: "Analyse de stabilité en boucle fermée : gain et phase de boucle",
        titre: "3. Analyse de Stabilité en Boucle Fermée (Analyse STB)",
        textes: [
          "Mesure de la stabilité avec la sonde iprobe (IPRB0) insérée entre vout et R1, de 1 Hz à 1 GHz. Les marges sont relevées dans le résumé de stabilité (Stability Summary) de Cadence."
        ],
        items: [
          "Gain DC de boucle : 78 dB.",
          "Marge de phase : PM = 64,86° à 17,73 MHz (≥ 60° requis).",
          "Marge de gain : GM = 18,61 dB à 120,93 MHz (≥ 10 dB requis).",
          "Le léger creux de phase vers 5 MHz, dû au pôle de sortie, est compensé par l’avance de phase du zéro créé par Rz = 800 Ω."
        ]
      },
      {
        src: "images/ldo-dropout.jpg",
        alt: "Balayage DC de VDD : tension de sortie et régulation de ligne",
        titre: "4. Régulation de Ligne et Tension de Dropout (DC Sweep sur VDD)",
        textes: [
          "Balayage de VDD de 0 V à 1,5 V (pas de 5 mV) sous Iload = 20 mA."
        ],
        items: [
          "La sortie atteint la régulation (0,99962 V) dès VDD = 1,0325 V, soit une tension de dropout de 33 mV (≤ 200 mV requis).",
          "Sur la plage régulée [1,15 V ; 1,40 V], Vout passe de 1,00017 V (M10) à 1,00035 V (M11).",
          "Régulation de ligne : LNR = 0,18 mV / 0,25 V = 0,72 mV/V."
        ]
      },
      {
        src: "images/ldo-charge.jpg",
        alt: "Balayage DC du courant de charge de 0 à 50 mA : tension de sortie",
        titre: "5. Régulation de Charge Étendue (DC Sweep sur Iload de 0 à 50 mA)",
        textes: [
          "Balayage d’une source de courant idéale Iload de 0 mA à 50 mA, à VDD = 1,2 V."
        ],
        items: [
          "Vout passe de 1,000594 V (0 mA) à 1,000156 V (30 mA) et 1,000060 V (50 mA).",
          "Chute totale sur 50 mA : 0,534 mV (0,38 mV sur 0–20 mA).",
          "Régulation de charge : LDR = 0,534 mV / 50 mA = 0,0107 mV/mA (10,7 µV/mA)."
        ]
      },
      {
        src: "images/ldo-transitoire.jpg",
        alt: "Réponse transitoire de la tension de sortie à des sauts de courant de charge",
        titre: "6. Réponse Transitoire de Charge (Analyse Transient)",
        textes: [
          "Réponse temporelle de Vout (0 à 25 µs) à des sauts du courant de charge entre 500 µA et 50 mA. La sortie reste centrée sur 1,0 V et revient rapidement à sa valeur de régulation après chaque front de charge."
        ],
        items: [
          "Des pics brefs apparaissent à chaque saut de charge, vers 2 µs, 12 µs et 22 µs.",
          "Excursions lues sur le graphe (approximatives) : de ~0,87 V à ~1,13 V.",
          "Entre les fronts, la tension de sortie est stable, sans oscillation entretenue."
        ]
      },
      {
        src: "images/ldo-psrr.jpg",
        alt: "Réponse AC de la sortie à une perturbation sur l’alimentation (PSRR)",
        titre: "7. Réjection de l’Alimentation (PSRR)",
        textes: [
          "Analyse AC : réponse de vout à une perturbation appliquée sur l’alimentation VDD. Plus ce niveau est bas, mieux la sortie est isolée du bruit d’alimentation."
        ],
        items: [
          "En basse fréquence, le niveau est d’environ −62 dB (valeur lue sur le graphe), soit une réjection d’environ 62 dB.",
          "Le niveau reste constant jusqu’à ~10 kHz, puis remonte avec la fréquence pour atteindre ~0 dB vers 10 MHz : la réjection disparaît en haute fréquence."
        ]
      },
      {
        src: "images/ldo-bruit.jpg",
        alt: "Densité spectrale de bruit en sortie du LDO",
        titre: "8. Analyse de Bruit (Noise)",
        textes: [
          "Densité spectrale de bruit tracée en µV/√Hz de 1 Hz à 100 MHz."
        ],
        items: [
          "Le bruit est le plus élevé en basse fréquence (~15,5 µV/√Hz à 1 Hz, valeur lue sur le graphe).",
          "Il décroît rapidement et devient très faible à l’échelle du graphique au-delà de quelques kHz, ce qui est typique d’un bruit en 1/f."
        ]
      }
    ],
    tags: ["Cadence Virtuoso", "Spectre", "GPDK090", "Régulateur LDO", "Capless LDO", "Compensation de Miller"],
    image: "images/ldo-schema.jpg",
    alt: "Schéma du régulateur LDO"
  },
  {
    id: "opamp-2etages",
    cats: ["analog"],
    top: true,
    date: "11/2026",
    type: "CONCEPTION ANALOGIQUE · CADENCE VIRTUOSO",
    titre: "Conception et Simulation d'un Amplificateur Opérationnel CMOS à Deux Étages (GPDK 90nm) — Analyses OP, DC, AC, CMRR, PSRR, Offset, Transient & Noise",
    resume: "Amplificateur opérationnel CMOS à deux étages avec compensation de Miller, dimensionné et caractérisé sous Cadence Virtuoso / Spectre (GPDK090, VDD = 1,2 V).",
    paragraphes: [
      "Projet de conception analogique CMOS réalisé sous Cadence Virtuoso / Spectre (GPDK090) : dimensionnement d’un amplificateur opérationnel à deux étages, puis caractérisation complète par simulation."
    ],
    etapes: [
      {
        src: "images/opamp-schema.jpg",
        alt: "Schéma interne de l’amplificateur opérationnel à deux étages (8 transistors)",
        titre: "1. Architecture Interne, Cahier des Charges et Dimensionnement (GPDK 90nm)",
        textes: [
          "Amplificateur opérationnel CMOS à deux étages en technologie 90 nm (GPDK090, VDD = 1,2 V) : une paire différentielle d’entrée NMOS (NM0, NM1) à charge active PMOS (PM0, PM1), suivie d’un étage de sortie en source commune (PM2, NM4) stabilisé par une capacité de compensation de Miller (Cc) et alimenté par un miroir de courant de polarisation (NM3, NM2).",
          "Le premier étage assure l’amplification différentielle et la conversion en signal asymétrique grâce à la charge active ; le second étage apporte un gain supplémentaire et pilote la charge de sortie. La capacité de Miller Cc ramène le pôle dominant vers les basses fréquences, ce qui permet de contrôler la marge de phase.",
          "Le dimensionnement a été calculé analytiquement à partir du cahier des charges (Tableaux 1 et 2), puis affiné par simulation."
        ],
        tableaux: [
          { titre: "Tableau 1 — Cahier des charges cible et résultats obtenus en simulation",
            entetes: ["Paramètre", "Cible", "Résultat obtenu"],
            lignes: [
              ["Technologie", "GPDK090 (90 nm), VDD = 1,2 V", "GPDK090 (90 nm), VDD = 1,2 V"],
              ["Gain en boucle ouverte (Av0)", "≥ 60 dB", "65,0 dB"],
              ["Produit Gain-Bande (GBW)", "30 MHz", "≈ 29,5 MHz"],
              ["Marge de phase (PM)", "≥ 60°", "≈ 59,4°"],
              ["Slew Rate (SR)", "≥ 20 V/µs", "27,03 V/µs"],
              ["Plage de mode commun (ICMR)", "[0,45 V ; 1,0 V]", "[0,40 V ; 1,12 V]"],
              ["Capacité de charge (CL)", "2 pF", "2 pF"],
              ["CMRR (basse fréquence)", "—", "69,11 dB"],
              ["PSRR+ (basse fréquence)", "—", "72,07 dB"],
              ["Offset d’entrée", "—", "75,41 µV"],
              ["Consommation statique", "—", "≈ 176 µW"]
            ] },
          { titre: "Tableau 2 — Calculs analytiques et dimensionnement final (W, L)",
            entetes: ["Élément", "Dimensions / valeur"],
            lignes: [
              ["NM0, NM1 (nmos1v)", "W = 1,7 µm, L = 0,5 µm"],
              ["PM0, PM1 (pmos1v)", "W = 2,8 µm, L = 0,5 µm"],
              ["NM2, NM3 (nmos1v)", "W = 5,25 µm, L = 0,5 µm"],
              ["PM2 (pmos1v)", "W = 54,0 µm, L = 0,5 µm (optimisé depuis 39,48 µm)"],
              ["NM4 (nmos1v)", "W = 50,8 µm, L = 0,5 µm (optimisé depuis 37,12 µm)"],
              ["Capacité de compensation Cc", "450 fF (optimisée depuis 500 fF)"],
              ["Courant de polarisation Ibias", "12 µA (ajusté depuis 10 µA)"]
            ] }
        ],
        note: "Optimisation après simulation : après une première simulation, Ibias a été ajusté de 10 µA à 12 µA, Cc réduite de 500 fF à 450 fF, et les largeurs de l’étage de sortie (PM2 à 54 µm et NM4 à 50,8 µm) augmentées proportionnellement, afin de compenser les capacités parasites du modèle BSIM4 et de viser simultanément GBW ≈ 30 MHz et PM ≥ 60°."
      },
      {
        src: "images/opamp-symbol.jpg",
        alt: "Symbole opamp intégré dans le banc de test opamp_tb avec charge de 2 pF",
        titre: "2. Création du Symbole et Banc de Test (Testbench opamp_tb)",
        textes: [
          "Encapsulation du schéma interne dans un symbole hiérarchique réutilisable (opamp, avec les broches VIN+, VIN-, Vout, IBIAS, VDD, VSS) et mise en place du banc de test opamp_tb sous Cadence ADE L, pour exécuter l’ensemble des caractérisations (OP, DC, AC, CMRR, PSRR, Transient et Noise) sous une charge capacitive de 2 pF.",
          "Cette organisation hiérarchique permet de réutiliser le même bloc dans plusieurs montages de test, notamment en boucle ouverte pour l’analyse AC et en suiveur de tension pour les analyses PSRR, ICMR et transitoire."
        ]
      },
      {
        src: "images/opamp-dc-op.jpg",
        alt: "Points de fonctionnement DC annotés sur les transistors",
        titre: "3. Analyse du Point de Fonctionnement Statique (DC Operating Point)",
        textes: [
          "L’analyse OP vérifie que chaque transistor est correctement polarisé avant toute autre simulation : un transistor hors saturation fausserait le gain et la bande passante. Les tensions et courants de chaque branche sont annotés directement sur le schéma."
        ],
        items: [
          "Les 8 transistors fonctionnent tous en régime de saturation (region = 2).",
          "Courants symétriques dans la paire différentielle (ID1 = ID2 = 6,13 µA, ID5 = 12,26 µA) et dans l’étage de sortie (ID6 = ID7 = 122,18 µA) ; la tension de repos en sortie est Vout,DC = 574,3 mV, proche de VDD/2 = 0,6 V.",
          "Consommation statique : Pdiss ≈ 176 µW (146,4 µA sous 1,2 V), obtenue en additionnant les courants des branches (polarisation, miroir et étage de sortie)."
        ],
        extra: { src: "images/opamp-op-source.jpg", alt: "Fenêtre de résultats OP de la source V1", legende: "Fenêtre de résultats OP de la source d’entrée V1 : v = 700 mV, i = −98,5 pA." }
      },
      {
        src: "images/opamp-ac.jpg",
        alt: "Diagrammes de Bode : gain en dB et phase en degrés",
        titre: "4. Analyse AC : Gain en Boucle Ouverte, Bande Passante (GBW) et Stabilité",
        textes: [
          "Simulation AC en boucle ouverte : le gain DC, le produit gain-bande (fréquence de gain unitaire) et les marges de stabilité sont relevés avec des marqueurs sur les diagrammes de Bode du gain et de la phase."
        ],
        items: [
          "Gain DC (Av0) : 65,0 dB, supérieur aux 60 dB exigés.",
          "Produit Gain-Bande : ≈ 29,5 MHz (30,2 MHz à −0,57 dB), proche de la cible de 30 MHz.",
          "Marge de phase : phase de −120,6° relevée à 29,68 MHz, soit ≈ 59,4° (180° − 120,6°), très proche du critère ≥ 60°.",
          "Marge de gain : +21,08 dB (gain de −21,08 dB à 147 MHz, où la phase atteint −180°), ce qui indique une bonne stabilité en boucle fermée.",
          "Interprétation : GBW et marge de phase sont très proches de leurs cibles ; ce compromis est réglé par Cc, Ibias et la largeur des transistors de l’étage de sortie (voir l’optimisation de l’étape 1)."
        ]
      },
      {
        src: "images/opamp-cmrr.jpg",
        alt: "Analyse paramétrique AC : Adm, Acm et CMRR",
        titre: "5. Analyse du Taux de Réjection du Mode Commun (CMRR)",
        textes: [
          "Le CMRR mesure la capacité de l’amplificateur à rejeter un signal appliqué simultanément aux deux entrées, par rapport au signal différentiel : plus il est élevé, meilleure est l’immunité aux perturbations communes."
        ],
        items: [
          "Mesure par balayage paramétrique (x ∈ {0, 1}) du gain différentiel Adm et du gain en mode commun Acm, puis calcul de CMRR (dB) = Adm (dB) − Acm (dB).",
          "CMRR = 69,11 dB en basse fréquence (à 1,15 kHz).",
          "Sur la courbe, le CMRR est maximal en basse fréquence puis diminue lorsque la fréquence augmente."
        ]
      },
      {
        src: "images/opamp-psrr.jpg",
        alt: "Testbench en suiveur de tension et courbe de réponse PSRR+",
        titre: "6. Analyse du Taux de Réjection de l’Alimentation (PSRR+)",
        textes: [
          "Le PSRR+ quantifie la part des variations de la tension d’alimentation VDD qui se retrouve en sortie : plus il est élevé, plus la sortie est isolée du bruit d’alimentation."
        ],
        items: [
          "Op-Amp configuré en suiveur de tension (unity-gain buffer), avec injection d’une perturbation AC sur l’alimentation VDD.",
          "PSRR+ = 72,07 dB en basse fréquence (à 15,5 Hz).",
          "La courbe présente un palier en basse fréquence, puis la réjection diminue au-delà de quelques kHz."
        ]
      },
      {
        src: "images/opamp-icmr.jpg",
        alt: "Caractéristique Vout en fonction de Vin+ et courants des branches différentielles",
        titre: "7. Plage de Mode Commun en Entrée (ICMR) et Tension d’Offset",
        textes: [
          "L’ICMR est la plage de tension d’entrée en mode commun dans laquelle l’amplificateur fonctionne correctement, c’est-à-dire avec les transistors en saturation. Elle est relevée par un balayage DC de Vin+ en montage suiveur, en observant Vout et les courants des branches."
        ],
        items: [
          "En montage suiveur, Vout suit linéairement Vin+ et les courants de polarisation restent constants (ID5 ≈ 11,92 µA ; ID1 = ID2 ≈ 5,96 µA) sur la plage ICMR ∈ [0,40 V ; 1,12 V], plus large que le cahier des charges ([0,45 V ; 1,0 V]).",
          "Tension d’offset systématique en entrée (Vos) : 75,41 µV (0,075 mV), c’est-à-dire l’écart statique dû à l’asymétrie du circuit."
        ]
      },
      {
        src: "images/opamp-transient.jpg",
        alt: "Réponse temporelle à un échelon de tension et calcul du Slew Rate",
        titre: "8. Analyse Transitoire : Slew Rate (SR) et Stabilité Temporelle",
        textes: [
          "Le slew rate est la vitesse maximale de variation de la tension de sortie, limitée par le courant disponible pour charger les capacités (Cc et CL). Il est calculé avec la calculatrice Cadence à partir de la pente de Vout lors de l’échelon."
        ],
        items: [
          "Réponse à une impulsion carrée (420 mV → 1,0 V) en configuration suiveur : la sortie suit l’entrée avec un faible dépassement (≈ 1,007 V pour un échelon à 1,0 V), rapidement amorti.",
          "Slew Rate mesuré : SR+ = 27,03 V/µs, supérieur à la spécification de 20 V/µs."
        ]
      },
      {
        src: "images/opamp-noise.jpg",
        alt: "Densité spectrale de bruit ramenée à l’entrée",
        titre: "9. Analyse de Bruit (Equivalent Input Noise)",
        textes: [
          "L’analyse de bruit indique le niveau de bruit généré par le circuit, ramené à l’entrée : c’est lui qui limite le plus petit signal que l’amplificateur peut traiter."
        ],
        items: [
          "Densité spectrale de bruit ramenée à l’entrée, tracée en µV/√Hz de 1 Hz à 1 GHz.",
          "Le bruit est le plus élevé en basse fréquence (~9 µV/√Hz à 1 Hz, valeur lue sur le graphe) puis décroît rapidement ; il reste faible à l’échelle du graphique au-delà de quelques kHz. Cette forme, élevée en basse fréquence, est typique d’un bruit en 1/f."
        ]
      }
    ],
    tags: ["Cadence Virtuoso", "Spectre", "GPDK090", "Op-Amp deux étages", "Compensation de Miller", "AC · CMRR · PSRR · Noise"],
    image: "images/opamp-schema.jpg",
    alt: "Schéma de l’amplificateur opérationnel CMOS à deux étages"
  },
  {
    id: "miroirs-courant",
    cats: ["analog"],
    top: true,
    date: "11/2026",
    type: "CONCEPTION ANALOGIQUE · CADENCE VIRTUOSO",
    titre: "Comparaison de trois miroirs de courant NMOS (CMOS 90 nm)",
    resume: "Miroir simple, Cascode et Wide-Swing Cascode comparés sous Cadence Virtuoso : courant de sortie, résistance de sortie et corner pire cas.",
    paragraphes: [
      "Projet d’initiation à la conception de circuits intégrés analogiques. L’objectif est de concevoir et de comparer trois architectures de miroirs de courant : miroir simple, miroir Cascode et miroir Wide-Swing Cascode. J’étudie comment le courant de sortie IOUT évolue avec la tension de sortie VOUT, la plage de fonctionnement, la résistance de sortie et la précision de la copie du courant.",
      "Technologie : CMOS 90 nm (PDK GPDK090, transistors nmos1v). Outils : Cadence Virtuoso (éditeur de schémas, ADE), simulateur Spectre, ViVA et calculatrice Cadence pour l’analyse des courbes."
    ],
    listes: [
      { titre: "Conditions de simulation", items: [
        "VDD = 1,8 V, courant de référence Iref = 20 µA (source idéale), température 27 °C.",
        "Transistors de puissance W/L = 10 µm / 1 µm ; les dimensions du Wide-Swing ont été ajustées par itérations pour garder les transistors en saturation."
      ] },
      { titre: "Simulations réalisées", items: [
        "OP : vérification de la saturation des transistors.",
        "DC : IOUT = f(VOUT) de 0 à VDD, avec les trois courbes superposées.",
        "AC : impédance de sortie |Zout| (source AC de 1 V sur VOUT, tracé de 1/I).",
        "Corner pire cas : SS, 85 °C, VDD − 10 % (1,62 V). C’est un seul corner, pas une analyse PVT complète."
      ] },
      { titre: "Résultats (valeurs lues sur les graphes, approximatives)", tableau: {
        entetes: ["Architecture", "IOUT à 1,8 V", "Zout", "Corner SS, 85 °C, 1,62 V"],
        lignes: [
          ["Miroir simple", "~22,4 µA (~ +12 %)", "~0,6 MΩ", "~21,3 µA (~6 % d’erreur)"],
          ["Cascode", "~20,0 µA, quasi constant", "~100 MΩ", "quasi plat"],
          ["Wide-Swing", "proche de 20 µA", "~8 MΩ", "—"]
        ],
        note: "Les trois courants atteignent ~20 µA à partir de VOUT ≈ 0,25 V. Dans le corner pire cas, le coude se décale légèrement vers une tension plus élevée."
      } },
      { titre: "Comparaison et interprétation", texte: "Le miroir Cascode multiplie la résistance de sortie d’un facteur de l’ordre de 100 par rapport au miroir simple et maintient le courant presque constant, au prix d’une tension de sortie minimale un peu plus élevée ; le Wide-Swing, dont la polarisation n’a pas été optimisée, ne montre pas encore d’avantage démontré sur le Cascode.",
        suite: "Le courant du miroir simple augmente avec VOUT à cause de la modulation de longueur de canal. Le Wide-Swing suit de très près le Cascode en DC, mais sa résistance de sortie reste nettement plus faible." },
      { titre: "Limites et pistes d’amélioration", items: [
        "Source de courant idéale : on mesure la précision de copie, pas le courant absolu.",
        "Un seul corner, pas de Monte-Carlo.",
        "Polarisation du Wide-Swing à optimiser.",
        "Valeurs numériques lues sur les graphes (approximatives)."
      ] }
    ],
    tags: ["Cadence Virtuoso", "Spectre", "GPDK090", "Miroirs de courant", "Analog IC Design", "Simulation DC / AC"],
    image: "images/miroirs-dc.jpg",
    alt: "Courbes DC IOUT = f(VOUT) des trois miroirs de courant",
    galerie: [
      { src: "images/miroirs-dc.jpg", legende: "Analyse DC : IOUT en fonction de VOUT pour les trois miroirs" },
      { src: "images/miroirs-pvt.jpg", legende: "Corner pire cas (SS, 85 °C, 1,62 V) : analyse DC" },
      { src: "images/miroirs-ac.jpg", legende: "Analyse AC : impédance de sortie |Zout| (tracé de 1/I)" },
      { src: "images/miroirs-testbench.jpg", legende: "Testbench : miroir simple, Cascode et Wide-Swing" },
      { src: "images/miroirs-simple.jpg", legende: "Schéma du miroir simple (W/L = 10 µm / 1 µm)" },
      { src: "images/miroirs-cascode.jpg", legende: "Schéma du miroir Cascode (W/L = 10 µm / 1 µm)" },
      { src: "images/miroirs-wideswing.jpg", legende: "Schéma du miroir Wide-Swing Cascode (dimensions ajustées)" }
    ]
  },
  {
    id: "vco-2g4",
    cats: ["analog", "rf"],
    top: true,
    date: "11/2026",
    type: "CONCEPTION RF · CADENCE VIRTUOSO",
    titre: "Design et simulation d’un LC-VCO à 2,4 GHz (CMOS 90 nm)",
    resume: "LC-VCO différentiel cross-coupled avec réutilisation de courant, ciblant la bande ISM 2,4 GHz (Wi-Fi / Bluetooth), conçu et simulé sous Cadence Virtuoso (PDK GPDK090).",
    paragraphes: [
      "Conception et validation post-schématique d’un oscillateur commandé en tension (LC-VCO) différentiel, en topologie cross-coupled avec réutilisation de courant (current reuse), ciblant la bande ISM 2,4 GHz (Wi-Fi / Bluetooth). Le projet a été développé sous Cadence Virtuoso avec le PDK GPDK090."
    ],
    listes: [
      { titre: "Points clés du projet", items: [
        "Dimensionnement théorique et sizing : choix des dimensions des transistors NMOS (15 µm) et PMOS (30 µm) pour garantir une transconductance (gm) suffisante et un démarrage autonome du circuit.",
        "Optimisation du tank LC : inductance L0 = 8 nH et capacité fixe C0 = 511 fF. Ce choix analytique anticipe l’effet des capacités parasites des transistors pour converger vers la fréquence cible.",
        "Conception hiérarchique : encapsulation du cœur du VCO sous forme de symbole, facilitant son intégration future, avec polarisation stricte des substrats (bulk) pour éliminer l’effet de corps."
      ] },
      { titre: "Résultats et validation", items: [
        "Démarrage (transitoire) : l’oscillation démarre rapidement vers 4 ns et stabilise des signaux différentiels VX/VY équilibrés et en opposition de phase.",
        "Pureté spectrale (DFT) : pic net et dominant à 2,41 GHz ; les harmoniques (≈ 5,0 ; 7,5 et 10,0 GHz) sont fortement atténuées, ce qui montre la sélectivité du filtre LC."
      ] },
      { titre: "Environnement technique", items: ["Cadence Virtuoso, simulateur Spectre, GPDK090 (90 nm), calcul analytique (conception RF / analogique)"] }
    ],
    tags: ["Cadence Virtuoso", "Spectre", "LC-VCO", "GPDK090", "Simulation RF", "DFT"],
    image: "images/vco-transitoire.jpg",
    alt: "Réponse transitoire du LC-VCO : signaux différentiels VX et VY",
    galerie: [
      { src: "images/vco-transitoire.jpg", legende: "Analyse transitoire : démarrage vers 4 ns et signaux VX / VY en opposition de phase" },
      { src: "images/vco-dft.jpg", legende: "DFT de VX : pic à 2,41 GHz et harmoniques atténuées" },
      { src: "images/vco-schema.jpg", legende: "Schéma du cœur du VCO (cross-coupled, current reuse)" },
      { src: "images/vco-testbench.jpg", legende: "Testbench : symbole vco_core avec VDD = 1,2 V et VCONT = 900 mV" }
    ]
  },
  {
    id: "uart-verilog",
    cats: [],
    date: "2026",
    type: "CONCEPTION NUMÉRIQUE · VERILOG",
    titre: "Contrôleur UART avec FIFO en Verilog",
    resume: "Contrôleur UART (émetteur, récepteur, FIFO, génération du débit) décrit en Verilog et validé par testbench en simulation.",
    paragraphes: [
      "Contrôleur UART décrit en Verilog HDL et validé par simulation avec un testbench.",
      "Le test « UART Buffered Loopback » envoie trois octets (A5, 3C, 72), les retrouve en réception et se termine par « TEST PASSED »."
    ],
    listes: [
      { titre: "Blocs du design", items: ["Générateur de tick de débit (baud)", "Émetteur (TX) et récepteur (RX)", "FIFO tampon", "Machine à états de contrôle", "Drapeaux d’erreur (framing, overrun)"] }
    ],
    tags: ["Verilog HDL", "UART", "FIFO", "Testbench", "Simulation"],
    image: "images/uart-simulation.jpg",
    alt: "Formes d’onde de simulation du contrôleur UART",
    galerie: [
      { src: "images/uart-simulation.jpg", legende: "Formes d’onde de la simulation (testbench uart_top_tb)" },
      { src: "images/uart-rtl.jpg", legende: "Hiérarchie du design : baud, TX, RX, FIFO et contrôle" },
      { src: "images/uart-formes-onde.jpg", legende: "Signaux UART, FIFO et émetteur" },
      { src: "images/uart-console.jpg", legende: "Console de simulation : « TEST PASSED: UART Buffered Loopback »" }
    ]
  },
  {
    id: "esp32x5",
    cats: ["pcb"],
    date: "2026",
    type: "CONCEPTION PCB · ESP32",
    titre: "Carte PCB basée sur 5 ESP32",
    resume: "Carte à cinq modules ESP32 : architecture proposée par moi, travail réalisé jusqu’à la conception finale du PCB.",
    paragraphes: [
      "J’ai proposé l’architecture de cette carte et réalisé le travail jusqu’à la conception finale du PCB.",
      "La carte réunit cinq modules ESP32, chacun avec son connecteur USB-C, une alimentation par bornier à vis avec régulateur et condensateurs de filtrage, et des zones d’exclusion (keep-out) à l’emplacement des antennes."
    ],
    tags: ["ESP32", "KiCad", "PCB", "Architecture", "Zones keep-out"],
    image: "images/esp32x5-3d-dessus.jpg",
    alt: "Vue 3D de la carte à cinq modules ESP32",
    galerie: [
      { src: "images/esp32x5-3d-dessus.jpg", legende: "Vue 3D de dessus : cinq modules ESP32 et zones keep-out" },
      { src: "images/esp32x5-3d.jpg", legende: "Vue 3D en perspective" },
      { src: "images/esp32x5-pcb.jpg", legende: "Conception du PCB avec les zones d’exclusion d’antenne" }
    ]
  },
  {
    id: "xmos",
    cats: ["pcb"],
    date: "2026",
    type: "TRAVAIL COLLABORATIF · PCB 6 COUCHES",
    titre: "Carte électronique 6 couches — XMOS XU316",
    resume: "Carte 6 couches conçue en équipe autour du XMOS XU316 : caméra MIPI, codec audio, Wi-Fi, mémoire LPDDR et connecteurs d’extension.",
    paragraphes: [
      "Projet pédagogique mené dans un cadre collaboratif (et non individuellement), avec une part d’étude, d’analyse et de simulation. Il porte sur une carte 6 couches basée sur le XMOS XU316, conçue sous KiCad.",
      "Le XU316 est un composant existant : le travail porte sur la carte qui l’entoure, sans prétendre à la conception du composant lui-même."
    ],
    listes: [
      { titre: "Contenu de la carte (d’après le schéma)", items: [
        "Processeur XMOS XU316 (deux références : FBGA265 et QFN60)",
        "Caméra : connecteur à 15 broches en liaison MIPI, avec une note sur le capteur Sony IMX219 (adresse I²C 0x10)",
        "Audio : codec TLV320AIC3254, entrée ligne et sortie ligne/casque sur deux jacks 3,5 mm",
        "Mémoire : LPDDR (W94AD6KBHX5I) et deux mémoires flash",
        "Radio : module Wi-Fi WFM200S avec connecteur d’antenne coaxial",
        "Deux connecteurs micro-USB",
        "Alimentation multi-tensions (5 V, 3,3 V, 1,8 V, 0,9 V) et plusieurs connecteurs d’extension à broches"
      ] }
    ],
    tags: ["XMOS XU316", "PCB 6 couches", "KiCad", "MIPI", "Audio", "LPDDR", "Travail collaboratif"],
    image: "images/xmos-3d.jpg",
    alt: "Vue 3D de la carte 6 couches basée sur le XMOS XU316",
    galerie: [
      { src: "images/xmos-3d.jpg", legende: "Vue 3D de la carte (KiCad)" },
      { src: "images/xmos-3d-dessus.jpg", legende: "Vue 3D de dessus : jacks audio, micro-USB, connecteurs et connecteur caméra" },
      { src: "images/xmos-3d-incline.jpg", legende: "Vue 3D inclinée" },
      { src: "images/xmos-pcb-couches.jpg", legende: "Vue du PCB par couches" },
      { src: "images/xmos-routage-detail.jpg", legende: "Routage autour du XU316" },
      { src: "images/xmos-routage.jpg", legende: "Routage d’ensemble et connecteurs d’extension" },
      { src: "images/xmos-schema-vue-ensemble.jpg", legende: "Vue d’ensemble du schéma KiCad (feuille unique)" }
    ]
  },
  {
    id: "stm32",
    cats: ["pcb"],
    date: "05/2026",
    type: "CONCEPTION PCB · STM32",
    titre: "Carte à microcontrôleur STM32 — conception PCB",
    resume: "Carte autour d’un STM32 basée sur une architecture existante, réalisée pour progresser en placement, routage et gestion des alimentations.",
    paragraphes: [
      "Projet de conception PCB autour d’un microcontrôleur STM32, basé sur une architecture existante. Il m’a permis de mieux comprendre les bonnes pratiques de routage, de placement des composants et de gestion des alimentations.",
      "La carte comporte un connecteur USB-C, un connecteur coaxial miniature, un connecteur à 4 broches, un bouton, un quartz et de nombreux condensateurs de découplage."
    ],
    tags: ["STM32", "PCB", "Placement", "Routage", "Alimentations"],
    image: "images/stm32-pcb-3d.jpg",
    alt: "Vue 3D de la carte STM32",
    galerie: [
      { src: "images/stm32-pcb-3d.jpg", legende: "Vue 3D de la carte" },
      { src: "images/stm32-pcb-routage.jpg", legende: "Placement et routage autour du microcontrôleur" }
    ]
  },
  {
    id: "piezo",
    cats: ["signal", "pcb"],
    date: "03/2026",
    type: "PROJET D’APPRENTISSAGE · ANALOGIQUE",
    titre: "Acquisition d’un signal piézoélectrique",
    resume: "Chaîne d’acquisition et de conditionnement d’un signal piézoélectrique : simulation LTspice, schéma et PCB KiCad, visualisation MATLAB.",
    paragraphes: [
      "Un de mes premiers projets d’apprentissage, sur l’acquisition et le conditionnement d’un signal piézoélectrique : étage d’entrée à amplificateurs, filtre passe-bas, décalage de tension et adaptation de niveau protégée par diodes avant l’entrée ADC d’un ESP32.",
      "Le circuit est simulé sous LTspice avec un signal d’entrée importé depuis un fichier. Schéma et PCB sont réalisés sous KiCad, et une interface MATLAB compare le signal reçu et le signal filtré."
    ],
    tags: ["Capteur piézoélectrique", "LTspice", "KiCad", "MATLAB", "ESP32"],
    image: "images/piezo-schematic.jpg",
    alt: "Schéma KiCad de la chaîne d’acquisition piézoélectrique",
    galerie: [
      { src: "images/piezo-schematic.jpg", legende: "Schéma KiCad de la chaîne d’acquisition" },
      { src: "images/piezo-ltspice-schema.jpg", legende: "Schéma de simulation sous LTspice" },
      { src: "images/piezo-ltspice-resultat.jpg", legende: "Résultat LTspice : tension à l’entrée ADC de l’ESP32" },
      { src: "images/piezo-pcb-routage.jpg", legende: "PCB sous KiCad : routage" },
      { src: "images/piezo-pcb-3d.jpg", legende: "PCB sous KiCad : vue 3D" },
      { src: "images/piezo-matlab-interface.jpg", legende: "Interface MATLAB : signal reçu de LTspice et signal filtré" }
    ]
  },
  {
    id: "kicad-iot",
    cats: ["pcb", "iot"],
    date: "2026",
    type: "CONCEPTION PCB · IoT HAUTE TENSION",
    titre: "Carte IoT haute tension",
    resume: "Carte à ESP32 avec relais, USB-C et zone secteur, conçue sous KiCad 9 en suivant un tutoriel d’Ampnics.",
    paragraphes: [
      "Carte IoT haute tension réalisée sous KiCad 9 en suivant le tutoriel d’Ampnics. Elle réunit un module ESP32, un relais, un connecteur USB-C, des boutons et une zone secteur signalée « Danger Haute tension ». Il s’agit d’un travail d’apprentissage guidé, pas d’une conception originale.",
      "Il m’a permis de pratiquer la gestion des bibliothèques (symboles et empreintes), le routage avec prise en compte de la haute tension, les protocoles SPI / I²C et la génération des fichiers Gerber."
    ],
    credit: { texte: "Remerciements à Ampnics pour ses tutoriels de conception de cartes PCB IoT haute tension.", lien: "https://www.linkedin.com/company/ampnics/", libelle: "Ampnics sur LinkedIn" },
    tags: ["KiCad 9", "ESP32", "PCB", "Haute tension", "SPI / I²C", "Gerber"],
    image: "images/kicad-iot-3d.jpg",
    alt: "Vue 3D de la carte IoT haute tension sous KiCad",
    galerie: [
      { src: "images/kicad-iot-3d.jpg", legende: "Vue 3D de la carte sous KiCad" },
      { src: "images/kicad-iot-3d-detail.jpg", legende: "Vue 3D : module ESP32, relais et boutons" },
      { src: "images/kicad-iot-pcb.jpg", legende: "Routage : zone basse tension et zone haute tension" },
      { src: "images/kicad-iot-pcb-haute-tension.jpg", legende: "Détail du routage de la partie haute tension" }
    ]
  },
  {
    id: "robot-iot",
    cats: ["iot"],
    date: "2025",
    type: "PFE · SYSTÈME EMBARQUÉ · IoT",
    titre: "Robot mobile intelligent — ESP32 et IoT",
    resume: "Robot mobile à ESP32 piloté depuis une application MIT App Inventor, avec Firebase, capteurs et commande des moteurs.",
    paragraphes: [
      "Robot mobile intelligent basé sur ESP32, avec des fonctionnalités IoT. Il est piloté à distance depuis une application mobile développée avec MIT App Inventor ; la communication avec Firebase permet l’échange de données entre l’application et le système embarqué.",
      "Le prototype intègre plusieurs capteurs pour la détection de l’environnement et un système de commande des moteurs. Projet réalisé dans le cadre de ma formation en électronique et systèmes embarqués."
    ],
    listes: [
      { titre: "Composants et technologies", items: ["ESP32", "Firebase", "MIT App Inventor", "Driver moteur L298N", "Capteurs ultrasoniques HC-SR04", "Capteur DHT11", "Capteur de gaz MQ-5"] },
      { titre: "Objectifs", items: ["Commande à distance via une application mobile", "Communication IoT avec Firebase", "Intégration de plusieurs capteurs", "Commande des déplacements du robot"] }
    ],
    tags: ["ESP32", "Firebase", "MIT App Inventor", "L298N", "HC-SR04", "DHT11", "MQ-5"],
    video: "QQuICNbAxjk",
    image: "https://img.youtube.com/vi/QQuICNbAxjk/hqdefault.jpg",
    alt: "Vignette de la vidéo de démonstration du robot mobile ESP32",
    fit: "cover",
    badge: "▶ Vidéo de démonstration",
    liens: [{ label: "Voir la vidéo sur YouTube", url: "https://youtu.be/QQuICNbAxjk" }]
  },
  {
    id: "pll",
    cats: ["signal"],
    date: "2025",
    type: "ÉTUDE PÉDAGOGIQUE · SÉMINAIRE",
    titre: "Boucle à verrouillage de phase (PLL)",
    resume: "Travail pédagogique sur la PLL : présentation de 15 diapositives et simulation MATLAB des signaux de la boucle.",
    paragraphes: [
      "Travail à vocation pédagogique sur le principe de la boucle à verrouillage de phase (PLL), appuyé par une présentation de 15 diapositives (introduction, structure générale, détecteur de phase, filtre passe-bas…).",
      "La simulation sous MATLAB affiche le signal de référence, la sortie du détecteur de phase (multiplieur), la sortie du filtre passe-bas et le signal du VCO."
    ],
    tags: ["PLL", "MATLAB", "Simulation", "Étude pédagogique"],
    image: "images/pll-simulation-matlab.jpg",
    alt: "Simulation MATLAB d’une PLL : référence, détecteur de phase, filtre passe-bas et VCO",
    galerie: [
      { src: "images/pll-simulation-matlab.jpg", legende: "Simulation MATLAB : référence, détecteur de phase, filtre passe-bas et VCO" },
      { src: "images/pll-presentation.jpg", legende: "Présentation « Boucle à verrouillage de phase (PLL) » — 15 diapositives" }
    ]
  }
];

/* ---------- Projets freelance (carrousel, affiché en premier) — période 07/2026 – 10/2026 ---------- */
const FREELANCE = [
  {
    id: "fl-encodeur-ble",
    date: "07/2026 – 10/2026",
    type: "ALTIUM DESIGNER · PCB 4 COUCHES",
    titre: "PCB 4 couches — module encodeur de précision et Bluetooth BLE",
    resume: "PCB 4 couches sous Altium Designer avec un STM32, deux interfaces d’encodeurs différentiels et un module Bluetooth BLE.",
    paragraphes: [
      "Conception d’un PCB 4 couches sous Altium Designer, intégrant un STM32, deux interfaces d’encodeurs différentiels et un module Bluetooth BLE. Révision du schéma, placement, routage, contrôle d’impédance USB, DRC et préparation des fichiers de fabrication.",
      "Projet freelance réalisé pour un client international."
    ],
    tags: ["Altium Designer", "STM32", "PCB 4 couches", "Encodeurs différentiels", "BLE", "USB", "DRC"],
    image: "images/freelance-encodeur-ble-3d.jpg",
    alt: "Vue 3D du PCB 4 couches du module encodeur et Bluetooth BLE"
  },
  {
    id: "fl-flyback",
    date: "07/2026 – 10/2026",
    type: "SIMULATION · LTSPICE",
    titre: "Convertisseur flyback haute tension — simulation LTspice",
    resume: "Simulation d’un convertisseur flyback pour la charge d’un condensateur haute tension, avec une sortie d’environ 1,4 kV en simulation.",
    paragraphes: [
      "Modélisation et simulation d’un convertisseur flyback pour la charge d’un condensateur haute tension.",
      "Analyse du comportement du transformateur, du courant primaire et des transitoires de commutation. Évaluation de la réponse de la tension de sortie, qui atteint environ 1,4 kV en simulation."
    ],
    tags: ["LTspice", "Convertisseur flyback", "Haute tension", "Simulation"],
    image: "images/freelance-flyback-ltspice.jpg",
    alt: "Simulation LTspice du convertisseur flyback : tension de sortie"
  },
  {
    id: "fl-esp32-poe",
    date: "07/2026 – 10/2026",
    type: "CONCEPTION PCB · KICAD",
    titre: "Haut-parleur audio réseau ESP32-PoE — conception PCB",
    resume: "Revue du schéma et conception du PCB sous KiCad : Ethernet, alimentation 24 V, audio et interfaces ESP32.",
    paragraphes: [
      "Revue du schéma et conception du PCB sous KiCad. Intégration et routage d’Ethernet, de l’alimentation 24 V, du circuit audio et des interfaces ESP32.",
      "Placement des composants, optimisation du routage et vérification ERC/DRC. Préparation des livrables de fabrication : fichiers Gerber, BOM et modèle 3D STEP."
    ],
    tags: ["KiCad", "ESP32", "Ethernet", "Alimentation 24 V", "Audio", "ERC / DRC", "Gerber"],
    image: "images/freelance-esp32-poe-pcb.jpg",
    alt: "PCB KiCad du haut-parleur réseau ESP32-PoE"
  },
  {
    id: "fl-altium-layout",
    date: "07/2026 – 10/2026",
    type: "CONCEPTION PCB · ALTIUM DESIGNER",
    titre: "Conception et layout PCB — Altium Designer",
    resume: "Intégration du schéma, placement et routage sous Altium Designer, avec distribution d’alimentation et plans de cuivre.",
    paragraphes: [
      "Intégration du schéma, placement des composants et routage du PCB sous Altium Designer.",
      "Routage de la distribution d’alimentation, plans de cuivre et prise en compte des distances d’isolement électrique. Revue du layout et vérification des règles de conception (DRC)."
    ],
    tags: ["Altium Designer", "Placement", "Routage", "Plans de cuivre", "DRC"],
    image: "images/freelance-altium-layout.jpg",
    alt: "Layout PCB sous Altium Designer avec plans de cuivre"
  },
  {
    id: "fl-micro-rgb",
    date: "07/2026 – 10/2026",
    type: "CONCEPTION PCB · AUDIO NUMÉRIQUE",
    titre: "Carte à 6 microphones numériques et LED RGB",
    resume: "Schéma intégrant 6 microphones MEMS numériques et un driver de LED RGB, relié à la carte contrôleur principale.",
    paragraphes: [
      "Conception du schéma intégrant 6 microphones MEMS numériques et un driver de LED RGB.",
      "Distribution d’alimentation, interfaces de signaux numériques et connexions vers la carte contrôleur principale. Prise en compte des contraintes PCB pour les signaux audio numériques et l’intégration des composants."
    ],
    tags: ["Microphones MEMS", "LED RGB", "Audio numérique", "Schéma", "PCB"],
    image: "images/freelance-micro-rgb-schema.jpg",
    alt: "Schéma de la carte à 6 microphones numériques et LED RGB"
  }
];

/* ---------- Certifications (ordre chronologique) ---------- */
const CERTIFICATS = [
  {
    nom: "PCB Basic Design Course",
    organisme: "Altium Education",
    date: "Juin 2026",
    image: "certificats/altium-pcb-basic-design.jpg",
    fichier: "certificats/altium-pcb-basic-design.jpg",
    competences: ["Conception PCB (bases)", "Altium"]
  },
  {
    nom: "PCB Design Course",
    organisme: "Simplilearn SkillUp",
    date: "20 août 2026",
    image: "certificats/simplilearn-pcb-design.jpg",
    fichier: "certificats/simplilearn-pcb-design.pdf",
    competences: ["Conception PCB"]
  },
  {
    nom: "Computer Hardware and Architecture Basics",
    organisme: "Mind Luster",
    date: "28 août 2026",
    image: "certificats/mindluster-hardware-architecture.jpg",
    fichier: "certificats/mindluster-hardware-architecture.jpg",
    competences: ["Matériel et architecture informatique (bases)"]
  },
  {
    nom: "Digital System Design using Verilog HDL",
    organisme: "Mahara-Tech (ITI)",
    date: "19 octobre 2026",
    image: "certificats/mahara-tech-verilog-hdl.jpg",
    fichier: "certificats/mahara-tech-verilog-hdl.jpg",
    competences: ["Conception de systèmes numériques", "Verilog HDL"]
  }
];
