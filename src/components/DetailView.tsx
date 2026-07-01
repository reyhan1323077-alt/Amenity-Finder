import { ArrowLeft, Share2, Bookmark, MapPin, Phone, Map, Star, StarHalf, MessageSquarePlus } from 'lucide-react';
import { Facility, Review } from '../types';

interface DetailViewProps {
  facility: Facility;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onBack: () => void;
  onWriteReview: () => void;
}

export default function DetailView({ facility, isSaved, onToggleSave, onBack, onWriteReview }: DetailViewProps) {
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: facility.name,
        text: `Check out this public facility: ${facility.name} - ${facility.locationName}`,
        url: window.location.href
      }).catch(console.error);
    } else {
      // Fallback
      navigator.clipboard.writeText(window.location.href);
      alert('Link to facility copied to your clipboard!');
    }
  };

  const handleCall = () => {
    if (facility.phone) {
      window.location.href = `tel:${facility.phone}`;
    } else {
      alert('No phone number registered for this public facility.');
    }
  };

  const handleDirections = () => {
    alert(`Opening navigation directions to ${facility.name} (${facility.distance}m away).`);
  };

  // Helper to render cleanliness stars
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.4 && rating % 1 <= 0.8;
    const totalStars = 5;

    for (let i = 1; i <= totalStars; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={16} className="text-amber-500 fill-current" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarHalf key={i} size={16} className="text-amber-500 fill-current" />);
      } else {
        stars.push(<Star key={i} size={16} className="text-gray-300" />);
      }
    }
    return stars;
  };

  // Helper to get feature badge color schemes
  const getFeatureBadgeColors = (feature: string) => {
    const fLower = feature.toLowerCase();
    if (fLower.includes('changing') || fLower.includes('table') || fLower.includes('baby')) {
      return 'bg-[#e8f5e9] text-[#2e7d32] border-[#c8e6c9]'; // green
    }
    if (fLower.includes('accessible') || fLower.includes('wheelchair') || fLower.includes('lift')) {
      return 'bg-[#e3f2fd] text-[#1565c0] border-[#bbdefb]'; // blue
    }
    if (fLower.includes('private') || fLower.includes('lock') || fLower.includes('gender')) {
      return 'bg-[#f3e5f5] text-[#7b1fa2] border-[#e1bee7]'; // purple
    }
    if (fLower.includes('nursing') || fLower.includes('filtered') || fLower.includes('water')) {
      return 'bg-[#fff3e0] text-[#ef6c00] border-[#ffe0b2]'; // orange
    }
    return 'bg-gray-100 text-gray-700 border-gray-200'; // neutral gray
  };

  const getFeatureEmoji = (feature: string) => {
    const fLower = feature.toLowerCase();
    if (fLower.includes('table') || fLower.includes('changing')) return '🍼';
    if (fLower.includes('accessible') || fLower.includes('wheelchair')) return '♿';
    if (fLower.includes('lift')) return '🛗';
    if (fLower.includes('private') || fLower.includes('lock')) return '🔒';
    if (fLower.includes('nursing')) return '🤱';
    if (fLower.includes('filtered')) return '💧';
    if (fLower.includes('scenic')) return '🌅';
    if (fLower.includes('free')) return '🎁';
    return '✨';
  };

  return (
    <div className="w-full">
      {/* 1. Header Toolbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <button 
            id="back-to-list-btn"
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center text-primary hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-primary font-headline-md leading-normal">Amenity Finder</h1>
        </div>
        <div className="flex items-center gap-1.5">
          <button 
            id="share-facility-btn"
            onClick={handleShare}
            className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-900 rounded-full transition-all"
            title="Share facility"
          >
            <Share2 size={18} />
          </button>
          <button 
            id="bookmark-toggle-btn"
            onClick={() => onToggleSave(facility.id)}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all border border-transparent ${
              isSaved 
                ? 'text-primary bg-blue-50 border-blue-100 hover:bg-blue-100' 
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
            }`}
            title="Save facility"
          >
            <Bookmark size={18} className={isSaved ? 'fill-current' : ''} />
          </button>
        </div>
      </header>

      {/* 2. Hero Image Banner Section */}
      <section className="relative w-full h-64 sm:h-80 md:h-96 bg-gray-200 overflow-hidden rounded-b-2xl shadow-sm">
        <img 
          src={facility.imageUrl} 
          alt={facility.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
        
        {/* Floating title copy overlay */}
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-secondary text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              Open Now
            </span>
            {facility.isClosingSoon && (
              <span className="bg-red-600 text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm animate-pulse">
                Closing Soon
              </span>
            )}
          </div>
          <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mb-1 text-white leading-tight">
            {facility.name}
          </h2>
          <div className="flex items-center gap-1 text-white/95 text-xs font-semibold">
            <MapPin size={13} className="text-white/80" />
            <span>{facility.locationName}</span>
          </div>
        </div>
      </section>

      {/* 3. Main Content Grid Details */}
      <div className="px-4 py-6 space-y-6 max-w-4xl mx-auto">
        {/* Bento: Location Address and Cleanliness score rows */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Address card */}
          <div className="md:col-span-2 bg-white border border-gray-200 p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <div>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                Location Address
              </h3>
              <p className="font-sans text-sm sm:text-base text-gray-800 font-semibold leading-relaxed">
                {facility.address}
              </p>
            </div>
            
            <div className="mt-5 flex gap-3">
              <button 
                id="call-facility-btn"
                onClick={handleCall}
                className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <Phone size={14} /> Call Facility
              </button>
              <button 
                id="map-directions-btn"
                onClick={handleDirections}
                className="flex-1 bg-primary text-white hover:bg-primary-container py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <Map size={14} /> Navigate Map
              </button>
            </div>
          </div>

          {/* Rating score bento card */}
          <div className="bg-white border border-gray-200 p-5 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              Cleanliness Score
            </h3>
            <div className="text-4xl font-extrabold text-primary font-headline-md">
              {facility.rating.toFixed(1)}
            </div>
            <div className="flex items-center gap-0.5 mt-1 text-amber-500">
              {renderStars(facility.rating)}
            </div>
            <p className="text-[11px] text-gray-500 font-semibold mt-2 leading-none">
              Based on {facility.ratingCount} verified reviews
            </p>
          </div>
        </section>

        {/* 4. Facility Features list block */}
        <section className="bg-white border border-gray-200 p-5 rounded-2xl shadow-sm">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4">
            Facility Features
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {facility.features.map((feat) => (
              <div
                key={feat}
                className={`flex items-center gap-2 px-4 py-3 rounded-full border text-xs font-bold shadow-sm ${getFeatureBadgeColors(feat)}`}
              >
                <span>{getFeatureEmoji(feat)}</span>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. User Reviews List and interaction */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
              Recent Reviews
            </h3>
            <button 
              id="write-review-trigger-btn"
              onClick={onWriteReview}
              className="text-primary hover:text-primary-container text-xs font-bold flex items-center gap-1 hover:underline"
            >
              <MessageSquarePlus size={14} /> Write a Review
            </button>
          </div>

          <div className="space-y-3">
            {facility.reviews && facility.reviews.length > 0 ? (
              facility.reviews.map((review) => (
                <article 
                  key={review.id} 
                  id={`review-item-${review.id}`}
                  className="bg-white border border-gray-150 p-4 rounded-xl shadow-sm space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-container text-white flex items-center justify-center font-bold text-xs">
                        {review.userInitials}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-xs">{review.userName}</h4>
                        <p className="text-[10px] text-gray-400 font-medium">{review.timeAgo}</p>
                      </div>
                    </div>

                    <div className="flex items-center text-amber-500 gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star 
                          key={idx} 
                          size={12} 
                          className={idx < review.rating ? 'fill-current text-amber-500' : 'text-gray-300'} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 text-xs font-medium leading-relaxed font-sans pl-1">
                    {review.content}
                  </p>
                </article>
              ))
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-xs text-gray-500 font-medium">No reviews written for this facility yet.</p>
                <button
                  id="write-first-review-btn"
                  onClick={onWriteReview}
                  className="mt-2 text-primary font-bold text-xs hover:underline"
                >
                  Be the first to review!
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
