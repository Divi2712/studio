
'use server';

import {
  getInterestRateSuggestions,
  InterestRateSuggestionsInput,
  InterestRateSuggestionsOutput,
} from '@/ai/flows/interest-rate-suggestions';

export type SuggestionsResponse = InterestRateSuggestionsOutput | { error: string };

export async function fetchInterestRateSuggestions(
  input: InterestRateSuggestionsInput
): Promise<SuggestionsResponse> {
  try {
    const suggestions = await getInterestRateSuggestions(input);
    return suggestions;
  } catch (error) {
    console.error('Error fetching interest rate suggestions:', error);
    return { error: 'Failed to fetch suggestions due to an internal error.' };
  }
}
