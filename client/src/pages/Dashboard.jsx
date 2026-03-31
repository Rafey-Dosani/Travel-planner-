import { useState } from 'react';
import InputForm from '../components/InputForm';
import BudgetBreakdown from '../components/BudgetBreakdown';
import ItineraryCard from '../components/ItineraryCard';
import Recommendations from '../components/Recommendations';
import WeatherWidget from '../components/WeatherWidget';
import PackingList from '../components/PackingList';
import { Hotel, Utensils } from 'lucide-react';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [lastParams, setLastParams] = useState(null);

  const handleGeneratePlan = async (formData) => {
    setIsLoading(true);
    setLastParams(formData);
    try {
      const response = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      
      if (!response.ok || !result.success) {
         throw new Error(result.error || 'Failed to generate travel plan');
      }
      // Assuming valid JSON returned by gemini matching the schema setup in backend.
      setItinerary(result.data);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Unable to generate travel plan. Please check your backend server API key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveTrip = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('http://localhost:5000/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: lastParams?.destination || 'My Smart Trip',
          days: lastParams?.days || 3,
          type: lastParams?.travelType || 'Custom',
          itinerary_data: itinerary
        })
      });
      const result = await response.json();
      if (result.success) alert("⭐ Trip saved successfully to your Saved Adventures!");
      else throw new Error(result.error);
    } catch (err) {
      alert("Failed to save: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="mb-10 text-center lg:text-left">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
          Where to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">next?</span>
        </h1>
        <p className="mt-3 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 font-medium">
          Let our AI craft the perfect, hyper-personalized itinerary for your dream vacation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
          <InputForm onSubmit={handleGeneratePlan} isLoading={isLoading} />
        </div>
        
        <div className="lg:col-span-8">
          {!itinerary && !isLoading && (
            <div className="h-full min-h-[500px] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-center p-8 bg-white/40 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-blue-100 to-teal-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <span className="text-5xl drop-shadow-sm">🏝️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 tracking-tight">Ready to explore?</h3>
              <p className="text-gray-500 max-w-md text-lg">
                Fill out the form on the left and our AI agent will create a completely customized, optimal travel plan in seconds.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="h-full min-h-[500px] rounded-3xl flex flex-col items-center justify-center text-center p-8 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
              <div className="relative w-28 h-28 mb-10">
                 {/* Glowing effects */}
                <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse"></div>
                <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-3xl animate-bounce">✈️</div>
              </div>
              <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500 mb-3 tracking-tight">
                Crafting your dream trip...
              </h3>
              <p className="text-gray-500 text-lg max-w-md">
                Analyzing optimal routes, discovering hidden gems, and calculating budget.
              </p>
            </div>
          )}

          {itinerary && !isLoading && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Top Row: Weather & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                <WeatherWidget data={itinerary?.weather} />
                <BudgetBreakdown data={itinerary?.budget} />
              </div>

              {/* Itinerary */}
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative">
                <button 
                  onClick={handleSaveTrip} 
                  disabled={isSaving} 
                  className="absolute top-8 right-8 z-10 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-100 font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "❤ Save to Favorites"}
                </button>
                
                <h3 className="text-3xl font-black text-gray-900 mb-10 tracking-tight">Your Daily Itinerary</h3>
                <div className="space-y-4">
                  {itinerary?.itinerary?.map((dayObj, idx) => (
                     <ItineraryCard key={idx} dayNumber={dayObj.day} dayData={dayObj} />
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                 <Recommendations title="Where to Stay" items={itinerary?.recommendations?.hotels || []} icon={Hotel} colorClass="bg-indigo-100 text-indigo-600" />
                 <Recommendations title="Where to Eat" items={itinerary?.recommendations?.food || []} icon={Utensils} colorClass="bg-orange-100 text-orange-600" />
              </div>

              {/* Packing List */}
              <PackingList items={itinerary?.packing_list} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
