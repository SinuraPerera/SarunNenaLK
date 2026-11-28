import React, { useState } from 'react';
import { Search, MapPin, TrendingUp, TrendingDown, Filter, Award, Sparkles, DollarSign } from 'lucide-react';
import { MOCK_MARKET_PRICES, SRI_LANKAN_DISTRICTS } from './mockData';
import { MarketPrice, Language } from './types';

interface MarketPricesViewProps {
  language: Language;
}

export default function MarketPricesView({ language }: MarketPricesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const prices = MOCK_MARKET_PRICES;

  // Filter items
  const filteredPrices = prices.filter(item => {
    const matchesSearch = item.cropName.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.cropName.si.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.cropName.ta.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = selectedDistrict === 'All' || item.district === selectedDistrict;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesDistrict && matchesCategory;
  });

  // Sparkline generator
  const renderSparkline = (data: number[]) => {
    const width = 100;
    const height = 30;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    
    const points = data.map((val, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');

    const isUp = data[data.length - 1] >= data[0];

    return (
      <svg className="h-8 w-24 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={isUp ? '#10b981' : '#f43f5e'}
          strokeWidth="2.5"
          points={points}
        />
        <circle
          cx={width}
          cy={height - ((data[data.length - 1] - min) / range) * height}
          r="3"
          fill={isUp ? '#10b981' : '#f43f5e'}
        />
      </svg>
    );
  };

  return (
    <div className="space-y-6" id="market-prices-section">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl sm:text-3xl font-sans font-black text-[#FAF7F2] flex flex-wrap items-center gap-2">
            <span>📈 Sri Lanka Crop Market Prices</span>
            <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1">
              Illustrative data
            </span>
          </h3>
          <p className="text-sm text-slate-400 mt-1 font-medium">
            Sample figures only; this screen is not connected to a live price feed.
          </p>
        </div>
      </div>

      <p className="text-xs text-amber-300/90">
        SarunenaLK can make mistakes. Verify current prices with the{' '}
        <a
          href="https://www.harti.gov.lk/index.php/en/market-information/price-list"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-amber-200"
        >
          official HARTI market bulletins
        </a>.
      </p>

      <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 overflow-hidden flex items-center space-x-6">
        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 font-black text-[10px] px-2.5 py-1 rounded uppercase tracking-wider shrink-0">
          MARKET BULLS:
        </span>
        <div className="flex space-x-8 text-xs font-bold text-slate-300 animate-pulse whitespace-nowrap overflow-x-auto scrollbar-none py-1 w-full">
          {prices.map(p => (
            <div key={p.id} className="flex items-center space-x-1 shrink-0">
              <span className="text-slate-400">{p.cropName[language] || p.cropName.en}</span>
              <span className="font-mono text-[#FAF7F2]">Rs.{p.pricePerKg} /{p.unit ?? 'kg'}</span>
              {p.change === 'up' ? (
                <span className="text-emerald-400 flex items-center">▲ +{Math.abs(p.changePercentage)}%</span>
              ) : p.change === 'down' ? (
                <span className="text-rose-400 flex items-center">▼ -{Math.abs(p.changePercentage)}%</span>
              ) : (
                <span className="text-slate-500">● 0%</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-950/40 p-4 rounded-3xl border border-white/5 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search crop (e.g., Carrots, Paddy...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200"
          />
        </div>

        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer appearance-none"
          >
            <option value="All" className="bg-slate-900 text-white">All Crop Categories</option>
            <option value="Paddy" className="bg-slate-900 text-white">Paddy Rice</option>
            <option value="Vegetable" className="bg-slate-900 text-white">Vegetables</option>
            <option value="Spice" className="bg-slate-900 text-white">Ceylon Spices</option>
            <option value="Coconut" className="bg-slate-900 text-white">Coconuts</option>
          </select>
        </div>

        <div className="relative col-span-1 md:col-span-2">
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer appearance-none"
          >
            <option value="All" className="bg-slate-900 text-white">All Sri Lankan District Centers</option>
            {SRI_LANKAN_DISTRICTS.map(d => (
              <option key={d} value={d} className="bg-slate-900 text-white">{d}</option>
            ))}
            <option value="Dambulla (Matale)" className="bg-slate-900 text-white">Dambulla Economic Center</option>
          </select>
        </div>
      </div>

      <div className="ds-card rounded-3xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/5">
            <thead className="bg-slate-950/40 text-left text-xs font-black text-slate-400 uppercase tracking-wider border-b border-white/5">
              <tr>
                <th className="px-6 py-4">Crop Name</th>
                <th className="px-6 py-4">District Hub</th>
                <th className="px-6 py-4 text-right">Sample Price</th>
                <th className="px-6 py-4 text-right">Previous Sample</th>
                <th className="px-6 py-4 text-center">Price Delta</th>
                <th className="px-6 py-4 text-center">Trend (5-day)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm text-slate-300">
              {filteredPrices.length > 0 ? (
                filteredPrices.map((item) => {
                  const percentageDiff = item.changePercentage;
                  const isUp = item.change === 'up';
                  const isDown = item.change === 'down';

                  return (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#FAF7F2]">{item.cropName[language] || item.cropName.en}</div>
                        <div className="text-[10px] text-emerald-400 font-bold mt-0.5">{item.category}</div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center text-xs font-bold text-slate-300">
                          <MapPin className="h-3.5 w-3.5 mr-1 text-slate-500" />
                          {item.district}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right font-mono font-bold text-emerald-400">
                        Rs. {item.pricePerKg.toFixed(2)} /{item.unit ?? 'kg'}
                      </td>

                      <td className="px-6 py-4 text-right font-mono text-slate-400">
                        Rs. {item.yesterdayPrice.toFixed(2)} /{item.unit ?? 'kg'}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {isUp ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              +{percentageDiff}%
                            </span>
                          ) : isDown ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-black bg-rose-500/10 text-rose-400 border border-rose-500/20">
                              <TrendingDown className="h-3 w-3 mr-1" />
                              -{Math.abs(percentageDiff)}%
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-black bg-slate-800 text-slate-400 border border-white/5">
                              Stable
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {renderSparkline(item.trendData)}
                        </div>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 font-bold">
                    No matching agricultural products found under the current search parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-4 bg-amber-500/[0.02] border border-amber-500/10 text-xs text-slate-300 leading-relaxed font-semibold rounded-2xl flex items-start gap-2">
        <span className="text-amber-400 text-sm">💡</span>
        <span>
          <strong>Farming Tip:</strong> Price differences are influenced by transportation, moisture quality, and localized supply. Paddy prices fluctuate according to Yala/Maha seasonal harvesting cycles. For guaranteed farm-gate buying operations, consult with local Govi Niladhari officers.
        </span>
      </div>

    </div>
  );
}
