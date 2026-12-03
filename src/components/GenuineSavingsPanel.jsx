// src/components/GenuineSavingsPanel.jsx
import { useMemo, useState } from 'react';
import {
  RotateCcw, Sparkles, Sliders, Scale, AlertTriangle,
  CheckCircle2, ArrowRight, Layers, ShieldAlert
} from 'lucide-react';
import {
  DEFAULT_GS_PARAMS,
  GS_SCENARIOS,
  NC_REF_RNDB_MDS,
  TRANSFERS_MDS,
  CENP_HABITATS_TOTAL_MDS
} from '../data/genuineSavingsDataNC';
import { computeGenuineSavings } from '../models/genuineSavingsEngine';

export default function GenuineSavingsPanel({ sharedEsgapScore = 43 }) {
  const [params, setParams] = useState(DEFAULT_GS_PARAMS);
  const [activeScenario, setActiveScenario] = useState('afd_2007');
  const [stepLimit, setStepLimit] = useState(7); // Curseur d'agrégation progressive [u1 .. ux = un]

  const result = useMemo(() => computeGenuineSavings(params), [params]);

  const activeStep = result.steps[stepLimit - 1];
  const displayedPct = stepLimit === result.steps.length ? result.finalPct : Number(activeStep.endPct.toFixed(1));
  const displayedMds = stepLimit === result.steps.length ? result.finalMds : activeStep.endMds;
  const isPositive = displayedPct >= 0;

  const updateParam = (key, value) => {
    setParams((prev) => ({ ...prev, [key]: value }));
    setActiveScenario('custom');
  };

  const applyScenario = (sc) => {
    setParams({ ...sc.params });
    setActiveScenario(sc.id);
    setStepLimit(7);
  };

  const resetAll = () => applyScenario(GS_SCENARIOS[0]);

  // Échelle verticale du graphique en cascade (-35 % à +45 %)
  const MIN_Y = -35;
  const MAX_Y = 45;
  const RANGE = MAX_Y - MIN_Y;
  const yToPct = (val) => ((MAX_Y - Math.max(MIN_Y, Math.min(MAX_Y, val))) / RANGE) * 100;
  const zeroLineTop = yToPct(0);

  // Diagnostic dynamique du miroir Durabilité Faible vs Forte
  const paradoxMessage = useMemo(() => {
    if (result.finalPct >= 0 && sharedEsgapScore < 60) {
      return {
        tone: 'amber',
        title: 'Paradoxe de la substituabilité (Faible ≠ Forte)',
        text: `L’Épargne Véritable affiche un solde positif (+${result.finalPct} % RNDB), suggérant une trajectoire soutenable, alors que l’ESGAP reste bloqué à ${sharedEsgapScore} % (effondrement de la fonction Pollution). Le capital humain et physique masque la perte de capital naturel critique.`
      };
    }
    if (result.finalPct < 0 && sharedEsgapScore < 60) {
      return {
        tone: 'red',
        title: 'Convergence des deux alertes (Insoutenabilité confirmée)',
        text: `En intégrant la valeur tutélaire du carbone, les CENP ou le retrait des transferts, même l’indicateur de durabilité faible bascule dans le rouge (${result.finalPct} % RNDB), rejoignant le diagnostic sévère de l’ESGAP (${sharedEsgapScore} %).`
      };
    }
    return {
      tone: 'emerald',
      title: 'Trajectoire de soutenabilité réconciliée',
      text: `L’Épargne Véritable (${result.finalPct >= 0 ? '+' : ''}${result.finalPct} % RNDB) et l’ESGAP simulé (${sharedEsgapScore} %) convergent vers une dynamique soutenable.`
    };
  }, [result.finalPct, sharedEsgapScore]);

  return (
    <div className="space-y-5">
      {/* 1. Barre des 5 scénarios + bouton Réinitialiser */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Scénarios :
          </span>
          {GS_SCENARIOS.map((sc) => (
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

        <button
          onClick={resetAll}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 flex items-center gap-1.5 cursor-pointer transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser (AFD 2007)
        </button>
      </div>

      {/* 2. Miroir Comparatif : Durabilité Faible (Épargne Véritable) vs Durabilité Forte (ESGAP) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Durabilité faible · Épargne Véritable
            </span>
            <div className={`text-3xl font-black mt-1 ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
              {displayedPct >= 0 ? '+' : ''}{displayedPct} % <span className="text-xs font-semibold text-slate-500">RNDB</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Soit <strong>{displayedMds >= 0 ? '+' : ''}{displayedMds} Mds FCFP/an</strong> (base {NC_REF_RNDB_MDS} Mds)
            </div>
          </div>
          <div className={`p-3 rounded-2xl ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
            {isPositive ? <CheckCircle2 className="w-7 h-7" /> : <AlertTriangle className="w-7 h-7" />}
          </div>
        </div>

        <div className="lg:col-span-3 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-sm p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              Durabilité forte · ESGAP
            </span>
            <div className="text-3xl font-black mt-1 text-white">
              {sharedEsgapScore} % <span className="text-xs font-semibold text-slate-400">SES</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Non substituable (Module 2)
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-800 text-amber-400">
            <Scale className="w-6 h-6" />
          </div>
        </div>

        <div
          className={`lg:col-span-5 rounded-2xl border p-4 flex items-start gap-3 ${
            paradoxMessage.tone === 'red'
              ? 'bg-red-50/90 border-red-200 text-red-950'
              : paradoxMessage.tone === 'amber'
                ? 'bg-amber-50/90 border-amber-200 text-amber-950'
                : 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
          }`}
        >
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide">{paradoxMessage.title}</div>
            <p className="text-xs mt-1 leading-relaxed opacity-90">{paradoxMessage.text}</p>
          </div>
        </div>
      </div>

      {/* 3. Corps principal : Graphique en cascade + Agrégation progressive (gauche) & Calibration (droite) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Graphique en cascade (Waterfall) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-sky-600" />
                Décomposition en cascade (en % du RNDB)
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Utilisez le curseur d’agrégation ci-dessous pour présenter la formule étape par étape à l’oral.
              </p>
            </div>
            <span className="text-xs font-mono font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg border border-slate-200">
              [u₁ … {activeStep.code}] = {displayedPct >= 0 ? '+' : ''}{displayedPct} %
            </span>
          </div>

          {/* Curseur d'agrégation progressive [u1 : u2 : ... : ux = un] */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1.5">
              <span>Étape d’agrégation affichée ({stepLimit} / {result.steps.length})</span>
              <span className="text-slate-900">{activeStep.label}</span>
            </div>
            <input
              type="range"
              min={1}
              max={result.steps.length}
              step={1}
              value={stepLimit}
              onChange={(e) => setStepLimit(Number(e.target.value))}
              className="w-full h-1.5 accent-slate-900 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
              {result.steps.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStepLimit(idx + 1)}
                  className={`cursor-pointer hover:text-slate-900 ${stepLimit === idx + 1 ? 'font-bold text-slate-900' : ''}`}
                >
                  {st.code}
                </button>
              ))}
            </div>
          </div>

          {/* Zone graphique Waterfall */}
          <div className="relative h-72 border-l border-b border-slate-200 pt-2 pb-1 px-2 select-none">
            {/* Repères horizontaux */}
            {[40, 20, 0, -20].map((tick) => (
              <div
                key={tick}
                style={{ top: `${yToPct(tick)}%` }}
                className={`absolute left-0 right-0 flex items-center pointer-events-none ${
                  tick === 0 ? 'border-t-2 border-slate-800 z-10' : 'border-t border-dashed border-slate-200'
                }`}
              >
                <span className="text-[10px] font-mono text-slate-400 -ml-1 pr-1 bg-white">
                  {tick > 0 ? `+${tick}%` : `${tick}%`}
                </span>
              </div>
            ))}

            {/* Barres en cascade + Solde cumulé final */}
            <div className="relative h-full grid grid-cols-8 gap-1.5 pl-8">
              {result.steps.map((st, idx) => {
                const isIncluded = idx < stepLimit;
                const topVal = Math.max(st.startPct, st.endPct);
                const botVal = Math.min(st.startPct, st.endPct);
                const topPx = yToPct(topVal);
                const botPx = yToPct(botVal);
                const heightPct = Math.max(botPx - topPx, 1.2);

                const barColor =
                  st.type === 'positive'
                    ? 'bg-emerald-500 border-emerald-600'
                    : st.type === 'negative'
                      ? 'bg-rose-500 border-rose-600'
                      : 'bg-slate-300 border-slate-400';

                return (
                  <div
                    key={st.id}
                    onClick={() => setStepLimit(idx + 1)}
                    title={`${st.label} : ${st.deltaPct >= 0 ? '+' : ''}${st.deltaPct} % (${st.deltaMds} Mds FCFP)\n${st.detail}`}
                    className={`relative h-full cursor-pointer transition-opacity ${isIncluded ? 'opacity-100' : 'opacity-20'}`}
                  >
                    <div
                      style={{ top: `${topPx}%`, height: `${heightPct}%` }}
                      className={`absolute left-1 right-1 rounded-md border shadow-2xs transition-all duration-300 ${barColor}`}
                    >
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap ${
                          st.deltaPct >= 0 ? '-top-4 text-emerald-700' : '-bottom-4 text-rose-700'
                        }`}
                      >
                        {st.deltaPct === 0 ? '0%' : `${st.deltaPct > 0 ? '+' : ''}${st.deltaPct}%`}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Colonne finale = Solde cumulé u_n */}
              <div className="relative h-full">
                {(() => {
                  const topVal = Math.max(0, displayedPct);
                  const botVal = Math.min(0, displayedPct);
                  const topPx = yToPct(topVal);
                  const botPx = yToPct(botVal);
                  const heightPct = Math.max(botPx - topPx, 1.5);
                  return (
                    <div
                      style={{ top: `${topPx}%`, height: `${heightPct}%` }}
                      className={`absolute left-1 right-1 rounded-md border-2 shadow-sm transition-all duration-300 ${
                        displayedPct >= 0
                          ? 'bg-slate-900 border-emerald-400'
                          : 'bg-red-700 border-red-900'
                      }`}
                    >
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 text-[11px] font-black whitespace-nowrap ${
                          displayedPct >= 0 ? '-top-5 text-slate-900' : '-bottom-5 text-red-700'
                        }`}
                      >
                        {displayedPct >= 0 ? '+' : ''}{displayedPct}%
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Labels X sous le graphique */}
          <div className="grid grid-cols-8 gap-1.5 pl-8 text-center text-[10px] font-semibold text-slate-600">
            {result.steps.map((st, idx) => (
              <div key={st.id} className={idx < stepLimit ? 'text-slate-800' : 'text-slate-400'}>
                <div className="font-mono text-[9px] text-slate-400">{st.code}</div>
                <div className="leading-tight">{st.shortLabel}</div>
              </div>
            ))}
            <div className="text-slate-950 font-black">
              <div className="font-mono text-[9px] text-amber-600">= uₙ</div>
              <div className="leading-tight">Solde</div>
            </div>
          </div>

          {/* Explication de l'étape active */}
          <div className="bg-slate-900 text-slate-200 rounded-xl p-3 text-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong className="text-white">{activeStep.code} — {activeStep.label} :</strong> {activeStep.detail}
              </span>
            </div>
            <span className="font-mono font-bold text-amber-300 whitespace-nowrap">
              {activeStep.deltaMds >= 0 ? '+' : ''}{activeStep.deltaMds} Mds
            </span>
          </div>
        </div>

        {/* Panneau de calibration en direct (droite) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 pb-2 border-b border-slate-100">
            <Sliders className="w-4 h-4 text-emerald-600" />
            Paramètres de calibration (AFD & Passerelle ESGAP)
          </h3>

          {/* Bloc A : Leviers macroéconomiques (Durabilité faible) */}
          <div className="space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              1. Capitaux économique, humain & rente minière
            </div>

            <label className="block text-xs">
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Dépenses d’éducation (Capital humain)</span>
                <span className="text-emerald-700">+{params.educationPct} % RNDB</span>
              </div>
              <input
                type="range"
                min={3}
                max={16}
                step={0.5}
                value={params.educationPct}
                onChange={(e) => updateParam('educationPct', Number(e.target.value))}
                className="w-full h-1.5 accent-emerald-600 cursor-pointer"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Épargne brute</span>
                <span className="text-emerald-700">+{params.grossSavingsPct} % RNDB</span>
              </div>
              <input
                type="range"
                min={15}
                max={35}
                step={0.2}
                value={params.grossSavingsPct}
                onChange={(e) => updateParam('grossSavingsPct', Number(e.target.value))}
                className="w-full h-1.5 accent-emerald-600 cursor-pointer"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Déplétion / rente Nickel</span>
                <span className="text-rose-600">−{params.nickelDepletionPct} % RNDB</span>
              </div>
              <input
                type="range"
                min={2}
                max={35}
                step={0.5}
                value={params.nickelDepletionPct}
                onChange={(e) => updateParam('nickelDepletionPct', Number(e.target.value))}
                className="w-full h-1.5 accent-rose-600 cursor-pointer"
              />
            </label>

            {/* Interrupteur Épargne Autonome */}
            <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-slate-800">Mode « Épargne Autonome »</div>
                <div className="text-[11px] text-slate-500">
                  Exclure les transferts État (−{TRANSFERS_MDS} Mds FCFP / −16,5 %)
                </div>
              </div>
              <input
                type="checkbox"
                checked={params.excludeTransfers}
                onChange={(e) => updateParam('excludeTransfers', e.target.checked)}
                className="w-4 h-4 accent-slate-900 cursor-pointer"
              />
            </label>
          </div>

          {/* Bloc B : Passerelle Monétaire ESGAP (DIMENC & CENP) */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
              2. Passerelle Monetary ESGAP (Carbone DIMENC & CENP)
            </div>

            <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-amber-200 bg-amber-50/60 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-slate-900">Calibrer le CO₂ sur l’inventaire DIMENC</div>
                <div className="text-[11px] text-slate-600">
                  Remplace le forfait BM (-0,2 %) par {params.ghgMt} Mt CO₂eq/an
                </div>
              </div>
              <input
                type="checkbox"
                checked={params.useDimencCarbon}
                onChange={(e) => updateParam('useDimencCarbon', e.target.checked)}
                className="w-4 h-4 accent-amber-600 cursor-pointer"
              />
            </label>

            {params.useDimencCarbon && (
              <div className="pl-3 border-l-2 border-amber-300 space-y-2.5">
                <label className="block text-xs">
                  <div className="flex justify-between font-semibold text-slate-700 mb-1">
                    <span>Prix de la tonne de CO₂ (Quinet / Paris)</span>
                    <span className="text-rose-700">{params.carbonPriceEur} €/t ({result.carbonMds} Mds)</span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={250}
                    step={2}
                    value={params.carbonPriceEur}
                    onChange={(e) => updateParam('carbonPriceEur', Number(e.target.value))}
                    className="w-full h-1.5 accent-amber-600 cursor-pointer"
                  />
                </label>

                <label className="block text-xs">
                  <div className="flex justify-between font-semibold text-slate-700 mb-1">
                    <span>Volume d’émissions GES (DIMENC)</span>
                    <span className="text-slate-800">{params.ghgMt} Mt CO₂eq/an</span>
                  </div>
                  <input
                    type="range"
                    min={2.0}
                    max={9.0}
                    step={0.1}
                    value={params.ghgMt}
                    onChange={(e) => updateParam('ghgMt', Number(e.target.value))}
                    className="w-full h-1.5 accent-slate-700 cursor-pointer"
                  />
                </label>
              </div>
            )}

            <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-slate-800">Intégrer les CENP Habitats (Mines & ERC)</div>
                <div className="text-[11px] text-slate-500">
                  {CENP_HABITATS_TOTAL_MDS} Mds FCFP lissés sur {params.cenpHorizonYears} ans (−{(CENP_HABITATS_TOTAL_MDS / params.cenpHorizonYears).toFixed(1)} Mds/an)
                </div>
              </div>
              <input
                type="checkbox"
                checked={params.includeCenpHabitats}
                onChange={(e) => updateParam('includeCenpHabitats', e.target.checked)}
                className="w-4 h-4 accent-slate-900 cursor-pointer"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>CENP Incendies (~20 000 ha/an)</span>
                <span className="text-rose-600">−{params.wildfireCostMds} Mds FCFP/an</span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                step={1}
                value={params.wildfireCostMds}
                onChange={(e) => updateParam('wildfireCostMds', Number(e.target.value))}
                className="w-full h-1.5 accent-rose-600 cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}