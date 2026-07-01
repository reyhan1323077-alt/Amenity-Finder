import { Bookmark, Star, Navigation, MapPin, Trash2, HeartHandshake } from 'lucide-react';
import { Facility } from '../types';

interface SavedViewProps {
  facilities: Facility[];
  savedIds: string[];
  onSelectFacility: (facility: Facility) => void;
  onToggleSave: (id: string) => void;
}

export default function SavedView({ facilities, savedIds, onSelectFacility, onToggleSave }: SavedViewProps) {
  const savedFacilities = facilities.filter((fac) => savedIds.includes(fac.id));

  return (
    <div className="w-full">
      <section className="mb-6">
        <h2 className="font-headline-lg text-xl sm:text-2xl font-bold text-gray-900 mb-1.5 flex items-center gap-2">
          <Bookmark className="text-primary fill-current" size={24} />
          Saved Amenities
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 font-medium">
          Quick access to your preferred restrooms, drinking fountains, and rest areas. Saved items work offline.
        </p>
      </section>

      {savedFacilities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedFacilities.map((fac) => (
            <div
              key={fac.id}
              id={`saved-card-${fac.id}`}
              onClick={() => onSelectFacility(fac)}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col p-4 hover:border-primary/45 cursor-pointer hover:shadow-md transition-all duration-150 relative group"
            >
              {/* Unsave button overlay */}
              <button
                id={`unsave-btn-${fac.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(fac.id);
                }}
                className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm border border-gray-150 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all shadow-sm z-20"
                title="Remove from saved"
              >
                <Trash2 size={16} />
              </button>

              <div className="flex gap-4">
                <img
                  src={fac.imageUrl}
                  alt={fac.name}
                  className="w-20 h-20 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                    {fac.category}
                  </span>
                  <h3 className="font-bold text-gray-900 text-sm mt-1.5 truncate font-headline-md leading-normal group-hover:text-primary transition-colors">
                    {fac.name}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-medium truncate mt-0.5 flex items-center gap-0.5">
                    <MapPin size={10} className="text-gray-400" />
                    {fac.locationName}
                  </p>
                </div>
              </div>

              {/* Footer row with status & directions */}
              <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center text-yellow-400">
                    <Star size={12} fill="currentColor" />
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">{fac.rating.toFixed(1)}</span>
                  <span className="text-[10px] text-gray-400 font-medium">({fac.ratingCount})</span>
                </div>

                <div className="flex gap-2">
                  <button
                    id={`saved-directions-btn-${fac.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Opening navigation directions to ${fac.name} (${fac.distance}m).`);
                    }}
                    className="px-3.5 py-1.5 bg-gray-100 text-gray-700 hover:bg-primary hover:text-white rounded-full text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                  >
                    <Navigation size={11} className="fill-current" />
                    Directions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <Bookmark className="mx-auto text-gray-300 mb-3" size={48} />
          <h3 className="text-base font-bold text-gray-800">No saved facilities yet</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            Bookmarked restrooms, fountains, and other locations will appear here for fast offline navigation.
          </p>
          <div className="mt-6 p-4 bg-blue-50/50 border border-blue-100 rounded-xl max-w-md mx-auto flex gap-3 text-left">
            <HeartHandshake className="text-primary flex-shrink-0" size={20} />
            <div>
              <h4 className="text-xs font-bold text-blue-900">Saving is easy</h4>
              <p className="text-[11px] text-blue-700 leading-relaxed mt-0.5">
                Simply click on any facility card, look for the bookmark icon at the top of the details page, and toggle it on!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
