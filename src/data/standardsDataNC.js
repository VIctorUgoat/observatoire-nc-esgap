// src/data/standardsDataNC.js
// Base de référence des standards (Europe UCL vs Nouvelle-Calédonie WWF 2021) — Facile à enrichir

export const NORM_STATUS_META = {
    legal: {
      label: 'Norme réglementaire locale',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      dot: 'bg-emerald-500'
    },
    adapted: {
      label: 'Seuil adapté / proxy NC',
      badge: 'bg-amber-100 text-amber-800 border-amber-300',
      dot: 'bg-amber-500'
    },
    international: {
      label: 'Standard international',
      badge: 'bg-sky-100 text-sky-800 border-sky-300',
      dot: 'bg-sky-500'
    },
    vacuum: {
      label: 'Vide normatif / Manquant',
      badge: 'bg-rose-100 text-rose-800 border-rose-300',
      dot: 'bg-rose-500'
    }
  };
  
  export const STANDARDS_TABLE = [
    // --- RESSOURCES ---
    {
      id: 'fisheries',
      fn: 'Ressources',
      indicator: 'Ressources halieutiques (Thons)',
      euStandard: 'Stocks exploités au Rendement Maximum Durable (PCP UE)',
      ncStandard: 'RMD sur 4 espèces pélagiques (suivi CPS / DAM)',
      normType: 'international',
      governance: 'Gouvernement NC · CPS (Pacifique)',
      dataAvailable: true,
      note: 'Score 100 %, mais exclut la pêche lagonaire vivrière (78 % autoconsommée).'
    },
    {
      id: 'forests',
      fn: 'Ressources',
      indicator: 'Ressources forestières (Proxy)',
      euStandard: 'Prélèvement < accroissement annuel net des forêts',
      ncStandard: 'Proxy local sur couverture forestière / Bois du Nord',
      normType: 'adapted',
      governance: 'Provinces · Bois du Nord',
      dataAvailable: true,
      note: 'Masque une fuite d’empreinte : la NC importe 72 % de son bois de construction.'
    },
    {
      id: 'water_resources',
      fn: 'Ressources',
      indicator: 'Ressources en eau de surface',
      euStandard: 'Indice d’exploitation de l’eau WEI+ < 20 % (AEE)',
      ncStandard: 'Bilans Ressource Eau (BRE) en Province Sud (DAVAR)',
      normType: 'adapted',
      governance: 'Gouvernement NC (PEPNC) · Province Sud',
      dataAvailable: true,
      note: 'Disparité territoriale : aucun BRE équivalent en Province Nord.'
    },
    {
      id: 'soil_erosion',
      fn: 'Ressources',
      indicator: 'Érosion des sols',
      euStandard: 'Perte de sol < 1 t/ha/an (référence européenne)',
      ncStandard: 'Seuil recalibré à 12 t/ha/an (modèle RUSLE, IRD / ŒIL)',
      normType: 'adapted',
      governance: 'Provinces · IRD · ŒIL',
      dataAvailable: true,
      note: 'Cas d’école du dilemme comparabilité internationale vs pertinence locale (sols ultramafiques).'
    },
    {
      id: 'groundwater',
      fn: 'Ressources',
      indicator: 'Eaux souterraines (Lentilles)',
      euStandard: 'Directive Cadre Eau (équilibre recharge / prélèvement)',
      ncStandard: 'Aucun standard chiffré ni suivi consolidé Pays',
      normType: 'vacuum',
      governance: 'Province des Îles · Instances coutumières',
      dataAvailable: false,
      note: 'Angle mort majeur : les Îles Loyauté dépendent à 100 % de leurs lentilles d’eau douce.'
    },
  
    // --- POLLUTION ---
    {
      id: 'ghg',
      fn: 'Pollution',
      indicator: 'Émissions de GES (Climat)',
      euStandard: 'Budget carbone compatible Accord de Paris (neutralité 2050)',
      ncStandard: 'Budget carbone mondial/hab. appliqué à l’inventaire DIMENC (~7,4 Mt)',
      normType: 'international',
      governance: 'Gouvernement NC (STENC / DIMENC)',
      dataAvailable: true,
      note: 'Score plancher (5 %). Mines et métallurgie = 52 % des GES (3e rang mondial/hab.).'
    },
    {
      id: 'water_pollution',
      fn: 'Pollution',
      indicator: 'Pollution des eaux douces',
      euStandard: 'Bon état chimique & écologique (Directive Cadre Eau)',
      ncStandard: 'Indices biotiques locaux (IBS / IBNC) — pas de DCE locale',
      normType: 'adapted',
      governance: 'Provinces · ŒIL · DAVAR',
      dataAvailable: true,
      note: 'Biais spatial : stations majoritairement implantées autour des sites miniers du Sud.'
    },
    {
      id: 'wildfires',
      fn: 'Pollution',
      indicator: 'Incendies (Ajout spécifique NC)',
      euStandard: 'Absent du cadre européen UCL initial',
      ncStandard: 'Cible de réduction drastique des ~20 000 ha brûlés/an',
      normType: 'adapted',
      governance: 'Sécurité Civile · Provinces · ŒIL',
      dataAvailable: true,
      note: 'Preuve de l’effet « modèle voyageur » : pression majeure oubliée par la grille européenne.'
    },
    {
      id: 'marine_poll',
      fn: 'Pollution',
      indicator: 'Pollutions marines & sols terrestres',
      euStandard: 'Directive Stratégie Milieu Marin & charges critiques',
      ncStandard: 'Pas de norme agrégée hors périmètres ICPE miniers',
      normType: 'vacuum',
      governance: 'Provinces · Gouvernement NC (ZEE)',
      dataAvailable: false,
      note: 'L’absence d’objectif réglementaire chiffré explique directement le manque de données.'
    },
  
    // --- BIODIVERSITÉ ---
    {
      id: 'terrestrial_bii',
      fn: 'Biodiversité',
      indicator: 'Diversité fonctionnelle terrestre',
      euStandard: 'Intégrité écologique > 90 % (BII / Directives Habitats)',
      ncStandard: 'Base globale BII recalibrée (score 71 %)',
      normType: 'international',
      governance: 'Provinces · CEN · IRD',
      dataAvailable: true,
      note: 'Peu réactif localement ; piste d’amélioration : indicateur de fragmentation forestière (IRD).'
    },
    {
      id: 'coastal_reefs',
      fn: 'Biodiversité',
      indicator: 'Écosystèmes côtiers & récifs',
      euStandard: 'Bon état écologique des habitats marins (UE)',
      ncStandard: 'Suivi participatif récifal (Pala Dalik / RORC)',
      normType: 'adapted',
      governance: 'Associations (RORC) · Provinces · CEN',
      dataAvailable: true,
      note: 'Adaptation locale pertinente mais qui rompt la comparabilité internationale.'
    },
    {
      id: 'invasives',
      fn: 'Biodiversité',
      indicator: 'Espèces envahissantes & Compensation ERC',
      euStandard: 'Non perte nette de biodiversité',
      ncStandard: 'Pas de standard quantifié (taux de compensation ERC réel : 6 %)',
      normType: 'vacuum',
      governance: 'CEN · Provinces · Coutume',
      dataAvailable: false,
      note: 'Les espèces invasives (cerfs, cochons, fourmis) sont la 1re menace sur l’endémisme insulaire.'
    },
  
    // --- SANTÉ & BIEN-ÊTRE ---
    {
      id: 'air_outdoor',
      fn: 'Santé et bien-être',
      indicator: 'Qualité de l’air extérieur (PM2.5, SO₂, Ni)',
      euStandard: 'Valeurs guides OMS & directives qualité de l’air UE',
      ncStandard: 'Normes réglementaires NC suivies par Scal’Air (seuil Ni : 20 ng/m³)',
      normType: 'legal',
      governance: 'Province Sud · Scal’Air · Communes',
      dataAvailable: true,
      note: 'Norme légale = séries longues disponibles, mais réseau limité au Grand Nouméa (Ni à 30 ng/m³).'
    },
    {
      id: 'drinking_water',
      fn: 'Santé et bien-être',
      indicator: 'Qualité de l’eau potable',
      euStandard: '100 % de conformité sanitaire (Directive Eau Potable)',
      ncStandard: 'Normes sanitaires DASS (conformité microbiologique)',
      normType: 'legal',
      governance: 'Gouvernement NC (DASS) · Communes',
      dataAvailable: true,
      note: 'Forts écarts entre réseaux urbains (Nouméa) et communes rurales / tribus.'
    },
    {
      id: 'bathing_water',
      fn: 'Santé et bien-être',
      indicator: 'Eaux de baignade',
      euStandard: '% de sites en qualité « excellente » (Directive Baignade)',
      ncStandard: 'Suivi réglementaire DASS (score 44 %)',
      normType: 'legal',
      governance: 'DASS · Communes littorales',
      dataAvailable: true,
      note: 'Effet de seuil sans sévérité : ne distingue pas une plage « bonne » d’une plage très polluée.'
    },
    {
      id: 'unesco',
      fn: 'Santé et bien-être',
      indicator: 'Patrimoine Naturel (Lagons UNESCO)',
      euStandard: 'Statut UICN « Good »',
      ncStandard: 'UICN World Heritage Outlook (« Good with some concerns » = 75 %)',
      normType: 'international',
      governance: 'Comités de gestion locaux · CEN · UNESCO',
      dataAvailable: true,
      note: 'L’une des 2 seules bases internationales utilisables sur les 17 prévues par UCL.'
    }
  ];
  
  export const GOVERNANCE_LEVELS = [
    { level: '1. International & Régional', actors: 'UNESCO, UICN, CPS (thons), PROE (portail INFORM)', role: 'Standards mondiaux, pêche hauturière, suivi patrimonial.' },
    { level: '2. État français', actors: 'Haut-Commissariat, AFD, IRD', role: 'Transferts financiers (~155,5 Mds/an), recherche scientifique, appui technique.' },
    { level: '3. Gouvernement de NC (Pays)', actors: 'DIMENC, DAVAR, DASS, SAP, DTSI (Géoportail)', role: 'Mines, énergie (STENC), eau partagée (PEPNC), ZEE Mer de Corail, santé.' },
    { level: '4. Les 3 Provinces', actors: 'Province Sud (3DT), Province Nord (DDE-E), Province des Îles', role: 'Compétence de droit commun en environnement (Codes provinciaux, ICPE).' },
    { level: '5. Instances coutumières', actors: 'Sénat coutumier, Aires & Conseils de tribus', role: 'Gestion des terres coutumières (100 % aux Îles), comités de gestion locaux.' },
    { level: '6. Communes & Observatoires', actors: '33 communes, ŒIL, CEN, Scal’Air, RORC', role: 'Eau potable, déchets, surveillance minière, qualité de l’air et récifs.' }
  ];
  
  export const IMPROVEMENT_PISTES = [
    {
      title: 'Revenir au « Years to Sustainability »',
      detail: 'Remplacer ou compléter le SESP par le nombre d’années nécessaires pour atteindre 100 % au rythme actuel — bien plus parlant politiquement (façon Jour du Dépassement).'
    },
    {
      title: 'Ajouter un indice de sévérité',
      detail: 'Distinguer un léger dépassement de norme d’un effondrement critique (ex. : eaux de baignade ou nickel dans l’air à Doniambo).'
    },
    {
      title: 'Adapter le panier d’indicateurs au territoire',
      detail: 'Remplacer le BII global par la fragmentation forestière (IRD), intégrer l’artificialisation, les déchets (étude Vertigo Lab) et les lentilles d’eau aux Îles Loyauté.'
    },
    {
      title: 'Spatialiser & clarifier le portage institutionnel',
      detail: 'Coupler la légitimité politique du SAP (ODD/Pays), l’infrastructure SIG de la DTSI (Géoportail) et l’expertise technique du CEN / ŒIL, sans imposer une approche purement technocratique aux instances coutumières.'
    }
  ];