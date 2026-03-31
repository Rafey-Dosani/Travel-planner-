import { Star, MapPin, Navigation } from 'lucide-react';

const Recommendations = ({ title, items, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
         <div className={`p-2.5 rounded-xl ${colorClass}`}>
           <Icon className="h-6 w-6" />
         </div>
         <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items?.map((item, i) => (
          <div key={i} className="border border-gray-100 rounded-2xl p-4 hover:border-blue-200 hover:shadow-sm transition-all group cursor-pointer relative overflow-hidden bg-white">
            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <Navigation className="h-4 w-4 text-blue-500" />
            </div>
            <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
            <div className="flex items-center gap-1 text-yellow-500 mt-1 text-sm">
                <Star className="h-3 w-3 fill-current" />
                <span className="text-gray-600 font-bold ml-1">{item.rating || '4.5'}</span>
            </div>
            <p className="text-gray-500 text-sm mt-3 flex items-start gap-1">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Recommendations;
