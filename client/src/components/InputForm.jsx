import { useState } from 'react';
import { MapPin, Calendar, DollarSign, Sparkles, Loader2 } from 'lucide-react';

const InputForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: '',
    travelType: 'solo',
    interests: []
  });
  
  const [error, setError] = useState('');

  const travelTypes = [
    { id: 'solo', label: 'Solo', icon: '👤' },
    { id: 'couple', label: 'Couple', icon: '💑' },
    { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
    { id: 'friends', label: 'Friends', icon: '🍻' }
  ];

  const interestOptions = [
    'Adventure', 'Food', 'Culture', 'Relaxation', 'Shopping', 'Nature', 'Nightlife'
  ];

  const toggleInterest = (interest) => {
    setFormData(prev => {
      if (prev.interests.includes(interest)) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!formData.destination.trim()) return setError('Destination is required');
    if (!formData.days || formData.days < 1 || formData.days > 30) return setError('Invalid number of days (1-30)');
    if (!formData.budget || formData.budget < 100) return setError('Budget must be at least 100');
    if (formData.interests.length === 0) return setError('Select at least one interest');

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6 space-y-6">
      <div className="space-y-5">
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Where do you want to go?</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-blue-500" />
            </div>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleInputChange}
              className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
              placeholder="e.g., Bali, Paris, Tokyo"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Duration</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-blue-500" />
              </div>
              <input
                type="number"
                name="days"
                min="1"
                max="30"
                value={formData.days}
                onChange={handleInputChange}
                className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                placeholder="Days"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Budget</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-blue-500" />
              </div>
              <input
                type="number"
                name="budget"
                min="100"
                value={formData.budget}
                onChange={handleInputChange}
                className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                placeholder="Total ($)"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Who's traveling?</label>
          <div className="grid grid-cols-2 gap-2.5">
            {travelTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, travelType: type.id }))}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all duration-200 ${
                  formData.travelType === type.id
                    ? 'border-blue-500 bg-blue-50/50 text-blue-700 shadow-sm ring-1 ring-blue-500'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg">{type.icon}</span>
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
           <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-700">Interests</label>
            <span className="text-xs text-gray-400 font-medium">Select multiple</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((interest) => {
              const isSelected = formData.interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200/50'
                      : 'bg-white border text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 text-red-600 border border-red-100 text-sm font-medium flex items-center gap-2">
          <span className="text-red-500">⚠</span> {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 px-4 mt-2 rounded-xl text-white font-bold text-lg bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 shadow-lg shadow-blue-500/25 transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2.5"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin h-5 w-5" /> Designing Itinerary...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" /> Generate Magic Plan
          </>
        )}
      </button>
    </form>
  );
};

export default InputForm;
