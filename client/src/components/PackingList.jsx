import { Check, Backpack } from 'lucide-react';

const PackingList = ({ items }) => {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-gradient-to-br from-purple-100 to-fuchsia-100 p-3.5 rounded-2xl text-purple-600 shadow-sm border border-purple-100">
          <Backpack className="h-7 w-7" />
        </div>
        <div>
           <h3 className="text-2xl font-bold text-gray-800">Smart Packing List</h3>
           <p className="text-gray-500 font-medium text-sm mt-0.5">Tailored to the weather and activities</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items?.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:border-purple-200 hover:shadow-sm transition-all cursor-pointer group">
            <div className="mt-0.5 w-6 h-6 rounded-md border-2 border-gray-300 flex items-center justify-center group-hover:border-purple-500 group-hover:bg-purple-500 transition-colors shrink-0">
              <Check className="h-4 w-4 text-white opacity-0 group-hover:opacity-100" />
            </div>
            <span className="text-gray-700 font-semibold group-hover:text-gray-900 pt-0.5">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default PackingList;
