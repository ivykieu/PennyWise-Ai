import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface StatsCardsProps {
  income: number;
  expense: number;
}

const StatsCards: React.FC<StatsCardsProps> = ({ income, expense }) => {
  const balance = income - expense;
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-indigo-900 text-base font-bold">Total Income</span>
          <div className="p-2 bg-emerald-100 rounded-lg">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-slate-800">{formatter.format(income)}</h3>
        <p className="text-xs text-slate-400 mt-1">This Month</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-indigo-900 text-base font-bold">Total Expenses</span>
          <div className="p-2 bg-rose-100 rounded-lg">
            <TrendingDown className="w-5 h-5 text-rose-600" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-slate-800">{formatter.format(expense)}</h3>
        <p className="text-xs text-slate-400 mt-1">This Month</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-indigo-900 text-base font-bold">Current Balance</span>
          <div className={`p-2 rounded-lg ${balance >= 0 ? 'bg-indigo-100' : 'bg-orange-100'}`}>
            <Wallet className={`w-5 h-5 ${balance >= 0 ? 'text-indigo-600' : 'text-orange-600'}`} />
          </div>
        </div>
        <h3 className={`text-2xl font-bold ${balance >= 0 ? 'text-slate-800' : 'text-orange-600'}`}>
          {formatter.format(balance)}
        </h3>
        <p className="text-xs text-slate-400 mt-1">Net total</p>
      </div>
    </div>
  );
};

export default StatsCards;