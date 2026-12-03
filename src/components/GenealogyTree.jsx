// src/components/GenealogyTree.jsx
import { useEffect, useState } from 'react';
import { FileText, ExternalLink, Globe2, GitFork, Sparkles } from 'lucide-react';
import {
  ROOT_NODE,
  WEAK_BRANCH,
  STRONG_BRANCH,
  STRONG_COUSINS
} from '../data/genealogyData';

function ResearcherAvatar({ node, branch, customPhoto, portraitStyle }) {
  const [imgError, setImgError] = useState(false);
  const src = customPhoto || node.photo;

  useEffect(() => {
    setImgError(false);
  }, [src]);

  const ringClass = node.highlighted
    ? 'border-[#63003C] bg-[#63003C]/10 text-[#63003C]'
    : branch === 'weak'
      ? 'border-amber-700/40 bg-amber-50 text-amber-900'
      : 'border-emerald-700/40 bg-emerald-50 text-emerald-900';

  const filterClass =
    portraitStyle === 'grayscale'
      ? 'grayscale'
      : portraitStyle === 'sepia'
        ? 'sepia'
        : '';

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={node.name}
        onError={() => setImgError(true)}
        className={`w-12 h-12 rounded-full object-cover object-top border-2 shrink-0 shadow-2xs ${ringClass} ${filterClass}`}
      />
    );
  }

  return (
    <div
      className={`w-12 h-12 rounded-full border-2 shrink-0 flex items-center justify-center font-serif font-bold text-sm shadow-2xs ${ringClass}`}
    >
      {node.initials}
    </div>
  );
}

export default function GenealogyTree({ siteConfig }) {
  const [selectedNode, setSelectedNode] = useState(STRONG_BRANCH[2]); // Paul Ekins par défaut

  const renderNodeCard = (node, branch) => {
    const isSelected = selectedNode?.id === node.id;
    const isWeak = branch === 'weak';

    return (
      <div key={node.id} className="relative flex flex-col items-center">
        <button
          type="button"
          onClick={() => setSelectedNode(node)}
          onMouseEnter={() => setSelectedNode(node)}
          className={`w-full max-w-[330px] text-left rounded-2xl border p-3.5 transition cursor-pointer bg-white/95 backdrop-blur-xs ${
            isSelected
              ? 'border-[#63003C] ring-2 ring-[#63003C]/20 shadow-md'
              : node.highlighted
                ? 'border-[#63003C]/45 shadow-sm hover:border-[#63003C]'
                : 'border-stone-200/90 shadow-2xs hover:border-stone-400'
          }`}
        >
          <div className="flex items-center gap-3">
            <ResearcherAvatar
              node={node}
              branch={branch}
              customPhoto={siteConfig?.portraits?.[node.id]}
              portraitStyle={siteConfig?.portraitStyle}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    node.highlighted
                      ? 'bg-[#63003C]/10 text-[#63003C]'
                      : isWeak
                        ? 'bg-amber-100/70 text-amber-900'
                        : 'bg-emerald-100/70 text-emerald-900'
                  }`}
                >
                  {node.years}
                </span>

                {/* Pictogramme papier vectoriel uniforme */}
                <span
                  title={`${node.papers?.length || 1} publication(s) liée(s)`}
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border text-[10px] font-semibold transition ${
                    isSelected
                      ? 'bg-[#63003C] text-white border-[#63003C]'
                      : 'bg-stone-50 text-stone-600 border-stone-200'
                  }`}
                >
                  <FileText className="w-3 h-3" />
                  <span>{node.papers?.length || 1}</span>
                </span>
              </div>

              <h4 className="font-serif font-bold text-sm text-stone-900 mt-1 leading-snug truncate">
                {node.name}
              </h4>
              <p className="text-[11px] text-stone-500 truncate">{node.concept}</p>
            </div>
          </div>
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* En-tête éditorial du module */}
      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#63003C]">
            Cadre théorique &amp; Histoire des indicateurs
          </span>
          <h2 className="font-serif text-xl font-bold text-stone-900 mt-0.5">
            Généalogie de l’ESGAP &amp; Courants de la Soutenabilité
          </h2>
          <p className="text-xs text-stone-600 mt-1 max-w-3xl leading-relaxed">
            Survolez ou cliquez sur un chercheur ou un indicateur pour consulter ses publications clés
            (icône <FileText className="inline w-3.5 h-3.5 text-stone-500 -mt-0.5" />) et accéder directement aux articles et rapports pilotes.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-stone-500">
          <span className="px-2.5 py-1 rounded-full bg-[#f5efe6] border border-amber-900/15 text-amber-950 font-medium">
            Soutenabilité faible
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#eaf4ee] border border-emerald-900/15 text-emerald-950 font-medium">
            Soutenabilité forte
          </span>
        </div>
      </div>

      {/* Grille principale : Arbre vertical (gauche, 8 col) + Fiche Publications fixe (droite, 4 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ARBRE VERTICAL */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200/90 shadow-2xs p-6">
          {/* Nœud racine : Scission fondatrice */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setSelectedNode(ROOT_NODE)}
              onMouseEnter={() => setSelectedNode(ROOT_NODE)}
              className={`px-5 py-3 rounded-2xl border text-center cursor-pointer transition bg-white ${
                selectedNode?.id === ROOT_NODE.id
                  ? 'border-[#63003C] ring-2 ring-[#63003C]/20 shadow-md'
                  : 'border-stone-300 shadow-2xs hover:border-[#63003C]/60'
              }`}
            >
              <div className="flex items-center justify-center gap-2 text-[#63003C] text-[10px] font-bold uppercase tracking-widest">
                <GitFork className="w-3.5 h-3.5" />
                <span>Origine du clivage</span>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded border border-stone-200 bg-stone-50 text-stone-600">
                  <FileText className="w-2.5 h-2.5" /> {ROOT_NODE.papers.length}
                </span>
              </div>
              <div className="font-serif font-bold text-base text-stone-900 mt-0.5">
                {ROOT_NODE.title}
              </div>
              <div className="text-[11px] text-stone-500">{ROOT_NODE.subtitle}</div>
            </button>

            {/* Connecteur vertical -> bifurcation horizontale */}
            <div className="w-px h-6 bg-stone-300" />
            <div className="w-1/2 h-px bg-stone-300" />
            <div className="w-1/2 flex justify-between">
              <div className="w-px h-5 bg-stone-300" />
              <div className="w-px h-5 bg-stone-300" />
            </div>
          </div>

          {/* Deux colonnes verticales ultra-translucides en arrière-plan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* COLONNE GAUCHE : SOUTENABILITÉ FAIBLE (arrière-plan translucide) */}
            <div className="rounded-2xl bg-[#f5efe6]/45 border border-amber-900/10 p-4 flex flex-col items-center">
              <div className="w-full text-center pb-3 mb-4 border-b border-amber-900/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-950/45">
                  Soutenabilité faible
                </span>
                <p className="text-[10px] text-amber-900/45 mt-0.5">
                  Substituabilité des capitaux · Approche monétaire
                </p>
              </div>

              <div className="w-full flex flex-col items-center">
                {WEAK_BRANCH.map((node, idx) => (
                  <div key={node.id} className="w-full flex flex-col items-center">
                    {renderNodeCard(node, 'weak')}
                    {idx < WEAK_BRANCH.length - 1 && (
                      <div className="w-px h-7 bg-amber-900/20" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* COLONNE DROITE : SOUTENABILITÉ FORTE (arrière-plan translucide) */}
            <div className="rounded-2xl bg-[#eaf4ee]/45 border border-emerald-900/10 p-4 flex flex-col items-center">
              <div className="w-full text-center pb-3 mb-4 border-b border-emerald-900/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-950/45">
                  Soutenabilité forte
                </span>
                <p className="text-[10px] text-emerald-900/45 mt-0.5">
                  Capital naturel critique · Normes biophysiques
                </p>
              </div>

              <div className="w-full flex flex-col items-center">
                {STRONG_BRANCH.map((node, idx) => (
                  <div key={node.id} className="w-full flex flex-col items-center">
                    {renderNodeCard(node, 'strong')}
                    {idx < STRONG_BRANCH.length - 1 && (
                      <div className="w-px h-7 bg-emerald-900/25" />
                    )}
                  </div>
                ))}
              </div>

              {/* Cousins parallèles en soutenabilité forte */}
              <div className="w-full mt-5 pt-4 border-t border-emerald-900/10">
                <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-950/50 text-center mb-2.5 flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3" /> En parallèle (même courant)
                </div>
                <div className="space-y-2">
                  {STRONG_COUSINS.map((c) => {
                    const isSelected = selectedNode?.id === c.id;
                    const cousinPayload = {
                      ...c,
                      affiliation: `${c.authors} · ${c.scale}`,
                      papers: [
                        {
                          title: `${c.name} (${c.scale})`,
                          authors: c.authors,
                          year: c.years,
                          summary: c.summary,
                          url: c.url
                        }
                      ]
                    };

                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedNode(cousinPayload)}
                        onMouseEnter={() => setSelectedNode(cousinPayload)}
                        className={`w-full text-left px-3 py-2 rounded-xl border bg-white/85 flex items-center justify-between gap-2 cursor-pointer transition ${
                          isSelected
                            ? 'border-[#63003C] ring-1 ring-[#63003C]/30'
                            : 'border-emerald-900/15 hover:border-emerald-700/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-stone-800 truncate">{c.name}</div>
                          <div className="text-[10px] text-stone-500 truncate">{c.scale}</div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-stone-500 shrink-0">
                          <span>{c.years}</span>
                          <FileText className="w-3.5 h-3.5 text-emerald-700" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PANNEAU LATÉRAL : FICHES PUBLICATIONS & PAYS PILOTES */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          {selectedNode && (
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden">
              <div className="h-1.5 bg-[#63003C]" />
              <div className="p-5 space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#63003C]">
                    {selectedNode.years || 'Repère historique'}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-stone-900 mt-0.5 leading-snug">
                    {selectedNode.name || selectedNode.title}
                  </h3>
                  {(selectedNode.affiliation || selectedNode.subtitle) && (
                    <p className="text-xs text-stone-500 mt-0.5">
                      {selectedNode.affiliation || selectedNode.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-xs text-stone-700 leading-relaxed bg-[#faf9f6] p-3 rounded-xl border border-stone-200/70">
                  {selectedNode.summary}
                </p>

                {/* Liste des papiers de recherche */}
                <div className="space-y-2.5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#63003C]" />
                    Publications de référence
                  </div>

                  {selectedNode.papers?.map((paper, idx) => (
                    <a
                      key={idx}
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 rounded-xl border border-stone-200 hover:border-[#63003C] hover:bg-[#faf9f6] transition group"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#63003C]/10 text-[#63003C] flex items-center justify-center shrink-0 mt-0.5">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-stone-900 group-hover:text-[#63003C] leading-snug">
                            {paper.title}
                          </div>
                          <div className="text-[10px] text-stone-500 mt-0.5">
                            {paper.authors} · <strong>{paper.year}</strong>
                          </div>
                          <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                            {paper.summary}
                          </p>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#63003C] mt-2">
                            Consulter le papier <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Badges des pays pilotes ESGAP (si présents) */}
                {selectedNode.pilots && (
                  <div className="pt-3 border-t border-stone-100 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 text-emerald-700" />
                      Pays &amp; territoires pilotes ESGAP
                    </div>
                    <div className="space-y-1.5">
                      {selectedNode.pilots.map((pilot) => (
                        <a
                          key={pilot.country}
                          href={pilot.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-[#faf9f6] hover:bg-emerald-50/60 border border-stone-200/80 hover:border-emerald-700/40 transition"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                              <span>{pilot.country}</span>
                              <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-white border border-stone-200 text-stone-600">
                                {pilot.year}
                              </span>
                            </div>
                            <p className="text-[10.5px] text-stone-600 mt-0.5 leading-snug">
                              {pilot.note}
                            </p>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-[#63003C] shrink-0 mt-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}