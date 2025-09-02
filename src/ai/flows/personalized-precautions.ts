'use server';

/**
 * @fileOverview A personalized health precautions AI agent.
 *
 * - getPersonalizedPrecautions - A function that handles the precaution generation process.
 * - PersonalizedPrecautionsInput - The input type for the getPersonalizedPrecautions function.
 * - PersonalizedPrecautionsOutput - The return type for the getPersonalizedPrecautions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPrecautionsInputSchema = z.object({
  healthData: z
    .string()
    .describe(
      'A detailed description of the user health data, including medical history, current symptoms, lifestyle, and any other relevant information.'
    ),
});
export type PersonalizedPrecautionsInput = z.infer<typeof PersonalizedPrecautionsInputSchema>;

const PersonalizedPrecautionsOutputSchema = z.object({
  precautions: z.string().describe('Tailored health precautions based on the provided health data.'),
});
export type PersonalizedPrecautionsOutput = z.infer<typeof PersonalizedPrecautionsOutputSchema>;

export async function getPersonalizedPrecautions(input: PersonalizedPrecautionsInput): Promise<PersonalizedPrecautionsOutput> {
  return personalizedPrecautionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPrecautionsPrompt',
  input: {schema: PersonalizedPrecautionsInputSchema},
  output: {schema: PersonalizedPrecautionsOutputSchema},
  prompt: `You are an AI assistant specialized in providing personalized health precautions.

  Based on the following health data, generate tailored health precautions. Be specific and provide actionable advice.

  Health Data: {{{healthData}}}
  `,
});

const personalizedPrecautionsFlow = ai.defineFlow(
  {
    name: 'personalizedPrecautionsFlow',
    inputSchema: PersonalizedPrecautionsInputSchema,
    outputSchema: PersonalizedPrecautionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
