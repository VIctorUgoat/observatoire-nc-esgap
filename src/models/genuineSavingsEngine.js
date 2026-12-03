// src/models/genuineSavingsEngine.js
// Moteur comptable de l'Épargne Véritable augmentée (en % du RNDB et en Mds FCFP)

import {
    NC_REF_RNDB_MDS,
    EUR_TO_FCFP,
    TRANSFERS_MDS,
    CENP_HABITATS_TOTAL_MDS
  } from '../data/genuineSavingsDataNC';
  
  export function computeGenuineSavings(params) {
    const transfersPct = (TRANSFERS_MDS / NC_REF_RNDB_MDS) * 100; // ~16.47 %
  
    // Coût carbone : soit périmètre Banque mondiale 2007 (-0,2 %), soit inventaire DIMENC
    const carbonMds = params.useDimencCarbon
      ? (params.ghgMt * params.carbonPriceEur * EUR_TO_FCFP) / 1000
      : (0.2 / 100) * NC_REF_RNDB_MDS;
    const carbonPct = params.useDimencCarbon
      ? (carbonMds / NC_REF_RNDB_MDS) * 100
      : 0.2;
  
    // CENP Habitats (63,6 Mds FCFP lissés) + Incendies annuels
    const cenpHabitatsMds = params.includeCenpHabitats
      ? CENP_HABITATS_TOTAL_MDS / Math.max(1, params.cenpHorizonYears)
      : 0;
    const totalCenpMds = cenpHabitatsMds + (params.wildfireCostMds || 0);
    const totalCenpPct = (totalCenpMds / NC_REF_RNDB_MDS) * 100;
  
    // Étapes séquentielles u1 .. u7 pour la cascade cumulée
    const rawSteps = [
      {
        id: 'gross_savings',
        code: 'u₁',
        label: 'Épargne brute',
        shortLabel: 'Ép. brute',
        deltaPct: params.grossSavingsPct,
        type: 'positive',
        detail: 'Revenu national disponible brut moins consommation finale.'
      },
      {
        id: 'education',
        code: 'u₂',
        label: '+ Capital humain (Éducation)',
        shortLabel: '+ Éducation',
        deltaPct: params.educationPct,
        type: 'positive',
        detail: 'Dépenses courantes d’éducation considérées comme investissement en durabilité faible.'
      },
      {
        id: 'depreciation',
        code: 'u₃',
        label: '− Dépréciation capital fixe',
        shortLabel: '− Dépréc.',
        deltaPct: -params.depreciationPct,
        type: 'negative',
        detail: 'Usure annuelle des infrastructures et équipements productifs.'
      },
      {
        id: 'transfers',
        code: 'u₄',
        label: params.excludeTransfers ? '− Retrait transferts État' : 'Transferts État (inclus)',
        shortLabel: 'Transferts',
        deltaPct: params.excludeTransfers ? -transfersPct : 0,
        type: params.excludeTransfers ? 'negative' : 'neutral',
        detail: params.excludeTransfers
          ? `Retrait des ${TRANSFERS_MDS} Mds FCFP/an (~16,5 % RNDB) pour calculer l’épargne autonome.`
          : `Transferts métropolitains (~${TRANSFERS_MDS} Mds FCFP/an) maintenus dans le RNDB.`
      },
      {
        id: 'nickel',
        code: 'u₅',
        label: '− Déplétion du Nickel',
        shortLabel: '− Nickel',
        deltaPct: -params.nickelDepletionPct,
        type: 'negative',
        detail: 'Rente d’extraction d’une ressource minière épuisable (exclue de l’ESGAP).'
      },
      {
        id: 'carbon',
        code: 'u₆',
        label: params.useDimencCarbon
          ? `− Carbone DIMENC (${params.carbonPriceEur} €/t)`
          : '− Pollution CO₂ (BM 2007)',
        shortLabel: '− Carbone',
        deltaPct: -carbonPct,
        type: 'negative',
        detail: params.useDimencCarbon
          ? `${params.ghgMt} Mt CO₂eq × ${params.carbonPriceEur} €/t = ${carbonMds.toFixed(1)} Mds FCFP/an.`
          : 'Périmètre Banque mondiale 2007 à 20 $/t CO₂ (-0,2 % RNDB).'
      },
      {
        id: 'cenp',
        code: 'u₇',
        label: '− CENP (Habitats & Feux)',
        shortLabel: '− CENP',
        deltaPct: -totalCenpPct,
        type: totalCenpPct > 0 ? 'negative' : 'neutral',
        detail:
          totalCenpPct > 0
            ? `Habitats (${cenpHabitatsMds.toFixed(1)} Mds/an) + Incendies (${params.wildfireCostMds} Mds/an).`
            : 'Non valorisé dans l’épargne véritable standard (angle mort de la durabilité faible).'
      }
    ];
  
    let running = 0;
    const steps = rawSteps.map((st) => {
      const start = running;
      const end = running + st.deltaPct;
      running = end;
      return {
        ...st,
        startPct: Number(start.toFixed(2)),
        endPct: Number(end.toFixed(2)),
        deltaPct: Number(st.deltaPct.toFixed(2)),
        deltaMds: Number(((st.deltaPct / 100) * NC_REF_RNDB_MDS).toFixed(1)),
        endMds: Number(((end / 100) * NC_REF_RNDB_MDS).toFixed(1))
      };
    });
  
    const finalPct = Number(running.toFixed(1));
    const finalMds = Number(((finalPct / 100) * NC_REF_RNDB_MDS).toFixed(1));
  
    return {
      steps,
      finalPct,
      finalMds,
      carbonMds: Number(carbonMds.toFixed(1)),
      totalCenpMds: Number(totalCenpMds.toFixed(1))
    };
  }