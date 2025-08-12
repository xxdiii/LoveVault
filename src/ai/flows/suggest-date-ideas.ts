'use server';

/**
 * @fileOverview This file contains the Genkit flow for suggesting date ideas.
 *
 * - suggestDateIdeas - A function that suggests date ideas based on user preferences and past activities.
 * - SuggestDateIdeasInput - The input type for the suggestDateIdeas function.
 * - SuggestDateIdeasOutput - The return type for the suggestDateIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDateIdeasInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the user\u2019s date preferences, including preferred activities, budget, and location.'),
  pastActivities: z
    .string()
    .describe('A description of the couple\u2019s past activities and dates.'),
});
export type SuggestDateIdeasInput = z.infer<typeof SuggestDateIdeasInputSchema>;

const SuggestDateIdeasOutputSchema = z.object({
  dateIdeas: z
    .array(z.string())
    .describe('A list of date ideas based on the user preferences and past activities.'),
});
export type SuggestDateIdeasOutput = z.infer<typeof SuggestDateIdeasOutputSchema>;

export async function suggestDateIdeas(input: SuggestDateIdeasInput): Promise<SuggestDateIdeasOutput> {
  return suggestDateIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDateIdeasPrompt',
  input: {schema: SuggestDateIdeasInputSchema},
  output: {schema: SuggestDateIdeasOutputSchema},
  prompt: `You are a date idea generator. You will generate a list of date ideas based on the user preferences and past activities.

User Preferences: {{{userPreferences}}}
Past Activities: {{{pastActivities}}}

Date Ideas:`,
});

const suggestDateIdeasFlow = ai.defineFlow(
  {
    name: 'suggestDateIdeasFlow',
    inputSchema: SuggestDateIdeasInputSchema,
    outputSchema: SuggestDateIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
