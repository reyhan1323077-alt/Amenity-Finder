import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin, Navigation, Star, Baby, ShieldCheck, Heart, Trash, HelpCircle, Eye, Accessibility, HeartHandshake } from 'lucide-react';
import { Facility, FacilityCategory, UserPreferences } from '../types';

interface ListViewProps {
  facilities: Facility[];
  onSelectFacility: (facility: Facility) => void;
  onOpenFilters: () => void;
  preferences: UserPreferences;
}

export default function ListView({ facilities, onSelectFacility, onOpenFilters, preferences }: ListViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FacilityCategory | 'all'>('all');

  // Filter facilities based on search query, selected category, and accessibility preferences
  const filteredFacilities = facilities.filter((facility) => {
    // 1. Search filter
    const matchesSearch = 
      facility.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      facility.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      facility.address.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Category filter
    const matchesCategory = selectedCategory === 'all' || facility.category === selectedCategory;

    // 3. Accessibility preferences
    const matchesWheelchair = !preferences.wheelchairFriendly || facility.features.some(f => f.toLowerCase().includes('accessible') || f.toLowerCase().includes('step-free') || f.toLowerCase().includes('lift'));
    const matchesBraille = !preferences.brailleHighContrast || facility.features.some(f => f.toLowerCase().includes('braille') || f.toLowerCase().includes('contrast') || f.toLowerCase().includes('tactile'));
    const matchesAllGender = !preferences.allGender || facility.features.some(f => f.toLowerCase().includes('private') || f.toLowerCase().includes('all-gender') || f.toLowerCase().includes('single'));

    return matchesSearch && matchesCategory && matchesWheelchair && matchesBraille && matchesAllGender;
  });

  const categoriesList: { id: FacilityCategory | 'all'; label: string; icon: string }[] = [
    { id: 'all', label: 'Nearby', icon: '📍' },
    { id: 'restroom', label: 'Restrooms', icon: '🚻' },
    { id: 'fountain', label: 'Fountains', icon: '💧' },
    { id: 'family', label: 'Baby Care', icon: '🍼' },
    { id: 'period', label: 'Period Products', icon: '🩹' },
    { id: 'bench', label: 'Benches', icon: '🪑' },
    { id: 'trash', label: 'Trash & Recycle', icon: '🗑️' }
  ];

  return (
    <div className="w-full">
      {/* Top Search bar area */}
      <section className="mb-6">
        <div className="relative flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              id="search-input-field"
              type="text"
              placeholder="Search facilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-blue-100 outline-none transition-all font-sans text-sm text-gray-800 font-medium shadow-sm"
            />
          </div>
          <button 
            id="tune-filter-btn"
            onClick={onOpenFilters}
            className="h-12 w-12 flex items-center justify-center bg-white border border-gray-200 rounded-xl hover:bg-gray-50 active:scale-95 transition-all shadow-sm"
          >
            <SlidersHorizontal className="text-gray-600" size={18} />
          </button>
        </div>

        {/* Quick Chips categories */}
        <div className="flex gap-2.5 mt-4 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
          {categoriesList.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`category-chip-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap cursor-pointer transition-all active:scale-95 text-xs font-bold ${
                  isActive 
                    ? 'bg-secondary-container text-on-secondary-container border border-secondary/20 shadow-sm' 
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Facilities list sorted by distance */}
      <section className="space-y-4">
        {filteredFacilities.length > 0 ? (
          filteredFacilities.map((facility) => {
            return (
              <div 
                key={facility.id}
                id={`facility-card-${facility.id}`}
                onClick={() => onSelectFacility(facility)}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col sm:flex-row p-4 gap-4 hover:border-primary/40 active:border-primary/60 transition-all group cursor-pointer shadow-sm hover:shadow-md hover:translate-y-[-1px] duration-150"
              >
                {/* Fixed-ratio image side */}
                <div className="relative w-full sm:w-40 h-40 sm:h-auto rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                  <img 
                    src={facility.imageUrl} 
                    alt={facility.name}
                    className="w-full h-full object-cover transform transition-transform group-hover:scale-105 duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-secondary text-white px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md text-[11px] font-bold">
                    <Star size={11} fill="currentColor" />
                    <span>{facility.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Content info side */}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-headline-md text-lg sm:text-xl font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
                        {facility.name}
                      </h3>
                      <div className="flex items-center gap-0.5 text-primary font-bold text-xs flex-shrink-0 mt-1">
                        <Navigation size={12} className="fill-current rotate-45" />
                        <span>{facility.distance}m</span>
                      </div>
                    </div>
                    <p className="text-gray-500 font-sans text-xs mt-1 font-medium flex items-center gap-1">
                      <MapPin size={12} className="text-gray-400" />
                      {facility.locationName}
                    </p>

                    {/* Features Badges */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {facility.features.map((feat) => {
                        let icon = '🔧';
                        if (feat.includes('Accessible') || feat.includes('Wheelchair')) icon = '♿';
                        if (feat.includes('Baby') || feat.includes('Changing')) icon = '🍼';
                        if (feat.includes('Filtered')) icon = '💧';
                        if (feat.includes('Lift')) icon = '🛗';
                        if (feat.includes('Private')) icon = '🔒';
                        if (feat.includes('Nursing')) icon = '🤱';
                        if (feat.includes('Scenic')) icon = '🌅';
                        if (feat.includes('Free')) icon = '🎁';

                        return (
                          <span 
                            key={feat} 
                            className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg text-[10px] font-semibold border border-gray-200/50 flex items-center gap-1"
                          >
                            <span>{icon}</span>
                            <span>{feat}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-gray-500 text-xs font-semibold flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${facility.isClosingSoon ? 'bg-red-500 animate-pulse' : 'bg-secondary'}`} />
                      <span className={facility.isClosingSoon ? 'text-red-500 font-bold' : ''}>{facility.openStatus}</span>
                    </span>
                    <button 
                      id={`directions-btn-${facility.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        alert(`Opening navigation directions to ${facility.name} (${facility.distance}m away).`);
                      }}
                      className="bg-primary text-white px-4 py-2.5 rounded-full text-xs font-bold hover:bg-primary-container active:scale-95 transition-all shadow-sm flex items-center gap-1.5"
                    >
                      <Navigation size={13} className="fill-current" />
                      Directions
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <HelpCircle className="mx-auto text-gray-300 mb-3" size={48} />
            <h3 className="text-base font-bold text-gray-800">No facilities match your search</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Try adjusting your query, clearing category filters, or tweaking accessibility toggles in the filters modal.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
