// src/data/genuineSavingsDataNC.js
// Calibrage Épargne Véritable (AFD 2010, base 2007) + Passerelle CENP / DIMENC (ESGAP 2021)

export const NC_REF_RNDB_MDS = 944; // PIB / RNDB de référence (~944 Mds FCFP)
export const EUR_TO_FCFP = 119.33;  // Parité fixe Euro / Franc CFP
export const TRANSFERS_MDS = 155.5; // Transferts nets État (~155,5 Mds FCFP/an, soit ~16,5 % RNDB)
export const CENP_HABITATS_TOTAL_MDS = 63.6; // Passif minier + séquence ERC (rapport ESGAP 2021)

export const DEFAULT_GS_PARAMS = {
  grossSavingsPct: 26.8,      // Épargne brute (% RNDB)
  educationPct: 8.1,          // Dépenses d'éducation / capital humain (% RNDB)
  depreciationPct: 9.0,       // Consommation de capital fixe (% RNDB)
  nickelDepletionPct: 16.7,   // Déplétion / rente nickel (% RNDB, AFD 2010)
  excludeTransfers: false,    // Mode "Épargne véritable autonome" (retrait des 155,5 Mds FCFP)
  useDimencCarbon: false,     // false = périmètre Banque mondiale 2007 (-0,2 %) ; true = inventaire DIMENC
  ghgMt: 7.4,                 // Émissions GES DIMENC (~7,0 à 7,7 Mt CO2eq/an)
  carbonPriceEur: 18,         // Prix de la tonne de CO2 (18 € ≈ 20 $ BM ; 120–250 € Quinet / Paris)
  includeCenpHabitats: false, // Intégrer les 63,6 Mds FCFP de CENP habitats lissés
  cenpHorizonYears: 20,       // Horizon de lissage du rattrapage (plans Fonds Nickel)
  wildfireCostMds: 0          // Coût annuel estimé des incendies (~20 000 ha/an), en Mds FCFP
};

export const GS_SCENARIOS = [
  {
    id: 'afd_2007',
    label: '1. Référence AFD 2007 (+9,0 %)',
    badge: 'Durabilité faible',
    description:
      'Méthode Banque mondiale (Couharde et al., 2010) : CO₂ à 20 $/t (-0,2 % RNDB), sans CENP biodiversité/feux, transferts métropolitains inclus.',
    params: { ...DEFAULT_GS_PARAMS }
  },
  {
    id: 'esgap_paris',
    label: '2. Calibrage ESGAP / Paris',
    badge: 'Passerelle CENP',
    description:
      'Recalibrage sur les données ESGAP : inventaire DIMENC (7,4 Mt CO₂eq) à la valeur tutélaire Quinet (120 €/t) + CENP habitats (63,6 Mds / 20 ans) + coût incendies.',
    params: {
      ...DEFAULT_GS_PARAMS,
      useDimencCarbon: true,
      ghgMt: 7.4,
      carbonPriceEur: 120,
      includeCenpHabitats: true,
      cenpHorizonYears: 20,
      wildfireCostMds: 12
    }
  },
  {
    id: 'autonome',
    label: '3. Épargne Autonome',
    badge: 'Sans transferts',
    description:
      'Retrait des transferts nets de l’État (~155,5 Mds FCFP/an, soit -16,5 % du RNDB) : met en lumière la dépendance structurelle invisible dans l’ESGAP.',
    params: {
      ...DEFAULT_GS_PARAMS,
      excludeTransfers: true
    }
  },
  {
    id: 'choc_nickel',
    label: '4. Choc Nickel (Effet ciseau)',
    badge: 'Volatilité rente',
    description:
      'Hausse brutale de la déplétion/rente nickel (+18 pts de RNDB au-delà du niveau modéré, seuil critique identifié dans l’étude AFD 2010) couplée au carbone DIMENC.',
    params: {
      ...DEFAULT_GS_PARAMS,
      nickelDepletionPct: 28.0,
      useDimencCarbon: true,
      ghgMt: 7.7,
      carbonPriceEur: 60
    }
  },
  {
    id: 'transition_2040',
    label: '5. Transition 2040 (Vertigo Lab)',
    badge: 'Diversification',
    description:
      'Scénario prospectif 2040 : décarbonation (3,5 Mt CO₂eq), hausse du capital humain (+10,5 %), moindre dépendance au nickel (-8,5 %) et maîtrise des incendies.',
    params: {
      ...DEFAULT_GS_PARAMS,
      grossSavingsPct: 28.0,
      educationPct: 10.5,
      depreciationPct: 9.5,
      nickelDepletionPct: 8.5,
      excludeTransfers: false,
      useDimencCarbon: true,
      ghgMt: 3.5,
      carbonPriceEur: 120,
      includeCenpHabitats: true,
      cenpHorizonYears: 20,
      wildfireCostMds: 2
    }
  }
];