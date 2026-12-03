// src/components/Map3DSatellite.jsx
import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  Factory, Leaf, Building2, Layers, Wifi, WifiOff,
  RotateCcw, Compass, AlertTriangle, X, Map as MapIcon, Waves
} from 'lucide-react';
import {
  OFFLINE_LAND_POLYGONS,
  ZEE_ZONE,
  ZONES_CIV,
  ZONES_PROVINCES,
  MAP_SITES
} from '../data/geoZonesNC';

const INITIAL_VIEW = {
  center: [165.75, -21.35],
  zoom: 7.2,
  pitch: 48,
  bearing: -16
};

const CATEGORY_META = {
  nickel: { label: 'Usines Nickel', color: '#ef4444', bg: 'bg-red-600', icon: Factory },
  ecology: { label: 'Enjeux ESGAP', color: '#10b981', bg: 'bg-emerald-600', icon: Leaf },
  socio: { label: 'Pôles Socio-Éco', color: '#3b82f6', bg: 'bg-blue-600', icon: Building2 }
};

function pointInRing(lng, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) && (lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInPolygons(lng, lat, polygons) {
  return polygons.some((ring) => pointInRing(lng, lat, ring));
}

function polygonsToSvgPath(map, polygons) {
  return polygons
    .map(
      (ring) =>
        ring
          .map(([lng, lat], i) => {
            const p = map.project([lng, lat]);
            return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(' ') + ' Z'
    )
    .join(' ');
}

function buildBasemapStyle(basemap) {
  if (basemap === 'offline') {
    return {
      version: 8,
      sources: {},
      layers: [{ id: 'bg-ocean', type: 'background', paint: { 'background-color': '#0c4a6e' } }]
    };
  }

  const tiles =
    basemap === 'osm'
      ? ['https://tile.openstreetmap.org/{z}/{x}/{y}.png']
      : ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'];

  return {
    version: 8,
    sources: {
      'base-raster': {
        type: 'raster',
        tiles,
        tileSize: 256,
        attribution: basemap === 'osm' ? '© OpenStreetMap' : 'Imagerie © Esri'
      }
    },
    layers: [
      { id: 'bg-ocean', type: 'background', paint: { 'background-color': '#082f49' } },
      { id: 'base-layer', type: 'raster', source: 'base-raster' }
    ]
  };
}

export default function Map3DSatellite({ isVisible }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const pathRefs = useRef({});
  const tokenMarkersRef = useRef([]);
  const bannerMarkersRef = useRef([]);

  const [basemap, setBasemap] = useState(navigator.onLine ? 'satellite' : 'offline');
  const [zoneMode, setZoneMode] = useState('civ');
  const [showZones, setShowZones] = useState(true);
  const [showZee, setShowZee] = useState(true);
  const [fillOpacity, setFillOpacity] = useState(0.16);
  const [activeCats, setActiveCats] = useState({ nickel: true, ecology: true, socio: true });
  const [hoveredId, setHoveredId] = useState(null);
  const [selected, setSelected] = useState(null);

  const activeZones = zoneMode === 'civ' ? ZONES_CIV : ZONES_PROVINCES;
  const activeSites = MAP_SITES.filter((s) => activeCats[s.category]);

  const stateRef = useRef({ activeZones, activeSites, showZones, showZee, basemap });
  stateRef.current = { activeZones, activeSites, showZones, showZee, basemap };

  const syncSvgPolygons = () => {
    const map = mapRef.current;
    if (!map) return;
    const { activeZones: az, activeSites: as, showZones: sz, showZee: szee, basemap: bm } = stateRef.current;

    if (bm === 'offline') {
      OFFLINE_LAND_POLYGONS.forEach((island, idx) => {
        const el = pathRefs.current[`offline-${idx}`];
        if (el) el.setAttribute('d', polygonsToSvgPath(map, [island.coords]));
      });
    }

    if (szee) {
      const el = pathRefs.current['zee'];
      if (el) el.setAttribute('d', polygonsToSvgPath(map, ZEE_ZONE.polygons));
    }

    if (sz) {
      az.forEach((z) => {
        const el = pathRefs.current[`zone-${z.id}`];
        if (el) el.setAttribute('d', polygonsToSvgPath(map, z.polygons));
      });
    }

    as.forEach((s) => {
      const el = pathRefs.current[`site-${s.id}`];
      if (el) el.setAttribute('d', polygonsToSvgPath(map, s.polygons));
    });
  };

  useEffect(() => {
    if (isVisible && mapRef.current) {
      setTimeout(() => {
        mapRef.current?.resize();
        syncSvgPolygons();
      }, 60);
    }
  }, [isVisible]);

  // 1. Initialisation MapLibre
  useEffect(() => {
    if (!containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: buildBasemapStyle(basemap),
      ...INITIAL_VIEW,
      maxPitch: 75,
      antialias: true
    });

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');

    map.on('move', syncSvgPolygons);
    map.on('resize', syncSvgPolygons);
    map.on('load', syncSvgPolygons);

    map.on('mousemove', (e) => {
      const { lng, lat } = e.lngLat;
      const { activeSites: as, activeZones: az, showZones: sz, showZee: szee } = stateRef.current;

      const hitSite = as.find((s) => pointInPolygons(lng, lat, s.polygons));
      if (hitSite) {
        setHoveredId(`site-${hitSite.id}`);
        map.getCanvas().style.cursor = 'pointer';
        return;
      }
      if (sz) {
        const hitZone = az.find((z) => pointInPolygons(lng, lat, z.polygons));
        if (hitZone) {
          setHoveredId(`zone-${hitZone.id}`);
          map.getCanvas().style.cursor = 'pointer';
          return;
        }
      }
      if (szee && pointInPolygons(lng, lat, ZEE_ZONE.polygons)) {
        setHoveredId('zee');
        map.getCanvas().style.cursor = 'pointer';
        return;
      }
      setHoveredId(null);
      map.getCanvas().style.cursor = '';
    });

    map.on('click', (e) => {
      const { lng, lat } = e.lngLat;
      const { activeSites: as, activeZones: az, showZones: sz, showZee: szee } = stateRef.current;

      const hitSite = as.find((s) => pointInPolygons(lng, lat, s.polygons));
      if (hitSite) {
        setSelected({ type: 'site', data: hitSite });
        map.flyTo({ center: hitSite.coords, zoom: 10.8, pitch: 56, duration: 1000 });
        return;
      }
      if (sz) {
        const hitZone = az.find((z) => pointInPolygons(lng, lat, z.polygons));
        if (hitZone) {
          setSelected({ type: 'zone', data: hitZone });
          map.flyTo({ center: hitZone.center, zoom: hitZone.zoom, pitch: 52, duration: 1000 });
          return;
        }
      }
      if (szee && pointInPolygons(lng, lat, ZEE_ZONE.polygons)) {
        setSelected({ type: 'zone', data: ZEE_ZONE });
      }
    });

    mapRef.current = map;
    setTimeout(syncSvgPolygons, 100);

    return () => {
      tokenMarkersRef.current.forEach((m) => m.remove());
      bannerMarkersRef.current.forEach((m) => m.remove());
      tokenMarkersRef.current = [];
      bannerMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, [basemap]);

  useEffect(() => {
    syncSvgPolygons();
  }, [zoneMode, showZones, showZee, activeCats, basemap]);

  // 2. Bannières horizontales de zones (au-dessus des polygones : zIndex 6)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    bannerMarkersRef.current.forEach((m) => m.remove());
    bannerMarkersRef.current = [];

    const banners = [...(showZones ? activeZones : []), ...(showZee ? [ZEE_ZONE] : [])];
    banners.forEach((z) => {
      const el = document.createElement('div');
      el.className = 'cursor-pointer select-none transition-transform hover:scale-105';
      el.style.zIndex = '6';
      el.innerHTML = `
        <div style="border-color:${z.color}; background:rgba(15,23,42,0.88)"
             class="flex items-center gap-1.5 pl-1.5 pr-2 py-0.5 rounded-full border-2 shadow-[0_3px_12px_rgba(0,0,0,0.7)] backdrop-blur-sm">
          <span style="background:${z.color}" class="w-2.5 h-2.5 rounded-full border border-white/80 shrink-0"></span>
          <span class="text-[10px] font-bold tracking-wider text-white uppercase whitespace-nowrap">${z.bannerTitle}</span>
          <span style="background:${z.color}33; color:${z.glow}; border-color:${z.color}"
                class="text-[9px] font-bold px-1.5 rounded-full border whitespace-nowrap">${z.badge}</span>
        </div>
      `;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelected({ type: 'zone', data: z });
        map.flyTo({ center: z.center, zoom: z.zoom, pitch: 52, duration: 1000 });
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(z.center)
        .addTo(map);
      bannerMarkersRef.current.push(marker);
    });
  }, [zoneMode, showZones, showZee, basemap]);

  // 3. Médaillons circulaires de sites (au-dessus des bannières et polygones : zIndex 8)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    tokenMarkersRef.current.forEach((m) => m.remove());
    tokenMarkersRef.current = [];

    activeSites.forEach((site) => {
      const el = document.createElement('div');
      el.className = 'group relative cursor-pointer select-none';
      el.style.zIndex = '8';
      el.innerHTML = `
        <div class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-950/95 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md border border-slate-500 whitespace-nowrap shadow-lg">
          ${site.shortLabel}
        </div>
        <div style="border-color:${site.color}; background:radial-gradient(circle at 30% 30%, #334155, #0f172a)"
             class="w-7 h-7 rounded-full border-2 shadow-[0_3px_10px_rgba(0,0,0,0.8)] flex items-center justify-center text-sm transition-transform group-hover:scale-125 ring-2 ring-white/50">
          ${site.symbol}
        </div>
      `;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelected({ type: 'site', data: site });
        map.flyTo({ center: site.coords, zoom: 10.8, pitch: 56, duration: 1000 });
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(site.coords)
        .addTo(map);
      tokenMarkersRef.current.push(marker);
    });
  }, [activeCats, basemap]);

  const resetCamera = () => {
    setSelected(null);
    mapRef.current?.flyTo({ ...INITIAL_VIEW, duration: 1000 });
  };

  const toggleCat = (cat) => setActiveCats((prev) => ({ ...prev, [cat]: !prev[cat] }));

  return (
    <div className="relative w-full h-[78vh] min-h-[560px] rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-slate-900">
      {/* Fond de carte MapLibre */}
      <div ref={containerRef} className="w-full h-full" />

      {/* Calque vectoriel 3D projeté (z-[2], sous les bannières z-6 et symboles z-8) */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full z-[2]">
        {basemap === 'offline' &&
          OFFLINE_LAND_POLYGONS.map((island, idx) => (
            <path
              key={island.name}
              ref={(el) => { pathRefs.current[`offline-${idx}`] = el; }}
              fill="#1e5631"
              fillOpacity={0.92}
              stroke="#7dd3fc"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          ))}

        {showZee && (
          <path
            ref={(el) => { pathRefs.current['zee'] = el; }}
            fill={ZEE_ZONE.color}
            fillOpacity={hoveredId === 'zee' ? 0.14 : 0.05}
            stroke={ZEE_ZONE.color}
            strokeWidth={3}
            strokeDasharray="10 6"
            strokeLinejoin="round"
          />
        )}

        {showZones &&
          activeZones.map((z) => {
            const isHover = hoveredId === `zone-${z.id}`;
            return (
              <path
                key={z.id}
                ref={(el) => { pathRefs.current[`zone-${z.id}`] = el; }}
                fill={z.color}
                fillOpacity={isHover ? Math.min(fillOpacity + 0.20, 0.65) : fillOpacity}
                stroke={z.color}
                strokeWidth={isHover ? 3.5 : 2.2}
                strokeLinejoin="round"
              />
            );
          })}

        {activeSites.map((s) => {
          const isHover = hoveredId === `site-${s.id}`;
          return (
            <path
              key={s.id}
              ref={(el) => { pathRefs.current[`site-${s.id}`] = el; }}
              fill={s.color}
              fillOpacity={isHover ? Math.min(fillOpacity + 0.30, 0.75) : Math.min(fillOpacity + 0.10, 0.6)}
              stroke="#ffffff"
              strokeWidth={isHover ? 3.2 : 2.0}
              strokeLinejoin="round"
            />
          );
        })}
      </svg>

      {/* Panneau de calques ArcGIS (haut gauche) */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 max-w-xl">
        <div className="bg-slate-900/90 backdrop-blur-md text-white p-2 rounded-xl border border-slate-700 shadow-xl flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => { setShowZones(true); setZoneMode('civ'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              showZones && zoneMode === 'civ' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 5 Territoires (Civ)
          </button>
          <button
            onClick={() => { setShowZones(true); setZoneMode('provinces'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              showZones && zoneMode === 'provinces' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" /> 3 Provinces
          </button>
          <button
            onClick={() => setShowZones((v) => !v)}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
          >
            {showZones ? 'Masquer territoires' : 'Afficher territoires'}
          </button>
          <button
            onClick={() => setShowZee((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer border transition ${
              showZee ? 'bg-sky-600/80 text-white border-sky-300' : 'bg-slate-800 text-slate-400 border-slate-700 line-through'
            }`}
          >
            <Waves className="w-3.5 h-3.5" /> ZEE (Pointillés)
          </button>
        </div>

        <div className="bg-slate-900/90 backdrop-blur-md text-white p-2 rounded-xl border border-slate-700 shadow-xl flex flex-wrap items-center gap-1.5">
          {Object.entries(CATEGORY_META).map(([key, { label, bg, icon: Icon }]) => (
            <button
              key={key}
              onClick={() => toggleCat(key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer transition border ${
                activeCats[key]
                  ? `${bg} text-white border-white/40`
                  : 'bg-slate-800/70 text-slate-400 border-slate-700 line-through'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}

          <label className="flex items-center gap-2 px-2 py-1 text-[11px] text-slate-300 border-l border-slate-700 ml-1">
            <span>Opacité {Math.round(fillOpacity * 100)}%</span>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.02"
              value={fillOpacity}
              onChange={(e) => setFillOpacity(parseFloat(e.target.value))}
              className="w-20 accent-amber-400 cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Contrôles haut-droit */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5">
        <div className="bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700 shadow-xl flex items-center gap-1">
          {[
            { id: 'satellite', label: 'Satellite', icon: Wifi },
            { id: 'osm', label: 'Plan OSM', icon: MapIcon },
            { id: 'offline', label: 'Hors-ligne', icon: WifiOff }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setBasemap(id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition ${
                basemap === id
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        <button
          onClick={resetCamera}
          className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900/90 text-white border border-slate-700 hover:bg-slate-800 flex items-center gap-1.5 shadow-xl cursor-pointer backdrop-blur-md"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Vue NC
        </button>
      </div>

      {/* Astuce navigation */}
      <div className="absolute bottom-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md text-slate-300 text-[11px] px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-2">
        <Compass className="w-3.5 h-3.5 text-amber-400" />
        <span>Clic droit + glisser : pivoter en 3D · Cliquez sur un polygone ou un jeton</span>
      </div>

      {/* Fiche contextuelle latérale */}
      {selected && (
        <div className="absolute bottom-14 right-4 z-20 w-80 max-w-[90vw] bg-slate-900/95 backdrop-blur-md text-white rounded-2xl border border-slate-700 shadow-2xl p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400">
                {selected.type === 'zone' ? 'Territoire & Indicateurs' : selected.data.tag}
              </span>
              <h3 className="text-base font-bold leading-tight mt-0.5">{selected.data.name}</h3>
              {selected.data.subtitle && (
                <p className="text-xs text-slate-400 mt-0.5">{selected.data.subtitle}</p>
              )}
            </div>
            <button
              onClick={() => setSelected(null)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {selected.type === 'zone' ? (
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-800/80 p-2 rounded-lg">
                  <div className="text-slate-400 text-[10px]">Population</div>
                  <div className="font-semibold mt-0.5">{selected.data.popShare}</div>
                </div>
                <div className="bg-slate-800/80 p-2 rounded-lg">
                  <div className="text-slate-400 text-[10px]">Couverture ESGAP</div>
                  <div className="font-semibold mt-0.5">{selected.data.esgapCoverage}</div>
                </div>
              </div>

              <div className="bg-amber-500/15 border border-amber-500/40 p-2.5 rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-amber-200 leading-snug">{selected.data.alert}</span>
              </div>

              <div className="space-y-1.5 pt-1">
                {selected.data.yields?.map((y, idx) => (
                  <div key={idx} className="bg-slate-800/60 px-2.5 py-1.5 rounded-lg">
                    <span className="text-slate-400">{y.label} : </span>
                    <span className="text-slate-100 font-medium">{y.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-2.5 text-xs">
              <p className="text-slate-300 leading-relaxed">{selected.data.description}</p>
              <div className="space-y-1.5">
                {selected.data.metrics.map((m, idx) => (
                  <div key={idx} className="bg-slate-800/80 px-2.5 py-1.5 rounded-lg flex justify-between gap-2">
                    <span className="text-slate-400">{m.label}</span>
                    <span className="font-semibold text-emerald-300 text-right">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}