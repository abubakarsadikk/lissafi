
import React from 'react';
import { CalculationHistory } from '../types';

interface HistoryProps {
  items: CalculationHistory[];
}

export const History: React.FC<HistoryProps> = ({ items }) => {
  if (items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-600 text-sm">
        No recent calculations
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 space-y-4 pb-6">
      {items.map((item) => (
        <div key={item.timestamp} className="flex flex-col items-end border-b border-white/5 pb-3">
          <span className="text-xs text-zinc-500 mb-1">
            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <div className="text-zinc-400 text-sm">{item.expression}</div>
          <div className="text-white text-xl font-medium">= {item.result}</div>
        </div>
      ))}
    </div>
  );
};
