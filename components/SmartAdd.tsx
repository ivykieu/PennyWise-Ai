import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { parseTransactionWithGemini } from '../services/geminiService';
import { ParsedTransaction } from '../types';

interface SmartAddProps {
  onParsed: (transaction: ParsedTransaction) => void;
}

const SmartAdd: React.FC<SmartAddProps> = ({ onParsed }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);
    
    try {
      const result = await parseTransactionWithGemini(input);
      if (result) {
        onParsed(result);
        setInput('');
      } else {
        setError("Could not understand that transaction. Please try again.");
      }
    } catch (err) {
      setError("An error occurred while processing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-xl mb-8 text-white">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-yellow-300" />
        <h2 className="font-semibold text-lg">Smart Add</h2>
      </div>
      <p className="text-indigo-100 text-sm mb-4">
        Type naturally, e.g., "Spent $15 on sushi for lunch" or "Received $2000 salary".
      </p>
      
      <form onSubmit={handleAnalyze} className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your transaction..."
          className="w-full p-4 pr-32 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute right-2 top-2 bottom-2 px-4 bg-white text-indigo-600 rounded-lg font-medium text-sm hover:bg-indigo-50 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Analyze <ArrowRight className="w-4 h-4" /></>}
        </button>
      </form>
      {error && <p className="mt-2 text-red-200 text-sm bg-red-500/20 inline-block px-2 py-1 rounded">{error}</p>}
    </div>
  );
};

export default SmartAdd;
