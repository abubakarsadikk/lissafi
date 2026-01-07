
export type CalculatorMode = 'standard' | 'scientific' | 'ai';

export interface CalculationHistory {
  expression: string;
  result: string;
  timestamp: number;
}

export interface AIResponse {
  explanation: string;
  steps: string[];
  alternativeForms?: string[];
}
