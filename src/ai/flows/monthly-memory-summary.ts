'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate a monthly highlight summary of stored memories (text/media).
 *
 * @module src/ai/flows/monthly-memory-summary
 *
 * @typedef {object} MonthlyMemorySummaryInput
 * @property {string} coupleId - The ID of the couple for whom the summary is being generated.
 * @property {string} month - The month for which the summary is being generated (e.g., "2024-07").
 *
 * @typedef {object} MonthlyMemorySummaryOutput
 * @property {string} summary - A text summary of the month's memories.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MonthlyMemorySummaryInputSchema = z.object({
  coupleId: z.string().describe('The ID of the couple.'),
  month: z.string().describe('The month for which to generate the summary (e.g., "2024-07").'),
});

export type MonthlyMemorySummaryInput = z.infer<typeof MonthlyMemorySummaryInputSchema>;

const MonthlyMemorySummaryOutputSchema = z.object({
  summary: z.string().describe('A text summary of the month\'s memories.'),
});

export type MonthlyMemorySummaryOutput = z.infer<typeof MonthlyMemorySummaryOutputSchema>;

export async function generateMonthlyMemorySummary(input: MonthlyMemorySummaryInput): Promise<MonthlyMemorySummaryOutput> {
  return monthlyMemorySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'monthlyMemorySummaryPrompt',
  input: {
    schema: MonthlyMemorySummaryInputSchema,
  },
  output: {
    schema: MonthlyMemorySummaryOutputSchema,
  },
  prompt: `You are an AI assistant that generates monthly highlight summaries for couples.

  Given the couple's ID ({{{coupleId}}}) and the month ({{{month}}}), create a concise summary of their memories from that month.
  The summary should capture the key events, shared experiences, and special moments, as if the AI had access to their data. Consider media and textual data.
  Focus on creating an engaging and heartwarming summary that the couple will enjoy.
  Assume that the AI can access all relevant memory data associated with the specified couple and month.
  Please generate a summary that evokes feelings of love and nostalgia.
  The AI will generate the highlight without having the memories themselves.
  Keep the highlight short, at most two short paragraphs.
  `,
});

const monthlyMemorySummaryFlow = ai.defineFlow(
  {
    name: 'monthlyMemorySummaryFlow',
    inputSchema: MonthlyMemorySummaryInputSchema,
    outputSchema: MonthlyMemorySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
