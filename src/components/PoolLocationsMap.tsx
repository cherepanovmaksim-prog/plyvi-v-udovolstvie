import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PoolLocation } from '../types';
import L from 'leaflet';
import {
  MapPin,
  ExternalLink,
  Thermometer,
  Waves,
  Car,
  Sparkles,
  Phone,
  Plus,
  Trash2,
  Check,
  X,
  Compass,
} from 'lucide-react';

export const PoolLocationsMap: React.FC = () => {
  const {
    t,
    pools,
    addPool,
    deletePool,
    currentRole,
    selectedPoolId,
    setSelectedPoolId,
  } = useApp();

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});

  const [activePool, setActivePool] = useState<PoolLocation>(pools[0]);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // New pool form state
  const [newPoolName, setNewPoolName] = useState('');
  const [newPoolAddress, setNewPoolAddress] = useState('');
  const [newPoolCity, setNewPoolCity] = useState('');
  const [newPoolLat, setNewPoolLat] = useState<number>(55.7558);
  const [newPoolLng, setNewPoolLng] = useState<number>(37.6173);
  const [newLength, setNewLength] = useState<25 | 50>(25);
  const [newTemp, setNewTemp] = useState<number>(28);
  const [newDepth, setNewDepth] = useState('1.4м - 2.2м');
  const [newOzonated, setNewOzonated] = useState(true);
  const [newParking, setNewParking] = useState(true);
  const [newPhone, setNewPhone] = useState('+7 (495) 000-00-00');

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Initialize map
      const map = L.map(mapContainerRef.current).setView([activePool.lat, activePool.lng], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Admin click on map to set coordinates
      map.on('click', (e: L.LeafletMouseEvent) => {
        setNewPoolLat(parseFloat(e.latlng.lat.toFixed(5)));
        setNewPoolLng(parseFloat(e.latlng.lng.toFixed(5)));
      });

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear old markers
    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    // Add markers for all pool presets
    pools.forEach((pool) => {
      // Create custom SVG marker icon
      const customIcon = L.divIcon({
        className: 'custom-pool-marker',
        html: `
          <div style="background-color: #0891b2; color: white; border-radius: 9999px; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2); border: 2.5px solid white;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
              <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
              <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
            </svg>
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker([pool.lat, pool.lng], { icon: customIcon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 13px; min-width: 170px;">
          <b style="color: #0e7490; font-size: 14px;">${pool.name}</b><br/>
          <span style="color: #64748b;">${pool.address}</span><br/>
          <b>Бассейн:</b> ${pool.lengthMeters}м • <b>Вода:</b> ${pool.waterTemperature}°C<br/>
          <small style="color: #0284c7;">Координаты: ${pool.lat}, ${pool.lng}</small>
        </div>
      `);

      marker.on('click', () => {
        setActivePool(pool);
      });

      markersRef.current[pool.id] = marker;
    });

    return () => {
      // cleanup on unmount
    };
  }, [pools]);

  // Center map when active pool changes
  const handleSelectPool = (pool: PoolLocation) => {
    setActivePool(pool);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([pool.lat, pool.lng], 14, { duration: 1.2 });
      const marker = markersRef.current[pool.id];
      if (marker) marker.openPopup();
    }
  };

  const handleSaveNewPool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPoolName || !newPoolAddress) return;

    addPool({
      name: newPoolName,
      address: newPoolAddress,
      city: newPoolCity || 'Город',
      lat: newPoolLat,
      lng: newPoolLng,
      lengthMeters: newLength,
      lanesCount: newLength === 50 ? 8 : 6,
      waterTemperature: newTemp,
      depthRange: newDepth,
      ozonated: newOzonated,
      parkingAvailable: newParking,
      phone: newPhone,
      description: 'Современный бассейн для тренировок школы плавания «Плыви в удовольствие».',
      imageUrl: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&w=600&q=80',
    });

    setIsAddingNew(false);
    setNewPoolName('');
    setNewPoolAddress('');
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${activePool.lat},${activePool.lng}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.map.title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t.map.subtitle}
          </p>
        </div>

        {currentRole === 'admin' && (
          <button
            onClick={() => setIsAddingNew(!isAddingNew)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-cyan-600/20 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{t.map.adminAddLocation}</span>
          </button>
        )}
      </div>

      {/* Admin Add Pool Form Modal / Box */}
      {isAddingNew && currentRole === 'admin' && (
        <form
          onSubmit={handleSaveNewPool}
          className="bg-white dark:bg-slate-900 border-2 border-cyan-500/50 rounded-3xl p-6 shadow-xl space-y-4 animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-600" />
              Добавить новый бассейн (пресет локации с GPS координатами)
            </h3>
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Подсказка: вы можете кликнуть в любую точку интерактивной карты ниже, чтобы автоматически считать координаты широты и долготы!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t.map.poolName} *
              </label>
              <input
                type="text"
                required
                value={newPoolName}
                onChange={(e) => setNewPoolName(e.target.value)}
                placeholder="Бассейн «Аква-Спорт»"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t.map.address} *
              </label>
              <input
                type="text"
                required
                value={newPoolAddress}
                onChange={(e) => setNewPoolAddress(e.target.value)}
                placeholder="ул. Спортивная, д. 10"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Город / Район
              </label>
              <input
                type="text"
                value={newPoolCity}
                onChange={(e) => setNewPoolCity(e.target.value)}
                placeholder="Центральный район"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t.map.latitude}
              </label>
              <input
                type="number"
                step="0.00001"
                required
                value={newPoolLat}
                onChange={(e) => setNewPoolLat(parseFloat(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t.map.longitude}
              </label>
              <input
                type="number"
                step="0.00001"
                required
                value={newPoolLng}
                onChange={(e) => setNewPoolLng(parseFloat(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Длина дорожек (м)
              </label>
              <select
                value={newLength}
                onChange={(e) => setNewLength(parseInt(e.target.value) as 25 | 50)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
              >
                <option value={25}>25 метров</option>
                <option value={50}>50 метров (Олимпийский)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20"
            >
              {t.map.saveLocation}
            </button>
          </div>
        </form>
      )}

      {/* Main Map & Presets Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Leaflet Map */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <span className="font-bold text-sm text-slate-900 dark:text-white">
                Интерактивная карта сети бассейнов
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Координаты: {activePool.lat}, {activePool.lng}
            </span>
          </div>

          {/* Map Leaflet Container */}
          <div
            ref={mapContainerRef}
            className="w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 z-10"
          />

          {/* Active Pool Info micro-strip */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {activePool.name}
              </h4>
              <p className="text-xs text-slate-500">{activePool.address}, {activePool.city}</p>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-100 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.map.openInGoogle}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Presets list and detailed card */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-3">
              {t.map.presets} ({pools.length})
            </h3>

            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {pools.map((p) => {
                const isSelected = activePool.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => handleSelectPool(p)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-50/50 dark:bg-cyan-950/40 shadow-xs ring-1 ring-cyan-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{p.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold">
                          {p.lengthMeters}м
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {p.address}
                      </p>
                    </div>

                    {currentRole === 'admin' && pools.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deletePool(p.id);
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors ml-2"
                        title="Удалить пресет"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Pool Amenities Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Характеристики площадки
            </h4>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-semibold mb-1">
                  <Thermometer className="w-3.5 h-3.5" />
                  <span>{t.map.waterTemp}</span>
                </div>
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  {activePool.waterTemperature} °C
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold mb-1">
                  <Waves className="w-3.5 h-3.5" />
                  <span>{t.map.poolSize}</span>
                </div>
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  {activePool.lengthMeters} метров ({activePool.lanesCount} дорожек)
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400 font-semibold mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.map.ozonation}</span>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {activePool.ozonated ? 'Озонированная' : 'Хлорирование'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
                  <Car className="w-3.5 h-3.5" />
                  <span>{t.map.parking}</span>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {activePool.parkingAvailable ? 'Бесплатная парковка' : 'Городская парковка'}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/40 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Глубина и описание:
              </span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                {activePool.depthRange} • {activePool.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
