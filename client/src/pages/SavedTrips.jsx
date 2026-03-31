import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, ChevronRight, Trash2 } from 'lucide-react';

const SavedTrips = () => {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/trips')
      .then(res => res.json())
      .then(data => {
         if (data.success) {
             setTrips(data.trips);
         }
      })
      .catch(err => console.error("Error fetching trips:", err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // prevent card click
    if (!window.confirm("Are you sure you want to delete this preserved plan?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/trips/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      
      if (data.success) {
        setTrips(prev => prev.filter(t => (t._id || t.id) !== id));
      } else {
        alert("Failed to delete trip: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Failed to delete trip.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">
          Your Saved <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Adventures</span>
        </h1>
        <p className="mt-3 text-lg text-gray-600 font-medium">
          Revisit and manage your beautifully crafted itineraries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading && <p className="text-gray-500 col-span-3">Loading your trips...</p>}
        {!isLoading && trips.map(trip => (
          <div key={trip._id || trip.id} className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group z-10 relative">
            <div className="h-56 overflow-hidden relative">
              <img src={trip.image || 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80'} alt={trip.destination} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <button 
                onClick={(e) => handleDelete(e, trip._id || trip.id)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-md hover:bg-red-500 text-white p-2.5 rounded-full transition-colors opacity-0 group-hover:opacity-100 z-20"
                title="Delete Plan"
              >
                <Trash2 className="h-5 w-5" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 text-white pointer-events-none">
                <h3 className="text-2xl font-bold tracking-tight">{trip.destination}</h3>
                <p className="text-sm border border-white/20 bg-white/10 backdrop-blur-md rounded-lg w-fit px-2.5 py-1 mt-2 text-gray-100 flex items-center gap-1.5 font-medium">
                  <Calendar className="h-3.5 w-3.5" /> Built {trip.date_created || 'Unknown'}
                </p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3.5 py-2 rounded-xl text-sm font-semibold border border-gray-100">
                  <Calendar className="h-4 w-4 text-blue-500" /> {trip.days} Days
                </div>
                <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3.5 py-2 rounded-xl text-sm font-semibold border border-gray-100">
                  <Users className="h-4 w-4 text-teal-500" /> {trip.type?.substring(0, 15) || 'Trip'}
                </div>
              </div>
              
              <button 
                onClick={() => {
                  try {
                    // Update main state
                    localStorage.setItem('planora_itinerary', JSON.stringify(trip.itinerary_data));
                    localStorage.setItem('planora_activePlanIdx', '0');
                    
                    // Match form input values dynamically to the saved project context
                    const savedData = trip.itinerary_data || {};
                    const formData = {
                      origin: savedData.origin || '',
                      destination: savedData.destination || trip.destination || '',
                      startDate: savedData.dates?.start || '',
                      endDate: savedData.dates?.end || '',
                      budget: savedData.plans?.[0]?.budget?.total || '',
                      travelType: 'solo',
                      interests: []
                    };
                    localStorage.setItem('planora_formData', JSON.stringify(formData));
                    
                    // Navigate & jump up
                    window.scrollTo(0,0);
                    navigate('/');
                  } catch (e) {
                    console.error("Failed to load trip", e);
                    alert("Could not load the trip. The data might be corrupted.");
                  }
                }}
                className="w-full py-3.5 bg-white border-2 border-gray-100 rounded-xl text-gray-700 font-bold hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                View Itinerary <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        {/* Create New Block */}
        <div 
          onClick={() => navigate('/')} 
          className="bg-gray-50/50 rounded-3xl border-2 border-dashed border-gray-300 overflow-hidden hover:bg-white hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center p-8 cursor-pointer min-h-[400px] group"
        >
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-gray-100 group-hover:bg-blue-50 group-hover:scale-110 transition-all">
            <MapPin className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="font-bold text-gray-800 text-xl">Plan a new trip</h3>
          <p className="text-gray-500 font-medium text-sm mt-3 max-w-[220px]">
             Ready for your next adventure? Let AI handle the planning.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SavedTrips;
