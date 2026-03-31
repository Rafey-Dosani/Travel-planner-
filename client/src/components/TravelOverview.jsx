import { Plane, AlertCircle, Calendar, IndianRupee } from 'lucide-react';

const TravelOverview = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 mb-8 space-y-6">
      
      {/* Travel Info */}
      {data.travelInfo && (
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600 shrink-0">
            <Plane className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-800 text-lg">Travel Information</h4>
            <p className="text-gray-600 text-sm">Estimated Time: <span className="font-medium text-gray-900">{data.travelInfo.estimatedTravelTime}</span></p>
            <p className="text-gray-600 text-sm">Best Modes: <span className="font-medium text-gray-900">{data.travelInfo.modeSuggestions?.join(', ')}</span></p>
            {data.travelInfo.notes && <p className="text-gray-500 text-xs mt-1 italic">{data.travelInfo.notes}</p>}
          </div>
        </div>
      )}

      {/* Duration Analysis */}
      {data.durationAnalysis && (
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl shrink-0 ${data.durationAnalysis.isSufficient ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-800 text-lg">Duration Analysis</h4>
            <p className="text-gray-600 text-sm">You planned <span className="font-bold">{data.durationAnalysis.userTripDays} days</span>. We recommend at least <span className="font-bold">{data.durationAnalysis.minimumRecommendedDays} days</span>.</p>
            <div className={`text-sm mt-1 flex items-center gap-1 ${data.durationAnalysis.isSufficient ? 'text-green-600' : 'text-yellow-600 font-medium'}`}>
               {!data.durationAnalysis.isSufficient && <AlertCircle className="w-4 h-4" />}
               {data.durationAnalysis.message}
            </div>
          </div>
        </div>
      )}

      {/* Budget Analysis */}
      {data.budgetAnalysis && (
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl shrink-0 ${data.budgetAnalysis.isSufficient ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-800 text-lg">Budget Analysis</h4>
            <p className="text-gray-600 text-sm">Your Budget: <span className="font-bold">{data.budgetAnalysis.userBudget}</span> (Min: {data.budgetAnalysis.minimumRequired})</p>
            <div className={`text-sm mt-1 flex items-center gap-1 ${data.budgetAnalysis.isSufficient ? 'text-green-600' : 'text-red-600 font-medium'}`}>
               {!data.budgetAnalysis.isSufficient && <AlertCircle className="w-4 h-4" />}
               {data.budgetAnalysis.message}
            </div>
          </div>
        </div>
      )}

       {/* Seasonal Advice */}
       {data.seasonAdvice && (
        <div className="flex items-start gap-4 pt-4 border-t border-gray-100">
           <div className="bg-purple-100 p-3 rounded-xl text-purple-600 shrink-0">
             <span className="text-xl">☀️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 text-lg">Seasonal Advice</h4>
            <p className={`text-sm ${data.seasonAdvice.isRecommended ? 'text-green-600 font-medium' : 'text-yellow-600 font-medium'}`}>{data.seasonAdvice.reason}</p>
            <p className="text-gray-500 text-xs mt-1">Better Time To Visit: <span className="font-medium text-gray-800">{data.seasonAdvice.betterTimeToVisit}</span></p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelOverview;
