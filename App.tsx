import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Calendar } from 'lucide-react';
import { Transaction, ParsedTransaction } from './types';
import SmartAdd from './components/SmartAdd';
import StatsCards from './components/StatsCards';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
import Charts from './components/Charts';
import RolloverForecast from './components/RolloverForecast';

const App: React.FC = () => {
  // Initialize state with selected month (YYYY-MM)
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().toISOString().slice(0, 7));
  
  // Load from local storage or use defaults
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('pennywise_transactions');
    if (saved) {
      return JSON.parse(saved);
    }
    // Demo Data
    return [
      { id: '1', amount: 4200, description: 'Monthly Salary', category: 'Salary', date: '2023-10-01', type: 'INCOME' },
      { id: '2', amount: 850, description: 'Rent Payment', category: 'Housing', date: '2023-10-02', type: 'EXPENSE' },
      { id: '3', amount: 120, description: 'Grocery Run', category: 'Food', date: '2023-10-05', type: 'EXPENSE' },
      { id: '4', amount: 45, description: 'Gas Station', category: 'Transport', date: '2023-10-06', type: 'EXPENSE' },
      { id: '5', amount: 65, description: 'Cinema & Popcorn', category: 'Entertainment', date: '2023-10-08', type: 'EXPENSE' },
    ] as Transaction[];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingTransaction, setPendingTransaction] = useState<ParsedTransaction | null>(null);

  useEffect(() => {
    localStorage.setItem('pennywise_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleParsedData = (data: ParsedTransaction) => {
    setPendingTransaction(data);
    setIsModalOpen(true);
  };

  const addTransaction = (data: ParsedTransaction) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID()
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setIsModalOpen(false);
    setPendingTransaction(null);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // 1. Filter Transactions by Selected Month
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => t.date.startsWith(selectedMonth))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, selectedMonth]);

  // 2. Calculate Stats for the filtered view
  const { income, expense } = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, curr) => {
        if (curr.type === 'INCOME') acc.income += curr.amount;
        else acc.expense += curr.amount;
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }, [filteredTransactions]);

  // 3. Determine Next Month Name for Rollover
  const nextMonthName = useMemo(() => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month, 1); // Month is 0-indexed in JS Date if passed directly, but here 'month' is 1-12.
    // Date(year, monthIndex) -> Use month (current 1-12) effectively gives next month index (0-11 + 1)
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  }, [selectedMonth]);

  // 4. Current Balance (Net for the month)
  const currentMonthBalance = income - expense;

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative">
          
          {/* Left: Month Selector */}
          <div className="flex items-center z-10">
            <div className="relative group flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <input 
                type="month" 
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-transparent font-semibold text-slate-700 focus:outline-none cursor-pointer text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Center: Title */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
             <h1 className="text-2xl font-bold text-indigo-900 uppercase tracking-widest">
               PennyWise AI
             </h1>
          </div>
          
          {/* Right: Add Button */}
          <div className="z-10">
            <button 
              onClick={() => { setPendingTransaction(null); setIsModalOpen(true); }}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-lg font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-lg shadow-slate-200"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Add Manually</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Input Section */}
        <SmartAdd onParsed={handleParsedData} />

        {/* Stats Overview */}
        <StatsCards income={income} expense={expense} />

        {/* Charts & Visuals */}
        <Charts transactions={filteredTransactions} />

        {/* Monthly Rollover Forecast */}
        <RolloverForecast balance={currentMonthBalance} nextMonthName={nextMonthName} />

        {/* Transaction History */}
        <div className="grid grid-cols-1 gap-8">
          <TransactionList transactions={filteredTransactions} onDelete={deleteTransaction} />
        </div>
      </main>

      {/* Modal Form */}
      {isModalOpen && (
        <TransactionForm 
          initialData={pendingTransaction}
          onSubmit={addTransaction}
          onCancel={() => { setIsModalOpen(false); setPendingTransaction(null); }}
        />
      )}
    </div>
  );
};

export default App;