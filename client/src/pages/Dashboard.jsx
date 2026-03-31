import { useState, useEffect } from 'react';
import InputForm from '../components/InputForm';
import BudgetBreakdown from '../components/BudgetBreakdown';
import ItineraryCard from '../components/ItineraryCard';
import Recommendations from '../components/Recommendations';
import WeatherWidget from '../components/WeatherWidget';
import PackingList from '../components/PackingList';
import SafetyAdvice from '../components/SafetyAdvice';
import TravelOverview from '../components/TravelOverview';
import { Hotel, Utensils, Zap, Map } from 'lucide-react';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [itinerary, setItinerary] = useState(() => {
    const saved = localStorage.getItem('planora_itinerary');
    try { return saved ? JSON.parse(saved) : null; } catch { return null; }
  });
  const [activePlanIdx, setActivePlanIdx] = useState(() => {
    const saved = localStorage.getItem('planora_activePlanIdx');
    try { return saved ? parseInt(saved, 10) : 0; } catch { return 0; }
  });
  const [lastParams, setLastParams] = useState(() => {
    const saved = localStorage.getItem('planora_lastParams');
    try { return saved ? JSON.parse(saved) : null; } catch { return null; }
  });

  useEffect(() => {
    if (itinerary) localStorage.setItem('planora_itinerary', JSON.stringify(itinerary));
    else localStorage.removeItem('planora_itinerary');
  }, [itinerary]);

  useEffect(() => {
    localStorage.setItem('planora_activePlanIdx', activePlanIdx.toString());
  }, [activePlanIdx]);

  useEffect(() => {
    if (lastParams) localStorage.setItem('planora_lastParams', JSON.stringify(lastParams));
    else localStorage.removeItem('planora_lastParams');
  }, [lastParams]);

  const handleGeneratePlan = async (formData) => {
    setIsLoading(true);
    setItinerary(null);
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
      
      setItinerary(result.data);
      setActivePlanIdx(0); // Reset to first plan
    } catch (err) {
      console.error(err);
      alert(err.message || 'Unable to generate travel plan. Please check your backend server.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveTrip = async () => {
    setIsSaving(true);
    try {
      const activePlan = itinerary?.plans?.[activePlanIdx];
      const days = itinerary?.durationAnalysis?.userTripDays || 3;
      
      const response = await fetch('http://localhost:5000/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: itinerary?.destination || lastParams?.destination || 'My Smart Trip',
          days: days,
          type: activePlan?.title || 'Custom',
          itinerary_data: {
             ...itinerary,
             plans: [activePlan] // Only save the accepted plan
          }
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

  const activePlan = itinerary?.plans?.[activePlanIdx];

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
        {/* Left Input Panel (Fixed scrolling bug by adding max-h and overflow) */}
        <div className="lg:col-span-4 lg:sticky lg:top-8 max-h-[calc(100vh-4rem)] overflow-y-auto overflow-x-hidden p-1 scrollbar-hide">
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
                Fill out the form on the left and our AI agent will create completely customized, optimal travel plans in seconds.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="h-full min-h-[500px] rounded-3xl flex flex-col items-center justify-center text-center p-8 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
              <div className="relative w-28 h-28 mb-10">
                <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse"></div>
                <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-3xl animate-bounce">✈️</div>
              </div>
              <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500 mb-3 tracking-tight">
                Crafting your dream trip...
              </h3>
              <p className="text-gray-500 text-lg max-w-md animate-pulse">
                Analyzing routes, verifying safe locations, and computing budget metrics.
              </p>
            </div>
          )}

          {itinerary && !isLoading && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Top Overview Details */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                  <Map className="w-8 h-8 text-blue-600" />
                  {itinerary.origin} to {itinerary.destination}
                </h2>
              </div>

              {/* Sub-components for Safety and Stats */}
              <TravelOverview data={itinerary} />
              <SafetyAdvice data={itinerary.safetyAdvice} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                <WeatherWidget data={itinerary?.weather} />
                {itinerary?.packing_list && <PackingList items={itinerary?.packing_list} />}
              </div>

              <div className="mt-12 bg-gray-50 border border-gray-200 rounded-3xl p-6 md:p-8">
                 <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                    Select Your Vibe
                 </h3>
                 <div className="flex flex-wrap gap-4 mb-8">
                    {itinerary.plans?.map((plan, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setActivePlanIdx(idx)}
                        className={`flex-1 min-w-[200px] text-left p-4 rounded-xl border-2 transition-all ${activePlanIdx === idx ? 'border-blue-600 bg-blue-50/50 shadow-md ring-4 ring-blue-500/10' : 'border-gray-200 bg-white hover:border-blue-300'}`}
                      >
                         <h4 className={`font-bold text-lg mb-1 ${activePlanIdx === idx ? 'text-blue-800' : 'text-gray-700'}`}>{plan.title}</h4>
                         <p className="text-sm text-gray-500 font-medium">Est. Cost: <span className="text-gray-800 font-bold text-base">₹{plan.budget?.total}</span></p>
                      </button>
                    ))}
                 </div>

                 {activePlan && (
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative">
                      <button 
                        onClick={handleSaveTrip} 
                        disabled={isSaving} 
                        className="absolute top-6 right-6 z-10 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-500/30"
                      >
                        {isSaving ? "Saving..." : "❤ Save This Plan"}
                      </button>
                      
                      <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight border-b pb-4 pr-40">{activePlan.title}</h3>
                      
                      {activePlan.budget && (
                        <div className="mb-10">
                          <BudgetBreakdown data={activePlan.budget} />
                        </div>
                      )}

                      <h4 className="text-xl font-bold text-gray-800 mb-6">Daily Itinerary</h4>
                      <div className="space-y-4 mb-10">
                        {activePlan.itinerary?.map((dayObj, idx) => (
                          <ItineraryCard key={idx} dayNumber={dayObj.day} dayData={dayObj} />
                        ))}
                      </div>

                      {activePlan.tips && activePlan.tips.length > 0 && (
                        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                           <h4 className="font-bold flex items-center gap-2 text-blue-800 mb-3 text-lg">✨ Expert Tips for this Plan</h4>
                           <ul className="space-y-2">
                             {activePlan.tips.map((tip, i) => (
                               <li key={i} className="text-sm text-blue-700 flex items-start gap-2 font-medium">
                                 <span className="font-bold shrink-0">→</span> <span>{tip}</span>
                               </li>
                             ))}
                           </ul>
                        </div>
                      )}
                    </div>
                 )}
              </div>

              {/* Recommendations (if provided globally) */}
              {(itinerary?.recommendations?.hotels || itinerary?.recommendations?.food) && (
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mt-8">
                   {itinerary?.recommendations?.hotels && <Recommendations title="Where to Stay" items={itinerary.recommendations.hotels} icon={Hotel} colorClass="bg-indigo-100 text-indigo-600" />}
                   {itinerary?.recommendations?.food && <Recommendations title="Where to Eat" items={itinerary.recommendations.food} icon={Utensils} colorClass="bg-orange-100 text-orange-600" />}
                 </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
