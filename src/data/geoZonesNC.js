// src/data/geoZonesNC.js
// Version 2 : Relief & Bassins (côtes fidèles, Chaîne Centrale, multi-polygones îles)

export const OFFLINE_LAND_POLYGONS = [
  {
    name: 'Grande Terre',
    coords: [
      [164.02, -20.08], [164.16, -20.12], [164.32, -20.20], [164.46, -20.30],
      [164.58, -20.40], [164.72, -20.52], [164.86, -20.62], [164.96, -20.69],
      [165.12, -20.75], [165.24, -20.80], [165.34, -20.93], [165.45, -21.08],
      [165.62, -21.28], [165.78, -21.40], [165.96, -21.52], [166.12, -21.56],
      [166.24, -21.62], [166.40, -21.74], [166.58, -21.88], [166.78, -22.02],
      [166.96, -22.15], [167.03, -22.26], [167.01, -22.35], [166.88, -22.38],
      [166.78, -22.34], [166.66, -22.32], [166.56, -22.27], [166.46, -22.31],
      [166.41, -22.27], [166.38, -22.18], [166.28, -22.12], [166.15, -22.02],
      [166.04, -21.89], [165.88, -21.78], [165.72, -21.69], [165.54, -21.62],
      [165.42, -21.56], [165.24, -21.44], [165.08, -21.33], [164.95, -21.22],
      [164.84, -21.08], [164.68, -20.96], [164.52, -20.82], [164.38, -20.68],
      [164.26, -20.54], [164.14, -20.38], [164.04, -20.22]
    ]
  },
  {
    name: 'Île des Pins',
    coords: [
      [167.42, -22.55], [167.50, -22.56], [167.55, -22.61], [167.53, -22.68],
      [167.47, -22.70], [167.41, -22.66], [167.40, -22.60]
    ]
  },
  {
    name: 'Ouvéa',
    coords: [
      [166.58, -20.43], [166.64, -20.47], [166.62, -20.56], [166.58, -20.64],
      [166.54, -20.71], [166.49, -20.70], [166.53, -20.62], [166.56, -20.54]
    ]
  },
  {
    name: 'Lifou',
    coords: [
      [167.08, -20.73], [167.22, -20.71], [167.38, -20.78], [167.43, -20.92],
      [167.40, -21.06], [167.26, -21.14], [167.14, -21.11], [167.08, -20.98],
      [167.04, -20.86]
    ]
  },
  {
    name: 'Maré',
    coords: [
      [167.86, -21.39], [167.98, -21.37], [168.11, -21.44], [168.12, -21.56],
      [168.04, -21.65], [167.91, -21.63], [167.84, -21.52]
    ]
  }
];

// Enveloppe maritime ZEE (affichée en pointillés)
export const ZEE_ZONE = {
  id: 'zee-mer-corail',
  name: 'ZEE & Parc Naturel de la Mer de Corail',
  bannerTitle: 'ZEE · MER DE CORAIL',
  badge: '1,3 M km²',
  subtitle: 'Compétence Gouvernement NC · Pêche thonière durable (CPS)',
  color: '#38bdf8',
  glow: '#bae6fd',
  center: [164.25, -21.95],
  zoom: 7.1,
  popShare: '1,3 million km² de ZEE',
  esgapCoverage: 'Bonne (CPS hauturière, Pala Dalik / RORC, UNESCO)',
  alert: 'Patrimoine UNESCO classé « Good with some concerns » (75 %, stable)',
  yields: [
    { label: 'Pêche hauturière', value: '100 % durable (RMD atteint sur 4 espèces de thons — CPS)' },
    { label: 'Écosystèmes côtiers', value: '75 % (trajectoire positive mais insuffisante pour 2030)' },
    { label: 'Angle mort', value: 'Pêche lagonaire vivrière (78 % autoconsommée) non intégrée au RMD' }
  ],
  polygons: [[
    [162.85, -19.55], [165.40, -19.45], [167.85, -20.05],
    [168.85, -21.35], [168.55, -22.85], [166.95, -23.35],
    [164.60, -22.95], [163.15, -21.65]
  ]]
};

// Découpage A : 5 Territoires socio-écologiques fidèles aux côtes & bassins (style Civ)
export const ZONES_CIV = [
  {
    id: 'civ-noumea',
    name: 'Grand Nouméa (Nouméa, Dumbéa, Païta, Mont-Dore)',
    bannerTitle: 'GRAND NOUMÉA',
    badge: '67% POP',
    subtitle: 'Cœur urbain, services & pyrométallurgie (Doniambo)',
    color: '#ef4444',
    glow: '#fecaca',
    center: [166.46, -22.20],
    zoom: 10.2,
    popShare: '67 % de la population (~180 000 hab.)',
    esgapCoverage: 'Élevée (stations Scal’Air, DASS, BRE)',
    alert: 'Nickel dans l’air (30 ng/m³ > seuil 20 ng/m³) & eaux de baignade dégradées',
    yields: [
      { label: 'Poids économique', value: 'Services & industrie (78 % des entreprises de services en Prov. Sud)' },
      { label: 'Pression écologique', value: 'Très forte (GES, métaux lourds, artificialisation)' },
      { label: 'Vulnérabilité sociale', value: 'Polarisation urbaine & squats (~8 150 pers. recensées)' }
    ],
    polygons: [[
      [166.18, -22.04], [166.28, -22.00], [166.42, -22.02], [166.54, -22.08],
      [166.64, -22.17], [166.65, -22.27], [166.57, -22.28], [166.49, -22.26],
      [166.46, -22.31], [166.41, -22.27], [166.38, -22.19], [166.29, -22.13]
    ]]
  },
  {
    id: 'civ-grandsud',
    name: 'Grand Sud Minier & Zones Humides',
    bannerTitle: 'GRAND SUD MINIER',
    badge: 'CENP 63,6 Md',
    subtitle: 'Yaté, Goro, Plaine des Lacs & Île des Pins',
    color: '#f97316',
    glow: '#fed7aa',
    center: [166.88, -22.20],
    zoom: 9.6,
    popShare: 'Faible densité hors périurbain',
    esgapCoverage: 'Forte sur sites miniers (ŒIL) mais biaisée',
    alert: 'Passif minier & sols ultramafiques (CENP habitats : 63,6 Mds FCFP)',
    yields: [
      { label: 'Capital naturel critique', value: 'Plaine des Lacs (RAMSAR) & fort endémisme' },
      { label: 'Activité dominante', value: 'Hydrométallurgie (Goro/Prony) & écotourisme' },
      { label: 'Suivi ESGAP', value: 'Données hydrobio (IBS/IBNC) concentrées sur les zones minières' }
    ],
    polygons: [
      // Grand Sud (Grande Terre)
      [
        [166.42, -22.02], [166.58, -21.88], [166.78, -22.02], [166.96, -22.15],
        [167.03, -22.26], [167.01, -22.35], [166.88, -22.38], [166.78, -22.34],
        [166.66, -22.32], [166.65, -22.27], [166.64, -22.17], [166.54, -22.08]
      ],
      // Île des Pins
      [
        [167.42, -22.55], [167.50, -22.56], [167.55, -22.61], [167.53, -22.68],
        [167.47, -22.70], [167.41, -22.66], [167.40, -22.60]
      ]
    ]
  },
  {
    id: 'civ-brousse',
    name: 'Brousse Agricole & Chaîne Centrale Sud',
    bannerTitle: 'BROUSSE AGRICOLE',
    badge: 'FEUX / EAU',
    subtitle: 'Boulouparis, La Foa, Bourail, Poya & Thio',
    color: '#eab308',
    glow: '#fef08a',
    center: [165.76, -21.66],
    zoom: 9.0,
    popShare: 'Zone rurale intermédiaire',
    esgapCoverage: 'Partielle (BRE Province Sud, érosion RUSLE)',
    alert: 'Incendies (~20 000 ha/an en NC), érosion (12 t/ha/an) & stress hydrique',
    yields: [
      { label: 'Potentiel transition', value: 'Pilier agroécologie (40 % d’autonomie alimentaire visés en 2040)' },
      { label: 'Dualisme rural', value: 'Agriculture marchande (Bourail) vs vivrière/mine (Thio)' },
      { label: 'Pression eau', value: 'Conflits d’usage agricole en période d’étiage' }
    ],
    polygons: [[
      [165.16, -21.38], [165.38, -21.30], [165.62, -21.28], [165.78, -21.40],
      [165.96, -21.52], [166.12, -21.56], [166.24, -21.62], [166.40, -21.74],
      [166.58, -21.88], [166.42, -22.02], [166.28, -22.00], [166.18, -22.04],
      [166.04, -21.89], [165.88, -21.78], [165.72, -21.69], [165.54, -21.62],
      [165.42, -21.56], [165.24, -21.44]
    ]]
  },
  {
    id: 'civ-nord',
    name: 'Province Nord, Chaîne & Pôle VKP',
    bannerTitle: 'PROVINCE NORD · VKP',
    badge: '18% POP',
    subtitle: 'Koné, Koniambo, Mont Panié & Côte Est',
    color: '#10b981',
    glow: '#a7f3d0',
    center: [164.78, -20.78],
    zoom: 8.6,
    popShare: '18 % de la population',
    esgapCoverage: 'Lacunaire (pas de Scal’Air ni de BRE)',
    alert: 'Défi du rééquilibrage Nord/Sud & préservation des forêts humides',
    yields: [
      { label: 'Biodiversité', value: 'Hotspot forestier (Mont Panié) — fragmentation à suivre' },
      { label: 'Économie', value: 'Pôle minier VKP (Koniambo) & agriculture coutumière « tampon »' },
      { label: 'Gouvernance', value: 'Environnement intégré au développement économique (DDE-E)' }
    ],
    polygons: [[
      [164.02, -20.08], [164.16, -20.12], [164.32, -20.20], [164.46, -20.30],
      [164.58, -20.40], [164.72, -20.52], [164.86, -20.62], [164.96, -20.69],
      [165.12, -20.75], [165.24, -20.80], [165.34, -20.93], [165.45, -21.08],
      [165.62, -21.28], [165.38, -21.30], [165.16, -21.38], [165.08, -21.33],
      [164.95, -21.22], [164.84, -21.08], [164.68, -20.96], [164.52, -20.82],
      [164.38, -20.68], [164.26, -20.54], [164.14, -20.38], [164.04, -20.22]
    ]]
  },
  {
    id: 'civ-loyaute',
    name: 'Archipel des Îles Loyauté',
    bannerTitle: 'ÎLES LOYAUTÉ',
    badge: '7% POP · COUTUME',
    subtitle: 'Ouvéa, Lifou, Maré',
    color: '#8b5cf6',
    glow: '#ddd6fe',
    center: [167.24, -20.94],
    zoom: 8.6,
    popShare: '7 % de la population (100 % terres coutumières)',
    esgapCoverage: 'Angle mort majeur de l’ESGAP',
    alert: 'Dépendance totale aux lentilles d’eau douce (non suivies dans l’ESGAP)',
    yields: [
      { label: 'Effort public', value: 'Dépense environnementale par habitant la plus élevée de NC' },
      { label: 'Valorisation durable', value: 'Filière Santal (Maré) & accueil touristique en tribu' },
      { label: 'Biais du modèle', value: 'Montre le frein culturel d’un pilotage purement quantitatif' }
    ],
    polygons: [
      // Ouvéa
      [
        [166.58, -20.43], [166.64, -20.47], [166.62, -20.56], [166.58, -20.64],
        [166.54, -20.71], [166.49, -20.70], [166.53, -20.62], [166.56, -20.54]
      ],
      // Lifou
      [
        [167.08, -20.73], [167.22, -20.71], [167.38, -20.78], [167.43, -20.92],
        [167.40, -21.06], [167.26, -21.14], [167.14, -21.11], [167.08, -20.98],
        [167.04, -20.86]
      ],
      // Maré
      [
        [167.86, -21.39], [167.98, -21.37], [168.11, -21.44], [168.12, -21.56],
        [168.04, -21.65], [167.91, -21.63], [167.84, -21.52]
      ]
    ]
  }
];

// Découpage B : 3 Provinces institutionnelles
export const ZONES_PROVINCES = [
  {
    id: 'prov-sud',
    name: 'Province Sud',
    bannerTitle: 'PROVINCE SUD',
    badge: '75% POP',
    subtitle: 'Compétence de droit commun (Code de l’environnement)',
    color: '#e11d48',
    glow: '#fecdd3',
    center: [166.15, -21.95],
    zoom: 8.5,
    popShare: '75 % de la population',
    esgapCoverage: 'Meilleure couverture (Scal’Air, BRE, ŒIL)',
    alert: 'Concentre les pressions industrielles et 47 % des budgets environnementaux',
    yields: [
      { label: 'Structure', value: 'Direction autonome dédiée (3DT / Environnement)' },
      { label: 'Données exclusives', value: 'Seule province disposant de bilans eau (BRE) et suivi air (Scal’Air)' },
      { label: 'Séquence ERC', value: 'Seulement 6 % des surfaces détruites compensées (2009–2018)' }
    ],
    polygons: [
      [
        [165.16, -21.38], [165.38, -21.30], [165.62, -21.28], [165.78, -21.40],
        [165.96, -21.52], [166.12, -21.56], [166.24, -21.62], [166.40, -21.74],
        [166.58, -21.88], [166.78, -22.02], [166.96, -22.15], [167.03, -22.26],
        [167.01, -22.35], [166.88, -22.38], [166.78, -22.34], [166.66, -22.32],
        [166.56, -22.27], [166.46, -22.31], [166.41, -22.27], [166.38, -22.18],
        [166.28, -22.12], [166.15, -22.02], [166.04, -21.89], [165.88, -21.78],
        [165.72, -21.69], [165.54, -21.62], [165.42, -21.56], [165.24, -21.44]
      ],
      [
        [167.42, -22.55], [167.50, -22.56], [167.55, -22.61], [167.53, -22.68],
        [167.47, -22.70], [167.41, -22.66], [167.40, -22.60]
      ]
    ]
  },
  ZONES_CIV[3], // Province Nord
  ZONES_CIV[4]  // Province des Îles Loyauté
];

// Sites thématiques : emprises organiques fidèles au relief & bassins
export const MAP_SITES = [
  {
    id: 'doniambo',
    category: 'nickel',
    color: '#ef4444',
    symbol: '🏭',
    name: 'Usine SLN — Doniambo',
    shortLabel: 'SLN Doniambo',
    coords: [166.433, -22.256],
    polygons: [[
      [166.416, -22.244], [166.436, -22.240], [166.452, -22.250],
      [166.450, -22.266], [166.432, -22.270], [166.415, -22.260]
    ]],
    tag: 'Pyrométallurgie historique',
    metrics: [
      { label: 'Nickel dans l’air (Nouméa)', value: '30 ng/m³ (seuil : 20 ng/m³)' },
      { label: 'Part métallurgie (Ni)', value: '84–85 % du total NC' },
      { label: 'Enjeu ESGAP', value: 'Exclu des Ressources, pèse sur GES (5 %)' }
    ],
    description: 'Usine métallurgique historique implantée à Nouméa. Principale source industrielle d’émissions de nickel atmosphérique et de GES.'
  },
  {
    id: 'goro',
    category: 'nickel',
    color: '#ef4444',
    symbol: '🏭',
    name: 'Complexe du Sud — Goro / Prony',
    shortLabel: 'Goro / Prony',
    coords: [166.968, -22.290],
    polygons: [[
      [166.925, -22.258], [166.975, -22.255], [167.012, -22.278],
      [167.008, -22.326], [166.962, -22.336], [166.922, -22.310]
    ]],
    tag: 'Hydrométallurgie',
    metrics: [
      { label: 'Capacité nominale', value: '60 000 t Ni/an' },
      { label: 'Surveillance', value: 'Observatoire ŒIL (créé en 2009)' },
      { label: 'Compensation ERC', value: '438 ha prescrits (taux global NC : 6 %)' }
    ],
    description: 'Complexe hydrométallurgique situé dans le Grand Sud ultramafique, à proximité directe de la Plaine des Lacs et du lagon UNESCO.'
  },
  {
    id: 'koniambo',
    category: 'nickel',
    color: '#ef4444',
    symbol: '🏭',
    name: 'Massif & Usine de Koniambo (VKP)',
    shortLabel: 'Koniambo (VKP)',
    coords: [164.735, -20.996],
    polygons: [[
      [164.660, -20.955], [164.735, -20.938], [164.815, -20.955],
      [164.842, -21.015], [164.795, -21.052], [164.715, -21.045], [164.665, -21.005]
    ]],
    tag: 'Pyrométallurgie · Rééquilibrage',
    metrics: [
      { label: 'Objectif territorial', value: 'Pôle Voh-Koné-Pouembout (Province Nord)' },
      { label: 'Investissement initial', value: '~200–429 Mds FCFP' },
      { label: 'Impact local', value: 'Concurrence emploi mine / agriculture vivrière' }
    ],
    description: 'Massif minier et usine pyrométallurgique destinés à rééquilibrer l’activité économique entre le Sud et le Nord.'
  },
  {
    id: 'mont-panie',
    category: 'ecology',
    color: '#10b981',
    symbol: '🏔️',
    name: 'Massif du Mont Panié (Réserve)',
    shortLabel: 'Mont Panié',
    coords: [164.770, -20.585],
    polygons: [[
      [164.675, -20.510], [164.760, -20.495], [164.845, -20.535],
      [164.888, -20.610], [164.840, -20.675], [164.750, -20.680], [164.685, -20.610]
    ]],
    tag: 'Hotspot Biodiversité Terrestre',
    metrics: [
      { label: 'Score SES Diversité terrestre', value: '71 % (BII global recalibré)' },
      { label: 'Pression majeure', value: 'Incendies (~20 000 ha/an) & espèces invasives' },
      { label: 'Piste d’amélioration', value: 'Indicateur de fragmentation forestière (IRD)' }
    ],
    description: 'Point culminant (1 629 m) et sanctuaire de forêts humides en Province Nord. Emprise clé pour le suivi de la fragmentation forestière.'
  },
  {
    id: 'plaine-lacs',
    category: 'ecology',
    color: '#10b981',
    symbol: '💧',
    name: 'Plaine des Lacs (Site RAMSAR)',
    shortLabel: 'Plaine des Lacs',
    coords: [166.875, -22.235],
    polygons: [[
      [166.790, -22.170], [166.865, -22.155], [166.925, -22.185],
      [166.930, -22.255], [166.885, -22.295], [166.815, -22.285], [166.785, -22.230]
    ]],
    tag: 'Zone humide internationale',
    metrics: [
      { label: 'Statut', value: 'Site RAMSAR (alternative possible à UNESCO)' },
      { label: 'Pressions', value: 'Érosion, apports terrigènes miniers, incendies' },
      { label: 'Restauration', value: 'Coût moyen revégétalisation : 8 M FCFP/ha' }
    ],
    description: 'Zone humide d’importance internationale sur sols ultramafiques, au cœur d’un hotspot mondial d’endémisme végétal (> 75 %).'
  },
  {
    id: 'unesco',
    category: 'ecology',
    color: '#10b981',
    symbol: '🪸',
    name: 'Lagons & Récifs (Zone UNESCO Ouest)',
    shortLabel: 'Lagons UNESCO',
    coords: [165.280, -21.620],
    polygons: [[
      [164.920, -21.380], [165.060, -21.400], [165.280, -21.540],
      [165.540, -21.720], [165.440, -21.840], [165.160, -21.680],
      [164.860, -21.490]
    ]],
    tag: 'Patrimoine Mondial · Suivi RORC',
    metrics: [
      { label: 'Score SES Patrimoine', value: '75 % (Good with some concerns)' },
      { label: 'Score SES Écosystèmes côtiers', value: '75 % (suivi Pala Dalik / RORC)' },
      { label: 'Trajectoire SESP', value: 'Progrès insuffisant pour 2030' }
    ],
    description: 'L’un des plus vastes systèmes récifaux au monde, adapté localement dans l’ESGAP via les suivis bénévoles RORC.'
  },
  {
    id: 'loyaute-eau',
    category: 'ecology',
    color: '#10b981',
    symbol: '🏝️',
    name: 'Lentilles d’eau douce (Lifou / Maré)',
    shortLabel: 'Lentilles d’eau (Îles)',
    coords: [167.240, -20.920],
    polygons: [[
      [167.110, -20.770], [167.240, -20.750], [167.370, -20.820],
      [167.380, -21.020], [167.260, -21.090], [167.130, -21.040], [167.080, -20.900]
    ]],
    tag: 'Angle mort ESGAP · Terres coutumières',
    metrics: [
      { label: 'Eau souterraine ESGAP', value: 'Non renseigné (manquant)' },
      { label: 'Filière durable', value: 'Santal de Maré (Serei No Nengone)' },
      { label: 'Gouvernance', value: '100 % terres coutumières' }
    ],
    description: 'Sans cours d’eau de surface, les Îles Loyauté dépendent exclusivement de leurs lentilles d’eau douce souterraines.'
  },
  {
    id: 'mont-dore',
    category: 'socio',
    color: '#3b82f6',
    symbol: '⛰️',
    name: 'Commune & Massif du Mont-Dore',
    shortLabel: 'Mont-Dore',
    coords: [166.575, -22.235],
    polygons: [[
      [166.500, -22.170], [166.585, -22.165], [166.648, -22.200],
      [166.645, -22.280], [166.570, -22.295], [166.505, -22.255]
    ]],
    tag: 'Interface Urbain / Massif minier',
    metrics: [
      { label: 'Rôle territorial', value: 'Périurbanisation Est du Grand Nouméa' },
      { label: 'Enjeu écologique', value: 'Interface urbanisation / incendies / lagon Sud' },
      { label: 'Pressions', value: 'Artificialisation littorale & qualité des eaux' }
    ],
    description: 'Commune charnière entre l’agglomération de Nouméa et le Grand Sud minier, concentrant de forts enjeux d’aménagement et d’incendies.'
  },
  {
    id: 'bourail',
    category: 'socio',
    color: '#3b82f6',
    symbol: '🌾',
    name: 'Bassin Agricole de Bourail',
    shortLabel: 'Bourail (Agriculture)',
    coords: [165.490, -21.568],
    polygons: [[
      [165.380, -21.500], [165.485, -21.480], [165.585, -21.515],
      [165.610, -21.605], [165.525, -21.648], [165.420, -21.620], [165.375, -21.555]
    ]],
    tag: 'Bassin d’agriculture marchande',
    metrics: [
      { label: 'Étude AFD 2010', value: 'Concurrence asymétrique avec la mine' },
      { label: 'Potentiel 2040', value: 'Transition agroécologique (+14 400 emplois NC)' },
      { label: 'Menace', value: 'Baisse de la SAU (-22 % en 20 ans) & stress hydrique' }
    ],
    description: 'Principal bassin agricole marchand de la Côte Ouest. Emprise stratégique pour la souveraineté alimentaire.'
  },
  {
    id: 'thio',
    category: 'socio',
    color: '#3b82f6',
    symbol: '⛏️',
    name: 'Vallée & Enclave de Thio',
    shortLabel: 'Thio (Côte Est)',
    coords: [166.215, -21.613],
    polygons: [[
      [166.135, -21.565], [166.215, -21.550], [166.290, -21.585],
      [166.295, -21.655], [166.215, -21.675], [166.140, -21.640]
    ]],
    tag: 'Enclave minière & Agriculture « tampon »',
    metrics: [
      { label: 'Étude AFD 2010', value: 'Coexistence salariat mine / tribu' },
      { label: 'Rôle tampon', value: 'L’agriculture vivrière absorbe les crises nickel' },
      { label: 'Risque', value: 'Érosion historique des massifs miniers' }
    ],
    description: 'Berceau historique du nickel (1880). Étude de cas clé du rapport AFD 2010 montrant le rôle amortisseur de l’agriculture coutumière.'
  }
];