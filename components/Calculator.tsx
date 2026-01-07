
import React, { useState } from 'react';

interface CalculatorProps {
  onResult: (expression: string, result: string) => void;
  displayValue: string;
  setDisplayValue: (val: string) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onResult, displayValue, setDisplayValue }) => {
  const [expression, setExpression] = useState('');
  const [shouldReset, setShouldReset] = useState(false);

  const handleAction = (val: string) => {
    if (shouldReset) {
      if (!isNaN(Number(val)) || val === '.') {
        setDisplayValue(val);
        setExpression(val);
      } else {
        setExpression(displayValue + val);
      }
      setShouldReset(false);
      return;
    }

    if (val === 'AC') {
      setDisplayValue('0');
      setExpression('');
    } else if (val === '±') {
      const newValue = (parseFloat(displayValue) * -1).toString();
      setDisplayValue(newValue);
      setExpression(newValue);
    } else if (val === '%') {
      const newValue = (parseFloat(displayValue) / 100).toString();
      setDisplayValue(newValue);
      setExpression(newValue);
    } else if (val === '=') {
      try {
        // Simple evaluator logic
        const sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/');
        // Using Function constructor as a safer alternative to eval for simple math
        const result = new Function(`return ${sanitized}`)();
        const resultStr = Number.isInteger(result) ? result.toString() : result.toFixed(8).replace(/\.?0+$/, "");
        onResult(expression, resultStr);
        setShouldReset(true);
      } catch (e) {
        setDisplayValue('Error');
        setExpression('');
      }
    } else if (['+', '-', '×', '÷'].includes(val)) {
      setExpression(prev => prev + val);
      setShouldReset(false);
    } else {
      setDisplayValue(prev => (prev === '0' ? val : prev + val));
      setExpression(prev => prev + val);
    }
  };

  const buttons = [
    { label: 'AC', type: 'utility' },
    { label: '±', type: 'utility' },
    { label: '%', type: 'utility' },
    { label: '÷', type: 'operator' },
    { label: '7', type: 'number' },
    { label: '8', type: 'number' },
    { label: '9', type: 'number' },
    { label: '×', type: 'operator' },
    { label: '4', type: 'number' },
    { label: '5', type: 'number' },
    { label: '6', type: 'number' },
    { label: '-', type: 'operator' },
    { label: '1', type: 'number' },
    { label: '2', type: 'number' },
    { label: '3', type: 'number' },
    { label: '+', type: 'operator' },
    { label: '0', type: 'number', wide: true },
    { label: '.', type: 'number' },
    { label: '=', type: 'operator' },
  ];

  return (
    <div className="flex-1 flex flex-col justify-end px-6 pb-6">
      {/* Display */}
      <div className="flex-1 flex flex-col justify-end items-end pb-8 overflow-hidden">
        <div className="text-zinc-500 text-lg mb-2 font-light break-all text-right h-8">
          {expression}
        </div>
        <div className="text-white text-7xl font-light tracking-tight break-all text-right leading-none">
          {displayValue}
        </div>
      </div>

      {/* Button Grid */}
      <div className="grid grid-cols-4 gap-3.5">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            onClick={() => handleAction(btn.label)}
            className={`
              h-[72px] rounded-full flex items-center justify-center text-2xl font-medium transition-all active:scale-95 active:brightness-125
              ${btn.wide ? 'col-span-2 justify-start px-8' : ''}
              ${btn.type === 'number' ? 'bg-zinc-800 text-white' : ''}
              ${btn.type === 'operator' ? 'bg-orange-500 text-white' : ''}
              ${btn.type === 'utility' ? 'bg-zinc-300 text-black' : ''}
            `}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};
