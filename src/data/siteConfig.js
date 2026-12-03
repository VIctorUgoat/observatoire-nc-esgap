// src/data/siteConfig.js
// Configuration visuelle persistée dans localStorage + redimensionnement automatique des images

export const STORAGE_KEY = 'observatoire_nc_site_config_v1';

export const DEFAULT_SITE_CONFIG = {
  siteTitle: 'Observatoire des Indicateurs de Soutenabilité',
  siteSubtitle: 'Application empirique en Nouvelle-Calédonie · ESGAP & Épargne Ajustée',
  affiliationTitle: 'Université Paris-Saclay · UVSQ',
  affiliationSubtitle: 'Laboratoire de recherche · Soutenabilité',
  authorCredit: 'Travaux de recherche · Master Économie',
  accentColor: '#63003C',
  logos: {
    parisSaclay: '', // URL ou image importée (PNG/SVG fond transparent recommandé)
    uvsq: '',        // URL ou image importée
    heightPx: 32     // Hauteur homogène des deux logos dans le bandeau (24 à 48 px)
  },
  portraitStyle: 'color', // 'color' | 'grayscale' | 'sepia'
  portraits: {
    // Clés correspondant aux id de genealogyData.js : solow, hartwick, pearce, world_bank, georgescu, daly, ekins, esgap_pilots
  },
  visibleTabs: {
    map: true,
    esgap: true,
    epargne: true,
    standards: true,
    genealogy: true
  }
};

export function loadSiteConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      logos: { ...DEFAULT_SITE_CONFIG.logos, ...(parsed.logos || {}) },
      portraits: { ...DEFAULT_SITE_CONFIG.portraits, ...(parsed.portraits || {}) },
      visibleTabs: { ...DEFAULT_SITE_CONFIG.visibleTabs, ...(parsed.visibleTabs || {}) }
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Si localStorage est plein, on ignore silencieusement (l'état reste actif en mémoire)
  }
}

// Redimensionne & recadre automatiquement une image uploadée pour garantir l'homogénéité et un poids léger
export function processUploadedImage(file, { mode = 'portrait' } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Lecture du fichier impossible'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format image invalide'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (mode === 'portrait') {
          // Recadrage carré 256x256 centré sur le haut/centre (idéal pour les visages)
          const size = 256;
          canvas.width = size;
          canvas.height = size;
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = Math.max(0, (img.height - minSide) * 0.2);
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.86));
        } else {
          // Logo : conserve le ratio et la transparence PNG (hauteur max 120px)
          const maxH = 120;
          const scale = img.height > maxH ? maxH / img.height : 1;
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/png'));
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}