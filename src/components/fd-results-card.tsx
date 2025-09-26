'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { PieChart, Pie } from 'recharts';

interface FdResultsCardProps {
  principal: number;
  interest: number;
  maturityAmount: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const chartConfig = {
  principal: {
    label: 'Principal',
    color: 'hsl(var(--chart-1))',
  },
  interest: {
    label: 'Total Interest',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export default function FdResultsCard({
  principal,
  interest,
  maturityAmount,
}: FdResultsCardProps) {
  const chartData = [
    { name: 'principal', value: principal, fill: 'var(--color-principal)' },
    { name: 'interest', value: interest, fill: 'var(--color-interest)' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calculation Results</CardTitle>
        <CardDescription>
          Here is the estimated return on your investment.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-center space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Principal Amount</p>
            <p className="text-2xl font-bold">{formatCurrency(principal)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Interest</p>
            <p className="text-2xl font-bold text-accent-foreground" style={{color: 'hsl(var(--accent))'}}>{formatCurrency(interest)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Maturity Amount</p>
            <p className="text-3xl font-bold text-primary">
              {formatCurrency(maturityAmount)}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square h-full max-h-[250px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent 
                  formatter={(value, name) => `${formatCurrency(value as number)}`}
                  hideLabel 
                />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
              />
              <ChartLegend
                content={<ChartLegendContent nameKey="name" />}
                className="-mt-4"
              />
            </PieChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
