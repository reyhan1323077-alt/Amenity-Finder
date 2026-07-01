import { useState, useEffect } from 'react';
import { Navigation, Star, MapPin, ChevronRight, Verified, Info, Compass, ShieldCheck } from 'lucide-react';
import { Facility, FacilityCategory, UserPreferences } from '../types';
import { MAP_BACKGROUND_IMAGE } from '../data';

interface MapViewProps {
  facilities: Facility[];
  onSelectFacility: (facility: Facility) => void;
  preferences: UserPreferences;
}

export default function MapView({ facilities, onSelectFacility, preferences }: MapViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<FacilityCategory | 'all'>('all');
  const [activeFacility, setActiveFacility] = useState<Facility | null>(null);
  const [isSheetExpanded, setIsSheetExpanded] = useState(false);

  // Filter facilities
  const filteredFacilities = facilities.filter((fac) => {
    const matchesCategory = selectedCategory === 'all' || fac.category === selectedCategory;
    const matchesWheelchair = !preferences.wheelchairFriendly || fac.features.some(f => f.toLowerCase().includes('accessible') || f.toLowerCase().includes('step-free') || f.toLowerCase().includes('lift'));
    const matchesBraille = !preferences.brailleHighContrast || fac.features.some(f => f.toLowerCase().includes('braille') || f.toLowerCase().includes('contrast') || f.toLowerCase().includes('tactile'));
    const matchesAllGender = !preferences.allGender || fac.features.some(f => f.toLowerCase().includes('private') || f.toLowerCase().includes('all-gender') || f.toLowerCase().includes('single'));
    return matchesCategory && matchesWheelchair && matchesBraille && matchesAllGender;
  });

  // Automatically select the nearest facility as active when list changes
  useEffect(() => {
    if (filteredFacilities.length > 0) {
      // Find the one with minimum distance
      const sorted = [...filteredFacilities].sort((a, b) => a.distance - b.distance);
      setActiveFacility(sorted[0]);
    } else {
      setActiveFacility(null);
    }
  }, [selectedCategory, preferences, facilities]);

  const categoriesList: { id: FacilityCategory | 'all'; label: string; icon: string; badgeColor: string }[] = [
    { id: 'restroom', label: 'Restrooms', icon: '🚻', badgeColor: 'bg-primary' },
    { id: 'fountain', label: 'Water', icon: '💧', badgeColor: 'bg-secondary' },
    { id: 'bench', label: 'Benches', icon: '🪑', badgeColor: 'bg-amber-600' },
    { id: 'family', label: 'Family', icon: '🍼', badgeColor: 'bg-purple-600' },
    { id: 'period', label: 'Period Kiosk', icon: '🩹', badgeColor: 'bg-pink-600' }
  ];

  const handleRecalibrateGPS = () => {
    alert('GPS recalibrated. Your current location is set to Grand Central Area, Manhattan.');
  };

  const getPinEmoji = (cat: FacilityCategory) => {
    switch (cat) {
      case 'restroom': return '🚻';
      case 'fountain': return '💧';
      case 'bench': return '🪑';
      case 'family': return '🍼';
      case 'period': return '🩹';
      case 'trash': return '🗑️';
      default: return '📍';
    }
  };

  const getPinBg = (cat: FacilityCategory, isActive: boolean) => {
    if (isActive) return 'bg-blue-600 border-white ring-4 ring-blue-500/30 scale-125 z-30';
    switch (cat) {
      case 'restroom': return 'bg-primary hover:scale-110';
      case 'fountain': return 'bg-secondary hover:scale-110';
      case 'bench': return 'bg-amber-600 hover:scale-110';
      case 'family': return 'bg-purple-600 hover:scale-110';
      case 'period': return 'bg-pink-600 hover:scale-110';
      default: return 'bg-gray-600 hover:scale-110';
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden select-none">
      {/* 1. Map container background */}
      <div 
        id="digital-map-grid"
        className="absolute inset-0 bg-gray-100 bg-cover bg-center transition-all duration-300"
        style={{ backgroundImage: `url(${MAP_BACKGROUND_IMAGE})` }}
      >
        {/* User Current Location pulsating pin (San Francisco coordinates simulation) */}
        <div className="absolute top-[48%] left-[48%] z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-12 h-12 bg-blue-500/25 rounded-full animate-ping" />
            <div className="w-5 h-5 bg-blue-600 border-4 border-white rounded-full shadow-lg" />
          </div>
        </div>

        {/* Dynamic Pins for Facilities */}
        {filteredFacilities.map((fac) => {
          const isActive = activeFacility?.id === fac.id;
          return (
            <div
              key={fac.id}
              id={`map-pin-${fac.id}`}
              className="absolute transition-all duration-300 -translate-x-1/2 -translate-y-1/2"
              style={{ top: `${fac.latitude}%`, left: `${fac.longitude}%` }}
              onClick={() => setActiveFacility(fac)}
            >
              <button
                type="button"
                className={`w-9 h-9 text-sm rounded-full shadow-lg flex items-center justify-center text-white border border-white/40 transition-all font-sans ${getPinBg(fac.category, isActive)}`}
              >
                <span>{getPinEmoji(fac.category)}</span>
              </button>
              {isActive && (
                <div className="absolute bottom-11 left-1/2 -translate-x-1/2 bg-gray-950 text-white text-[10px] font-bold py-1 px-2 rounded shadow-md whitespace-nowrap z-40">
                  {fac.name}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 2. Map Category Filter Chips floating at top */}
      <div className="absolute top-20 left-0 w-full z-20 px-4">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth max-w-lg mx-auto bg-transparent">
          <button
            id="map-chip-all"
            onClick={() => setSelectedCategory('all')}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-full whitespace-nowrap text-xs font-bold shadow-md transition-all active:scale-95 border ${
              selectedCategory === 'all'
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span>📍</span>
            <span>All Facilities</span>
          </button>
          {categoriesList.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`map-chip-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-full whitespace-nowrap text-xs font-bold shadow-md transition-all active:scale-95 border ${
                  isActive
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Floating GPS Center Action Button */}
      <div className="absolute bottom-44 sm:bottom-48 right-4 z-20">
        <button
          id="recenter-gps-btn"
          onClick={handleRecalibrateGPS}
          className="w-12 h-12 bg-white text-gray-700 border border-gray-200 hover:text-primary rounded-xl shadow-lg flex items-center justify-center active:scale-90 transition-transform"
          title="Recalibrate GPS Location"
        >
          <Compass size={22} className="animate-spin-slow text-gray-600 hover:text-primary" />
        </button>
      </div>

      {/* 4. Sliding Bottom Sheet Panel */}
      <div 
        id="nearby-sliding-sheet"
        className={`fixed left-0 right-0 bottom-16 sm:bottom-0 bg-white/95 backdrop-blur-md border-t border-gray-200 rounded-t-[28px] shadow-[0_-8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 z-30 max-w-lg mx-auto ${
          isSheetExpanded ? 'h-[75vh]' : 'h-40'
        }`}
      >
        {/* Drag handle */}
        <div 
          id="sliding-sheet-drag-handle"
          className="w-full flex justify-center py-3 cursor-pointer"
          onClick={() => setIsSheetExpanded(!isSheetExpanded)}
        >
          <div className="w-12 h-1.5 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors" />
        </div>

        {/* Sheet Content */}
        <div className="px-4 pb-4 overflow-y-auto h-full custom-scrollbar">
          {activeFacility ? (
            <div className="space-y-4">
              {/* Active Recommended Card */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-headline-md text-gray-900">Nearby Facility</h2>
                <span className="text-secondary text-xs font-bold flex items-center gap-1">
                  <Verified size={14} className="fill-current text-secondary" />
                  Open Now
                </span>
              </div>

              {/* Major Card Item */}
              <div 
                id={`recommended-card-${activeFacility.id}`}
                onClick={() => onSelectFacility(activeFacility)}
                className="bg-white border border-gray-200 rounded-2xl p-3.5 flex gap-3.5 items-center shadow-sm hover:border-primary/40 active:border-primary/60 cursor-pointer transition-all hover:shadow-md"
              >
                <div className="w-16 h-16 bg-blue-50 text-primary border border-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 text-xl font-bold">
                  {getPinEmoji(activeFacility.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm truncate font-headline-md leading-snug">
                    {activeFacility.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold flex items-center gap-1 mt-0.5">
                    <Navigation size={10} className="fill-current text-primary rotate-45" />
                    <span>{activeFacility.distance}m • {Math.round(activeFacility.distance / 80)} min walk</span>
                  </p>
                  <div className="flex gap-1.5 mt-2">
                    {activeFacility.features.slice(0, 2).map((f) => (
                      <span key={f} className="bg-gray-100 text-gray-700 text-[9px] font-bold px-2 py-0.5 rounded border border-gray-200/50">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400 flex-shrink-0" />
              </div>

              {/* Rest of items (visible ONLY when expanded) */}
              {isSheetExpanded && (
                <div className="space-y-4 pt-2">
                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Other Results</h3>
                    <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                      {filteredFacilities.filter(f => f.id !== activeFacility.id).length} available
                    </span>
                  </div>

                  <div className="space-y-2 max-h-[40vh] overflow-y-auto custom-scrollbar pr-1 pb-16">
                    {filteredFacilities
                      .filter((f) => f.id !== activeFacility.id)
                      .map((fac) => (
                        <div
                          key={fac.id}
                          id={`other-result-item-${fac.id}`}
                          onClick={() => {
                            setActiveFacility(fac);
                            setIsSheetExpanded(false); // Snap back to focus
                          }}
                          className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-150 cursor-pointer transition-all"
                        >
                          <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-lg flex-shrink-0 border border-gray-150">
                            {getPinEmoji(fac.category)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-800 text-xs truncate leading-normal">
                              {fac.name}
                            </h4>
                            <p className="text-[10px] text-gray-500 font-medium">
                              {fac.distance}m away • {fac.locationName}
                            </p>
                          </div>
                          <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
                        </div>
                      ))}
                    {filteredFacilities.length <= 1 && (
                      <div className="text-center py-8 text-gray-400 text-xs font-medium">
                        No other facilities matching filters nearby.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <Info className="mx-auto text-gray-300 mb-1" size={28} />
              <p className="text-xs text-gray-500 font-semibold">No public facilities match filter constraints</p>
              <button 
                id="reset-map-filters-btn"
                onClick={() => setSelectedCategory('all')} 
                className="mt-2 text-[11px] text-primary font-bold hover:underline"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
