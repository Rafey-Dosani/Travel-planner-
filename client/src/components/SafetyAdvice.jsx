import { ShieldAlert, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const SafetyAdvice = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-red-100 mt-8 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-red-100 p-3 rounded-xl text-red-600">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">Safety & Scam Awareness</h3>
          <p className="text-gray-500 text-sm">Essential tips for a secure trip</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.commonScams?.length > 0 && (
          <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100">
            <h4 className="font-bold flex items-center gap-2 text-red-800 mb-3"><AlertTriangle className="w-5 h-5"/> Common Scams</h4>
            <ul className="space-y-2">
              {data.commonScams.map((scam, i) => (
                <li key={i} className="text-sm text-red-700 flex items-start gap-2">
                  <span className="font-bold shrink-0">•</span> <span>{scam}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.thingsToAvoid?.length > 0 && (
          <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100">
            <h4 className="font-bold flex items-center gap-2 text-orange-800 mb-3"><AlertTriangle className="w-5 h-5"/> Things to Avoid</h4>
            <ul className="space-y-2">
              {data.thingsToAvoid.map((item, i) => (
                <li key={i} className="text-sm text-orange-700 flex items-start gap-2">
                  <span className="font-bold shrink-0">•</span> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.safetyTips?.length > 0 && (
          <div className="bg-green-50/50 p-5 rounded-2xl border border-green-100">
            <h4 className="font-bold flex items-center gap-2 text-green-800 mb-3"><CheckCircle className="w-5 h-5"/> Safety Tips</h4>
            <ul className="space-y-2">
              {data.safetyTips.map((tip, i) => (
                <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                  <span className="font-bold shrink-0">✓</span> <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.localRules?.length > 0 && (
          <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
            <h4 className="font-bold flex items-center gap-2 text-blue-800 mb-3"><Info className="w-5 h-5"/> Local Rules & Customs</h4>
            <ul className="space-y-2">
              {data.localRules.map((rule, i) => (
                <li key={i} className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="font-bold shrink-0">ℹ</span> <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SafetyAdvice;
