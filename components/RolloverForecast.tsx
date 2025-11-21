import React from 'react';
import { ArrowRightCircle, PiggyBank } from 'lucide-react';

interface RolloverForecastProps {
  balance: number;
  nextMonthName: string;
}

const RolloverForecast: React.FC<RolloverForecastProps> = ({ balance, nextMonthName }) => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  const isPositive = balance >= 0;

  return (
    <div className={`rounded-xl p-6 mb-8 border transition-all ${
      isPositive 
        ? 'bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-100' 
        : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-100'
    }`}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-bold uppercase tracking-wider mb-1 flex items-center gap-2 text-indigo-900">
            <ArrowRightCircle className="w-4 h-4" />
            End of Month Transfer
          </h3>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            {formatter.format(balance)}
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">
            {isPositive 
              ? `Projected amount to carry over to ${nextMonthName}`
              : `Shortfall to cover before ${nextMonthName}`
            }
          </p>
        </div>
        <div className={`p-4 rounded-full ${isPositive ? 'bg-white text-indigo-600 shadow-sm' : 'bg-white text-orange-500 shadow-sm'}`}>
          <PiggyBank className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
};

export default RolloverForecast;