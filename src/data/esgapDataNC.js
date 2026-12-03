// src/data/esgapDataNC.js
// Architecture exacte Figure 2 du rapport pilote ESGAP Nouvelle-Calédonie (WWF / AFD / CCE, 2021)
// Hiérarchie : Fonction -> Principe -> Thème -> Indicateur -> SESP

export const SESP_META = {
    on_track: { label: 'En bonne voie', border: 'border-emerald-300', bg: 'bg-emerald-50/70', stroke: '#10b981' },
    insufficient: { label: 'Progrès insuffisant', border: 'border-amber-300', bg: 'bg-amber-50/70', stroke: '#f59e0b' },
    none: { label: 'Aucun progrès', border: 'border-red-300', bg: 'bg-red-50/70', stroke: '#ef4444' },
    away: { label: 'S’écarte', border: 'border-purple-300', bg: 'bg-purple-50/70', stroke: '#7c3aed' },
    missing: { label: 'Non renseigné', border: 'border-slate-400', bg: 'bg-white', stroke: '#64748b' }
  };
  
  export const ESGAP_TREE = [
    {
      id: 'resources',
      name: 'Ressources',
      panelBg: 'bg-[#fff5ec]',
      panelBorder: 'border-[#f4c6a4]',
      titleColor: 'text-[#8c3b10]',
      principles: [
        {
          id: 'renewable',
          name: 'Ressources renouvelables',
          themes: [
            {
              id: 'biomass',
              name: 'Biomasse',
              indicators: [
                {
                  id: 'forests',
                  name: 'Ressources forestières',
                  tag: '(PROXY)',
                  observed: 100,
                  sesp: 'missing',
                  status: 'filled',
                  source: 'Proxy local (Bois du Nord / couverture forestière)',
                  standard: 'Prélèvement inférieur à l’accroissement biologique',
                  bias: 'Score de 100 % en trompe-l’œil : la NC importe 72 % de son bois de construction (fuite d’empreinte).'
                },
                {
                  id: 'fisheries',
                  name: 'Ressources halieutiques',
                  observed: 100,
                  sesp: 'on_track',
                  status: 'filled',
                  source: 'CPS (Communauté du Pacifique) / DAM',
                  standard: 'Rendement Maximum Durable (RMD) sur 4 espèces de thons',
                  bias: 'Ne couvre que la pêche hauturière ; la pêche lagonaire vivrière (78 % autoconsommée) est hors champ.'
                }
              ]
            },
            {
              id: 'freshwater_res',
              name: 'Eau douce',
              indicators: [
                {
                  id: 'water_resources',
                  name: 'Ressources eau',
                  observed: 61,
                  sesp: 'missing',
                  status: 'filled',
                  source: 'DAVAR & Bilans Ressource Eau (BRE — Province Sud)',
                  standard: 'Seuil d’exploitation durable des bassins versants',
                  bias: 'Suivi concentré en Province Sud ; pas de BRE en Province Nord et absence totale de suivi des lentilles d’eau aux Îles Loyauté.'
                },
                {
                  id: 'groundwater_missing',
                  name: 'Eaux souterraines',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Aucune base consolidée à l’échelle Pays',
                  standard: 'Équilibre recharge / prélèvement & non-salinisation',
                  bias: 'Angle mort critique pour les Îles Loyauté (100 % dépendantes des lentilles d’eau douce).'
                }
              ]
            }
          ]
        },
        {
          id: 'non_renewable',
          name: 'Ressources non renouvelables',
          themes: [
            {
              id: 'soil_theme',
              name: 'Sol',
              indicators: [
                {
                  id: 'soil_erosion',
                  name: 'Érosion des sols',
                  observed: 59,
                  sesp: 'missing',
                  status: 'filled',
                  source: 'Modèle RUSLE adapté (IRD / ŒIL)',
                  standard: 'Seuil recalibré à 12 t/ha/an (vs 1 t/ha/an en Europe)',
                  bias: 'Illustre le dilemme comparabilité vs pertinence : le seuil européen était inapplicable aux sols ultramafiques.'
                },
                {
                  id: 'soil_organic_missing',
                  name: 'Carbone organique sols',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Non suivi en série temporelle',
                  standard: 'Maintien de la matière organique des sols',
                  bias: 'Vide normatif : aucune directive locale équivalente aux standards européens.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'pollution',
      name: 'Pollution',
      panelBg: 'bg-[#eff6ff]',
      panelBorder: 'border-[#bfdbfe]',
      titleColor: 'text-[#1e3a8a]',
      principles: [
        {
          id: 'global_processes',
          name: 'Processus globaux',
          themes: [
            {
              id: 'earth_system',
              name: 'Système terre',
              indicators: [
                {
                  id: 'ghg',
                  name: 'GES',
                  observed: 5,
                  sesp: 'away',
                  status: 'filled',
                  isFloorSensitive: true,
                  source: 'DIMENC (Inventaire ~7 Mt CO₂eq/an)',
                  standard: 'Budget carbone mondial par habitant (Accord de Paris)',
                  bias: 'Atteint la borne plancher (5) : mines et métallurgie génèrent 52 % des GES. Passer le plancher à 1 fait chuter le SES global à 35 %.'
                },
                {
                  id: 'ozone_missing',
                  name: 'Couche d’ozone',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Non ventilé pour la NC dans les bases globales',
                  standard: 'Protocole de Montréal',
                  bias: 'La Nouvelle-Calédonie est souvent noyée dans les agrégats statistiques de la France métropolitaine.'
                }
              ]
            }
          ]
        },
        {
          id: 'absorption_capacity',
          name: 'Capacité d’absorption écosystèmes',
          themes: [
            {
              id: 'water_poll_theme',
              name: 'Eau douce',
              indicators: [
                {
                  id: 'water_pollution',
                  name: 'Pollution eau',
                  observed: 24,
                  sesp: 'missing',
                  status: 'filled',
                  source: 'Observatoire ŒIL / DAVAR (indices IBS / IBNC)',
                  standard: 'Bon état chimique et écologique des cours d’eau',
                  bias: 'Pas d’équivalent calédonien à la Directive Cadre sur l’Eau (DCE) ; stations concentrées autour des zones minières.'
                },
                {
                  id: 'marine_poll_missing',
                  name: 'Pollution marine',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Suivis ponctuels (ŒIL / IRD)',
                  standard: 'Seuils de turbidité et contaminants lagonaires',
                  bias: 'Difficile à agréger à l’échelle de tout le lagon sans réseau harmonisé.'
                }
              ]
            },
            {
              id: 'terrestrial_poll_theme',
              name: 'Écosystèmes terrestres',
              indicators: [
                {
                  id: 'wildfires',
                  name: 'Feu',
                  tag: '(AJOUT NC)',
                  observed: 19,
                  sesp: 'away',
                  status: 'filled',
                  source: 'ŒIL / Sécurité Civile (~20 000 ha brûlés/an)',
                  standard: 'Réduction drastique des surfaces incendiées',
                  bias: 'Indicateur absent du modèle européen UCL, ajouté en urgence pour capter une pression écologique majeure en NC.'
                },
                {
                  id: 'soil_poll_missing',
                  name: 'Pollution des sols',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Non renseigné hors ICPE',
                  standard: 'Charges critiques métaux lourds / pesticides',
                  bias: 'Absence de réseau systématique hors sites miniers.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'biodiversity',
      name: 'Biodiversité',
      panelBg: 'bg-[#edf9f2]',
      panelBorder: 'border-[#bbf7d0]',
      titleColor: 'text-[#14532d]',
      principles: [
        {
          id: 'biodiversity_princ',
          name: 'Biodiversité',
          themes: [
            {
              id: 'terrestrial_eco',
              name: 'Écosystèmes terrestres',
              indicators: [
                {
                  id: 'terrestrial_bii',
                  name: 'Diversité fonct. terrestre',
                  tag: '(PROXY)',
                  observed: 71,
                  sesp: 'missing',
                  status: 'filled',
                  source: 'Biodiversity Intactness Index (BII global recalibré)',
                  standard: 'Intégrité > 90 % des communautés natives',
                  bias: 'Indicateur global peu réactif ; les auteurs recommandent un suivi local de la fragmentation forestière (IRD).'
                },
                {
                  id: 'invasives_missing',
                  name: 'Espèces invasives',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'CEN (Conservatoire d’Espaces Naturels)',
                  standard: 'Maîtrise des populations (cerfs, cochons, fourmis)',
                  bias: 'Enjeu insulaire critique mal capté par la grille européenne standard.'
                }
              ]
            },
            {
              id: 'coastal_eco',
              name: 'Écosystèmes côtiers',
              indicators: [
                {
                  id: 'coastal_reefs',
                  name: 'Statut écosys. côtiers',
                  observed: 75,
                  sesp: 'insufficient',
                  status: 'filled',
                  source: 'Réseau Pala Dalik / RORC (suivi participatif)',
                  standard: 'Bon état des peuplements récifaux et coralliens',
                  bias: 'Adaptation locale réussie grâce au réseau associatif, mais rompt la comparabilité internationale.'
                },
                {
                  id: 'wetlands_missing',
                  name: 'Zones humides',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Données partielles (Plaine des Lacs RAMSAR)',
                  standard: 'Intégrité écologique des zones humides',
                  bias: 'Manque de suivi systématique hors périmètres miniers du Grand Sud.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'health',
      name: 'Santé et bien-être',
      panelBg: 'bg-[#fefce8]',
      panelBorder: 'border-[#fde68a]',
      titleColor: 'text-[#713f12]',
      principles: [
        {
          id: 'human_health',
          name: 'Santé humaine',
          themes: [
            {
              id: 'human_health_theme',
              name: 'Santé humaine',
              indicators: [
                {
                  id: 'air_outdoor',
                  name: 'Qualité air ext.',
                  observed: 100,
                  sesp: 'on_track',
                  status: 'filled',
                  source: 'Scal’Air (Stations Grand Nouméa — PM2.5 / SO₂)',
                  standard: 'Seuils sanitaires OMS & valeurs limites NC',
                  bias: 'Norme réglementaire = données suivies, mais réseau limité à la Province Sud (et dépassement nickel à 30 ng/m³ vs seuil 20 ng/m³).'
                },
                {
                  id: 'drinking_water',
                  name: 'Qualité eau potable',
                  tag: '(PROXY)',
                  observed: 62,
                  sesp: 'missing',
                  status: 'filled',
                  source: 'DASS Nouvelle-Calédonie (conformité réseaux)',
                  standard: '100 % de conformité bactériologique & physico-chimique',
                  bias: 'Fortes disparités territoriales entre le Grand Nouméa et les communes rurales / tribus.'
                },
                {
                  id: 'indoor_air_missing',
                  name: 'Air intérieur',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Non mesuré / peu pertinent en NC',
                  standard: 'Combustibles propres domestiques (ODD 7)',
                  bias: 'Exemple typique d’indicateur « modèle voyageur » conçu pour d’autres contextes socio-économiques.'
                }
              ]
            }
          ]
        },
        {
          id: 'heritage_amenities',
          name: 'Patrimoine & aménités',
          themes: [
            {
              id: 'heritage_theme',
              name: 'Patrimoine & aménités',
              indicators: [
                {
                  id: 'bathing_water',
                  name: 'Eaux de baignade',
                  observed: 44,
                  sesp: 'away',
                  status: 'filled',
                  source: 'DASS Nouvelle-Calédonie',
                  standard: '% de sites classés en qualité « excellente »',
                  bias: 'Effet de seuil sans indice de sévérité : ne distingue pas une plage « bonne » d’une plage gravement contaminée.'
                },
                {
                  id: 'unesco_heritage',
                  name: 'Patrimoine UNESCO',
                  observed: 75,
                  sesp: 'none',
                  status: 'filled',
                  source: 'UICN World Heritage Outlook (Lagons de NC)',
                  standard: 'Statut « Good » (observé : « Good with some concerns »)',
                  bias: 'L’une des 2 seules bases internationales utilisables sur les 17 prévues par UCL.'
                },
                {
                  id: 'noise_missing',
                  name: 'Nuisances & aménités urbaines',
                  observed: null,
                  sesp: 'missing',
                  status: 'missing',
                  source: 'Non renseigné',
                  standard: 'Accès aux espaces verts & seuils acoustiques',
                  bias: 'Absence de cartographie normalisée à l’échelle du territoire.'
                }
              ]
            }
          ]
        }
      ]
    }
  ];
  
  export const ESGAP_SCENARIOS = [
    {
      id: 'observed',
      label: 'Observé WWF (43 %)',
      description: 'État de référence exact de la Figure 2 du rapport pilote 2021 (plancher = 5, 4 fonctions).',
      minFloor: 5,
      includeHealth: true,
      overrides: {}
    },
    {
      id: 'floor_1',
      label: 'Test Borne 1 (35 %)',
      description: 'Sensibilité mathématique : passer le plancher de 5 à 1 fait chuter le SES global de 43 % à 35 %.',
      minFloor: 1,
      includeHealth: true,
      overrides: { ghg: 1 }
    },
    {
      id: 'no_health',
      label: 'Sans Santé (37 %)',
      description: 'Retire la fonction anthropocentrée « Santé et bien-être » pour isoler le capital naturel pur.',
      minFloor: 5,
      includeHealth: false,
      overrides: {}
    },
    {
      id: 'transition_2040',
      label: 'Transition 2040 (STENC)',
      description: 'Décarbonation métallurgie/énergie, lutte anti-incendies, agroécologie & qualité des eaux.',
      minFloor: 5,
      includeHealth: true,
      overrides: {
        ghg: 55,
        wildfires: 68,
        water_pollution: 62,
        soil_erosion: 78,
        water_resources: 80,
        bathing_water: 82,
        drinking_water: 90,
        coastal_reefs: 88
      }
    },
    {
      id: 'crisis_fires',
      label: 'Crise Climat & Feux',
      description: 'Méga-feux, blanchissement des récifs, érosion accrue et dégradation des eaux.',
      minFloor: 5,
      includeHealth: true,
      overrides: {
        ghg: 5,
        wildfires: 5,
        water_pollution: 12,
        soil_erosion: 30,
        coastal_reefs: 45,
        terrestrial_bii: 52,
        unesco_heritage: 50
      }
    }
  ];