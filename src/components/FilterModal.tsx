import { X, Check, RotateCcw } from 'lucide-react';
import { UserPreferences } from '../types';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  setPreferences: (prefs: UserPreferences) => void;
}

export default function FilterModal({ isOpen, onClose, preferences, setPreferences }: FilterModalProps) {
  if (!isOpen) return null;

  const togglePreference = (key: keyof UserPreferences) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key],
    });
  };

  const resetFilters = () => {
    setPreferences({
      wheelchairFriendly: false,
      brailleHighContrast: false,
      allGender: false,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      <div 
        id="filter-modal-container"
        className="w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-xl font-bold font-headline-md text-primary">Search Filters</h3>
          <button 
            id="close-filters-btn"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Accessibility</h4>
            <div className="space-y-3">
              {/* Wheelchair */}
              <div 
                id="filter-wheelchair-row"
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100/50 cursor-pointer transition-colors"
                onClick={() => togglePreference('wheelchairFriendly')}
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-blue-100 text-blue-600 rounded-lg font-bold text-xs">♿</span>
                  <div>
                    <p className="font-semibold text-sm text-gray-800">Wheelchair Friendly</p>
                    <p className="text-xs text-gray-500">Step-free access & wide entries</p>
                  </div>
                </div>
                <button 
                  id="toggle-wheelchair-btn"
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                    preferences.wheelchairFriendly ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                    preferences.wheelchairFriendly ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Braille / High Contrast */}
              <div 
                id="filter-braille-row"
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100/50 cursor-pointer transition-colors"
                onClick={() => togglePreference('brailleHighContrast')}
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-emerald-100 text-emerald-600 rounded-lg font-bold text-xs">👁️</span>
                  <div>
                    <p className="font-semibold text-sm text-gray-800">Braille / High Contrast</p>
                    <p className="text-xs text-gray-500">Visual & tactile support features</p>
                  </div>
                </div>
                <button 
                  id="toggle-braille-btn"
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                    preferences.brailleHighContrast ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                    preferences.brailleHighContrast ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* All-Gender */}
              <div 
                id="filter-gender-row"
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100/50 cursor-pointer transition-colors"
                onClick={() => togglePreference('allGender')}
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-purple-100 text-purple-600 rounded-lg font-bold text-xs">🚻</span>
                  <div>
                    <p className="font-semibold text-sm text-gray-800">All-Gender</p>
                    <p className="text-xs text-gray-500">Inclusive, single-stall facilities</p>
                  </div>
                </div>
                <button 
                  id="toggle-gender-btn"
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                    preferences.allGender ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                    preferences.allGender ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-100">
          <button 
            id="reset-filters-btn"
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
          >
            <RotateCcw size={16} />
            Reset
          </button>
          <button 
            id="apply-filters-btn"
            onClick={onClose}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-container transition-all"
          >
            <Check size={16} />
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
