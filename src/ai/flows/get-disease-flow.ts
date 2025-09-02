'use server';

/**
 * @fileOverview A disease information retrieval agent.
 *
 * - getDiseaseInfo - A function that fetches disease details.
 * - DiseaseInfoInput - The input type for the getDiseaseInfo function.
 * - DiseaseInfoOutput - The return type for the getDiseaseInfo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';

const DiseaseInfoInputSchema = z.object({
  name: z.string().describe('The name of the disease to search for.'),
});
export type DiseaseInfoInput = z.infer<typeof DiseaseInfoInputSchema>;

const DiseaseInfoOutputSchema = z.object({
  name: z.string().describe('The name of the disease.'),
  description: z.string().describe('A detailed description of the disease.'),
  tests: z.string().describe('Common diagnostic tests for the disease.'),
  safe_levels: z.string().describe('Typical safe levels or results for diagnostic tests.'),
  danger_levels: z.string().describe('Test result levels that indicate a problem.'),
  precautions: z.string().describe('Precautions to take to prevent or manage the disease.'),
  recommended_drugs: z.string().describe('Commonly recommended drugs for treatment.'),
});
export type DiseaseInfoOutput = z.infer<typeof DiseaseInfoOutputSchema>;


const getDiseaseFromApi = async (name: string) => {
    try {
        const response = await axios.get(`https://disease.sh/v3/covid-19/countries/india`);
         if (name.toLowerCase().includes('covid') || name.toLowerCase().includes('corona')) {
            const data = response.data;
            return {
                name: "COVID-19 (in India)",
                description: `A coronavirus disease that has caused a global pandemic. Current status in India: ${data.cases} cases, ${data.deaths} deaths, ${data.recovered} recovered.`,
                tests: "RT-PCR test, Rapid Antigen Test.",
                safe_levels: "Negative test result.",
                danger_levels: "Positive test result.",
                precautions: "Vaccination, wearing masks, social distancing, hand hygiene.",
                recommended_drugs: "As per doctor's advice. May include antivirals like Paxlovid for high-risk patients."
            };
        }
    } catch (error) {
        console.error(`Error fetching live data for ${name}:`, error);
    }
    return null;
}

const prompt = ai.definePrompt({
    name: "getDiseaseInfoPrompt",
    input: { schema: DiseaseInfoInputSchema },
    output: { schema: DiseaseInfoOutputSchema },
    prompt: `You are a medical information assistant. Provide a concise summary for the disease "{{name}}" based on WHO/ICMR/CDC guidelines for an Indian context.

    Provide the following details:
    - description: A brief overview of what the disease is.
    - tests: Common diagnostic tests.
    - safe_levels: What is considered a normal or safe result for these tests.
    - danger_levels: What result indicates a health risk.
    - precautions: Key preventive measures.
    - recommended_drugs: Commonly suggested medications (mentioning that a doctor's prescription is required).

    Focus on information relevant to India.
    `,
});


const getDiseaseInfoFlow = ai.defineFlow(
  {
    name: 'getDiseaseInfoFlow',
    inputSchema: DiseaseInfoInputSchema,
    outputSchema: DiseaseInfoOutputSchema,
  },
  async ({ name }) => {
    // First, check if there's live data from disease.sh for the query
    const liveData = await getDiseaseFromApi(name);
    if (liveData) {
        return liveData;
    }

    // If not, use the AI prompt to generate information
    const { output } = await prompt({ name });
    if (!output) {
        throw new Error(`Could not generate information for disease: ${name}`);
    }
    
    // Add a disclaimer to the AI-generated drug recommendations
    output.recommended_drugs = `${output.recommended_drugs} (Note: Always consult a qualified doctor before taking any medication.)`
    output.name = name;
    
    return output;
  }
);

export async function getDiseaseInfo(input: DiseaseInfoInput): Promise<DiseaseInfoOutput> {
  return getDiseaseInfoFlow(input);
}
