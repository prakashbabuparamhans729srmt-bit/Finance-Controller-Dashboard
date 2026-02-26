'use server';
/**
 * @fileOverview A Genkit flow for summarizing RBI circulars.
 *
 * - summarizeRbiCircular - A function that handles the summarization process.
 * - RbiCircularSummarizationInput - The input type for the summarizeRbiCircular function.
 * - RbiCircularSummarizationOutput - The return type for the summarizeRbiCircular function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RbiCircularSummarizationInputSchema = z.object({
  circularText: z.string().describe('The full text content of the RBI circular.')
});
export type RbiCircularSummarizationInput = z.infer<typeof RbiCircularSummarizationInputSchema>;

const RbiCircularSummarizationOutputSchema = z.string().describe('A concise summary of the RBI circular, highlighting key changes and implications for banks.');
export type RbiCircularSummarizationOutput = z.infer<typeof RbiCircularSummarizationOutputSchema>;

export async function summarizeRbiCircular(input: RbiCircularSummarizationInput): Promise<RbiCircularSummarizationOutput> {
  return rbiCircularSummarizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rbiCircularSummarizationPrompt',
  input: {schema: RbiCircularSummarizationInputSchema},
  output: {schema: RbiCircularSummarizationOutputSchema},
  prompt: `You are an expert financial analyst specializing in Indian banking regulations. Your task is to provide a concise summary of the following RBI circular. Focus on highlighting the key changes and their implications for banks operating in India.\n\nRBI Circular:\n{{{circularText}}}`
});

const rbiCircularSummarizationFlow = ai.defineFlow(
  {
    name: 'rbiCircularSummarizationFlow',
    inputSchema: RbiCircularSummarizationInputSchema,
    outputSchema: RbiCircularSummarizationOutputSchema
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
