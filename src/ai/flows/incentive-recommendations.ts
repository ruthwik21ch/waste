'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing users with dynamic recommendations for recycling-related discounts and special offers.
 *
 * - getIncentiveRecommendations - A function that generates incentive recommendations based on user recycling activity.
 * - IncentiveRecommendationsInput - The input type for the getIncentiveRecommendations function.
 * - IncentiveRecommendationsOutput - The return type for the getIncentiveRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncentiveRecommendationsInputSchema = z.object({
  reportedVolume: z.number().describe('The volume of materials reported by the user for recycling (e.g., in cubic meters).'),
  materialQuality: z.string().describe('A description of the quality and type of materials reported (e.g., mixed paper, sorted plastics).'),
  userLocation: z.string().describe('The city and state of the user.'),
});
export type IncentiveRecommendationsInput = z.infer<typeof IncentiveRecommendationsInputSchema>;

const IncentiveRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      offerName: z.string().describe('The name of the discount or special offer.'),
      offerDescription: z.string().describe('A detailed description of the offer, including any terms and conditions.'),
      sponsor: z.string().describe('The organization sponsoring the offer (e.g., local business, municipality).'),
    })
  ).describe('A list of personalized recycling incentive recommendations for the user.'),
});
export type IncentiveRecommendationsOutput = z.infer<typeof IncentiveRecommendationsOutputSchema>;

export async function getIncentiveRecommendations(input: IncentiveRecommendationsInput): Promise<IncentiveRecommendationsOutput> {
  return incentiveRecommendationsFlow(input);
}

const incentiveRecommendationsPrompt = ai.definePrompt({
  name: 'incentiveRecommendationsPrompt',
  input: {schema: IncentiveRecommendationsInputSchema},
  output: {schema: IncentiveRecommendationsOutputSchema},
  prompt: `You are an AI assistant designed to provide users with personalized recommendations for recycling-related discounts and special offers.
  Based on the user's reported recycling activity, suggest offers that would motivate them to recycle more effectively.

  User Location: {{{userLocation}}}
  Reported Volume: {{{reportedVolume}}} cubic meters
  Material Quality: {{{materialQuality}}}

  Provide a list of offers including the offer name, a detailed description, and the sponsor. Focus on offers available within the user's location when possible.
  Make sure that the output is valid JSON.
  `,
});

const incentiveRecommendationsFlow = ai.defineFlow(
  {
    name: 'incentiveRecommendationsFlow',
    inputSchema: IncentiveRecommendationsInputSchema,
    outputSchema: IncentiveRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await incentiveRecommendationsPrompt(input);
    return output!;
  }
);
