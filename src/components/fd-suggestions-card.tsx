'use client';

import { InterestRateSuggestionsOutput } from '@/ai/flows/interest-rate-suggestions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Lightbulb } from 'lucide-react';

interface FdSuggestionsCardProps {
  suggestions: InterestRateSuggestionsOutput | null;
  isLoading: boolean;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

const SuggestionSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-3/4" />
    <div className="space-y-2">
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
    </div>
  </div>
);

export default function FdSuggestionsCard({
  suggestions,
  isLoading,
}: FdSuggestionsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-accent" />
          <span>Smarter Investment Options</span>
        </CardTitle>
        <CardDescription>
          Our AI has found some alternative options with potentially higher
          yields.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <SuggestionSkeleton />
        ) : (
          suggestions && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bank</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead className="text-right">Interest Rate</TableHead>
                  <TableHead className="text-right">Est. Return</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suggestions.suggestions.map((s, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{s.bank}</TableCell>
                    <TableCell>{s.period}</TableCell>
                    <TableCell className="text-right">{s.interestRate.toFixed(2)}%</TableCell>
                    <TableCell className="text-right font-semibold">
                      {formatCurrency(s.estimatedReturn)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )
        )}
      </CardContent>
    </Card>
  );
}
