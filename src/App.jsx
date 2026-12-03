import { useState } from 'react';
import { Globe, GitBranch, Scale, BookOpen } from 'lucide-react';
import Map3DSatellite from './components/Map3DSatellite';
import EsgapSimulator from './components/EsgapSimulator';
import GenuineSavingsPanel from './components/GenuineSavingsPanel';
import StandardsReference from './components/StandardsReference';

const TABS = [
  { id: 'map', label: '1. Carte 3D Satellite', icon: Globe },
  { id: 'esgap', label: '2. Arbre & Simulateur ESGAP', icon: GitBranch },
  { id: 'epargne', label: '3. Épargne Véritable vs ESGAP', icon: Scale },
  { id: 'standards', label: '4. Objectifs & Standards', icon: BookOpen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [sharedEsgapScore, setSharedEsgapScore] = useState(43);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <header className="bg-slate-900 text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Observatoire de Soutenabilité — Nouvelle-Calédonie
            </h1>
            <p className="text-xs text-slate-400">
              Laboratoire interactif : ESGAP (Durabilité forte) · Épargne véritable · Territoire 3D
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
            <span className="text-slate-400">Index SES actif :</span>
            <span className="font-bold text-amber-400 text-sm">{sharedEsgapScore}%</span>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {/* Module 1 : gardé monté en arrière-plan pour ne pas recharger la carte à chaque changement d'onglet */}
        <div className={activeTab === 'map' ? 'block' : 'hidden'}>
          <Map3DSatellite isVisible={activeTab === 'map'} />
        </div>

        {/* Module 2 : Arbre & Simulateur ESGAP */}
        {activeTab === 'esgap' && (
          <EsgapSimulator onScoreChange={setSharedEsgapScore} />
        )}

        {/* Module 3 : Épargne Véritable vs ESGAP */}
        {activeTab === 'epargne' && (
          <GenuineSavingsPanel sharedEsgapScore={sharedEsgapScore} />
        )}

        {/* Module 4 : Objectifs & Standards */}
        {activeTab === 'standards' && <StandardsReference />}
      </main>
    </div>
  );
}