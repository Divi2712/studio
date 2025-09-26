'use client';

import { useState } from 'react';
import { FdFormData, FdSchema } from '@/lib/types';
import FdCalculatorForm from './fd-calculator-form';
import FdResultsCard from './fd-results-card';
import { InterestRateSuggestionsOutput } from '@/ai/flows/interest-rate-suggestions';
import FdSuggestionsCard from './fd-suggestions-card';
import { fetchInterestRateSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface CalculationResult {
  principal: number;
  maturityAmount: number;
  totalInterest: number;
}

const compoundingFrequencyMap: { [key: string]: string } = {
  '1': 'annually',
  '2': 'semi-annually',
  '4': 'quarterly',
  '12': 'monthly',
};

export default function FdClarityApp() {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [suggestions, setSuggestions] = useState<InterestRateSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCalculate = async (data: FdFormData) => {
    setIsLoading(true);
    setResult(null);
    setSuggestions(null);

    // Perform calculation
    const { principal, rate, years, compoundingFrequency } = data;
    const n = parseInt(compoundingFrequency);
    const r = rate / 100;
    const maturityAmount = principal * Math.pow(1 + r / n, n * years);
    const totalInterest = maturityAmount - principal;

    setResult({ principal, maturityAmount, totalInterest });

    // Fetch AI suggestions
    try {
      const aiInput = {
        fdAmount: principal,
        interestRate: rate,
        period: years * 12,
        compoundingFrequency: compoundingFrequencyMap[compoundingFrequency],
      };
      const suggestionResult = await fetchInterestRateSuggestions(aiInput);
      if ('error' in suggestionResult) {
        toast({
          variant: 'destructive',
          title: 'AI Suggestion Error',
          description: suggestionResult.error,
        });
        setSuggestions(null);
      } else {
        setSuggestions(suggestionResult);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An Unexpected Error Occurred',
        description: 'Could not fetch AI suggestions. Please try again later.',
      });
      setSuggestions(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <FdCalculatorForm onSubmit={handleCalculate} isLoading={isLoading} />
      </div>
      <div className="flex flex-col gap-8 lg:col-span-3">
        {result && (
          <div
            className="animate-in fade-in-0 zoom-in-95 duration-500"
            key={result.maturityAmount}
          >
            <FdResultsCard
              principal={result.principal}
              interest={result.totalInterest}
              maturityAmount={result.maturityAmount}
            />
          </div>
        )}
        {(isLoading || suggestions) && (
          <div
            className="animate-in fade-in-0 zoom-in-95 duration-500"
            key={result ? result.maturityAmount + 1 : 'loader'}
          >
            <FdSuggestionsCard suggestions={suggestions} isLoading={isLoading} />
          </div>
        )}
      </div>
    </div>
  );
}
