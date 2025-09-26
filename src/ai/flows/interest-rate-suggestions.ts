'use server';

/**
 * @fileOverview An AI agent that provides suggestions for higher yield fixed deposits.
 *
 * - getInterestRateSuggestions - A function that provides suggestions for higher yield fixed deposits.
 * - InterestRateSuggestionsInput - The input type for the getInterestRateSuggestions function.
 * - InterestRateSuggestionsOutput - The return type for the getInterestRateSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterestRateSuggestionsInputSchema = z.object({
  fdAmount: z.number().describe('The amount of the fixed deposit.'),
  interestRate: z.number().describe('The interest rate of the fixed deposit.'),
  period: z.number().describe('The period of the fixed deposit in months.'),
  compoundingFrequency: z.string().describe('The compounding frequency of the fixed deposit (e.g., monthly, quarterly, annually).'),
});
export type InterestRateSuggestionsInput = z.infer<typeof InterestRateSuggestionsInputSchema>;

const InterestRateSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      bank: z.string().describe('The name of the bank.'),
      interestRate: z.number().describe('The interest rate offered by the bank.'),
      period: z.string().describe('The period for which the interest rate is offered.'),
      estimatedReturn: z.number().describe('Estimated return from this fixed deposit option'),
    })
  ).describe('A list of suggestions for higher yield fixed deposits.'),
});
export type InterestRateSuggestionsOutput = z.infer<typeof InterestRateSuggestionsOutputSchema>;

export async function getInterestRateSuggestions(input: InterestRateSuggestionsInput): Promise<InterestRateSuggestionsOutput> {
  return interestRateSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interestRateSuggestionsPrompt',
  input: {schema: InterestRateSuggestionsInputSchema},
  output: {schema: InterestRateSuggestionsOutputSchema},
  prompt: `You are a financial advisor providing suggestions for higher yield fixed deposits based on the user's input.

  Based on the following information, suggest at least three alternative fixed deposit options with potentially higher yields.
  Consider prevailing interest rates for similar terms and compounding frequencies.

  FD Amount: {{fdAmount}}
  Interest Rate: {{interestRate}}%
  Period: {{period}} months
  Compounding Frequency: {{compoundingFrequency}}

  Format your response as a JSON array of objects, where each object includes the bank name, interest rate, period, and estimated return. Do not provide conversational text, just the array. Ensure that the period is represented as a string with units, like '1 year' or '6 months'.
  `,
});

const interestRateSuggestionsFlow = ai.defineFlow(
  {
    name: 'interestRateSuggestionsFlow',
    inputSchema: InterestRateSuggestionsInputSchema,
    outputSchema: InterestRateSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
