
import React, { useState, useEffect } from 'react';
import { LucideBrain, LucideSparkles, LucideLoader2, LucideArrowRight } from 'lucide-react';
import { explainMath } from '../services/geminiService';
import { AIResponse, CalculationHistory } from '../types';

interface SmartSolverProps {
  currentValue: string;
  history: CalculationHistory[];
}

export const SmartSolver: React.FC<SmartSolverProps> = ({ currentValue, history }) => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [inputQuery, setInputQuery] = useState('');

  const lastCalculation = history[0];

  const handleExplain = async (query?: string) => {
    const target = query || (lastCalculation ? `${lastCalculation.expression} = ${lastCalculation.result}` : currentValue);
    if (!target || target === '0') return;

    setLoading(true);
    const result = await explainMath(target);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="flex-1 flex flex-col p-6 overflow-y-auto bg-gradient-to-b from-indigo-950/20 to-transparent">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <LucideBrain className="text-indigo-400" size={20} />
        </div>
        <h2 className="text-xl font-semibold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
          Math AI Assistant
        </h2>
      </div>

      <div className="space-y-4">
        {/* Custom Query Input */}
        <div className="relative">
          <input 
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask anything (e.g. why is pi irrational?)"
            className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
            onKeyDown={(e) => e.key === 'Enter' && handleExplain(inputQuery)}
          />
          <button 
            onClick={() => handleExplain(inputQuery)}
            disabled={!inputQuery || loading}
            className="absolute right-2 top-1.5 p-1.5 bg-indigo-500 rounded-xl text-white disabled:opacity-50 transition-all hover:bg-indigo-400"
          >
            <LucideArrowRight size={18} />
          </button>
        </div>

        {/* Action Button for last calc */}
        {!response && !loading && (
          <button
            onClick={() => handleExplain()}
            className="w-full flex items-center justify-between p-4 bg-zinc-900 rounded-2xl border border-white/5 hover:bg-zinc-800 transition-colors group"
          >
            <div className="text-left">
              <p className="text-xs text-zinc-500 mb-1">Last Calculation</p>
              <p className="font-medium">{lastCalculation ? `${lastCalculation.expression} = ${lastCalculation.result}` : currentValue}</p>
            </div>
            <LucideSparkles className="text-indigo-400 group-hover:scale-110 transition-transform" size={20} />
          </button>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <LucideLoader2 className="animate-spin text-indigo-500" size={40} />
            <p className="text-sm text-zinc-400 animate-pulse">Analyzing mathematical context...</p>
          </div>
        )}

        {/* Result Area */}
        {response && !loading && (
          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4">
              <p className="text-sm leading-relaxed text-zinc-200">
                {response.explanation}
              </p>
            </div>

            {response.steps && response.steps.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 px-1">Step-by-Step</h3>
                {response.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 items-start p-3 bg-white/5 rounded-xl">
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-zinc-800 rounded-full text-[10px] font-bold">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-zinc-300 pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            )}

            {response.alternativeForms && response.alternativeForms.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 px-1">Alternative Forms</h3>
                <div className="flex flex-wrap gap-2">
                  {response.alternativeForms.map((form, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-zinc-800 rounded-lg text-xs font-mono text-indigo-300">
                      {form}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={() => { setResponse(null); setInputQuery(''); }}
              className="w-full py-3 text-sm text-zinc-500 hover:text-white transition-colors border border-white/5 rounded-2xl"
            >
              Start New Analysis
            </button>
          </div>
        )}
      </div>

      <div className="mt-auto pt-6 text-center">
        <p className="text-[10px] text-zinc-600">
          Powered by Gemini AI. Accuracy may vary.
        </p>
      </div>
    </div>
  );
};
