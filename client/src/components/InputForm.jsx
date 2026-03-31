import { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, IndianRupee, Sparkles, Loader2, RotateCcw, Building2 } from 'lucide-react';

const InputForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('planora_formData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved form data", e);
      }
    }
    return {
      origin: '',
      destination: '',
      startDate: '',
      endDate: '',
      budget: '',
      travelType: 'solo',
      interests: []
    };
  });
  
  const [error, setError] = useState('');
  
  // Autocomplete states
  const [originSuggestions, setOriginSuggestions] = useState([]);
  const [destSuggestions, setDestSuggestions] = useState([]);
  const [showOriginDropdown, setShowOriginDropdown] = useState(false);
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const originRef = useRef(null);
  const destRef = useRef(null);

  const travelTypes = [
    { id: 'solo', label: 'Solo', icon: '👤' },
    { id: 'couple', label: 'Couple', icon: '💑' },
    { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
    { id: 'friends', label: 'Friends', icon: '🍻' }
  ];

  const interestOptions = [
    'Adventure', 'Food', 'Culture', 'Relaxation', 'Shopping', 'Nature', 'Nightlife'
  ];

  // Persist formData
  useEffect(() => {
    localStorage.setItem('planora_formData', JSON.stringify(formData));
  }, [formData]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (originRef.current && !originRef.current.contains(event.target)) {
        setShowOriginDropdown(false);
      }
      if (destRef.current && !destRef.current.contains(event.target)) {
        setShowDestDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchSuggestions = async (query, type) => {
    if (query.length < 2) {
      if (type === 'origin') setOriginSuggestions([]);
      else setDestSuggestions([]);
      return;
    }
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=5&language=en&format=json`);
      const data = await res.json();
      const results = data.results || [];
      if (type === 'origin') setOriginSuggestions(results);
      if (type === 'dest') setDestSuggestions(results);
    } catch (err) {
      console.error("Geocoding error", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'origin') {
      setShowOriginDropdown(true);
      fetchSuggestions(value, 'origin');
    }
    if (name === 'destination') {
      setShowDestDropdown(true);
      fetchSuggestions(value, 'dest');
    }
  };

  const selectSuggestion = (suggestion, type) => {
    const formatted = `${suggestion.name}, ${suggestion.admin1 ? suggestion.admin1 + ', ' : ''}${suggestion.country}`;
    if (type === 'origin') {
      setFormData(prev => ({ ...prev, origin: formatted }));
      setShowOriginDropdown(false);
    } else {
      setFormData(prev => ({ ...prev, destination: formatted }));
      setShowDestDropdown(false);
    }
  };

  const toggleInterest = (interest) => {
    setFormData(prev => {
      if (prev.interests.includes(interest)) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  };

  const handleReset = () => {
    setFormData({
      origin: '',
      destination: '',
      startDate: '',
      endDate: '',
      budget: '',
      travelType: 'solo',
      interests: []
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!formData.origin.trim()) return setError('Origin is required');
    if (!formData.destination.trim()) return setError('Destination is required');
    if (!formData.startDate) return setError('Start Date is required');
    if (!formData.endDate) return setError('End Date is required');
    
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end < start) return setError('End Date cannot be before Start Date');
    
    if (!formData.budget || formData.budget < 1000) return setError('Budget must be at least ₹1000');
    if (formData.interests.length === 0) return setError('Select at least one interest');

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6 space-y-6">
      <div className="flex justify-between items-center bg-gray-50 -mx-6 -mt-6 p-6 rounded-t-2xl border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          🗺️ Trip Details
        </h2>
        <button
          type="button"
          onClick={handleReset}
          className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 text-sm font-medium"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>

      <div className="space-y-5">
        
        {/* Origin Autocomplete */}
        <div ref={originRef} className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Where are you starting from?</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Building2 className="h-5 w-5 text-blue-500" />
            </div>
            <input
              type="text"
              name="origin"
              value={formData.origin}
              onChange={handleInputChange}
              onFocus={() => setShowOriginDropdown(true)}
              className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
              placeholder="e.g., Mumbai, New York"
              autoComplete="off"
            />
          </div>
          {showOriginDropdown && originSuggestions.length > 0 && (
            <ul className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {originSuggestions.map(s => (
                <li key={s.id} onClick={() => selectSuggestion(s, 'origin')} className="p-3 hover:bg-blue-50 cursor-pointer text-sm border-b last:border-0 border-gray-100 transition-colors">
                  <strong className="text-gray-800">{s.name}</strong>
                  <span className="text-gray-500 block text-xs">{s.admin1 ? s.admin1 + ', ' : ''}{s.country}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Destination Autocomplete */}
        <div ref={destRef} className="relative">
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
              onFocus={() => setShowDestDropdown(true)}
              className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
              placeholder="e.g., Bali, Paris, Goa"
              autoComplete="off"
            />
          </div>
          {showDestDropdown && destSuggestions.length > 0 && (
            <ul className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {destSuggestions.map(s => (
                <li key={s.id} onClick={() => selectSuggestion(s, 'dest')} className="p-3 hover:bg-blue-50 cursor-pointer text-sm border-b last:border-0 border-gray-100 transition-colors">
                  <strong className="text-gray-800">{s.name}</strong>
                  <span className="text-gray-500 block text-xs">{s.admin1 ? s.admin1 + ', ' : ''}{s.country}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-blue-500" />
              </div>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-blue-500" />
              </div>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                min={formData.startDate}
                className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm text-sm"
              />
            </div>
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Budget (INR)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <IndianRupee className="h-5 w-5 text-blue-500" />
            </div>
            <input
              type="number"
              name="budget"
              min="1000"
              value={formData.budget}
              onChange={handleInputChange}
              className="pl-11 block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3.5 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
              placeholder="Total Budget (₹)"
            />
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
