import { Cloud, Sun, CloudRain, ThermometerSun } from 'lucide-react';

const WeatherWidget = ({ data }) => {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-cyan-400 rounded-3xl p-6 text-white shadow-lg shadow-blue-500/30 w-full">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-blue-50">Expected Weather</h3>
          <div className="mt-2 flex items-center gap-3">
            <ThermometerSun className="h-10 w-10 text-yellow-300" />
            <div>
              <p className="text-4xl font-bold tracking-tighter">{data?.temp || '28°C'}</p>
              <p className="font-medium text-blue-100">{data?.expected || 'Sunny & Clear'}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
           {data?.expected?.toLowerCase().includes('rain') ? <CloudRain className="h-8 w-8 text-blue-200" /> : <Sun className="h-8 w-8 text-yellow-300" />}
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-sm text-blue-50 flex items-center gap-2">
          <span className="bg-white/20 px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider">Tip</span>
           {data?.tip || 'Perfect weather for outdoor adventure.'}
        </p>
      </div>
    </div>
  );
};
export default WeatherWidget;
