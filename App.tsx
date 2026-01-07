
import React, { useState, useEffect, useRef } from 'react';
import { Calculator } from './components/Calculator';
import { SmartSolver } from './components/SmartSolver';
import { History } from './components/History';
import { CalculatorMode, CalculationHistory } from './types';
import { LucideHistory, LucideBrain, LucideCalculator, LucideBattery, LucideWifi, LucideSignal } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [displayValue, setDisplayValue] = useState('0');
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const addToHistory = (entry: CalculationHistory) => {
    setHistory(prev => [entry, ...prev].slice(0, 50));
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-950 text-white selection:bg-indigo-500/30">
      {/* Mobile Device Frame */}
      <div className="relative w-[375px] h-[812px] bg-black rounded-[60px] shadow-[0_0_100px_rgba(0,0,0,0.8),inset_0_0_2px_rgba(255,255,255,0.4)] border-[12px] border-[#1a1a1a] overflow-hidden flex flex-col">
        
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50 flex items-center justify-center gap-2">
          <div className="w-12 h-1 bg-zinc-800 rounded-full"></div>
          <div className="w-3 h-3 bg-zinc-900 rounded-full"></div>
        </div>

        {/* Status Bar */}
        <div className="h-11 px-8 flex justify-between items-end pb-1 text-[13px] font-semibold z-40">
          <span>{currentTime}</span>
          <div className="flex items-center gap-1.5">
            <LucideSignal size={14} />
            <LucideWifi size={14} />
            <LucideBattery size={16} className="rotate-0" />
          </div>
        </div>

        {/* Dynamic Content Area */}
        <main className="flex-1 flex flex-col relative overflow-hidden mt-2">
          {mode === 'standard' && (
            <Calculator 
              onResult={(exp, res) => {
                setDisplayValue(res);
                addToHistory({ expression: exp, result: res, timestamp: Date.now() });
              }}
              displayValue={displayValue}
              setDisplayValue={setDisplayValue}
            />
          )}

          {mode === 'ai' && (
            <SmartSolver 
              currentValue={displayValue}
              history={history}
            />
          )}

          {mode === 'scientific' && (
            <div className="flex-1 flex items-center justify-center text-zinc-500 italic p-10 text-center">
              Scientific mode is integrated into the standard layout for portrait efficiency. Try landscape for more options.
            </div>
          )}
        </main>

        {/* Navigation / Mode Switcher (Tab Bar) */}
        <nav className="h-24 bg-black/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-around pb-6 px-4">
          <button 
            onClick={() => setMode('standard')}
            className={`flex flex-col items-center gap-1 transition-all ${mode === 'standard' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <div className={`p-2 rounded-xl transition-colors ${mode === 'standard' ? 'bg-zinc-800' : ''}`}>
              <LucideCalculator size={22} />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">Calc</span>
          </button>
          
          <button 
            onClick={() => setMode('ai')}
            className={`flex flex-col items-center gap-1 transition-all ${mode === 'ai' ? 'text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <div className={`p-2 rounded-xl transition-colors ${mode === 'ai' ? 'bg-indigo-500/10' : ''}`}>
              <LucideBrain size={22} />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">Smart</span>
          </button>

          <button 
            onClick={() => {}} // History drawer could go here
            className={`flex flex-col items-center gap-1 transition-all text-zinc-500 hover:text-zinc-300`}
          >
            <div className="p-2 rounded-xl">
              <LucideHistory size={22} />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">Recent</span>
          </button>
        </nav>

        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
      </div>
    </div>
  );
};

export default App;
