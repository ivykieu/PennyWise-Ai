import React from 'react';
import { Transaction } from '../types';
import { ArrowDownLeft, ArrowUpRight, Trash2, Wallet } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Wallet className="w-8 h-8 text-slate-300" />
        </div>
        <h3 className="text-slate-600 font-medium">No transactions yet</h3>
        <p className="text-slate-400 text-sm mt-1">Add a transaction to see your balance details.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-50 flex justify-between items-center">
        <h3 className="font-semibold text-slate-800">Recent Transactions</h3>
      </div>
      <div className="divide-y divide-slate-50 max-h-[600px] overflow-y-auto">
        {transactions.map((t) => (
          <div key={t.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
            <div className="flex items-center gap-4 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                t.type === 'INCOME' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
              }`}>
                {t.type === 'INCOME' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-slate-800 truncate">{t.description}</p>
                <p className="text-xs text-slate-400">{t.category} • {t.date}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Amount */}
              <span className={`font-semibold whitespace-nowrap text-right ${
                t.type === 'INCOME' ? 'text-emerald-600' : 'text-slate-800'
              }`}>
                {t.type === 'INCOME' ? '+' : '-'}{formatter.format(t.amount)}
              </span>

              {/* Delete Action */}
              <button 
                onClick={() => onDelete(t.id)}
                className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                title="Delete transaction"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;