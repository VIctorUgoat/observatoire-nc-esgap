// src/models/esgapEngine.js
// Moteur hiérarchique ESGAP : moyenne géométrique à chaque niveau + angles morts optionnels + SESP dynamique

export function geometricMean(values) {
    if (!values.length) return 0;
    const logSum = values.reduce((acc, v) => acc + Math.log(Math.max(v, 0.0001)), 0);
    return Math.exp(logSum / values.length);
  }
  
  // Palette officielle des quintiles WWF (Figure 2)
  export function getQuintilePillStyle(score) {
    if (score === null || score === undefined) {
      return {
        bg: '#e2e8f0',
        text: '#64748b',
        border: '#94a3b8',
        dashed: true,
        label: 'Non renseigné'
      };
    }
    if (score >= 80) {
      return { bg: '#f8be86', text: '#5c260a', border: '#e5a365', dashed: false, label: '80–100 %' };
    }
    if (score >= 60) {
      return { bg: '#f48653', text: '#4a1806', border: '#de6d3b', dashed: false, label: '60–80 %' };
    }
    if (score >= 40) {
      return { bg: '#ee5717', text: '#ffffff', border: '#cf430a', dashed: false, label: '40–60 %' };
    }
    if (score >= 20) {
      return { bg: '#df1b1b', text: '#ffffff', border: '#b91212', dashed: false, label: '20–40 %' };
    }
    return { bg: '#7f0606', text: '#ffffff', border: '#5c0303', dashed: false, label: '5–20 %' };
  }
  
  export function computeDynamicSesp(indicator, currentVal, minFloor) {
    // Cas d'un angle mort activé manuellement en simulation (pas de référence observée)
    if (indicator.status === 'missing') {
      if (currentVal >= 80) return { code: 'on_track', simulated: true };
      if (currentVal >= 50) return { code: 'insufficient', simulated: true };
      if (currentVal >= 25) return { code: 'none', simulated: true };
      return { code: 'away', simulated: true };
    }
  
    const baseline = indicator.isFloorSensitive ? minFloor : indicator.observed;
    const isModified = currentVal !== baseline;
  
    if (!isModified) {
      return { code: indicator.sesp, simulated: false };
    }
    if (currentVal >= 98) {
      return { code: 'on_track', simulated: true };
    }
    const gapRemaining = 100 - baseline;
    const delta = currentVal - baseline;
  
    if (delta < -1) return { code: 'away', simulated: true };
    if (Math.abs(delta) <= 1) return { code: 'none', simulated: true };
    const progressRatio = gapRemaining > 0 ? delta / gapRemaining : 1;
    return progressRatio >= 0.6
      ? { code: 'on_track', simulated: true }
      : { code: 'insufficient', simulated: true };
  }
  
  export function extractAllIndicators(tree) {
    const list = [];
    tree.forEach((fn) => {
      fn.principles.forEach((pr) => {
        pr.themes.forEach((th) => {
          th.indicators.forEach((ind) => {
            list.push({
              ...ind,
              fnId: fn.id,
              fnName: fn.name,
              prName: pr.name,
              thName: th.name
            });
          });
        });
      });
    });
    return list;
  }
  
  // Calcul complet en cascade : Indicateurs (+ angles morts cochés) -> Thèmes -> Principes -> Fonctions -> Index SES
  export function computeEsgapHierarchy(
    tree,
    valuesMap,
    { minFloor = 5, includeHealth = true, enabledMissing = {} } = {}
  ) {
    let enabledMissingCount = 0;
  
    const functions = tree.map((fn) => {
      const principles = fn.principles.map((pr) => {
        const themes = pr.themes.map((th) => {
          const indicators = th.indicators.map((ind) => {
            if (ind.status === 'missing') {
              const isActive = Boolean(enabledMissing[ind.id]);
              if (!isActive) {
                return {
                  ...ind,
                  currentVal: null,
                  isEnabledMissing: false,
                  dynamicSesp: { code: 'missing', simulated: false }
                };
              }
              enabledMissingCount += 1;
              const rawVal = valuesMap[ind.id] !== undefined ? valuesMap[ind.id] : 50;
              const currentVal = Math.max(minFloor, Math.min(100, rawVal));
              return {
                ...ind,
                currentVal,
                isEnabledMissing: true,
                dynamicSesp: computeDynamicSesp(ind, currentVal, minFloor)
              };
            }
  
            const rawVal = valuesMap[ind.id] !== undefined ? valuesMap[ind.id] : ind.observed;
            const currentVal = Math.max(minFloor, Math.min(100, rawVal));
            return {
              ...ind,
              currentVal,
              isEnabledMissing: false,
              dynamicSesp: computeDynamicSesp(ind, currentVal, minFloor)
            };
          });
  
          const activeVals = indicators
            .filter((i) => i.currentVal !== null)
            .map((i) => i.currentVal);
          const themeRaw = geometricMean(activeVals);
  
          return { ...th, rawScore: themeRaw, score: Math.round(themeRaw), indicators };
        });
  
        const prRaw = geometricMean(themes.map((t) => t.rawScore));
        return { ...pr, rawScore: prRaw, score: Math.round(prRaw), themes };
      });
  
      const fnRaw = geometricMean(principles.map((p) => p.rawScore));
      return { ...fn, rawScore: fnRaw, score: Math.round(fnRaw), principles };
    });
  
    const activeFunctions = includeHealth ? functions : functions.filter((f) => f.id !== 'health');
    const globalRaw = geometricMean(activeFunctions.map((f) => f.rawScore));
  
    return {
      globalScore: Math.round(globalRaw),
      functions,
      activeFunctionCount: activeFunctions.length,
      enabledMissingCount
    };
  }