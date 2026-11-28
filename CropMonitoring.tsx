import React, { useState } from 'react';
import { Sprout, Activity, Thermometer, ShieldAlert, Plus, Layers, Sparkles, Calendar, Trash2, Heart, PlusCircle, ShieldCheck, FileCheck } from 'lucide-react';
import { Crop, Language } from './types';
import { translations } from './mockData';

interface CropMonitoringProps {
  language: Language;
  crops: Crop[];
  setCrops: React.Dispatch<React.SetStateAction<Crop[]>>;
}

export default function CropMonitoring({ language, crops, setCrops }: CropMonitoringProps) {
  const t = translations[language];
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New Crop fields
  const [nameEn, setNameEn] = useState('');
  const [nameSi, setNameSi] = useState('');
  const [category, setCategory] = useState<'Vegetable' | 'Paddy' | 'Fruit' | 'Spice' | 'Export'>('Paddy');
  const [areaAcres, setAreaAcres] = useState('1.5');
  const [soilPH, setSoilPH] = useState('6.5');
  const [growthStage, setGrowthStage] = useState<'Seeding' | 'Vegetative' | 'Flowering' | 'Harvesting'>('Seeding');
  
  const handleAddCrop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameEn) return;

    const newCrop: Crop = {
      id: `crop-${Date.now()}`,
      name: {
        en: nameEn,
        si: nameSi || nameEn,
        ta: nameEn
      },
      category: category,
      healthStatus: 'Excellent',
      growthStage: growthStage,
      progress: growthStage === 'Seeding' ? 10 : growthStage === 'Vegetative' ? 40 : growthStage === 'Flowering' ? 70 : 95,
      plantedDate: new Date().toISOString().split('T')[0],
      expectedHarvest: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      areaAcres: parseFloat(areaAcres) || 1.0,
      moisture: 75,
      soilPH: parseFloat(soilPH) || 6.5,
      alerts: []
    };

    setCrops([newCrop, ...crops]);
    setShowAddForm(false);
    
    // reset fields
    setNameEn('');
    setNameSi('');
  };

  const handleDeleteCrop = (id: string) => {
    setCrops(crops.filter(c => c.id !== id));
  };

  const getHealthColor = (status: Crop['healthStatus']) => {
    switch (status) {
      case 'Excellent':
        return 'bg-emerald-500 text-white';
      case 'Good':
        return 'bg-green-500 text-white';
      case 'Fair':
        return 'bg-amber-500 text-gray-900';
      case 'At Risk':
        return 'bg-red-500 text-white animate-pulse';
    }
  };

  const getHealthBadge = (status: Crop['healthStatus']) => {
    switch (status) {
      case 'Excellent':
        return 'Excellent';
      case 'Good':
        return 'Good';
      case 'Fair':
        return 'Attention Needed';
      case 'At Risk':
        return 'Critical Risk';
    }
  };

  // Derive stats for Summary section
  const totalPlots = crops.length;
  const totalAcreage = crops.reduce((acc, c) => acc + c.areaAcres, 0);
  const avgPH = totalPlots > 0 ? (crops.reduce((acc, c) => acc + c.soilPH, 0) / totalPlots).toFixed(1) : '6.5';
  const avgMoisture = totalPlots > 0 ? Math.round(crops.reduce((acc, c) => acc + c.moisture, 0) / totalPlots) : 75;

  return (
    <div className="space-y-8 animate-fade-in" id="crop-monitoring-section">
      
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
            Registry & Health
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-[#FAF7F2] flex items-center gap-2 mt-2">
            <Sprout className="h-8 w-8 text-emerald-400" />
            <span>{t.navCrops}</span>
          </h3>
          <p className="text-sm text-slate-400 mt-1 max-w-xl font-medium">
            Real-time sensory insights, crop health indicators, and field tracking for your agricultural holdings.
          </p>
        </div>

        <button
          id="add-crop-toggle-btn"
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:scale-[1.02] transition-all cursor-pointer border border-emerald-500/20"
        >
          <span>{showAddForm ? 'Close Recorder' : 'Record New Crop'}</span>
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* 2. SUMMARY SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="crop-metrics-summary">
        <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Monitored Plots</p>
          <p className="text-2xl font-mono font-black text-emerald-400 mt-2">{totalPlots}</p>
          <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5 font-semibold">
            <Layers className="h-3.5 w-3.5 text-emerald-400" /> active fields
          </span>
        </div>
        <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Total Area</p>
          <p className="text-2xl font-mono font-black text-amber-400 mt-2">{totalAcreage.toFixed(1)} Ac</p>
          <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5 font-semibold">
            <Activity className="h-3.5 w-3.5 text-amber-400" /> cumulative land
          </span>
        </div>
        <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Average pH</p>
          <p className="text-2xl font-mono font-black text-indigo-400 mt-2">{avgPH}</p>
          <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5 font-semibold">
            <Thermometer className="h-3.5 w-3.5 text-indigo-400" /> soil chemical state
          </span>
        </div>
        <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Avg Moisture</p>
          <p className="text-2xl font-mono font-black text-sky-400 mt-2">{avgMoisture}%</p>
          <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5 font-semibold">
            <Calendar className="h-3.5 w-3.5 text-sky-400" /> relative humidity
          </span>
        </div>
      </div>

      {/* 3. PRIMARY CONTENT */}
      <div className="space-y-6" id="crop-primary-content">
        {showAddForm && (
          <form 
            onSubmit={handleAddCrop} 
            className="ds-card p-6 border border-white/5 space-y-5 animate-fade-in"
            id="add-crop-form"
          >
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              <h4 className="text-sm font-bold text-[#FAF7F2]">Digital Crop Registry Form</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Crop Name (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Red Chilli (M3 variety)"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-950/40 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Crop Name (Sinhala / Tamil)</label>
                <input
                  type="text"
                  placeholder="e.g. මිරිස් / மிளகாய்"
                  value={nameSi}
                  onChange={(e) => setNameSi(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-950/40 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-950/40 text-slate-200 cursor-pointer"
                >
                  <option value="Paddy" className="bg-slate-900 text-white">Paddy Rice (වී)</option>
                  <option value="Vegetable" className="bg-slate-900 text-white">Vegetable (එළවළු)</option>
                  <option value="Fruit" className="bg-slate-900 text-white">Fruit (පළතුරු)</option>
                  <option value="Spice" className="bg-slate-900 text-white">Spice (කුළුබඩු)</option>
                  <option value="Export" className="bg-slate-900 text-white">Export Crop (අපනයන භෝග)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Land Size (Acres)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={areaAcres}
                  onChange={(e) => setAreaAcres(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-950/40 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Soil pH Level</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={soilPH}
                  onChange={(e) => setSoilPH(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-950/40 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Initial Growth Stage</label>
                <select
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-950/40 text-slate-200 cursor-pointer"
                >
                  <option value="Seeding" className="bg-slate-900 text-white">Seeding (පැළ)</option>
                  <option value="Vegetative" className="bg-slate-900 text-white">Vegetative (වැඩෙන)</option>
                  <option value="Flowering" className="bg-slate-900 text-white">Flowering (මල් පිපෙන)</option>
                  <option value="Harvesting" className="bg-slate-900 text-white">Harvesting (අස්වනු නෙලන)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-white/10 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wide hover:bg-white/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wide rounded-xl cursor-pointer shadow-md transition-colors"
              >
                Confirm and Add
              </button>
            </div>
          </form>
        )}

        {/* Grid of Crops */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="crops-grid-container">
          {crops.map((crop) => {
            const hStatus = crop.healthStatus;
            const healthBadgeColor = 
              hStatus === 'Excellent' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
              hStatus === 'Good' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
              hStatus === 'Fair' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
              'bg-rose-500/10 text-rose-400 border border-rose-500/20 animate-pulse';

            return (
              <div
                key={crop.id}
                id={`crop-card-${crop.id}`}
                className="ds-card p-5 border border-white/5 relative flex flex-col justify-between hover:scale-[1.02] hover:border-white/10 transition-all duration-300"
              >
                {/* Top Indicator */}
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[9px] font-black px-2.5 py-1 rounded uppercase tracking-wider ${healthBadgeColor}`}>
                    {getHealthBadge(crop.healthStatus)}
                  </span>
                  <button
                    id={`crop-delete-${crop.id}`}
                    onClick={() => handleDeleteCrop(crop.id)}
                    className="p-1.5 rounded-full text-slate-500 hover:text-rose-400 hover:bg-white/5 transition-colors"
                    title="Remove crop from tracking"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Title & Core Details */}
                <div className="mb-4">
                  <h4 className="text-base font-bold text-[#FAF7F2] font-sans">
                    {crop.name[language] || crop.name.en}
                  </h4>
                  <p className="text-xs text-slate-400 font-semibold mt-1">
                    🌱 {crop.category} • {crop.areaAcres} Acres
                  </p>
                </div>

                {/* Progress Gauge */}
                <div className="space-y-2 mb-4 bg-slate-950/40 p-3 rounded-2xl border border-white/5">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Stage: {crop.growthStage}</span>
                    <span className="font-mono text-emerald-400">{crop.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                      style={{ width: `${crop.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 font-bold pt-1">
                    <span>Planted: {crop.plantedDate}</span>
                    <span>Harvest: {crop.expectedHarvest}</span>
                  </div>
                </div>

                {/* Sensor readings (Moisture, pH) */}
                <div className="grid grid-cols-2 gap-3 mb-4 text-xs font-bold text-slate-300">
                  <div className="bg-sky-500/5 p-2 rounded-xl border border-sky-500/10 flex flex-col">
                    <span className="text-[9px] uppercase font-black text-sky-400 tracking-wider">Moisture</span>
                    <span className="text-sm font-black font-mono text-[#FAF7F2] mt-0.5">{crop.moisture}%</span>
                  </div>
                  <div className="bg-amber-500/5 p-2 rounded-xl border border-amber-500/10 flex flex-col">
                    <span className="text-[9px] uppercase font-black text-amber-400 tracking-wider">Soil pH</span>
                    <span className="text-sm font-black font-mono text-[#FAF7F2] mt-0.5">{crop.soilPH}</span>
                  </div>
                </div>

                {/* Warnings/Alerts from Ag-sensors */}
                {crop.alerts.length > 0 && (
                  <div className="bg-rose-500/5 p-2.5 rounded-xl border border-rose-500/10 text-[11px] text-rose-300 font-semibold space-y-1">
                    <span className="font-bold flex items-center gap-1">
                      <ShieldAlert className="h-3.5 w-3.5 text-rose-400" /> Sensory Advisories:
                    </span>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {crop.alerts.map((al, idx) => (
                        <li key={idx} className="leading-tight">{al}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. SUPPORTING CONTENT */}
      <div className="bg-emerald-500/[0.02] p-6 rounded-3xl border border-emerald-500/10 grid grid-cols-1 md:grid-cols-2 gap-6" id="crop-supporting-content">
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
            <span>🛡️</span> Optimal pH Thresholds
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed font-semibold">
            Most Sri Lankan paddy varieties thrive within a soil pH range of 5.5 to 6.5. If your soil pH falls below 5.0, localized dolomite application is recommended to reduce toxicity and boost fertilizer uptake efficiency.
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
            <span>💧</span> Sensory Precision Guidelines
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed font-semibold">
            Sensory soil moisture readings below 45% indicate active water stress in vegetable varieties. In dry zones, consider utilizing localized drip-irrigation to bypass high day-time evaporation losses.
          </p>
        </div>
      </div>

      {/* 5. FOOTER */}
      <div className="border-t border-white/5 pt-4 flex items-center space-x-2 text-[10px] text-slate-500 font-bold" id="crop-footer-security">
        <ShieldCheck className="h-4 w-4 text-emerald-400" />
        <span>Certified by Department of Agricultural Sensor Networks, Sri Lanka</span>
      </div>

    </div>
  );
}
