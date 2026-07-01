import { useState, FormEvent } from 'react';
import { X, Check, MapPin, Building, Info } from 'lucide-react';
import { Facility, FacilityCategory } from '../types';

interface ReportFacilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (facility: Omit<Facility, 'id' | 'distance' | 'rating' | 'ratingCount' | 'reviews'>) => void;
}

export default function ReportFacilityModal({ isOpen, onClose, onSubmit }: ReportFacilityModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<FacilityCategory>('restroom');
  const [locationName, setLocationName] = useState('');
  const [address, setAddress] = useState('');
  const [openStatus, setOpenStatus] = useState('Open Now');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [customFeature, setCustomFeature] = useState('');

  if (!isOpen) return null;

  const availableFeatures = [
    'Accessible',
    'Baby Care',
    'Filtered',
    'Lift Access',
    'Private',
    'Nursing Area',
    'Changing Table',
    'Compost Bin',
    'Free Products',
    'Scenic View',
    'Power Socket',
  ];

  const handleToggleFeature = (feature: string) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  const handleAddCustomFeature = () => {
    if (customFeature.trim() && !selectedFeatures.includes(customFeature.trim())) {
      setSelectedFeatures([...selectedFeatures, customFeature.trim()]);
      setCustomFeature('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !address.trim()) return;

    // Default imagery based on category
    let imageUrl = 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=500&q=80'; // fallback
    if (category === 'restroom') {
      imageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8_o3rgFJ7lTCUq4PY4B6cFd15hgWGCOpZldj_mbUcdNlebGwSjGwsDb6nnyW1_6rOJb9mVfKURwgDTBdOubqKZEhxeBewpskgcVFv-d1M1DOJNx_HwDiV_rXUYhJ0HOUQF_CO4kMQ0KLlTPK7HAVw9vSUDEzOex5pkFVJYZGjcNEQYnQZGxP4OAuVAvLvWuLDI6v1vruSNY5LNR3cjSzngPV5mli9xcoVg0d2s_Obtkr4SXM0qJzHn-FWHfpaQGdZdIgTQaZvFIk';
    } else if (category === 'fountain') {
      imageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC95WiXn3Sl1mhYVILmQcifAl9dY_3_zi7sumb4WuOmuzXrdst25yKovN_V4W-ewk2ggBOmfWtmqUd5muMj9ss7X1kPsL6CM10H_vP4NEL7CsbTUN7fVM4FJzwskixO4BogLcxnVRDZcaFT_gOI2tyBFdQZCJyPjkOodTAoMkMcWdSPVc12c2q51tRgBA2qgYF8s3cQNXkZadT2MbsI7VM5fJ4k1lhIgVX1ks6cSOgv9nWdPS4SoH9X7uTbut0v3YzLXuqU4o1u0PM';
    } else if (category === 'family') {
      imageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzZXtqiqexTv3rAVBFLJGZ6jkY7sCMV59X0yVmAZU1ZRr79vaFZDsFBBS7ck6CwBLZ3eT2oEGL5CeaGY5Y-G_2pzGxGRw9A7l97xB4McoUIiG2_RUGTMDL2twmhGu1ViSwIUrlbzLoEbgXc_AJy6hCh5RrvD_4XfLHNbFvLr-y3W2nmtxSRrJ9IMkSRwEW49v6YJyEYxbpwwgcOzKPnsXjDV7UuUEdRAtN0zLzSOzmd74ilnLCo010b9RIerqG2e47z-cYmASJd6E';
    }

    // Placing randomly on map for visualization (pins)
    const randomLatitude = 20 + Math.random() * 50; // between 20% and 70%
    const randomLongitude = 20 + Math.random() * 60; // between 20% and 80%

    onSubmit({
      name: name.trim(),
      category,
      locationName: locationName.trim() || 'Ground Level',
      address: address.trim(),
      openStatus: openStatus.trim() || 'Open Now',
      isOpen: true,
      features: selectedFeatures.length > 0 ? selectedFeatures : ['Public Access'],
      imageUrl,
      latitude: randomLatitude,
      longitude: randomLongitude,
    });

    // Reset fields
    setName('');
    setCategory('restroom');
    setLocationName('');
    setAddress('');
    setOpenStatus('Open Now');
    setSelectedFeatures([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div 
        id="report-facility-modal"
        className="w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h3 className="text-xl font-bold text-gray-950 font-headline-md">Report New Public Facility</h3>
            <p className="text-xs text-gray-500">Help the community by sharing verified public amenities.</p>
          </div>
          <button 
            id="close-report-modal"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[75vh] custom-scrollbar">
          {/* Facility Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Facility Name *
            </label>
            <input 
              id="report-name-input"
              type="text"
              required
              placeholder="e.g. Broadway Public Restroom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm text-gray-800 font-medium"
            />
          </div>

          {/* Category selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'restroom', label: '🚻 Restroom' },
                { id: 'fountain', label: '💧 Fountain' },
                { id: 'bench', label: '🪑 Bench' },
                { id: 'family', label: '🍼 Family Room' },
                { id: 'period', label: '🩺 Period Dispenser' },
                { id: 'trash', label: '🗑️ Trash Can' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  id={`report-category-select-${cat.id}`}
                  type="button"
                  onClick={() => setCategory(cat.id as FacilityCategory)}
                  className={`py-2.5 px-3 text-xs font-semibold rounded-lg border text-left transition-all ${
                    category === cat.id 
                      ? 'bg-blue-50 border-primary text-primary shadow-sm'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Street Address */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Street Address *
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                id="report-address-input"
                type="text"
                required
                placeholder="e.g. 150 Amsterdam Ave, New York, NY 10023"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm text-gray-800 font-medium"
              />
            </div>
          </div>

          {/* Floor / Indoor Location details */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Floor / Spot Details (Optional)
            </label>
            <div className="relative">
              <Building className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                id="report-location-details-input"
                type="text"
                placeholder="e.g. Floor 2, near Platform 9 or Library Basement Level"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm text-gray-800 font-medium"
              />
            </div>
          </div>

          {/* Access status / Open hours */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Access Hours
            </label>
            <input 
              id="report-open-status-input"
              type="text"
              placeholder="e.g. Open now until 10 PM, or 24/7 Access"
              value={openStatus}
              onChange={(e) => setOpenStatus(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm text-gray-800 font-medium"
            />
          </div>

          {/* Feature chips */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Features
            </label>
            <div className="flex flex-wrap gap-1.5 py-1">
              {availableFeatures.map((feat) => {
                const isSelected = selectedFeatures.includes(feat);
                return (
                  <button
                    key={feat}
                    id={`report-feature-chip-${feat.replace(/\s+/g, '-').toLowerCase()}`}
                    type="button"
                    onClick={() => handleToggleFeature(feat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      isSelected 
                        ? 'bg-primary text-white border-primary'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {feat}
                  </button>
                );
              })}
            </div>

            {/* Custom features */}
            <div className="flex gap-2 pt-2">
              <input
                id="report-custom-feature-input"
                type="text"
                placeholder="Add other feature..."
                value={customFeature}
                onChange={(e) => setCustomFeature(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomFeature();
                  }
                }}
                className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium focus:border-primary outline-none"
              />
              <button
                id="add-custom-feature-btn"
                type="button"
                onClick={handleAddCustomFeature}
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-lg transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex gap-2.5 items-start">
            <Info className="text-blue-600 mt-0.5 flex-shrink-0" size={16} />
            <p className="text-[11px] text-blue-800 leading-normal font-medium">
              We place reported facilities on the map coordinate grid automatically. Your contribution will be verified by nearby community members.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
            <button
              id="cancel-report-btn"
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-sm font-bold text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              id="submit-report-btn"
              type="submit"
              disabled={!name.trim() || !address.trim()}
              className="flex-1 py-3 text-sm font-bold text-white bg-primary hover:bg-primary-container disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl transition-colors shadow-md"
            >
              Report Facility
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
