import { Map, Clock, CheckCircle2 } from 'lucide-react';

const ItineraryCard = ({ dayData, dayNumber }) => {
  return (
    <div className="relative pl-8 pb-8">
      {/* Timeline line */}
      <div className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-blue-300 to-teal-300"></div>
      
      {/* Timeline dot */}
      <div className="absolute left-[-8px] top-1 h-4 w-4 rounded-full border-4 border-white bg-blue-500 shadow-sm"></div>
      
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300">
        <h4 className="text-xl font-bold text-gray-800 flex items-center gap-3 mb-6">
          <span className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 px-4 py-1.5 rounded-xl text-sm font-black tracking-wider uppercase border border-blue-100">Day {dayNumber}</span>
          Arrival & Exploration
        </h4>
        
        <div className="space-y-6">
          {dayData?.activities?.map((act, index) => {
             const icons = [<Clock className="h-5 w-5" />, <Map className="h-5 w-5" />, <CheckCircle2 className="h-5 w-5" />];
             const colors = [
                "bg-orange-50 group-hover:bg-orange-100 text-orange-500",
                "bg-teal-50 group-hover:bg-teal-100 text-teal-500",
                "bg-indigo-50 group-hover:bg-indigo-100 text-indigo-500"
             ];
             const iconIdx = index % 3;
             return (
              <div key={index} className="flex gap-4 items-start group">
                <div className={`transition-colors p-3 rounded-xl mt-1 ${colors[iconIdx]}`}>
                  {icons[iconIdx]}
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-lg">{act.time} - {act.title}</p>
                  <p className="text-gray-500 mt-1 text-sm md:text-base">{act.desc}</p>
                </div>
              </div>
             );
          })}
        </div>
      </div>
    </div>
  );
};
export default ItineraryCard;
