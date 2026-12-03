// src/components/AdminPanel.jsx
import { useRef, useState } from 'react';
import {
  Upload, Trash2, RotateCcw, Download, FileUp,
  Image as ImageIcon, Palette, LayoutGrid, Check, Info
} from 'lucide-react';
import { WEAK_BRANCH, STRONG_BRANCH } from '../data/genealogyData';
import { DEFAULT_SITE_CONFIG, processUploadedImage } from '../data/siteConfig';

const ALL_RESEARCHERS = [
  ...WEAK_BRANCH.map((n) => ({ ...n, branchLabel: 'Soutenabilité faible' })),
  ...STRONG_BRANCH.map((n) => ({ ...n, branchLabel: 'Soutenabilité forte' }))
];

const TAB_LABELS = [
  { id: 'map', label: '1. Terrain 3D (NC)' },
  { id: 'esgap', label: '2. Simulateur ESGAP' },
  { id: 'epargne', label: '3. Épargne Ajustée vs ESGAP' },
  { id: 'standards', label: '4. Objectifs & Standards' },
  { id: 'genealogy', label: '5. Généalogie & Courants' }
];

export default function AdminPanel({ config, onChange }) {
  const [statusMsg, setStatusMsg] = useState('');
  const importInputRef = useRef(null);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const updateField = (key, value) => onChange({ ...config, [key]: value });

  const updateLogo = (key, value) =>
    onChange({ ...config, logos: { ...config.logos, [key]: value } });

  const updatePortrait = (nodeId, value) =>
    onChange({ ...config, portraits: { ...config.portraits, [nodeId]: value } });

  const toggleTabVisibility = (tabId) =>
    onChange({
      ...config,
      visibleTabs: { ...config.visibleTabs, [tabId]: !config.visibleTabs[tabId] }
    });

  const handleFileUpload = async (file, targetType, key) => {
    if (!file) return;
    try {
      const dataUrl = await processUploadedImage(file, {
        mode: targetType === 'portrait' ? 'portrait' : 'logo'
      });
      if (targetType === 'portrait') {
        updatePortrait(key, dataUrl);
        flash('Portrait recadré (256×256 px) et appliqué en direct.');
      } else {
        updateLogo(key, dataUrl);
        flash('Logo importé et appliqué au bandeau.');
      }
    } catch {
      flash('Erreur : vérifie que le fichier est bien un PNG, JPEG ou WebP.');
    }
  };

  const exportConfigJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'observatoire-nc-config.json';
    a.click();
    URL.revokeObjectURL(url);
    flash('Configuration exportée (observatoire-nc-config.json).');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        onChange({
          ...DEFAULT_SITE_CONFIG,
          ...parsed,
          logos: { ...DEFAULT_SITE_CONFIG.logos, ...(parsed.logos || {}) },
          portraits: { ...DEFAULT_SITE_CONFIG.portraits, ...(parsed.portraits || {}) },
          visibleTabs: { ...DEFAULT_SITE_CONFIG.visibleTabs, ...(parsed.visibleTabs || {}) }
        });
        flash('Configuration importée avec succès.');
      } catch {
        flash('Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const resetAll = () => {
    onChange(DEFAULT_SITE_CONFIG);
    flash('Configuration réinitialisée aux valeurs par défaut.');
  };

  const portraitFilterClass =
    config.portraitStyle === 'grayscale'
      ? 'grayscale'
      : config.portraitStyle === 'sepia'
        ? 'sepia'
        : '';

  return (
    <div className="space-y-6">
      {/* En-tête Studio Admin */}
      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#63003C]">
            Mode Administrateur · Personnalisation en temps réel
          </span>
          <h2 className="font-serif text-xl font-bold text-stone-900 mt-0.5">
            Studio Visuel &amp; Gestion des Médias
          </h2>
          <p className="text-xs text-stone-600 mt-1 max-w-2xl">
            Modifie les logos universitaires, les portraits de la généalogie, les textes du bandeau et la visibilité des onglets.
            Toutes les modifications s’appliquent immédiatement.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportConfigJson}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#faf9f6] hover:bg-stone-100 text-stone-800 border border-stone-300 flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Exporter JSON
          </button>

          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#faf9f6] hover:bg-stone-100 text-stone-800 border border-stone-300 flex items-center gap-1.5 cursor-pointer"
          >
            <FileUp className="w-3.5 h-3.5" /> Importer JSON
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          <button
            type="button"
            onClick={resetAll}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-700" /> {statusMsg}
        </div>
      )}

      {/* 1. Bandeau & Logos Universitaires */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200/90 shadow-2xs p-5 space-y-4">
          <h3 className="font-serif text-base font-bold text-stone-900 flex items-center gap-2 pb-2 border-b border-stone-100">
            <ImageIcon className="w-4 h-4 text-[#63003C]" />
            Logos universitaires du bandeau (Paris-Saclay &amp; UVSQ)
          </h3>

          <div className="bg-[#faf9f6] border border-stone-200/80 rounded-xl p-3 text-[11px] text-stone-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-[#63003C] shrink-0 mt-0.5" />
            <span>
              <strong>Format conseillé :</strong> PNG ou SVG à fond transparent (ex. <code>400 × 120 px</code>).
              Tu peux soit <strong>coller l’URL</strong> d’un logo officiel en ligne, soit <strong>importer le fichier</strong> depuis ton PC.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: 'parisSaclay', label: 'Logo Université Paris-Saclay' },
              { key: 'uvsq', label: 'Logo UVSQ' }
            ].map(({ key, label }) => {
              const current = config.logos[key];
              return (
                <div key={key} className="p-3.5 rounded-xl border border-stone-200 bg-[#faf9f6]/60 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{label}</span>
                    {current && (
                      <button
                        type="button"
                        onClick={() => updateLogo(key, '')}
                        className="text-rose-600 hover:text-rose-800 cursor-pointer"
                        title="Supprimer ce logo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Aperçu */}
                  <div className="h-14 rounded-lg bg-white border border-dashed border-stone-300 flex items-center justify-center p-2">
                    {current ? (
                      <img
                        src={current}
                        alt={label}
                        style={{ height: `${config.logos.heightPx}px` }}
                        className="w-auto max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-[11px] text-stone-400">Aucun logo chargé</span>
                    )}
                  </div>

                  {/* Upload fichier */}
                  <label className="w-full py-1.5 px-3 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-stone-700 flex items-center justify-center gap-1.5 cursor-pointer transition">
                    <Upload className="w-3.5 h-3.5 text-[#63003C]" /> Importer PNG / SVG
                    <input
                      type="file"
                      accept="image/png,image/svg+xml,image/jpeg,image/webp"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'logo', key)}
                      className="hidden"
                    />
                  </label>

                  {/* Ou URL directe */}
                  <input
                    type="text"
                    value={current.startsWith('data:') ? '' : current}
                    onChange={(e) => updateLogo(key, e.target.value)}
                    placeholder="Ou coller une URL (https://... ou /logos/...)"
                    className="w-full px-2.5 py-1.5 text-[11px] bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#63003C]"
                  />
                </div>
              );
            })}
          </div>

          <label className="block text-xs pt-1">
            <div className="flex justify-between font-semibold text-stone-700 mb-1">
              <span>Hauteur uniforme des logos dans le bandeau</span>
              <span className="text-[#63003C]">{config.logos.heightPx} px</span>
            </div>
            <input
              type="range"
              min={22}
              max={48}
              step={2}
              value={config.logos.heightPx}
              onChange={(e) => updateLogo('heightPx', Number(e.target.value))}
              className="w-full h-1.5 accent-[#63003C] cursor-pointer"
            />
          </label>
        </div>

        {/* 2. Identité, Couleur & Visibilité des onglets */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200/90 shadow-2xs p-5 space-y-4">
          <h3 className="font-serif text-base font-bold text-stone-900 flex items-center gap-2 pb-2 border-b border-stone-100">
            <Palette className="w-4 h-4 text-[#63003C]" />
            Identité du bandeau &amp; Mode Soutenance
          </h3>

          <div className="space-y-2.5 text-xs">
            <label className="block">
              <span className="font-semibold text-stone-700">Titre principal</span>
              <input
                type="text"
                value={config.siteTitle}
                onChange={(e) => updateField('siteTitle', e.target.value)}
                className="mt-1 w-full px-3 py-1.5 bg-[#faf9f6] border border-stone-300 rounded-lg"
              />
            </label>

            <label className="block">
              <span className="font-semibold text-stone-700">Sous-titre</span>
              <input
                type="text"
                value={config.siteSubtitle}
                onChange={(e) => updateField('siteSubtitle', e.target.value)}
                className="mt-1 w-full px-3 py-1.5 bg-[#faf9f6] border border-stone-300 rounded-lg"
              />
            </label>

            <label className="block">
              <span className="font-semibold text-stone-700">Signature auteur / Master (haut-droit)</span>
              <input
                type="text"
                value={config.authorCredit}
                onChange={(e) => updateField('authorCredit', e.target.value)}
                placeholder="ex. Prénom Nom · Master Économie (Paris-Saclay)"
                className="mt-1 w-full px-3 py-1.5 bg-[#faf9f6] border border-stone-300 rounded-lg"
              />
            </label>

            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-stone-700">Couleur d’accent principale</span>
              <div className="flex items-center gap-2">
                {['#63003C', '#1e3a5f', '#14532d', '#334155'].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => updateField('accentColor', hex)}
                    style={{ backgroundColor: hex }}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                      config.accentColor === hex ? 'border-stone-900 scale-110' : 'border-white shadow-xs'
                    }`}
                    title={hex}
                  />
                ))}
                <input
                  type="color"
                  value={config.accentColor}
                  onChange={(e) => updateField('accentColor', e.target.value)}
                  className="w-7 h-7 rounded cursor-pointer border border-stone-300"
                />
              </div>
            </div>
          </div>

          {/* Visibilité des onglets */}
          <div className="pt-3 border-t border-stone-100 space-y-2">
            <div className="text-[11px] font-bold text-stone-700 flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5 text-[#63003C]" /> Onglets affichés dans la barre
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {TAB_LABELS.map((t) => (
                <label
                  key={t.id}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#faf9f6] border border-stone-200/80 text-xs cursor-pointer"
                >
                  <span className="text-stone-700 font-medium">{t.label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(config.visibleTabs[t.id])}
                    onChange={() => toggleTabVisibility(t.id)}
                    className="w-4 h-4 accent-[#63003C] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Portraits des chercheurs (Module 5 : Généalogie) */}
      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
          <div>
            <h3 className="font-serif text-base font-bold text-stone-900">
              Portraits des chercheurs — Arbre généalogique (Module 5)
            </h3>
            <p className="text-[11px] text-stone-500 mt-0.5">
              <strong>Dimensions idéales pour tes portraits IA :</strong> format carré <strong>512 × 512 px</strong> (PNG ou JPEG), visage centré.
              Toute image importée ici est automatiquement recadrée en <code>256 × 256 px</code> pour un rendu 100 % homogène.
            </p>
          </div>

          {/* Filtre uniforme sur tous les portraits */}
          <div className="flex items-center gap-1 bg-[#faf9f6] p-1 rounded-xl border border-stone-200 text-xs">
            {[
              { id: 'color', label: 'Couleur' },
              { id: 'grayscale', label: 'Noir & Blanc' },
              { id: 'sepia', label: 'Sépia' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => updateField('portraitStyle', st.id)}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition ${
                  config.portraitStyle === st.id
                    ? 'bg-[#63003C] text-white'
                    : 'text-stone-600 hover:bg-stone-200/60'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALL_RESEARCHERS.map((node) => {
            const currentSrc = config.portraits[node.id] || node.photo || '';
            return (
              <div
                key={node.id}
                className="p-3.5 rounded-xl border border-stone-200 bg-[#faf9f6]/60 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  {currentSrc ? (
                    <img
                      src={currentSrc}
                      alt={node.name}
                      className={`w-14 h-14 rounded-full object-cover object-top border-2 border-[#63003C]/40 shrink-0 ${portraitFilterClass}`}
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full border-2 border-stone-300 bg-white flex items-center justify-center font-serif font-bold text-stone-700 shrink-0">
                      {node.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-stone-900 leading-snug truncate">
                      {node.name}
                    </div>
                    <div className="text-[10px] text-stone-500">{node.years}</div>
                    <div className="text-[10px] text-stone-400 truncate">{node.branchLabel}</div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex gap-1.5">
                    <label className="flex-1 py-1.5 px-2.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-[11px] font-semibold text-stone-700 flex items-center justify-center gap-1.5 cursor-pointer transition">
                      <Upload className="w-3 h-3 text-[#63003C]" /> Importer
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleFileUpload(e.target.files?.[0], 'portrait', node.id)}
                        className="hidden"
                      />
                    </label>
                    {currentSrc && (
                      <button
                        type="button"
                        onClick={() => updatePortrait(node.id, '')}
                        title="Revenir aux initiales"
                        className="px-2 rounded-lg bg-white hover:bg-rose-50 border border-stone-300 text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    value={currentSrc.startsWith('data:') ? '' : currentSrc}
                    onChange={(e) => updatePortrait(node.id, e.target.value)}
                    placeholder={`/portraits/${node.id}.jpg ou URL`}
                    className="w-full px-2 py-1 text-[10.5px] bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#63003C]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-stone-500 bg-[#faf9f6] p-3 rounded-xl border border-stone-200/80">
          <strong>Pour rendre tes portraits et logos visibles par tous sur Vercel :</strong> les images importées ici sont enregistrées dans ton navigateur local (idéal pour tester et présenter depuis ton PC). Quand tes visuels définitifs sont prêts, glisse-les dans un dossier <code>public/portraits/</code> (ex. <code>ekins.png</code>) et <code>public/logos/</code> dans Cursor, puis renseigne <code>/portraits/ekins.png</code> avant de faire un <code>git push</code>.
        </p>
      </div>
    </div>
  );
}