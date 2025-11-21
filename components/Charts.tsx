import React from 'react';
import { Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Transaction } from '../types';

interface ChartsProps {
  transactions: Transaction[];
}

const Charts: React.FC<ChartsProps> = ({ transactions }) => {
  if (transactions.length === 0) return null;

  // Prepare data: Last 10 transactions, reversed for chronological order (Left to Right)
  const chartData = transactions.slice(0, 10).reverse();

  return (
    <div className="mb-8">
      {/* Income vs Expense Bar */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-6">Transaction History Overview</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" hide />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => [`$${value}`, 'Amount']}
              />
              <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} >
                {
                  chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.type === 'INCOME' ? '#10b981' : '#ec4899'} />
                  ))
                }
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;