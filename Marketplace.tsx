import React, { useState, useEffect } from 'react';
import { Search, MapPin, Tag, Plus, Phone, ShoppingCart, UserCheck, X, Check, Image as ImageIcon } from 'lucide-react';
import { MOCK_MARKETPLACE, SRI_LANKAN_DISTRICTS } from './mockData';
import { MarketplaceItem, Language, User } from './types';

interface MarketplaceProps {
  language: Language;
  user: User | null;
  onOpenAuth?: () => void;
}

export default function Marketplace({ language, user, onOpenAuth }: MarketplaceProps) {
  const [items, setItems] = useState<MarketplaceItem[]>(() => {
    try {
      const saved = localStorage.getItem('sarunena_marketplace_items');
      return saved ? JSON.parse(saved) : MOCK_MARKETPLACE;
    } catch {
      return MOCK_MARKETPLACE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('sarunena_marketplace_items', JSON.stringify(items));
    } catch (e) {
      // Silent localStorage failure
    }
  }, [items]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Produce' | 'Seedlings' | 'Equipment' | 'Fertilizer' | 'Services'>('Produce');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [quantity, setQuantity] = useState('');
  const [district, setDistrict] = useState('Anuradhapura');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (user) {
      setPhone(user.phone || '');
      setDistrict(user.district || 'Anuradhapura');
    }
  }, [user]);

  const [activeContactItem, setActiveContactItem] = useState<MarketplaceItem | null>(null);

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.sellerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesDistrict = selectedDistrict === 'All' || item.district === selectedDistrict;
    return matchesSearch && matchesCategory && matchesDistrict;
  });

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !quantity || !phone || !location) return;

    const categoryImages = {
      Produce: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
      Seedlings: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=400',
      Equipment: 'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&q=80&w=400',
      Fertilizer: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=400',
      Services: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=400'
    };

    const newItem: MarketplaceItem = {
      id: `item-${Date.now()}`,
      title,
      category,
      price: parseFloat(price) || 0,
      unit,
      quantityAvailable: parseFloat(quantity) || 0,
      sellerName: user ? `${user.name} (You)` : 'Samantha Bandara (You)',
      sellerRole: user ? (user.role === 'Officer' || user.role === 'Admin' ? 'Supplier' : 'Farmer') : 'Farmer',
      sellerPhone: phone,
      location,
      district,
      imageUrl: categoryImages[category],
      dateAdded: new Date().toISOString().split('T')[0]
    };

    setItems([newItem, ...items]);
    setShowAddForm(false);
    
    setTitle('');
    setPrice('');
    setQuantity('');
    setPhone('');
    setLocation('');
  };

  return (
    <div className="space-y-6" id="marketplace-section">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-2xl sm:text-3xl font-sans font-black text-[#FAF7F2] flex flex-wrap items-center gap-2">
            <span>🛒 Sarunena Farmers' Direct Marketplace</span>
            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
              P2P Zero Middleman
            </span>
          </h3>
          <p className="text-sm text-slate-400 mt-1 font-medium">
            Buy certified high-grade seeds, organic fertilizers, list your harvests, or hire farming equipment.
          </p>
        </div>

        <button
          onClick={() => {
            if (!user) {
              if (onOpenAuth) onOpenAuth();
            } else {
              setShowAddForm(!showAddForm);
            }
          }}
          className="flex items-center space-x-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:scale-[1.02] transition-all cursor-pointer border border-emerald-500/20"
        >
          <span>{showAddForm ? 'Close Recorder' : 'List Your Produce'}</span>
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {showAddForm && (
        <form 
          onSubmit={handleCreateListing}
          className="ds-card p-6 border border-white/5 space-y-4 animate-fade-in"
          id="marketplace-form"
        >
          <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
            <ImageIcon className="h-5 w-5 text-emerald-400" />
            <h4 className="text-sm font-bold text-[#FAF7F2]">Add Govi-Market Produce Listing</h4>
          </div>

          {user && (
            <div className="text-xs text-emerald-400 bg-emerald-500/10 p-3 rounded-2xl border border-emerald-500/20 font-bold flex items-center justify-between">
              <span>Verified Seller: <strong>{user.name}</strong> ({user.role})</span>
              <span>Home District: <strong>{user.district}</strong></span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Listing Title / Harvest Description</label>
              <input
                type="text"
                required
                placeholder="e.g., Organic Keeri Samba Paddy (Fresh harvest, low moisture)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer"
              >
                <option value="Produce" className="bg-slate-900 text-white">Produce Harvest</option>
                <option value="Seedlings" className="bg-slate-900 text-white">Seedlings & Seeds</option>
                <option value="Equipment" className="bg-slate-900 text-white">Farm Equipment</option>
                <option value="Fertilizer" className="bg-slate-900 text-white">Fertilizers & Manure</option>
                <option value="Services" className="bg-slate-900 text-white">Agronomic Services</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Price (Rs.)</label>
              <input
                type="number"
                required
                placeholder="e.g. 210"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Trading Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer"
              >
                <option value="kg" className="bg-slate-900 text-white">per kg</option>
                <option value="bag" className="bg-slate-900 text-white">per bag (50kg)</option>
                <option value="day" className="bg-slate-900 text-white">per day (rent)</option>
                <option value="acre" className="bg-slate-900 text-white">per acre</option>
                <option value="unit" className="bg-slate-900 text-white">per unit</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Available Quantity</label>
              <input
                type="number"
                required
                placeholder="e.g. 500"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                Contact Phone {user ? '(From Profile)' : ''}
              </label>
              <input
                type="tel"
                required
                readOnly={!!user}
                placeholder="e.g. 0771234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none text-slate-200 ${
                  user ? 'bg-slate-950/20 text-slate-500 border-white/5 cursor-not-allowed' : 'border-white/10 bg-slate-900/60 focus:ring-2 focus:ring-emerald-500/20'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Town / Village Location</label>
              <input
                type="text"
                required
                placeholder="e.g., Chunnakam Market Junction"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                District {user ? '(From Profile)' : ''}
              </label>
              {user ? (
                <input
                  type="text"
                  readOnly
                  value={district}
                  className="w-full px-3 py-2 rounded-xl border border-white/5 text-xs bg-slate-950/20 text-slate-500 focus:outline-none cursor-not-allowed"
                />
              ) : (
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer"
                >
                  {SRI_LANKAN_DISTRICTS.map((d) => (
                    <option key={d} value={d} className="bg-slate-900 text-white">{d}</option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2 border-t border-white/5">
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
              Post Live Listing
            </button>
          </div>
        </form>
      )}

      <div className="bg-slate-950/40 p-4 rounded-3xl border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search items, sellers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200"
          />
        </div>

        <div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer"
          >
            <option value="All" className="bg-slate-900 text-white">All Categories</option>
            <option value="Produce" className="bg-slate-900 text-white">Produce Harvest</option>
            <option value="Seedlings" className="bg-slate-900 text-white">Seedlings & Seeds</option>
            <option value="Equipment" className="bg-slate-900 text-white">Farm Equipment</option>
            <option value="Fertilizer" className="bg-slate-900 text-white">Fertilizers & Manure</option>
            <option value="Services" className="bg-slate-900 text-white">Agronomic Services</option>
          </select>
        </div>

        <div>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-900/60 text-slate-200 cursor-pointer"
          >
            <option value="All" className="bg-slate-900 text-white">All Districts</option>
            {SRI_LANKAN_DISTRICTS.map((d) => (
              <option key={d} value={d} className="bg-slate-900 text-white">{d}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="marketplace-grid-items">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="ds-card rounded-3xl overflow-hidden border border-white/5 relative flex flex-col justify-between hover:scale-[1.02] hover:border-white/10 transition-all duration-300"
            id={`item-card-${item.id}`}
          >
            <div>
              <div className="relative h-48 bg-slate-900">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-emerald-600/90 backdrop-blur-sm text-white text-[9px] font-black px-2.5 py-1 rounded border border-emerald-400/20 uppercase tracking-wider shadow-md">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 border border-white/10 font-mono text-xs font-bold px-3 py-1 rounded-xl">
                  Rs.{item.price} / {item.unit}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h4 className="text-base font-bold text-[#FAF7F2] line-clamp-2 leading-tight">
                    {item.title}
                  </h4>
                  <div className="flex items-center text-xs text-slate-400 mt-2 font-medium">
                    <MapPin className="h-3.5 w-3.5 mr-1 text-amber-400" />
                    <span>{item.location}, {item.district}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs bg-slate-950/40 p-2.5 rounded-xl border border-white/5">
                  <div>
                    <p className="text-[9px] text-slate-500 font-black uppercase tracking-wider">Available Stock</p>
                    <p className="font-bold text-[#FAF7F2] font-mono mt-0.5">{item.quantityAvailable} {item.unit}s</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-black uppercase tracking-wider">Seller Type</p>
                    <p className="font-bold text-emerald-400 flex items-center mt-0.5">
                      <UserCheck className="h-3.5 w-3.5 mr-1" />
                      {item.sellerRole}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setActiveContactItem(item)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wide rounded-xl shadow-md transition-colors flex items-center justify-center space-x-2 cursor-pointer border border-emerald-500/10"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Contact Govi Seller</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeContactItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="contact-modal">
          <div className="relative w-full max-w-sm ds-card rounded-3xl p-6 shadow-2xl border border-white/10">
            <button
              onClick={() => setActiveContactItem(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-[#FAF7F2] bg-white/5 hover:bg-white/10 p-1.5 rounded-full cursor-pointer transition-colors"
            >
              ✕
            </button>

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center p-3 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                <ShoppingCart className="h-8 w-8" />
              </div>

              <div>
                <h5 className="text-lg font-bold text-[#FAF7F2] font-sans">{activeContactItem.sellerName}</h5>
                <p className="text-xs text-slate-400 font-bold mt-0.5">{activeContactItem.sellerRole} • {activeContactItem.district} District</p>
              </div>

              <div className="bg-slate-950/80 text-white p-4 rounded-2xl border border-emerald-500/20 space-y-2">
                <p className="text-[10px] uppercase font-black text-amber-400 tracking-widest">Phone / Mobile Line</p>
                <p className="text-lg font-mono font-black select-all tracking-wide text-emerald-400">{activeContactItem.sellerPhone}</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-tight">Quote "Sarunena Direct Market" when dialling or sending a text.</p>
              </div>

              <div className="text-[10px] text-slate-300 bg-amber-500/[0.02] border border-amber-500/10 font-semibold p-2.5 rounded-xl text-left leading-normal">
                <strong>💡 Smart Trading Tip:</strong> Meet in public market hubs (Govi Jana centers) to inspect produce or seedlings. Sarunena does not collect commissions on farmer transactions.
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setActiveContactItem(null)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold border border-white/10 text-slate-400 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
                <a
                  href={`tel:${activeContactItem.sellerPhone}`}
                  className="flex-1 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center space-x-1 hover:bg-emerald-500 transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
