import { ShieldCheck, Plus, Settings, User, Award, CheckCircle2, Bookmark, Heart, MapPin } from 'lucide-react';
import { UserPreferences, Facility } from '../types';

interface ProfileViewProps {
  preferences: UserPreferences;
  setPreferences: (prefs: UserPreferences) => void;
  onOpenReportModal: () => void;
  reportedFacilities: Facility[];
  onSelectFacility: (fac: Facility) => void;
  savedIdsCount: number;
}

export default function ProfileView({
  preferences,
  setPreferences,
  onOpenReportModal,
  reportedFacilities,
  onSelectFacility,
  savedIdsCount,
}: ProfileViewProps) {
  
  const togglePreference = (key: keyof UserPreferences) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key],
    });
  };

  return (
    <div className="w-full space-y-6">
      {/* 1. Header Profile Info Card */}
      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 bg-primary-container text-white rounded-full flex items-center justify-center font-bold text-xl relative">
          <User size={28} />
          <div className="absolute -bottom-1 -right-1 bg-green-500 border-2 border-white w-5 h-5 rounded-full flex items-center justify-center" title="Online Status">
            <div className="w-2.5 h-2.5 bg-green-100 rounded-full animate-pulse" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900 font-headline-md">Resident Contributor</h2>
            <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold rounded-full border border-green-200 flex items-center gap-0.5">
              <Award size={10} /> Active Contributor
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5 font-medium">Joined Grand Central community group • Verified Resident</p>
        </div>
      </section>

      {/* 2. Bento Statistics Cards */}
      <section className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-gray-200 p-4 rounded-xl text-center shadow-sm">
          <span className="text-2xl font-bold text-primary block">{savedIdsCount}</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Bookmarked</span>
        </div>
        <div className="bg-white border border-gray-200 p-4 rounded-xl text-center shadow-sm">
          <span className="text-2xl font-bold text-secondary block">
            {reportedFacilities.length}
          </span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Reported</span>
        </div>
        <div className="bg-white border border-gray-200 p-4 rounded-xl text-center shadow-sm">
          <span className="text-2xl font-bold text-amber-600 block">4</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Review Votes</span>
        </div>
      </section>

      {/* 3. Global Accessibility Filters Configuration */}
      <section className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-md text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
            <Settings className="text-primary" size={20} />
            Default Preferences
          </h3>
          <span className="text-[10px] font-bold text-primary uppercase bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
            Saves Automatically
          </span>
        </div>
        
        <p className="text-xs text-gray-500 font-medium">
          Enable default filters to find suitable facilities. These settings are pre-applied when searching on lists and map views.
        </p>

        <div className="space-y-3 pt-1">
          {/* Toggle Item 1: Wheelchair */}
          <div 
            id="profile-toggle-wheelchair"
            onClick={() => togglePreference('wheelchairFriendly')}
            className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-gray-200/60 hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-lg font-bold text-xs">♿</span>
              <div>
                <p className="font-bold text-xs sm:text-sm text-gray-800">Wheelchair Friendly</p>
                <p className="text-[11px] text-gray-500 leading-normal">Requires step-free ramps & wide doors</p>
              </div>
            </div>
            <button 
              id="profile-wheelchair-btn"
              type="button"
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex items-center ${
                preferences.wheelchairFriendly ? 'bg-primary' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 shadow ${
                preferences.wheelchairFriendly ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Toggle Item 2: Braille */}
          <div 
            id="profile-toggle-braille"
            onClick={() => togglePreference('brailleHighContrast')}
            className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-gray-200/60 hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg font-bold text-xs">👁️</span>
              <div>
                <p className="font-bold text-xs sm:text-sm text-gray-800">Braille / High Contrast</p>
                <p className="text-[11px] text-gray-500 leading-normal">Tactile signage, acoustic, high contrast</p>
              </div>
            </div>
            <button 
              id="profile-braille-btn"
              type="button"
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex items-center ${
                preferences.brailleHighContrast ? 'bg-primary' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 shadow ${
                preferences.brailleHighContrast ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Toggle Item 3: All-Gender */}
          <div 
            id="profile-toggle-gender"
            onClick={() => togglePreference('allGender')}
            className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-gray-200/60 hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 bg-purple-50 text-purple-600 rounded-lg font-bold text-xs">🚻</span>
              <div>
                <p className="font-bold text-xs sm:text-sm text-gray-800">All-Gender</p>
                <p className="text-[11px] text-gray-500 leading-normal">Requires gender inclusive or private stalls</p>
              </div>
            </div>
            <button 
              id="profile-gender-btn"
              type="button"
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

      {/* 4. Contribution Reporting Card Section */}
      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold font-headline-md text-gray-900 text-sm uppercase tracking-wider text-gray-400">
            My Reported Amenities
          </h3>
          <button
            id="report-facility-fab-profile"
            onClick={onOpenReportModal}
            className="flex items-center gap-1 px-3.5 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-container active:scale-95 transition-all shadow"
          >
            <Plus size={14} />
            Report New
          </button>
        </div>

        {reportedFacilities.length > 0 ? (
          <div className="space-y-3">
            {reportedFacilities.map((fac) => (
              <div
                key={fac.id}
                id={`reported-item-row-${fac.id}`}
                onClick={() => onSelectFacility(fac)}
                className="p-3 bg-gray-50 rounded-xl border border-gray-150 hover:border-primary/40 cursor-pointer flex items-center gap-3 justify-between group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-base text-gray-600">
                    {fac.category === 'restroom' ? '🚻' : fac.category === 'fountain' ? '💧' : '🪑'}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-xs text-gray-800 truncate group-hover:text-primary transition-colors">
                      {fac.name}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-medium truncate flex items-center gap-0.5">
                      <MapPin size={9} />
                      {fac.address}
                    </p>
                  </div>
                </div>
                <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full flex-shrink-0 animate-pulse">
                  Verification Pending
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 border border-dashed border-gray-250 rounded-xl p-4">
            <CheckCircle2 className="mx-auto text-gray-300 mb-2" size={32} />
            <h4 className="text-xs font-bold text-gray-800">No facilities reported by you yet</h4>
            <p className="text-[11px] text-gray-500 mt-1 max-w-xs mx-auto">
              Help your local community by reporting public restrooms, water spouts, or rest points!
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
