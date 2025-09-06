'use server';

/**
 * @fileOverview A recycling information AI agent.
 *
 * - getRecyclingInformation - A function that retrieves recycling guidelines and best practices.
 * - RecyclingInformationInput - The input type for the getRecyclingInformation function.
 * - RecyclingInformationOutput - The return type for the getRecyclingInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecyclingInformationInputSchema = z.object({
  wasteMaterial: z
    .string()
    .describe('The type of waste material for which recycling information is requested (e.g., plastic, paper, glass).'),
  location: z
    .string()
    .optional()
    .describe('The general location of the user, to provide more specific recycling information.'),
});
export type RecyclingInformationInput = z.infer<typeof RecyclingInformationInputSchema>;

const RecyclingInformationOutputSchema = z.object({
  guidelines: z.string().describe('Detailed guidelines and best practices for recycling the specified waste material.'),
});
export type RecyclingInformationOutput = z.infer<typeof RecyclingInformationOutputSchema>;

export async function getRecyclingInformation(input: RecyclingInformationInput): Promise<RecyclingInformationOutput> {
  return recyclingInformationFlow(input);
}

const recyclingInformationPrompt = ai.definePrompt({
  name: 'recyclingInformationPrompt',
  input: {schema: RecyclingInformationInputSchema},
  output: {schema: RecyclingInformationOutputSchema},
  prompt: `You are an expert in recycling and waste management.

  Provide detailed guidelines and best practices for recycling the following waste material:

  Waste Material: {{{wasteMaterial}}}
  Location: {{{location}}}
  `,
});

const recyclingInformationFlow = ai.defineFlow(
  {
    name: 'recyclingInformationFlow',
    inputSchema: RecyclingInformationInputSchema,
    outputSchema: RecyclingInformationOutputSchema,
  },
  async input => {
    const {output} = await recyclingInformationPrompt(input);
    return output!;
  }
);
