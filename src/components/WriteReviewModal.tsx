import { useState, FormEvent } from 'react';
import { X, Star } from 'lucide-react';
import { Review } from '../types';

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (review: Omit<Review, 'id' | 'timeAgo' | 'userInitials'>) => void;
  facilityName: string;
}

export default function WriteReviewModal({ isOpen, onClose, onSubmit, facilityName }: WriteReviewModalProps) {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    onSubmit({
      userName: userName.trim() || 'Anonymous Resident',
      rating,
      content: content.trim(),
    });

    // Reset fields
    setUserName('');
    setRating(5);
    setContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div 
        id="write-review-modal"
        className="w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-950">Write a Review</h3>
            <p className="text-xs text-gray-500 line-clamp-1">For {facilityName}</p>
          </div>
          <button 
            id="close-review-modal"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Your Name
            </label>
            <input 
              id="reviewer-name-input"
              type="text"
              placeholder="e.g. Alex Rivera (Optional)"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm text-gray-800 font-medium"
            />
          </div>

          {/* Star Selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Cleanliness & Quality Rating
            </label>
            <div className="flex items-center gap-1.5 py-1">
              {[1, 2, 3, 4, 5].map((star) => {
                const isSelected = star <= (hoverRating ?? rating);
                return (
                  <button
                    key={star}
                    id={`star-btn-${star}`}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 text-yellow-400 hover:scale-110 active:scale-95 transition-all focus:outline-none"
                  >
                    <Star 
                      size={32} 
                      className={`transition-all duration-150`}
                      fill={isSelected ? 'currentColor' : 'transparent'} 
                      strokeWidth={1.5}
                    />
                  </button>
                );
              })}
              <span className="ml-2 text-sm font-bold text-gray-700">
                {rating}.0 / 5.0
              </span>
            </div>
          </div>

          {/* Text Area */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Your Review
            </label>
            <textarea
              id="review-content-input"
              required
              rows={4}
              placeholder="How clean was the facility? Did everything work properly?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm text-gray-800 font-medium"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              id="cancel-review-btn"
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-sm font-bold text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              id="submit-review-btn"
              type="submit"
              disabled={!content.trim()}
              className="flex-1 py-3 text-sm font-bold text-white bg-primary hover:bg-primary-container disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl transition-colors shadow-md"
            >
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
