// src/data/genealogyData.js
// Généalogie théorique et empirique : Soutenabilité faible vs Soutenabilité forte & ESGAP

export const ROOT_NODE = {
    id: 'scission',
    title: '1970s–1987 : La Scission Fondatrice',
    subtitle: 'Rapport Meadows (1972) · Rapport Brundtland (1987)',
    summary:
      'Face à la prise de conscience des limites écologiques, la pensée économique se scinde autour d’une question centrale : le capital manufacturé et humain peut-il se substituer au capital naturel ?',
    papers: [
      {
        title: 'The Limits to Growth (Rapport Meadows)',
        authors: 'Meadows, Meadows, Randers & Behrens',
        year: '1972',
        summary: 'Première modélisation systémique (World3) alertant sur les limites biophysiques de la croissance matérielle.',
        url: 'https://scholar.google.com/scholar?q=The+Limits+to+Growth+Meadows+1972'
      },
      {
        title: 'Our Common Future (Rapport Brundtland)',
        authors: 'Commission mondiale sur l’environnement et le développement (ONU)',
        year: '1987',
        summary: 'Consacre politiquement le « développement durable » tout en laissant ouverte l’interprétation faible ou forte.',
        url: 'https://scholar.google.com/scholar?q=Our+Common+Future+Brundtland+1987'
      }
    ]
  };
  
  export const WEAK_BRANCH = [
    {
      id: 'solow',
      name: 'Robert Solow',
      years: '1974',
      affiliation: 'MIT · Prix Nobel 1987',
      initials: 'RS',
      photo: '', // Optionnel : tu peux mettre '/portraits/solow.jpg' dans public/portraits/
      concept: 'Substituabilité des capitaux',
      summary:
        'Pose les bases néoclassiques de la soutenabilité faible : l’épuisement d’une ressource naturelle est compensable par l’accumulation de capital technique et le progrès technologique.',
      papers: [
        {
          title: 'Intergenerational Equity and Exhaustible Resources',
          authors: 'Robert M. Solow (Review of Economic Studies)',
          year: '1974',
          summary: 'Texte fondateur formalisant le maintien de la consommation par tête malgré l’épuisement des ressources non renouvelables.',
          url: 'https://scholar.google.com/scholar?q=Intergenerational+Equity+and+Exhaustible+Resources+Solow+1974'
        }
      ]
    },
    {
      id: 'hartwick',
      name: 'John Hartwick',
      years: '1977',
      affiliation: 'Queen’s University',
      initials: 'JH',
      photo: '',
      concept: 'Règle de Hartwick',
      summary:
        'Formule la règle d’or de la soutenabilité faible : réinvestir intégralement les rentes issues des ressources épuisables (ex. nickel) dans du capital productif ou humain maintient la richesse constante.',
      papers: [
        {
          title: 'Intergenerational Equity and the Investing of Rents from Exhaustible Resources',
          authors: 'John M. Hartwick (American Economic Review)',
          year: '1977',
          summary: 'Démontre la condition de réinvestissement des rentes minières/pétrolières qui fonde le calcul de l’Épargne Véritable.',
          url: 'https://scholar.google.com/scholar?q=Intergenerational+Equity+and+the+Investing+of+Rents+from+Exhaustible+Resources+Hartwick+1977'
        }
      ]
    },
    {
      id: 'pearce',
      name: 'David Pearce',
      years: '1989–1993',
      affiliation: 'UCL · Blueprint for a Green Economy',
      initials: 'DP',
      photo: '',
      concept: 'Évaluation monétaire & Capital naturel',
      summary:
        'Popularise la distinction « faible vs forte » et l’intégration monétaire des coûts environnementaux dans la comptabilité nationale (avec Giles Atkinson).',
      papers: [
        {
          title: 'Capital Theory and the Measurement of Sustainable Development: An Indicator of “Weak” Sustainability',
          authors: 'David W. Pearce & Giles D. Atkinson (Ecological Economics)',
          year: '1993',
          summary: 'Première opérationnalisation empirique de l’épargne ajustée (ancêtre direct de l’Épargne Véritable).',
          url: 'https://scholar.google.com/scholar?q=Capital+Theory+and+the+Measurement+of+Sustainable+Development+Pearce+Atkinson+1993'
        }
      ]
    },
    {
      id: 'world_bank',
      name: 'Banque Mondiale · Épargne Ajustée',
      years: '1999–2010',
      affiliation: 'Hamilton & Clemens · AFD (NC 2010)',
      initials: 'BM',
      photo: '',
      isIndicator: true,
      concept: 'Adjusted Net Savings (Épargne Véritable)',
      summary:
        'Indicateur macroéconomique en % du RNDB additionnant épargne brute et éducation tout en soustrayant dépréciation, déplétion minière et CO₂. Appliqué à la NC par l’AFD en 2010 (+9,0 % RNDB).',
      papers: [
        {
          title: 'Genuine Savings Rates in Developing Countries',
          authors: 'Kirk Hamilton & Michael Clemens (World Bank Economic Review)',
          year: '1999',
          summary: 'Standardisation internationale de l’Épargne Nette Ajustée par la Banque mondiale.',
          url: 'https://scholar.google.com/scholar?q=Genuine+Savings+Rates+in+Developing+Countries+Hamilton+Clemens+1999'
        },
        {
          title: 'L’épargne véritable en Nouvelle-Calédonie (Doc. de travail AFD n° 91)',
          authors: 'Couharde, Géronimi, Maître d’Hôtel & Taranco (AFD)',
          year: '2010',
          summary: 'Application empirique à la NC montrant une épargne positive (+9,0 % RNDB) mais vulnérable sans transferts ni rente nickel.',
          url: 'https://scholar.google.com/scholar?q=epargne+veritable+Nouvelle-Caledonie+Couharde+AFD+2010'
        }
      ]
    }
  ];
  
  export const STRONG_BRANCH = [
    {
      id: 'georgescu',
      name: 'Nicholas Georgescu-Roegen',
      years: '1971',
      affiliation: 'Vanderbilt University · Bioéconomie',
      initials: 'GR',
      photo: '',
      concept: 'Entropie & Irréversibilité biophysique',
      summary:
        'Introduit la thermodynamique en économie : le processus économique dégrade irréversiblement la matière-énergie, rendant illusoire une substitution infinie du capital naturel.',
      papers: [
        {
          title: 'The Entropy Law and the Economic Process',
          authors: 'Nicholas Georgescu-Roegen (Harvard University Press)',
          year: '1971',
          summary: 'Ouvrage matriciel de l’économie écologique : l’économie est un sous-système ouvert de la biosphère finie.',
          url: 'https://scholar.google.com/scholar?q=The+Entropy+Law+and+the+Economic+Process+Georgescu-Roegen+1971'
        }
      ]
    },
    {
      id: 'daly',
      name: 'Herman Daly',
      years: '1990',
      affiliation: 'Économie écologique · État stationnaire',
      initials: 'HD',
      photo: '',
      concept: 'Complémentarité & Règles de soutenabilité',
      summary:
        'Montre que capital naturel et capital manufacturé sont complémentaires (et non substituables) et énonce les 3 règles opérationnelles de gestion des ressources et des puits.',
      papers: [
        {
          title: 'Toward Some Operational Principles of Sustainable Development',
          authors: 'Herman E. Daly (Ecological Economics)',
          year: '1990',
          summary: 'Définit les seuils biophysiques (taux d’extraction ≤ régénération ; émissions ≤ capacité d’assimilation) repris dans l’ESGAP.',
          url: 'https://scholar.google.com/scholar?q=Toward+Some+Operational+Principles+of+Sustainable+Development+Daly+1990'
        }
      ]
    },
    {
      id: 'ekins',
      name: 'Paul Ekins · UCL',
      years: '2003–2022',
      affiliation: 'University College London · avec A. Usubiaga-Liaño',
      initials: 'PE',
      photo: '',
      highlighted: true,
      concept: 'Capital Naturel Critique & Cadre ESGAP',
      summary:
        'Formalise le « Capital Naturel Critique » (projet européen CRITINC, 2003) puis conçoit avec Arkaitz Usubiaga-Liaño le cadre ESGAP (indices SES et SESP) mesurant l’écart aux normes écologiques.',
      papers: [
        {
          title: 'A framework for the practical application of the concepts of critical natural capital and strong sustainability',
          authors: 'P. Ekins, S. Simon, L. Deutsch, C. Folke & R. de Groot (Ecological Economics)',
          year: '2003',
          summary: 'Article fondateur classant les 4 fonctions environnementales du capital naturel critique (Source, Sink, Life Support, Health).',
          url: 'https://doi.org/10.1016/S0921-8009(02)00272-0'
        },
        {
          title: 'Time for Science-Based National Targets for Environmental Sustainability: An Assessment of Existing Metrics and the ESGAP Framework',
          authors: 'Arkaitz Usubiaga-Liaño & Paul Ekins (Frontiers in Environmental Science)',
          year: '2021',
          summary: 'Compare l’ESGAP aux métriques existantes (ODD, Empreinte, EPI, ANS) et justifie des cibles nationales fondées sur la science.',
          url: 'https://doi.org/10.3389/fenvs.2021.761377'
        },
        {
          title: 'Are we on the right path? Measuring progress towards environmental sustainability in European countries (SESPI)',
          authors: 'Arkaitz Usubiaga-Liaño & Paul Ekins (Sustainability Science)',
          year: '2022',
          summary: 'Présente l’indice dynamique SESP/SESPI évaluant si la trajectoire actuelle permet d’atteindre le bon état d’ici 2030.',
          url: 'https://doi.org/10.1007/s11625-022-01167-2'
        }
      ]
    },
    {
      id: 'esgap_pilots',
      name: 'ESGAP · Déploiement & Pilotes',
      years: '2021–2025',
      affiliation: 'AFD · WWF · Chaire Comptabilité Écologique · UCL',
      initials: 'ES',
      photo: '',
      isIndicator: true,
      highlighted: true,
      concept: 'Opérationnalisation territoriale (SES, SESP, CENP)',
      summary:
        'Testé hors d’Europe par l’AFD, le WWF et leurs partenaires académiques pour évaluer la robustesse de l’outil face à l’effet « modèle voyageur » et aux lacunes de données.',
      papers: [
        {
          title: 'Mise en œuvre du tableau de bord ESGAP en Nouvelle-Calédonie',
          authors: 'A. Comte, C. Surun & H. Levrel (CIRED / WWF / AFD)',
          year: '2021',
          summary: 'Pilote calédonien aboutissant à un SES de 43 % (13/23 indicateurs renseignés) et chiffrant 63,6 Mds FCFP de CENP habitats.',
          url: 'https://www.centre-cired.fr/mise-en-oeuvre-du-tableau-de-bord-esgap-en-nouvelle-caledonie/'
        },
        {
          title: 'Vers une évaluation fiable de la soutenabilité environnementale des territoires (QDD n° 50)',
          authors: 'A. Comte, C. Ionescu & O. Lecuyer (AFD)',
          year: '2021',
          summary: 'Note de synthèse de 4 pages positionnant l’ESGAP et résumant les enseignements du pilote en Nouvelle-Calédonie.',
          url: 'https://www.afd.fr/fr/ressources/vers-une-evaluation-fiable-de-la-soutenabilite-environnementale-des-territoires'
        },
        {
          title: 'Defining standards of good ecological condition for computing the ESGAP in developing countries',
          authors: 'A. Comte & J. Barreyre · Coord. O. Lecuyer & J. Calas (AFD Série grise)',
          year: '2023',
          summary: 'Synthèse méthodologique sur l’adaptation des seuils de bon état écologique dans les pays pilotes hors Europe.',
          url: 'https://www.afd.fr/sites/default/files/2023-02-02-10-16/AFD_S%C3%A9rie%20grise_Defining%20Standards%20for%20Computing%20ESGAP.pdf'
        }
      ],
      pilots: [
        {
          country: 'Nouvelle-Calédonie',
          year: '2021',
          score: 'SES 43 %',
          note: '1er pilote insulaire (WWF / AFD / CCE) · Ajout indicateur Incendies & CENP.',
          url: 'https://www.afd.fr/fr/ressources/vers-une-evaluation-fiable-de-la-soutenabilite-environnementale-des-territoires'
        },
        {
          country: 'Vietnam',
          year: '2023',
          score: 'Pilote AFD',
          note: 'Application nationale & déclinaison côtière/océanique (Blue ESGAP).',
          url: 'https://www.afd.fr/sites/default/files/2026-02/afd-pp-report-230313.pdf'
        },
        {
          country: 'Afrique du Sud',
          year: '2024',
          score: 'Pilote AFD / BC3',
          note: 'Articulation avec le State of the Environment Report (SANBI / Red List).',
          url: 'https://www.afd.fr/sites/default/files/2026-10/esgap_south-africa_report_final-3.pdf'
        },
        {
          country: 'Japon',
          year: '2024',
          score: 'Sato et al.',
          note: 'Application sur longues séries statistiques (Sustainability Science).',
          url: 'https://doi.org/10.1007/s11625-023-01441-x'
        },
        {
          country: 'Europe (UE-27 + UK)',
          year: '2021–2022',
          score: 'Référence UCL',
          note: 'Cadre matriciel appuyé sur les directives européennes (DCE, Habitats, Air).',
          url: 'https://doi.org/10.1007/s11625-022-01167-2'
        }
      ]
    }
  ];
  
  export const STRONG_COUSINS = [
    {
      id: 'planetary_boundaries',
      name: 'Limites Planétaires',
      years: '2009–2023',
      authors: 'Rockström, Steffen & Richardson',
      scale: 'Échelle globale (9 processus)',
      summary: 'Identifie 9 frontières biophysiques planétaires à ne pas franchir ; déclinées au niveau national par la Théorie du Donut (Raworth / Fanning).',
      url: 'https://scholar.google.com/scholar?q=Planetary+Boundaries+Rockstrom+2009'
    },
    {
      id: 'ecological_footprint',
      name: 'Empreinte Écologique',
      years: '1996',
      authors: 'Wackernagel & Rees',
      scale: 'Hectares globaux (biocapacité)',
      summary: 'Convertit la demande humaine en surface bioproductive nécessaire ; très pédagogique (Jour du Dépassement) mais agrège tout en une unité unique.',
      url: 'https://scholar.google.com/scholar?q=Our+Ecological+Footprint+Wackernagel+Rees+1996'
    },
    {
      id: 'care_method',
      name: 'Méthode CARE',
      years: '2012–2024',
      authors: 'Jacques Richard & Alexandre Rambaud',
      scale: 'Échelle micro (organisations)',
      summary: 'Comptabilité écologique en durabilité forte intégrant la préservation des capitaux naturel et humain au bilan des entreprises (Chaire Comptabilité Écologique).',
      url: 'https://scholar.google.com/scholar?q=CARE+accounting+Rambaud+Richard+strong+sustainability'
    }
  ];