import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, List, Bookmark, User, SlidersHorizontal, Plus, Search, MapPin } from 'lucide-react';
import { Facility, FacilityCategory, UserPreferences, Review } from './types';
import { INITIAL_FACILITIES } from './data';

import HomeDashboard from './components/HomeDashboard';
import MapView from './components/MapView';
import ListView from './components/ListView';
import SavedView from './components/SavedView';
import ProfileView from './components/ProfileView';
import DetailView from './components/DetailView';

import FilterModal from './components/FilterModal';
import WriteReviewModal from './components/WriteReviewModal';
import ReportFacilityModal from './components/ReportFacilityModal';

export default function App() {
  // 1. Core State
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<UserPreferences>({
    wheelchairFriendly: false,
    brailleHighContrast: false,
    allGender: false,
  });

  const [activeTab, setActiveTab] = useState<'map' | 'list' | 'saved' | 'profile'>('map');
  const [mapMode, setMapMode] = useState<'dashboard' | 'map'>('dashboard');
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  // Modals state
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // 2. Initialize from LocalStorage
  useEffect(() => {
    try {
      const storedFacilities = localStorage.getItem('navigator_facilities');
      if (storedFacilities) {
        setFacilities(JSON.parse(storedFacilities));
      } else {
        setFacilities(INITIAL_FACILITIES);
        localStorage.setItem('navigator_facilities', JSON.stringify(INITIAL_FACILITIES));
      }

      const storedSaved = localStorage.getItem('navigator_saved');
      if (storedSaved) {
        setSavedIds(JSON.parse(storedSaved));
      } else {
        setSavedIds(['f1', 'f4']); // Pre-seed two saved facilities
        localStorage.setItem('navigator_saved', JSON.stringify(['f1', 'f4']));
      }

      const storedPrefs = localStorage.getItem('navigator_prefs');
      if (storedPrefs) {
        setPreferences(JSON.parse(storedPrefs));
      }
    } catch (e) {
      console.error('Failed to load local storage', e);
      setFacilities(INITIAL_FACILITIES);
    }
  }, []);

  // Sync to local storage
  const syncFacilities = (newFacs: Facility[]) => {
    setFacilities(newFacs);
    localStorage.setItem('navigator_facilities', JSON.stringify(newFacs));
  };

  const handleToggleSave = (id: string) => {
    let nextSaved: string[];
    if (savedIds.includes(id)) {
      nextSaved = savedIds.filter((savedId) => savedId !== id);
    } else {
      nextSaved = [...savedIds, id];
    }
    setSavedIds(nextSaved);
    localStorage.setItem('navigator_saved', JSON.stringify(nextSaved));
  };

  const handleUpdatePreferences = (nextPrefs: UserPreferences) => {
    setPreferences(nextPrefs);
    localStorage.setItem('navigator_prefs', JSON.stringify(nextPrefs));
  };

  // 3. Action Handlers
  const handleExploreMap = (category?: FacilityCategory) => {
    setActiveTab('map');
    setMapMode('map');
    // If a specific category is requested, we could filter by it. We handle it via MapView's internally managed category
    // but we can also tweak state if we want to share category. For simplicity, entering map mode is already beautiful!
  };

  const handleReportFacility = (newFacData: Omit<Facility, 'id' | 'distance' | 'rating' | 'ratingCount' | 'reviews'>) => {
    const newFacility: Facility = {
      ...newFacData,
      id: `reported_${Date.now()}`,
      distance: Math.floor(150 + Math.random() * 800), // simulation
      rating: 5.0,
      ratingCount: 1,
      reviews: [
        {
          id: `r_init_${Date.now()}`,
          userName: 'System Reporter',
          userInitials: 'SR',
          rating: 5.0,
          timeAgo: 'Just now',
          content: 'Initial submission of this public facility. Verification is pending community approval.',
        }
      ]
    };

    const nextFacs = [newFacility, ...facilities];
    syncFacilities(nextFacs);
    alert(`Successfully reported "${newFacility.name}"! Community verification has been requested.`);
  };

  const handleWriteReview = (reviewData: Omit<Review, 'id' | 'timeAgo' | 'userInitials'>) => {
    if (!selectedFacility) return;

    const initials = reviewData.userName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'AN';

    const newReview: Review = {
      ...reviewData,
      id: `review_${Date.now()}`,
      timeAgo: 'Just now',
      userInitials: initials,
    };

    const updatedReviews = [newReview, ...(selectedFacility.reviews || [])];
    
    // Recalculate average rating
    const currentTotal = selectedFacility.rating * selectedFacility.ratingCount;
    const nextCount = selectedFacility.ratingCount + 1;
    const nextRating = parseFloat(((currentTotal + reviewData.rating) / nextCount).toFixed(1));

    const updatedFacility: Facility = {
      ...selectedFacility,
      rating: nextRating,
      ratingCount: nextCount,
      reviews: updatedReviews,
    };

    // Update in list
    const nextFacs = facilities.map((fac) => 
      fac.id === selectedFacility.id ? updatedFacility : fac
    );

    syncFacilities(nextFacs);
    setSelectedFacility(updatedFacility); // Refresh active detail view state
    alert('Thank you for your rating! Your cleanliness review has been published.');
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen text-on-background font-sans antialiased pb-24 relative max-w-7xl mx-auto flex flex-col">
      
      {/* 1. Header component (Hidden on Detail view or Map View) */}
      {!selectedFacility && (activeTab !== 'map' || mapMode === 'dashboard') && (
        <header className="sticky top-0 z-40 bg-[#f7f9fb] flex items-center justify-between px-4 py-3 border-b border-gray-100 transition-colors">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-primary/10 text-primary rounded-xl font-bold flex items-center justify-center">
              <Map size={22} />
            </span>
            <h1 className="font-headline-md text-xl sm:text-2xl font-black text-primary leading-none">Amenity Finder</h1>
          </div>
          <button 
            id="app-filters-trigger"
            onClick={() => setIsFilterOpen(true)}
            className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-white border border-transparent hover:border-gray-200 rounded-xl transition-all shadow-sm"
          >
            <SlidersHorizontal size={18} />
          </button>
        </header>
      )}

      {/* 2. Primary Layout Stage */}
      <main className="flex-1 px-4 py-2 relative">
        <AnimatePresence mode="wait">
          {selectedFacility ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <DetailView
                facility={selectedFacility}
                isSaved={savedIds.includes(selectedFacility.id)}
                onToggleSave={handleToggleSave}
                onBack={() => setSelectedFacility(null)}
                onWriteReview={() => setIsReviewOpen(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab + (activeTab === 'map' ? mapMode : '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="w-full"
            >
              {activeTab === 'map' && (
                mapMode === 'dashboard' ? (
                  <HomeDashboard
                    preferences={preferences}
                    setPreferences={handleUpdatePreferences}
                    onExploreMap={handleExploreMap}
                  />
                ) : (
                  <div className="absolute inset-0 h-[80vh] sm:h-[85vh]">
                    <MapView
                      facilities={facilities}
                      onSelectFacility={setSelectedFacility}
                      preferences={preferences}
                    />
                    {/* Floating back to Dashboard icon */}
                    <button
                      id="back-to-dashboard-btn"
                      onClick={() => setMapMode('dashboard')}
                      className="absolute top-4 left-4 z-20 bg-white text-gray-700 hover:text-primary px-3.5 py-2 rounded-xl shadow-lg flex items-center gap-1.5 font-bold text-xs border border-gray-150 active:scale-95 transition-all"
                    >
                      <span>←</span>
                      <span>Dashboard</span>
                    </button>
                  </div>
                )
              )}

              {activeTab === 'list' && (
                <ListView
                  facilities={facilities}
                  onSelectFacility={setSelectedFacility}
                  onOpenFilters={() => setIsFilterOpen(true)}
                  preferences={preferences}
                />
              )}

              {activeTab === 'saved' && (
                <SavedView
                  facilities={facilities}
                  savedIds={savedIds}
                  onSelectFacility={setSelectedFacility}
                  onToggleSave={handleToggleSave}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileView
                  preferences={preferences}
                  setPreferences={handleUpdatePreferences}
                  onOpenReportModal={() => setIsReportOpen(true)}
                  reportedFacilities={facilities.filter((f) => f.id.startsWith('reported_'))}
                  onSelectFacility={setSelectedFacility}
                  savedIdsCount={savedIds.length}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Floating Report Amenity FAB button (Shown only on List or Bento dashboard tabs) */}
      {!selectedFacility && (activeTab === 'list' || (activeTab === 'map' && mapMode === 'dashboard')) && (
        <div className="fixed bottom-24 right-4 z-40 group">
          <button
            id="report-facility-fab-main"
            onClick={() => setIsReportOpen(true)}
            className="w-14 h-14 bg-primary text-white rounded-2xl shadow-xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            title="Report new facility"
          >
            <Plus size={24} />
          </button>
          {/* Tooltip */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-950 text-white px-3 py-1.5 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md font-bold">
            Report Facility
          </span>
        </div>
      )}

      {/* 4. Bottom Tab Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-7xl mx-auto h-16 bg-white border-t border-gray-150 flex justify-around items-center px-4 z-50">
        
        {/* Tab 1: Map/Home */}
        <button
          id="nav-tab-map"
          onClick={() => {
            setActiveTab('map');
            setSelectedFacility(null);
          }}
          className={`flex flex-col items-center justify-center py-1 transition-all duration-150 ${
            activeTab === 'map' ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <div className={`flex flex-col items-center justify-center px-6 py-1.5 rounded-full transition-all ${
            activeTab === 'map' ? 'bg-[#dbe1ff] text-primary' : ''
          }`}>
            <Map size={18} className={activeTab === 'map' ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
            <span className="text-[10px] font-bold mt-1">Map</span>
          </div>
        </button>

        {/* Tab 2: List */}
        <button
          id="nav-tab-list"
          onClick={() => {
            setActiveTab('list');
            setSelectedFacility(null);
          }}
          className={`flex flex-col items-center justify-center py-1 transition-all duration-150 ${
            activeTab === 'list' ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <div className={`flex flex-col items-center justify-center px-6 py-1.5 rounded-full transition-all ${
            activeTab === 'list' ? 'bg-[#dbe1ff] text-primary' : ''
          }`}>
            <List size={18} className={activeTab === 'list' ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
            <span className="text-[10px] font-bold mt-1">List</span>
          </div>
        </button>

        {/* Tab 3: Saved */}
        <button
          id="nav-tab-saved"
          onClick={() => {
            setActiveTab('saved');
            setSelectedFacility(null);
          }}
          className={`flex flex-col items-center justify-center py-1 transition-all duration-150 ${
            activeTab === 'saved' ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <div className={`flex flex-col items-center justify-center px-6 py-1.5 rounded-full transition-all ${
            activeTab === 'saved' ? 'bg-[#dbe1ff] text-primary' : ''
          }`}>
            <Bookmark size={18} className={activeTab === 'saved' ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
            <span className="text-[10px] font-bold mt-1">Saved</span>
          </div>
        </button>

        {/* Tab 4: Profile */}
        <button
          id="nav-tab-profile"
          onClick={() => {
            setActiveTab('profile');
            setSelectedFacility(null);
          }}
          className={`flex flex-col items-center justify-center py-1 transition-all duration-150 ${
            activeTab === 'profile' ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <div className={`flex flex-col items-center justify-center px-6 py-1.5 rounded-full transition-all ${
            activeTab === 'profile' ? 'bg-[#dbe1ff] text-primary' : ''
          }`}>
            <User size={18} className={activeTab === 'profile' ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
            <span className="text-[10px] font-bold mt-1">Profile</span>
          </div>
        </button>
      </nav>

      {/* 5. Modals Render Group */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        preferences={preferences}
        setPreferences={handleUpdatePreferences}
      />

      <ReportFacilityModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        onSubmit={handleReportFacility}
      />

      {selectedFacility && (
        <WriteReviewModal
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          onSubmit={handleWriteReview}
          facilityName={selectedFacility.name}
        />
      )}
    </div>
  );
}
