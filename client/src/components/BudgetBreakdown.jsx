import { PieChart, Wallet, Coffee, BedDouble, Car } from 'lucide-react';

const BudgetBreakdown = ({ data }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full flex flex-col">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 p-3 rounded-2xl text-emerald-600 shadow-sm border border-emerald-100">
          <Wallet className="h-7 w-7" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Budget Estimate</h3>
          <p className="text-sm text-gray-500 font-medium">AI Optimzed breakdown</p>
        </div>
      </div>
      
      <div className="space-y-3 flex-grow">
        <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-sm transition-all group">
          <div className="flex items-center gap-3 text-gray-700 font-semibold group-hover:text-blue-600 transition-colors">
            <Car className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform" /> Travel
          </div>
          <span className="font-black text-gray-800">${data?.travel || '450'}</span>
        </div>
        <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-sm transition-all group">
          <div className="flex items-center gap-3 text-gray-700 font-semibold group-hover:text-indigo-600 transition-colors">
            <BedDouble className="h-5 w-5 text-indigo-500 group-hover:scale-110 transition-transform" /> Stay
          </div>
          <span className="font-black text-gray-800">${data?.stay || '800'}</span>
        </div>
        <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-sm transition-all group">
          <div className="flex items-center gap-3 text-gray-700 font-semibold group-hover:text-orange-600 transition-colors">
            <Coffee className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> Food & Fun
          </div>
          <span className="font-black text-gray-800">${data?.food || '300'}</span>
        </div>
      </div>
      
      <div className="mt-6 pt-5 border-t border-gray-100 flex justify-between items-end">
        <span className="text-gray-500 font-semibold">Total Estimated</span>
        <span className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-500">${data?.total || '1550'}</span>
      </div>
    </div>
  );
};
export default BudgetBreakdown;
