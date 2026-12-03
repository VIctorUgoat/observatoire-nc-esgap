// src/components/StandardsReference.jsx
import { useMemo, useState } from 'react';
import {
  Search, BookOpen, Building2, Sparkles,
  CheckCircle2, AlertTriangle, Filter
} from 'lucide-react';
import {
  STANDARDS_TABLE,
  NORM_STATUS_META,
  GOVERNANCE_LEVELS,
  IMPROVEMENT_PISTES
} from '../data/standardsDataNC';

const FUNCTIONS = ['Toutes', 'Ressources', 'Pollution', 'Biodiversité', 'Santé et bien-être'];

export default function StandardsReference() {
  const [search, setSearch] = useState('');
  const [fnFilter, setFnFilter] = useState('Toutes');
  const [normFilter, setNormFilter] = useState('all');

  const filtered = useMemo(() => {
    return STANDARDS_TABLE.filter((row) => {
      if (fnFilter !== 'Toutes' && row.fn !== fnFilter) return false;
      if (normFilter !== 'all' && row.normType !== normFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          row.indicator.toLowerCase().includes(q) ||
          row.ncStandard.toLowerCase().includes(q) ||
          row.euStandard.toLowerCase().includes(q) ||
          row.governance.toLowerCase().includes(q) ||
          row.note.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, fnFilter, normFilter]);

  const stats = useMemo(() => {
    const total = STANDARDS_TABLE.length;
    const legal = STANDARDS_TABLE.filter((r) => r.normType === 'legal').length;
    const adapted = STANDARDS_TABLE.filter((r) => r.normType === 'adapted').length;
    const vacuum = STANDARDS_TABLE.filter((r) => r.normType === 'vacuum').length;
    return { total, legal, adapted, vacuum };
  }, []);

  return (
    <div className="space-y-5">
      {/* 1. Bandeau de synthèse : Corrélation Norme <-> Données (Tableau 4 du rapport WWF) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Objectifs, Standards & Effet « Modèle Voyageur »
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              En Europe, l’ESGAP s’appuie sur des directives chiffrées (DCE, Habitats, Air). En Nouvelle-Calédonie, le pilote révèle une
              <strong> corrélation directe entre l’existence d’une norme réglementaire et la disponibilité des données</strong> :
              sans standard de « bon état », impossible de calculer un <em>gap</em>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
              {stats.legal} normes légales
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
              {stats.adapted} seuils adaptés NC
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold">
              {stats.vacuum} vides normatifs
            </div>
          </div>
        </div>

        {/* Barre de filtres et recherche */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Fonction :
            </span>
            {FUNCTIONS.map((fn) => (
              <button
                key={fn}
                onClick={() => setFnFilter(fn)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition border ${
                  fnFilter === fn
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {fn}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={normFilter}
              onChange={(e) => setNormFilter(e.target.value)}
              className="text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 cursor-pointer"
            >
              <option value="all">Tous les statuts normatifs</option>
              {Object.entries(NORM_STATUS_META).map(([key, meta]) => (
                <option key={key} value={key}>{meta.label}</option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un seuil, acteur..."
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Tableau comparatif Europe (UCL) vs Nouvelle-Calédonie (WWF 2021) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-slate-200 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-bold">Indicateur & Fonction</th>
                <th className="py-3 px-4 font-bold">Standard Européen (UCL)</th>
                <th className="py-3 px-4 font-bold">Application NC (WWF 2021)</th>
                <th className="py-3 px-4 font-bold">Statut normatif</th>
                <th className="py-3 px-4 font-bold">Acteurs / Échelle</th>
                <th className="py-3 px-4 font-bold">Diagnostic critique</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((row) => {
                const meta = NORM_STATUS_META[row.normType];
                return (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 align-top">
                      <div className="font-bold text-slate-900">{row.indicator}</div>
                      <div className="text-[10px] font-semibold text-slate-500 mt-0.5">{row.fn}</div>
                    </td>
                    <td className="py-3 px-4 align-top text-slate-600 max-w-[200px]">{row.euStandard}</td>
                    <td className="py-3 px-4 align-top font-medium text-slate-900 max-w-[220px]">{row.ncStandard}</td>
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                        {meta.label}
                      </span>
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-500">
                        {row.dataAvailable ? (
                          <><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Donnée renseignée</>
                        ) : (
                          <><AlertTriangle className="w-3 h-3 text-rose-500" /> Donnée manquante</>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top text-slate-700 max-w-[160px]">{row.governance}</td>
                    <td className="py-3 px-4 align-top text-slate-600 max-w-[240px] leading-relaxed">{row.note}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    Aucun indicateur ne correspond à ce filtre.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Grille inférieure : 6 niveaux de gouvernance (gauche) + Pistes d'amélioration ESGAP (droite) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 pb-3 border-b border-slate-100">
            <Building2 className="w-4 h-4 text-sky-600" />
            Le mille-feuille institutionnel calédonien (6 niveaux de gouvernance)
          </h3>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {GOVERNANCE_LEVELS.map((g) => (
              <div key={g.level} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <div className="font-bold text-slate-900">{g.level}</div>
                <div className="text-[11px] font-semibold text-emerald-700 mt-0.5">{g.actors}</div>
                <p className="text-slate-600 mt-1 leading-snug">{g.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-sm p-5">
          <h3 className="text-sm font-bold flex items-center gap-1.5 pb-3 border-b border-slate-800 text-amber-400">
            <Sparkles className="w-4 h-4" />
            Pistes d’amélioration de l’ESGAP (Soutenance)
          </h3>
          <div className="mt-3 space-y-2.5">
            {IMPROVEMENT_PISTES.map((p, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/80 text-xs">
                <div className="font-bold text-white">{idx + 1}. {p.title}</div>
                <p className="text-slate-300 mt-1 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}