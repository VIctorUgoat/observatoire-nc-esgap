// src/components/EsgapSimulator.jsx
import { useEffect, useMemo, useState } from 'react';
import {
  RotateCcw, Eye, EyeOff, Sparkles, Sliders,
  Info, CheckCircle2, ShieldAlert
} from 'lucide-react';
import { ESGAP_TREE, ESGAP_SCENARIOS, SESP_META } from '../data/esgapDataNC';
import {
  computeEsgapHierarchy,
  extractAllIndicators,
  getQuintilePillStyle
} from '../models/esgapEngine';

function buildInitialValues() {
  const map = {};
  extractAllIndicators(ESGAP_TREE).forEach((ind) => {
    map[ind.id] = ind.status === 'filled' ? ind.observed : 50;
  });
  return map;
}

// Mini-diagramme SESP fidèle aux pictogrammes de la Figure 2
function SespIcon({ code, simulated }) {
  const meta = SESP_META[code] || SESP_META.missing;

  if (code === 'missing') {
    return (
      <div
        title="Trajectoire SESP : Non renseigné"
        className="w-8 h-6 rounded border border-slate-400 bg-white flex items-center justify-center text-[11px] font-bold text-slate-600 shadow-2xs"
      >
        X
      </div>
    );
  }

  return (
    <div
      title={`SESP : ${meta.label}${simulated ? ' (simulé)' : ''}`}
      className={`relative w-9 h-6 rounded border ${meta.border} ${meta.bg} flex items-center justify-center shadow-2xs`}
    >
      <svg viewBox="0 0 36 22" className="w-8 h-5 overflow-visible">
        <path d="M 5 17 Q 15 5 30 5" fill="none" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="2 1.5" />
        <circle cx="30" cy="5" r="1.8" fill="#1e293b" />
        <path d="M 4 18 L 32 18" stroke="#94a3b8" strokeWidth="0.8" />

        {code === 'on_track' && (
          <>
            <path d="M 5 17 Q 13 7 26 5.5" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 22 3.5 L 27 5.5 L 23 8.5" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {code === 'insufficient' && (
          <>
            <path d="M 5 17 Q 16 12 26 9" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 22 7.5 L 27 9 L 23.5 12" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {code === 'none' && (
          <>
            <path d="M 5 14 L 26 14" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 22 11.5 L 26.5 14 L 22 16.5" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {code === 'away' && (
          <>
            <path d="M 5 12 Q 15 17 26 19" fill="none" stroke="#7c3aed" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 22.5 16.5 L 26.5 19 L 22 20.5" fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
      {simulated && (
        <span className="absolute -top-1.5 -right-1.5 text-[9px] font-black text-amber-600">*</span>
      )}
    </div>
  );
}

function ScorePill({ score, size = 'sm' }) {
  const st = getQuintilePillStyle(score);
  const sizeClass =
    size === 'xl'
      ? 'px-5 py-2 text-2xl font-black rounded-xl shadow-sm'
      : size === 'lg'
        ? 'px-3.5 py-1 text-sm font-black rounded-xl shadow-2xs'
        : size === 'md'
          ? 'px-2.5 py-0.5 text-xs font-extrabold rounded-full'
          : 'px-2 py-0.5 text-[11px] font-bold rounded-full';

  return (
    <span
      style={{
        backgroundColor: st.bg,
        color: st.text,
        borderColor: st.border,
        borderStyle: st.dashed ? 'dashed' : 'solid'
      }}
      className={`inline-flex items-center justify-center border whitespace-nowrap transition-colors duration-200 ${sizeClass}`}
    >
      {score !== null && score !== undefined ? `${score} %` : '—'}
    </span>
  );
}

export default function EsgapSimulator({ onScoreChange }) {
  const [values, setValues] = useState(buildInitialValues);
  const [enabledMissing, setEnabledMissing] = useState({});
  const [minFloor, setMinFloor] = useState(5);
  const [includeHealth, setIncludeHealth] = useState(true);
  const [showMissing, setShowMissing] = useState(false);
  const [activeScenario, setActiveScenario] = useState('observed');
  const [selectedId, setSelectedId] = useState('fisheries');

  const result = useMemo(
    () => computeEsgapHierarchy(ESGAP_TREE, values, { minFloor, includeHealth, enabledMissing }),
    [values, minFloor, includeHealth, enabledMissing]
  );

  const allComputedIndicators = useMemo(() => {
    const list = [];
    result.functions.forEach((fn) =>
      fn.principles.forEach((pr) =>
        pr.themes.forEach((th) =>
          th.indicators.forEach((ind) =>
            list.push({ ...ind, fnName: fn.name, fnId: fn.id, prName: pr.name, thName: th.name })
          )
        )
      )
    );
    return list;
  }, [result]);

  const selectedInd = useMemo(
    () => allComputedIndicators.find((i) => i.id === selectedId) || allComputedIndicators[0],
    [allComputedIndicators, selectedId]
  );

  useEffect(() => {
    onScoreChange?.(result.globalScore);
  }, [result.globalScore, onScoreChange]);

  const applyScenario = (sc) => {
    const base = buildInitialValues();
    setValues({ ...base, ...sc.overrides });
    setEnabledMissing({});
    setMinFloor(sc.minFloor);
    setIncludeHealth(sc.includeHealth);
    setActiveScenario(sc.id);
  };

  const handleSliderChange = (indId, newVal) => {
    setValues((prev) => ({ ...prev, [indId]: Number(newVal) }));
    setActiveScenario('custom');
  };

  const toggleMissingIndicator = (indId) => {
    setEnabledMissing((prev) => ({ ...prev, [indId]: !prev[indId] }));
    setSelectedId(indId);
    setActiveScenario('custom');
  };

  const resetAll = () => applyScenario(ESGAP_SCENARIOS[0]);

  return (
    <div className="space-y-5">
      {/* 1. Barre de scénarios & contrôles rapides */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Scénarios :
          </span>
          {ESGAP_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              onClick={() => applyScenario(sc)}
              title={sc.description}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition border ${
                activeScenario === sc.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sc.label}
            </button>
          ))}
          {activeScenario === 'custom' && (
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-300 px-2.5 py-1 rounded-lg flex items-center gap-1">
              <Sliders className="w-3 h-3" /> Personnalisé
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowMissing((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition ${
              showMissing
                ? 'bg-slate-800 text-white border-slate-800'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {showMissing ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {showMissing ? 'Masquer angles morts inactifs' : '+ Voir angles morts dans l’arbre'}
          </button>

          <button
            onClick={resetAll}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 flex items-center gap-1.5 cursor-pointer transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
          </button>
        </div>
      </div>

      {/* 2. PANNEAU GÉNÉRAL ARBRE ESGAP (Figure 2 réactive en temps réel) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 overflow-x-auto">
        <div className="min-w-[1060px]">
          <div className="grid grid-cols-[92px_1fr] items-center mb-4">
            <div className="text-xs font-black tracking-wide text-slate-800 uppercase">INDEX SES</div>
            <div className="flex items-center justify-center gap-3">
              <ScorePill score={result.globalScore} size="xl" />
              <div className="text-left">
                <div className="text-sm font-bold text-slate-700">
                  Index SES Global (Nouvelle-Calédonie, 2021)
                </div>
                <div className="text-[11px] text-slate-500">
                  Moyenne géométrique ({result.activeFunctionCount} fonctions · borne min = {minFloor})
                  {result.enabledMissingCount > 0 && (
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
                      +{result.enabledMissingCount} angle{result.enabledMissingCount > 1 ? 's' : ''} mort{result.enabledMissingCount > 1 ? 's' : ''} simulé{result.enabledMissingCount > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-[92px_1fr] items-stretch">
            <div className="flex flex-col justify-between py-6 pr-2 text-xs font-bold text-slate-700">
              <span>Fonctions</span>
              <span>Principes</span>
              <span>Thèmes</span>
              <span>Indicateurs</span>
              <span>SESP</span>
            </div>

            <div className="flex gap-2.5 items-stretch">
              {result.functions.map((fn) => {
                const isExcluded = fn.id === 'health' && !includeHealth;
                return (
                  <div
                    key={fn.id}
                    className={`flex-1 rounded-2xl border p-2.5 flex flex-col transition-opacity ${fn.panelBg} ${fn.panelBorder} ${
                      isExcluded ? 'opacity-35 grayscale' : ''
                    }`}
                  >
                    <div className="flex flex-col items-center text-center mb-2.5">
                      <ScorePill score={fn.score} size="lg" />
                      <span className={`text-xs font-bold mt-1 ${fn.titleColor}`}>{fn.name}</span>
                    </div>

                    <div className="flex gap-2 flex-1 items-stretch">
                      {fn.principles.map((pr) => (
                        <div
                          key={pr.id}
                          className="flex-1 bg-white/60 rounded-xl border border-black/5 p-2 flex flex-col"
                        >
                          <div className="flex flex-col items-center text-center mb-2 min-h-[46px]">
                            <ScorePill score={pr.score} size="md" />
                            <span className="text-[10px] font-bold text-slate-700 leading-tight mt-1">
                              {pr.name}
                            </span>
                          </div>

                          <div className="flex gap-1.5 flex-1 items-stretch">
                            {pr.themes.map((th) => {
                              // Affiche toujours les indicateurs renseignés + les angles morts activés (et les inactifs si showMissing)
                              const visibleInds = th.indicators.filter(
                                (i) => showMissing || i.status === 'filled' || i.isEnabledMissing
                              );

                              return (
                                <div
                                  key={th.id}
                                  className="flex-1 bg-white/85 rounded-xl border border-slate-200/80 p-1.5 flex flex-col justify-between"
                                >
                                  <div className="flex flex-col items-center text-center mb-2 min-h-[42px]">
                                    <ScorePill score={th.score} size="sm" />
                                    <span className="text-[10px] font-semibold text-slate-600 leading-tight mt-1">
                                      {th.name}
                                    </span>
                                  </div>

                                  <div className="flex gap-1 justify-center flex-1 items-stretch">
                                    {visibleInds.map((ind) => {
                                      const isSelected = selectedInd?.id === ind.id;
                                      return (
                                        <button
                                          key={ind.id}
                                          type="button"
                                          onClick={() => setSelectedId(ind.id)}
                                          className={`flex-1 min-w-[62px] rounded-xl p-1.5 flex flex-col items-center justify-between text-center cursor-pointer transition ${
                                            isSelected
                                              ? 'ring-2 ring-slate-900 bg-white shadow-sm'
                                              : ind.isEnabledMissing
                                                ? 'bg-indigo-50/70 ring-1 ring-indigo-300 border-dashed'
                                                : 'hover:bg-slate-50/90'
                                          } ${ind.status === 'missing' && !ind.isEnabledMissing ? 'opacity-60' : ''}`}
                                        >
                                          <div className="flex flex-col items-center">
                                            <ScorePill score={ind.currentVal} size="sm" />
                                            <span className="text-[9.5px] font-semibold text-slate-800 leading-tight mt-1.5">
                                              {ind.name}
                                            </span>
                                            {ind.isEnabledMissing ? (
                                              <span className="text-[8px] font-bold text-indigo-700 bg-indigo-100 px-1 rounded mt-0.5">
                                                SIMULÉ
                                              </span>
                                            ) : (
                                              ind.tag && (
                                                <span className="text-[8.5px] font-bold text-slate-500 mt-0.5">
                                                  {ind.tag}
                                                </span>
                                              )
                                            )}
                                          </div>

                                          <div className="mt-3 pt-1">
                                            <SespIcon
                                              code={ind.dynamicSesp.code}
                                              simulated={ind.dynamicSesp.simulated}
                                            />
                                          </div>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Légende officielle */}
          <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-slate-700">Échelle des quintiles (SES) :</span>
              {[
                { label: '80–100 %', bg: '#f8be86', text: '#5c260a' },
                { label: '60–80 %', bg: '#f48653', text: '#4a1806' },
                { label: '40–60 %', bg: '#ee5717', text: '#ffffff' },
                { label: '20–40 %', bg: '#df1b1b', text: '#ffffff' },
                { label: '5–20 %', bg: '#7f0606', text: '#ffffff' }
              ].map((q) => (
                <span
                  key={q.label}
                  style={{ backgroundColor: q.bg, color: q.text }}
                  className="px-2 py-0.5 rounded-full font-bold text-[10px]"
                >
                  {q.label}
                </span>
              ))}
              <span className="px-2 py-0.5 rounded-full font-semibold text-[10px] bg-slate-100 text-slate-500 border border-dashed border-slate-400">
                Non renseigné
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-bold text-slate-700">SESP (Trajectoire 2030) :</span>
              {(['on_track', 'insufficient', 'none', 'away', 'missing']).map((code) => (
                <span key={code} className="inline-flex items-center gap-1">
                  <SespIcon code={code} simulated={false} />
                  <span>{SESP_META[code].label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Zone inférieure : Simulateur classé par Rubriques & Sous-rubriques (gauche) + Fiche critique (droite) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Simulateur structuré par Fonction -> Principe › Thème */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-600" />
                Simulateur par rubriques & sous-rubriques
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Cochez un <strong>angle mort</strong> pour l’intégrer au calcul de sa sous-rubrique et tester son impact sur l’index global.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {result.enabledMissingCount > 0 && (
                <button
                  onClick={() => setEnabledMissing({})}
                  className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2.5 py-1 rounded-lg cursor-pointer transition"
                >
                  Décocher les angles morts ({result.enabledMissingCount})
                </button>
              )}
              <span className="text-[11px] text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg font-semibold">
                Plancher : {minFloor} %
              </span>
            </div>
          </div>

          {/* 4 Rubriques (= Fonctions) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.functions.map((fn) => {
              const isExcluded = fn.id === 'health' && !includeHealth;
              return (
                <div
                  key={fn.id}
                  className={`rounded-2xl border p-3.5 space-y-3 ${fn.panelBg} ${fn.panelBorder} ${
                    isExcluded ? 'opacity-45 grayscale' : ''
                  }`}
                >
                  {/* Titre Rubrique (Fonction) */}
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                    <h4 className={`text-sm font-black ${fn.titleColor}`}>
                      {fn.name}
                      {isExcluded && <span className="ml-1.5 text-[10px] font-normal">(exclue)</span>}
                    </h4>
                    <ScorePill score={fn.score} size="md" />
                  </div>

                  {/* Sous-rubriques (Principe › Thème) */}
                  <div className="space-y-3">
                    {fn.principles.map((pr) =>
                      pr.themes.map((th) => (
                        <div
                          key={`${pr.id}-${th.id}`}
                          className="bg-white/85 rounded-xl border border-black/5 p-2.5 space-y-2"
                        >
                          {/* En-tête Sous-rubrique */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-[11px] leading-tight">
                              <span className="font-bold text-slate-700">{pr.name}</span>
                              {th.name !== pr.name && (
                                <span className="text-slate-500"> › {th.name}</span>
                              )}
                            </div>
                            <ScorePill score={th.score} size="sm" />
                          </div>

                          {/* Indicateurs renseignés + Angles morts cochables */}
                          <div className="space-y-1.5">
                            {th.indicators.map((ind) => {
                              const isSelected = selectedInd?.id === ind.id;

                              // Cas 1 : Indicateur observé (curseur toujours actif)
                              if (ind.status === 'filled') {
                                return (
                                  <div
                                    key={ind.id}
                                    onClick={() => setSelectedId(ind.id)}
                                    className={`p-2 rounded-lg border cursor-pointer transition ${
                                      isSelected
                                        ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                                        : 'border-slate-200 bg-white hover:bg-slate-50'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                      <span className="text-xs font-semibold text-slate-800 truncate">
                                        {ind.name}
                                        {ind.tag && (
                                          <span className="ml-1 text-[9px] text-slate-400 font-normal">
                                            {ind.tag}
                                          </span>
                                        )}
                                      </span>
                                      <ScorePill score={ind.currentVal} size="sm" />
                                    </div>
                                    <input
                                      type="range"
                                      min={minFloor}
                                      max={100}
                                      step={1}
                                      value={ind.currentVal}
                                      onClick={(e) => e.stopPropagation()}
                                      onChange={(e) => handleSliderChange(ind.id, e.target.value)}
                                      className="w-full h-1.5 accent-slate-900 cursor-pointer"
                                    />
                                  </div>
                                );
                              }

                              // Cas 2 : Angle mort (optionnel, activé uniquement si coché)
                              const isChecked = Boolean(enabledMissing[ind.id]);
                              return (
                                <div
                                  key={ind.id}
                                  onClick={() => setSelectedId(ind.id)}
                                  className={`p-2 rounded-lg border border-dashed cursor-pointer transition ${
                                    isChecked
                                      ? isSelected
                                        ? 'border-indigo-700 bg-indigo-50/80 ring-1 ring-indigo-700'
                                        : 'border-indigo-400 bg-indigo-50/50'
                                      : isSelected
                                        ? 'border-slate-700 bg-slate-100/90'
                                        : 'border-slate-300 bg-slate-50/70 hover:bg-slate-100/70'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <label
                                      className="flex items-center gap-2 cursor-pointer select-none min-w-0"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => toggleMissingIndicator(ind.id)}
                                        className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer shrink-0"
                                      />
                                      <span
                                        className={`text-xs truncate ${
                                          isChecked
                                            ? 'font-semibold text-indigo-950'
                                            : 'font-medium text-slate-500'
                                        }`}
                                      >
                                        {ind.name}
                                      </span>
                                    </label>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <span
                                        className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                          isChecked
                                            ? 'bg-indigo-100 text-indigo-700'
                                            : 'bg-slate-200/80 text-slate-500'
                                        }`}
                                      >
                                        {isChecked ? 'Angle mort actif' : 'Angle mort'}
                                      </span>
                                      {isChecked && <ScorePill score={ind.currentVal} size="sm" />}
                                    </div>
                                  </div>

                                  {isChecked && (
                                    <div className="mt-1.5" onClick={(e) => e.stopPropagation()}>
                                      <input
                                        type="range"
                                        min={minFloor}
                                        max={100}
                                        step={1}
                                        value={ind.currentVal}
                                        onChange={(e) => handleSliderChange(ind.id, e.target.value)}
                                        className="w-full h-1.5 accent-indigo-600 cursor-pointer"
                                      />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fiche critique de l'indicateur sélectionné */}
        <div className="lg:col-span-4 lg:sticky lg:top-16">
          {selectedInd && (
            <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md border border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  {selectedInd.fnName} › {selectedInd.thName}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    selectedInd.status === 'filled'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : selectedInd.isEnabledMissing
                        ? 'bg-indigo-500/30 text-indigo-200'
                        : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {selectedInd.status === 'filled'
                    ? 'Renseigné (WWF 2021)'
                    : selectedInd.isEnabledMissing
                      ? 'Angle mort simulé'
                      : 'Angle mort (inactif)'}
                </span>
              </div>

              <h3 className="text-base font-bold mt-1.5">
                {selectedInd.name} {selectedInd.tag || ''}
              </h3>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="bg-slate-800/80 p-2 rounded-xl text-center">
                  <div className="text-slate-400 text-[10px]">Observé 2021</div>
                  <div className="text-sm font-black text-white mt-0.5">
                    {selectedInd.observed !== null ? `${selectedInd.observed} %` : '—'}
                  </div>
                </div>
                <div className="bg-slate-800/80 p-2 rounded-xl text-center">
                  <div className="text-slate-400 text-[10px]">Simulé actif</div>
                  <div className="text-sm font-black text-amber-400 mt-0.5">
                    {selectedInd.currentVal !== null ? `${selectedInd.currentVal} %` : 'Exclu'}
                  </div>
                </div>
                <div className="bg-slate-800/80 p-2 rounded-xl flex flex-col items-center justify-center">
                  <div className="text-slate-400 text-[10px] mb-1">SESP</div>
                  <SespIcon code={selectedInd.dynamicSesp.code} simulated={selectedInd.dynamicSesp.simulated} />
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="bg-slate-800/70 p-3 rounded-xl">
                  <div className="text-slate-400 font-semibold flex items-center gap-1.5 mb-1">
                    <Info className="w-3.5 h-3.5 text-sky-400" /> Source & Producteur
                  </div>
                  <p className="text-slate-200 leading-relaxed">{selectedInd.source}</p>
                </div>

                <div className="bg-slate-800/70 p-3 rounded-xl">
                  <div className="text-slate-400 font-semibold flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Standard de « bon état »
                  </div>
                  <p className="text-slate-200 leading-relaxed">{selectedInd.standard}</p>
                </div>

                <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl">
                  <div className="text-amber-300 font-semibold flex items-center gap-1.5 mb-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> Biais & Limite méthodologique
                  </div>
                  <p className="text-amber-100/90 leading-relaxed">{selectedInd.bias}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}