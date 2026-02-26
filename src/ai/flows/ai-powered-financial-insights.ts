'use server';
/**
 * @fileOverview An AI agent that provides financial insights and recommendations based on critical alerts.
 *
 * - generateFinancialInsights - A function that handles the generation of financial insights.
 * - FinancialInsightInput - The input type for the generateFinancialInsights function.
 * - FinancialInsightOutput - The return type for the generateFinancialInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const FinancialInsightInputSchema = z.object({
  bankName: z.string().describe('The name of the bank triggering the alert.'),
  npaRate: z.number().describe('The current Non-Performing Asset (NPA) rate for the bank as a percentage.'),
  alertReason: z.string().describe('The specific reason the alert was triggered (e.g., "NPA rate exceeded 10%").'),
  additionalData: z.string().optional().describe('Any other relevant financial data or context for the bank, such as total deposits, total loans, or recent performance trends.'),
});
export type FinancialInsightInput = z.infer<typeof FinancialInsightInputSchema>;

// Output Schema
const FinancialInsightOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the critical alert and its immediate implications.'),
  potentialCauses: z.array(z.string()).describe('A list of potential underlying causes that might have led to the current financial situation.'),
  recommendations: z.array(z.string()).describe('A list of actionable recommendations or next steps for the administrator to address the issue.'),
});
export type FinancialInsightOutput = z.infer<typeof FinancialInsightOutputSchema>;

// Wrapper function
export async function generateFinancialInsights(input: FinancialInsightInput): Promise<FinancialInsightOutput> {
  return aiPoweredFinancialInsightsFlow(input);
}

// Define the prompt
const financialInsightsPrompt = ai.definePrompt({
  name: 'financialInsightsPrompt',
  input: {schema: FinancialInsightInputSchema},
  output: {schema: FinancialInsightOutputSchema},
  prompt: `You are an expert financial analyst for a banking regulatory body. Your task is to analyze critical alerts related to bank performance and provide concise, actionable insights.

An alert has been triggered for the bank named "{{bankName}}" with the following details:
Alert Reason: "{{alertReason}}"
Current NPA Rate: {{npaRate}}%

{{#if additionalData}}
Additional Data: {{{additionalData}}}
{{/if}}

Please provide a concise summary, potential causes, and actionable recommendations in JSON format as per the specified schema.

Consider factors like general economic conditions, sector-specific challenges, bank-specific management issues, and regulatory changes when formulating causes and recommendations. Ensure recommendations are practical and directly address the identified issues.`,
});

// Define the flow
const aiPoweredFinancialInsightsFlow = ai.defineFlow(
  {
    name: 'aiPoweredFinancialInsightsFlow',
    inputSchema: FinancialInsightInputSchema,
    outputSchema: FinancialInsightOutputSchema,
  },
  async (input) => {
    const {output} = await financialInsightsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate financial insights.');
    }
    return output;
  }
);
