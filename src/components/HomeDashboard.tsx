import { Map, ShieldCheck, Accessibility, Eye, HelpCircle, AlertTriangle, HelpCircle as Transgender, Verified } from 'lucide-react';
import { UserPreferences, FacilityCategory } from '../types';
import { TOPDOWN_MAP_IMAGE } from '../data';

interface HomeDashboardProps {
  preferences: UserPreferences;
  setPreferences: (prefs: UserPreferences) => void;
  onExploreMap: (category?: FacilityCategory) => void;
}

export default function HomeDashboard({ preferences, setPreferences, onExploreMap }: HomeDashboardProps) {
  
  const togglePreference = (key: keyof UserPreferences) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key]
    });
  };

  const categories = [
    { id: 'restroom', label: 'Bathrooms', emoji: '🚻', bgColor: 'bg-blue-50 text-primary border-blue-100' },
    { id: 'family', label: 'Baby/Family', emoji: '🍼', bgColor: 'bg-green-50 text-secondary border-green-100' },
    { id: 'bench', label: 'Benches', emoji: '🪑', bgColor: 'bg-amber-50 text-amber-700 border-amber-100' },
    { id: 'smoking', label: 'Smoking', emoji: '🚬', bgColor: 'bg-gray-50 text-gray-700 border-gray-100' },
    { id: 'fountain', label: 'Water', emoji: '💧', bgColor: 'bg-blue-50 text-blue-600 border-blue-100' },
    { id: 'trash', label: 'Trash', emoji: '🗑️', bgColor: 'bg-gray-50 text-gray-600 border-gray-150' },
    { id: 'period', label: 'Period Products', emoji: '🩹', bgColor: 'bg-pink-50 text-pink-600 border-pink-100' },
  ];

  return (
    <div className="w-full space-y-6">
      {/* 1. Welcome Hero Area */}
      <section className="pt-2">
        <h2 className="font-headline-lg text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Find Facilities Near You
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1 leading-normal">
          Select a category below to explore public amenities. Use the accessibility filters to narrow down your search based on specific needs.
        </p>
      </section>

      {/* 2. Bento Style Category Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`bento-category-${cat.id}`}
            onClick={() => onExploreMap(cat.id as FacilityCategory)}
            className="group flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-2xl hover:border-primary/40 hover:shadow-md transition-all h-36 active:scale-95 duration-100"
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 text-2xl group-hover:scale-110 transition-transform ${cat.bgColor}`}>
              {cat.emoji}
            </div>
            <span className="font-bold text-gray-800 text-xs text-center">{cat.label}</span>
          </button>
        ))}
      </section>

      {/* 3. Accessibility Filters Section */}
      <section className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant space-y-4">
        <h3 className="font-headline-md text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
          <Accessibility className="text-primary" size={20} />
          Accessibility Filters
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Toggle Wheelchair */}
          <div 
            id="home-toggle-wheelchair"
            onClick={() => togglePreference('wheelchairFriendly')}
            className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-gray-100 hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">♿</span>
              <div>
                <p className="font-bold text-xs text-gray-800">Wheelchair Friendly</p>
                <p className="text-[10px] text-gray-400">Step-free access & wide entries</p>
              </div>
            </div>
            <button 
              id="home-switch-wheelchair"
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex items-center ${
                preferences.wheelchairFriendly ? 'bg-primary' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 shadow ${
                preferences.wheelchairFriendly ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Toggle Braille */}
          <div 
            id="home-toggle-braille"
            onClick={() => togglePreference('brailleHighContrast')}
            className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-gray-100 hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold">👁️</span>
              <div>
                <p className="font-bold text-xs text-gray-800">Braille / High Contrast</p>
                <p className="text-[10px] text-gray-400">Visual & tactile support</p>
              </div>
            </div>
            <button 
              id="home-switch-braille"
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex items-center ${
                preferences.brailleHighContrast ? 'bg-primary' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 shadow ${
                preferences.brailleHighContrast ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Toggle All Gender */}
          <div 
            id="home-toggle-gender"
            onClick={() => togglePreference('allGender')}
            className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-gray-100 hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 bg-purple-50 text-purple-600 rounded-lg text-xs font-bold">🚻</span>
              <div>
                <p className="font-bold text-xs text-gray-800">All-Gender</p>
                <p className="text-[10px] text-gray-400">Inclusive facilities</p>
              </div>
            </div>
            <button 
              id="home-switch-gender"
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex items-center ${
                preferences.allGender ? 'bg-primary' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 shadow ${
                preferences.allGender ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Informational Section - Map banner & Proximity alerts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Map Promo banner */}
        <div className="rounded-2xl overflow-hidden relative min-h-[220px] flex items-end p-5 shadow-sm border border-gray-100">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: `url(${TOPDOWN_MAP_IMAGE})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
          <div className="relative z-10 text-white">
            <h4 className="font-headline-md text-lg font-bold mb-1 text-white flex items-center gap-1.5">
              <Map size={18} /> Live Status View
            </h4>
            <p className="text-xs text-white/90 leading-normal max-w-sm">
              View real-time availability and maintenance status for all verified facilities in your current area.
            </p>
            <button 
              id="explore-map-promo-btn"
              onClick={() => onExploreMap()}
              className="mt-4 px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-full hover:brightness-110 active:scale-95 transition-all shadow-md"
            >
              Explore Interactive Map
            </button>
          </div>
        </div>

        {/* Dynamic Alerts side */}
        <div className="flex flex-col gap-3 justify-between">
          <div className="p-4 bg-orange-50 text-orange-900 rounded-2xl border-l-4 border-orange-500 flex gap-3 items-start shadow-sm">
            <AlertTriangle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
            <div>
              <h4 className="text-xs font-bold text-orange-950">PROXIMITY ALERT</h4>
              <p className="text-[11px] text-orange-850 mt-0.5 leading-relaxed font-semibold">
                3 Drinking Fountains located within 200m of your current location. All reported operational 10 minutes ago.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white border border-gray-250 rounded-2xl flex gap-3.5 items-start shadow-sm">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-primary">
              <Verified size={20} className="fill-current text-primary" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-gray-900 leading-normal">Community Verified</h4>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed font-medium">
                Our facility data is updated hourly by city maintenance teams and verified by residents to ensure maximum reliability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
