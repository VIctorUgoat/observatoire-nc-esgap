import { useEffect, useState } from 'react';
import { Globe, GitBranch, Scale, BookOpen, Network, Settings } from 'lucide-react';
import Map3DSatellite from './components/Map3DSatellite';
import EsgapSimulator from './components/EsgapSimulator';
import GenuineSavingsPanel from './components/GenuineSavingsPanel';
import StandardsReference from './components/StandardsReference';
import GenealogyTree from './components/GenealogyTree';
import AdminPanel from './components/AdminPanel';
import { loadSiteConfig, saveSiteConfig } from './data/siteConfig';

const TABS = [
  { id: 'map', label: '1. Terrain 3D (NC)', icon: Globe },
  { id: 'esgap', label: '2. Simulateur ESGAP', icon: GitBranch },
  { id: 'epargne', label: '3. Épargne Ajustée vs ESGAP', icon: Scale },
  { id: 'standards', label: '4. Objectifs & Standards', icon: BookOpen },
  { id: 'genealogy', label: '5. Généalogie & Courants', icon: Network },
  { id: 'admin', label: '6. Studio Admin', icon: Settings },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [sharedEsgapScore, setSharedEsgapScore] = useState(43);
  const [siteConfig, setSiteConfig] = useState(loadSiteConfig);

  useEffect(() => {
    saveSiteConfig(siteConfig);
  }, [siteConfig]);

  const accent = siteConfig.accentColor || '#63003C';
  const hasLogos = Boolean(siteConfig.logos.parisSaclay || siteConfig.logos.uvsq);

  const displayedTabs = TABS.filter(
    (t) => t.id === 'admin' || siteConfig.visibleTabs?.[t.id] !== false
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 flex flex-col font-sans">
      {/* En-tête éditorial académique Paris-Saclay / UVSQ */}
      <header className="bg-white border-b border-stone-200/90 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Logos universitaires ou badge par défaut */}
          <div className="flex items-center gap-3">
            {hasLogos ? (
              <div className="flex items-center gap-3">
                {siteConfig.logos.parisSaclay && (
                  <img
                    src={siteConfig.logos.parisSaclay}
                    alt="Université Paris-Saclay"
                    style={{ height: `${siteConfig.logos.heightPx}px` }}
                    className="w-auto object-contain"
                  />
                )}
                {siteConfig.logos.parisSaclay && siteConfig.logos.uvsq && (
                  <span className="w-px h-6 bg-stone-200" />
                )}
                {siteConfig.logos.uvsq && (
                  <img
                    src={siteConfig.logos.uvsq}
                    alt="UVSQ"
                    style={{ height: `${siteConfig.logos.heightPx}px` }}
                    className="w-auto object-contain"
                  />
                )}
              </div>
            ) : (
              <>
                <div
                  style={{ backgroundColor: accent }}
                  className="w-8 h-8 rounded-lg text-white flex items-center justify-center font-serif font-bold text-sm shadow-2xs"
                >
                  PS
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-bold text-stone-900 tracking-tight">
                    {siteConfig.affiliationTitle}
                  </div>
                  <div className="text-[10px] text-stone-500">
                    {siteConfig.affiliationSubtitle}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Titre central */}
          <div className="text-center">
            <h1 className="font-serif text-lg sm:text-xl font-bold text-stone-900 tracking-tight">
              {siteConfig.siteTitle}
            </h1>
            <p className="text-[11px] text-stone-500">
              {siteConfig.siteSubtitle}
            </p>
          </div>

          {/* Mention auteur + Index SES actif */}
          <div className="flex items-center gap-3">
            <span className="hidden md:inline-block text-[11px] font-medium text-stone-500">
              {siteConfig.authorCredit}
            </span>
            <div className="flex items-center gap-1.5 bg-[#faf9f6] px-3 py-1.5 rounded-lg border border-stone-200 text-xs">
              <span className="text-stone-500">SES actif :</span>
              <span style={{ color: accent }} className="font-bold text-sm">
                {sharedEsgapScore}%
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation principale */}
      <nav className="bg-white/95 backdrop-blur-xs border-b border-stone-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 flex justify-start md:justify-center gap-1 overflow-x-auto">
          {displayedTabs.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                style={active ? { borderBottomColor: accent, color: accent } : undefined}
                className={`flex items-center gap-2 px-3.5 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-stone-50/70'
                    : 'border-transparent text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {/* Module 1 : gardé monté en arrière-plan pour ne pas recharger la carte */}
        <div className={activeTab === 'map' ? 'block' : 'hidden'}>
          <Map3DSatellite isVisible={activeTab === 'map'} />
        </div>

        {/* Module 2 : Simulateur ESGAP */}
        {activeTab === 'esgap' && (
          <EsgapSimulator onScoreChange={setSharedEsgapScore} />
        )}

        {/* Module 3 : Épargne Ajustée vs ESGAP */}
        {activeTab === 'epargne' && (
          <GenuineSavingsPanel sharedEsgapScore={sharedEsgapScore} />
        )}

        {/* Module 4 : Objectifs & Standards */}
        {activeTab === 'standards' && <StandardsReference />}

        {/* Module 5 : Généalogie & Courants */}
        {activeTab === 'genealogy' && <GenealogyTree siteConfig={siteConfig} />}

        {/* Module 6 : Studio Admin */}
        {activeTab === 'admin' && (
          <AdminPanel config={siteConfig} onChange={setSiteConfig} />
        )}
      </main>
    </div>
  );
}