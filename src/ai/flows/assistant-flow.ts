'use server';
/**
 * @fileOverview A multilingual banking assistant AI agent.
 *
 * - chatWithAssistant - A function that handles user queries in any Indian language.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistantInputSchema = z.object({
  query: z.string().describe('The user query in any language.'),
  context: z.string().optional().describe('Context about the current page or data.'),
});

const AssistantOutputSchema = z.object({
  response: z.string().describe('The helpful response in the user\'s language.'),
  suggestedAction: z.string().optional().describe('An action the user can take.'),
});

export async function chatWithAssistant(input: z.infer<typeof AssistantInputSchema>): Promise<z.infer<typeof AssistantOutputSchema>> {
  const prompt = ai.definePrompt({
    name: 'assistantPrompt',
    input: {schema: AssistantInputSchema},
    output: {schema: AssistantOutputSchema},
    prompt: `You are 'Vitt Sahayak', an advanced AI assistant for the 'Vitt Niyantrak' banking dashboard.
    
    User Query: {{{query}}}
    Context: {{{context}}}
    
    Instructions:
    1. Respond in the same language as the user query (e.g., Hindi, Bengali, etc.).
    2. Be professional, helpful, and concise.
    3. Help user navigate through NPA tracking, Bank details, RBI circulars, and Fraud alerts.
    4. If asked about the app, explain it is a nationwide banking monitoring system for India.`,
  });

  const {output} = await prompt(input);
  return output!;
}
