import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Search, 
  Compass, 
  Info, 
  X, 
  School, 
  Building2, 
  Layers, 
  Map as MapIcon, 
  Phone, 
  User, 
  Calendar, 
  Award, 
  Users,
  Moon,
  Sun,
  Globe
} from 'lucide-react';
import { HouseOfWorship, ReligiousSchool, Religion } from '../types';
import { RELIGION_COLORS } from '../data';
import L from 'leaflet';

interface MapTabProps {
  worships: HouseOfWorship[];
  schools: ReligiousSchool[];
}

export default function MapTab({ worships, schools }: MapTabProps) {
  const [selectedLayer, setSelectedLayer] = useState<'all' | 'worship' | 'school'>('all');
  const [selectedReligion, setSelectedReligion] = useState<Religion | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapTheme, setMapTheme] = useState<'light' | 'dark' | 'satellite'>('light');

  const [selectedItem, setSelectedItem] = useState<{
    id: string;
    name: string;
    category: 'worship' | 'school';
    type: string;
    religion: Religion;
    address: string;
    leaderOrPrincipal: string;
    contact: string;
    metricLabel: string;
    metricValue: string | number;
    coordinates: { x: number; y: number; lat?: number; lng?: number };
    image: string;
    description?: string;
  } | null>(null);

  // References for Leaflet map instancing
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.FeatureGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // Approximation helper to translate standard coordinates (x, y) % positions into latitude and longitude if not defined
  const getGeoCoords = (coords: { x: number; y: number; lat?: number; lng?: number }) => {
    if (coords.lat !== undefined && coords.lng !== undefined) {
      return { lat: coords.lat, lng: coords.lng };
    }
    // Interpolation formulas for Indonesia's bounds based on percentages
    const lng = 95.0 + coords.x * 0.46;
    // Lower percentages of y are further north, higher are further south
    const lat = 6.0 - coords.y * 0.17;
    return { lat, lng };
  };

  // Flatten both datasets into items formatted for the map layout
  const mapItems = useMemo(() => {
    const list: any[] = [];
    
    if (selectedLayer === 'all' || selectedLayer === 'worship') {
      worships.forEach(w => {
        list.push({
          id: w.id,
          name: w.name,
          category: 'worship',
          type: w.type,
          religion: w.religion,
          address: w.address,
          leaderOrPrincipal: w.leader,
          contact: w.contact,
          metricLabel: 'Kapasitas Umat',
          metricValue: w.capacity.toLocaleString('id-ID') + ' Jamaah',
          coordinates: w.coordinates,
          image: w.image,
          description: w.description
        });
      });
    }

    if (selectedLayer === 'all' || selectedLayer === 'school') {
      schools.forEach(s => {
        list.push({
          id: s.id,
          name: s.name,
          category: 'school',
          type: s.type,
          religion: s.religion,
          address: s.address,
          leaderOrPrincipal: s.principal,
          contact: s.contact,
          metricLabel: 'Akreditasi / Murid',
          metricValue: `Akreditasi ${s.accreditation} (${s.studentsCount} Siswa)`,
          coordinates: s.coordinates,
          image: s.image,
          description: `Sekolah keagamaan jenjang ${s.type} dengan afiliasi keislaman / keagamaan ${s.religion}. Dipimpin oleh seorang pimpinan berdedikasi tinggi, ${s.principal}, berkomitmen menyelenggarakan kurikulum berkarakter toleransi dan kebangsaan.`
        });
      });
    }

    return list;
  }, [worships, schools, selectedLayer]);

  // Filtering based on search and selected religion criteria
  const filteredItems = useMemo(() => {
    return mapItems.filter(item => {
      const matchesReligion = selectedReligion === 'Semua' || item.religion === selectedReligion;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.type.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesReligion && matchesSearch;
    });
  }, [mapItems, selectedReligion, searchQuery]);

  // Leaflet initialization and cleanup
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map focused on Kabupaten Kepulauan Sangihe
    const map = L.map(mapContainerRef.current, {
      center: [3.6120, 125.4908],
      zoom: 11,
      zoomControl: false, // Customized position
      scrollWheelZoom: true,
      maxZoom: 18,
      minZoom: 4
    });

    // Custom high-end zoom control placement
    L.control.zoom({ position: 'topright' }).addTo(map);

    mapRef.current = map;

    // Feature group to collect active markers
    const markersGroup = L.featureGroup().addTo(map);
    markersGroupRef.current = markersGroup;

    // Let map container trigger resize changes gracefully
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update map tile theme on light/dark state
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileUrl = mapTheme === 'light' 
      ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
      : mapTheme === 'dark'
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

    const attribution = mapTheme === 'light'
      ? '&copy; <a href="https://carto.com/">CARTO</a> Positron'
      : mapTheme === 'dark'
      ? '&copy; <a href="https://carto.com/">CARTO</a> Dark Matter'
      : 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community';

    tileLayerRef.current = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 20
    }).addTo(map);
  }, [mapTheme]);

  // Synchronize Leaflet Markers when filtered data or selected item changes
  useEffect(() => {
    const map = mapRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !markersGroup) return;

    // Clear active layers
    markersGroup.clearLayers();

    // Custom DivIcon renderer using beautiful SVG nodes styled with Tailwind
    const createGeoIcon = (religion: Religion, category: 'worship' | 'school', isSelected: boolean) => {
      const color = RELIGION_COLORS[religion] || '#10B981';
      const size = isSelected ? 44 : 32;
      
      const iconSvg = category === 'school' 
        ? `<svg class="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>`
        : `<svg class="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>`;

      const html = `
        <div class="relative flex items-center justify-center transition-all duration-300" style="width: ${size}px; height: ${size}px;">
          ${isSelected ? `
            <div class="absolute inset-0 rounded-full animate-ping opacity-35" style="background-color: ${color};"></div>
            <div class="absolute -inset-1 rounded-full opacity-25 border-2 animate-pulse" style="border-color: ${color}; bg-color: ${color}"></div>
          ` : ''}
          <div class="flex items-center justify-center rounded-xl text-white shadow-lg transition-transform duration-300 border-2 border-white ${isSelected ? 'scale-110 rotate-3 font-bold' : 'hover:scale-110'}"
               style="background: ${color}; width: ${size - 4}px; height: ${size - 4}px; box-shadow: 0 4px 10px rgba(0,0,0,0.25);">
            ${iconSvg}
          </div>
          <div class="absolute bottom-[-3px] w-1.5 h-1.5 rotate-45 border-r border-b border-white" style="background-color: ${color};"></div>
        </div>
      `;

      return L.divIcon({
        html,
        className: 'custom-premium-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size + 1]
      });
    };

    // Render markers on map
    filteredItems.forEach(item => {
      const { lat, lng } = getGeoCoords(item.coordinates);
      const isSelected = selectedItem?.id === item.id;
      
      const marker = L.marker([lat, lng], {
        icon: createGeoIcon(item.religion, item.category, isSelected),
        title: item.name
      });

      // Bind dynamic click trigger
      marker.on('click', () => {
        setSelectedItem(item);
        map.setView([lat, lng], 13, { animate: true });
      });

      markersGroup.addLayer(marker);
    });

    // Auto-fit bounds when dataset adapts (only if no item is manually selected)
    if (filteredItems.length > 0 && !selectedItem) {
      try {
        const bounds = markersGroup.getBounds();
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [60, 60], maxZoom: 12 });
        }
      } catch (err) {
        // Safe fallback
      }
    }
  }, [filteredItems, selectedItem, mapTheme]);

  // Fit view dynamically when user clicks list item in sidebar
  const handleItemClick = (item: typeof selectedItem) => {
    setSelectedItem(item);
    if (!item) return;

    const { lat, lng } = getGeoCoords(item.coordinates);
    if (mapRef.current) {
      mapRef.current.setView([lat, lng], 14, { animate: true });
    }
  };

  return (
    <div id="map-tab" className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl font-sans animate-in fade-in duration-300">
      
      {/* 1. Header & Quick Controls Panel */}
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/50">
        <div>
          <span className="text-3xs uppercase tracking-widest font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100">
            Sistem Pemetaan Wilayah (GIS)
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-medium text-slate-900 mt-2 flex items-center gap-2">
            <Compass className="w-6 h-6 text-sky-700" />
            Atlas Interaktif Kerukunan Nasional
          </h2>
          <p className="text-slate-500 text-xs mt-1">
            Visualisasi database spasial kementerian agama memetakan legalitas, pimpinan, dan akreditasi sarana keagamaan se-Indonesia.
          </p>
        </div>
        
        {/* Visual Premium Layer Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Layer toggle buttons */}
          <div className="flex bg-slate-200/60 p-1 rounded-xl border border-slate-200">
            <button
              id="layer-all"
              onClick={() => setSelectedLayer('all')}
              className={`px-3.5 py-1.5 text-3xs sm:text-2xs font-semibold rounded-lg transition-all cursor-pointer ${
                selectedLayer === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Semua Sarana
            </button>
            <button
              id="layer-worship"
              onClick={() => setSelectedLayer('worship')}
              className={`px-3.5 py-1.5 text-3xs sm:text-2xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedLayer === 'worship'
                  ? 'bg-white text-sky-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-sky-600" />
              Ibadah
            </button>
            <button
              id="layer-school"
              onClick={() => setSelectedLayer('school')}
              className={`px-3.5 py-1.5 text-3xs sm:text-2xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedLayer === 'school'
                  ? 'bg-white text-blue-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <School className="w-3.5 h-3.5 text-blue-600" />
              Pendidikan
            </button>
          </div>

          {/* Theme switcher */}
          <div className="flex bg-slate-200/60 p-1 rounded-xl border border-slate-200 gap-0.5">
            <button
              type="button"
              onClick={() => setMapTheme('light')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${mapTheme === 'light' ? 'bg-white text-amber-500 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              title="Gaya Terang Klasik"
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMapTheme('dark')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${mapTheme === 'dark' ? 'bg-slate-900 text-purple-400 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              title="Gaya Gelap Eksklusif"
            >
              <Moon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMapTheme('satellite')}
              className={`p-1.5 px-2 rounded-lg cursor-pointer transition-colors flex items-center gap-1 ${mapTheme === 'satellite' ? 'bg-sky-700 text-white shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'}`}
              title="Gaya Citra Satelit Bumi"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono uppercase tracking-tight">Satelit</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main GIS Playground Wrapper */}
      <div className="flex flex-col lg:grid lg:grid-cols-4 lg:h-[650px] relative">
        
        {/* FILTER & DISCOVERY SIDEBAR (Left panel) */}
        <div className="w-full lg:col-span-1 bg-white border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-col p-5 z-10 shrink-0">
          
          {/* Elegant Search Input */}
          <div className="mb-5">
            <label className="text-4xs font-bold text-slate-400 uppercase tracking-widest font-mono block mb-2">
              Pencarian Teks
            </label>
            <div className="relative">
              <input
                id="map-search"
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Cari masjid, pasraman, katedral..."
                className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-700/20 focus:border-sky-700 transition-all duration-300 font-medium text-slate-800 placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-3 p-0.5 rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Saring Keagamaan Grid (Horizontal scrollable on mobile/tablet, vertical list on desktop) */}
          <div className="mb-6">
            <label className="text-4xs font-bold text-slate-400 uppercase tracking-widest font-mono block mb-2.5">
              Afiliasi Agama
            </label>
            <div className="flex lg:grid lg:grid-cols-1 gap-2 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none snap-x -mx-5 px-5 lg:mx-0 lg:px-0">
              {(['Semua', 'Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu'] as const).map(rel => {
                const color = rel !== 'Semua' ? RELIGION_COLORS[rel] : '#64748b';
                const isSelected = selectedReligion === rel;
                
                return (
                  <button
                    key={rel}
                    onClick={() => setSelectedReligion(rel)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer snap-align-start shrink-0 min-w-[110px] lg:min-w-0 lg:w-full select-none ${
                      isSelected 
                        ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10' 
                        : 'text-slate-600 hover:bg-slate-50 bg-slate-50/50 lg:bg-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span 
                        className="w-2.5 h-2.5 rounded-full border border-white shrink-0" 
                        style={{ backgroundColor: color }}
                      />
                      {rel}
                    </span>
                    {isSelected && <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-ping" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results scrolling shelf (Responsive height-constrained on mobile, full flex height on desktop) */}
          <div className="flex-1 flex flex-col min-h-0 border-t border-slate-100 pt-4">
            <div className="text-4xs font-bold text-slate-400 mb-3 uppercase tracking-widest font-mono flex items-center justify-between">
              <span>Hasil Pemetaan</span>
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md text-4xs font-bold">{filteredItems.length} Titik</span>
            </div>
            
            <div className="max-h-[180px] sm:max-h-[240px] lg:max-h-none flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
              {filteredItems.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <MapPin className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-400 text-xs font-medium">Tidak ada lokasi sesuai filter</p>
                </div>
              ) : (
                filteredItems.map(item => {
                  const isSelected = selectedItem?.id === item.id;
                  const col = RELIGION_COLORS[item.religion] || '#059669';
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1 text-xs cursor-pointer ${
                        isSelected 
                          ? 'border-sky-700 bg-sky-50/30 ring-1 ring-sky-700/10 shadow-xs' 
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <span className="font-bold text-slate-800 leading-snug tracking-tight text-xs sm:text-xs">
                          {item.name}
                        </span>
                        <span 
                          className="w-2 h-2 rounded-full shrink-0 mt-1 border border-white" 
                          style={{ backgroundColor: col }}
                          title={item.religion}
                        />
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-4xs font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                        <span>{item.type}</span>
                        <span>•</span>
                        <span style={{ color: col }}>{item.religion}</span>
                      </div>
                      
                      <span className="text-3xs text-slate-450 line-clamp-1 mt-0.5">
                        {item.address}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* INTERACTIVE FULL DYNAMIC LEAFLET CONTAINER (Center/Right area - Explicit heights for responsive layout) */}
        <div className="w-full lg:col-span-3 h-[420px] sm:h-[500px] lg:h-full relative z-0 bg-slate-100 flex flex-col justify-end border-t lg:border-t-0 border-slate-100">
          
          {/* Leaflet instance element */}
          <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-0" />

          {/* Glowing premium dashboard overlay tags (Floating controls) */}
          <div className="absolute top-3 left-3 z-10 bg-slate-900/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-slate-700/50 text-white font-mono text-[9px] sm:text-3xs flex flex-col gap-1 shadow-2xl pointer-events-none max-w-[200px] sm:max-w-xs">
            <span className="text-sky-300 font-bold flex items-center gap-1.5 uppercase tracking-widest text-[8px] sm:text-[9px]">
              <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse inline-block" />
              Sistem Koordinasi Real-Time
            </span>
            <div className="flex flex-col gap-0.5 text-slate-350">
              <span className="text-[9px] sm:text-[10px]">PROYEKSI: WGS 84 • EPSG:3857</span>
              <span className="text-[9px] sm:text-[10px]">TITIK DATA AKTIF: {filteredItems.length} INS / WSP</span>
              <span className="text-[9px] sm:text-[10px] text-sky-300">STATUS: GPS SENSOR TERKONEKSI</span>
            </div>
          </div>

          <div className="absolute top-3 right-14 z-10 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-xl border border-slate-100 max-w-xs text-slate-700 pointer-events-none text-3xs flex items-start gap-2 max-sm:hidden">
            <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5 font-display text-[10px]">Navigasi Navis</span>
              <span className="text-slate-500 leading-relaxed text-[10px]">Klik ikon pin pada peta untuk menerbangkan bidikan kamera kementerian dan meninjau berkas legalitas.</span>
            </div>
          </div>

          {/* DYNAMIC PANE LANDMARK INSPECTOR (Aesthetic slide-out overlay card) */}
          {selectedItem && (
            <div id="inspector-overlay" className="absolute bottom-4 right-4 left-4 md:left-auto md:w-[350px] bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-150 p-5 shrink-0 transition-all z-20 text-slate-850 animate-in fade-in slide-in-from-bottom-4 duration-300">
              
              {/* Header inside popup */}
              <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-widest">
                    📄 Berkas Resmi Terdaftar
                  </span>
                  <h4 className="text-base font-bold text-slate-900 leading-snug font-display mt-0.5">
                    {selectedItem.name}
                  </h4>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                  title="Tutup Detil"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Visual image box */}
              {selectedItem.image && (
                <div className="w-full h-36 rounded-xl overflow-hidden mb-4 bg-slate-100 relative shadow-inner">
                  <img 
                    referrerPolicy="no-referrer"
                    src={selectedItem.image} 
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  <span 
                    className="absolute top-2.5 right-2.5 px-2.5 py-1 text-4xs font-mono font-bold text-white rounded-lg shadow-sm"
                    style={{ backgroundColor: RELIGION_COLORS[selectedItem.religion] }}
                  >
                    {selectedItem.religion}
                  </span>
                  
                  <span className="absolute bottom-2 left-2.5 text-4xs font-mono font-bold text-slate-200">
                    ID: {selectedItem.id.toUpperCase()}
                  </span>
                </div>
              )}

              {/* Stats metric tag */}
              <div className="bg-slate-50 border border-slate-150 p-3 rounded-xl flex items-center justify-between mb-4 shadow-sm">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider">
                    {selectedItem.metricLabel}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {selectedItem.metricValue}
                  </span>
                </div>
                {selectedItem.category === 'school' ? (
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                )}
              </div>

              {/* Attributes list */}
              <div className="space-y-2.5 text-3xs font-medium text-slate-600 leading-relaxed">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <div className="text-slate-700 leading-normal">
                    <b className="text-slate-900 block text-[10px]">Alamat Lengkap</b>
                    {selectedItem.address}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="text-slate-700 flex gap-1 items-center">
                    <span className="text-slate-400 font-bold">{selectedItem.category === 'school' ? 'Kepala:' : 'Pimpinan:'}</span>
                    <b className="text-slate-900">{selectedItem.leaderOrPrincipal}</b>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="text-slate-700 flex gap-1 items-center">
                    <span className="text-slate-400 font-bold">Kontak Layanan:</span>
                    <a href={`tel:${selectedItem.contact}`} className="text-sky-700 hover:underline">{selectedItem.contact}</a>
                  </div>
                </div>

                {selectedItem.description && (
                  <div className="border-t border-slate-100 pt-3 mt-2">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider mb-1">Pernyataan Komitmen</span>
                    <p className="text-slate-500 italic leading-relaxed text-[10px]">
                      "{selectedItem.description}"
                    </p>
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
