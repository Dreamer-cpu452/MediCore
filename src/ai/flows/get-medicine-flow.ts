'use server';

/**
 * @fileOverview A medicine information retrieval agent.
 *
 * - getMedicineInfo - A function that fetches medicine details.
 * - MedicineInfoInput - The input type for the getMedicineInfo function.
 * - MedicineInfoOutput - The return type for the getMedicineInfo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';

const MedicineInfoInputSchema = z.object({
  name: z.string().describe('The name of the medicine to search for.'),
});
export type MedicineInfoInput = z.infer<typeof MedicineInfoInputSchema>;

const MedicineInfoOutputSchema = z.object({
  name: z.string().describe('The name of the medicine.'),
  synonym: z.string().describe('A synonym or generic name for the medicine.'),
  composition: z.string().describe('The chemical composition of the medicine.'),
  brands: z.array(z.string()).describe('A list of popular brand names for the medicine in India.'),
  warnings: z.string().describe('Important warnings and precautions related to the medicine.'),
  expiry: z.string().optional().describe('Typical expiry information for the medicine.'),
  interactions: z.string().optional().describe('Known drug interactions.'),
});
export type MedicineInfoOutput = z.infer<typeof MedicineInfoOutputSchema>;

async function getRxcui(name: string): Promise<string | null> {
  try {
    const response = await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${name}`);
    return response.data.idGroup?.rxnormId?.[0] || null;
  } catch (error) {
    console.error(`Error fetching RxCUI for ${name}:`, error);
    return null;
  }
}

async function getProperties(rxcui: string) {
    try {
        const response = await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxcui}/properties.json`);
        const props = response.data.properties;
        return {
            name: props.name,
            synonym: props.synonym,
            composition: props.synonym, 
        };
    } catch (error) {
        console.error(`Error fetching properties for ${rxcui}:`, error);
        return { name: '', synonym: '', composition: '' };
    }
}

async function getBrands(rxcui: string): Promise<string[]> {
    try {
        const response = await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxcui}/brands.json`);
        return response.data.brandGroup?.brand?.map((b: any) => b.name) || [];
    } catch (error) {
        console.error(`Error fetching brands for ${rxcui}:`, error);
        return [];
    }
}

async function getFdaInfo(name: string) {
    try {
        const response = await axios.get(`https://api.fda.gov/drug/label.json?search=openfda.generic_name:"${name}"&limit=1`);
        const result = response.data.results?.[0];
        if (!result) return { warnings: 'Not available', interactions: 'Not available' };
        
        const openfda = result.openfda || {};
        return {
            warnings: result.warnings?.[0] || 'No specific warnings found.',
            interactions: result.drug_interactions?.[0] || openfda.drug_interactions?.[0] || 'No specific interactions found.',
        };
    } catch (error) {
        console.error(`Error fetching FDA info for ${name}:`, error);
        return { warnings: 'Could not fetch warnings.', interactions: 'Could not fetch interactions.' };
    }
}

const getMedicineInfoFlow = ai.defineFlow(
  {
    name: 'getMedicineInfoFlow',
    inputSchema: MedicineInfoInputSchema,
    outputSchema: MedicineInfoOutputSchema,
  },
  async ({ name }) => {
    const rxcui = await getRxcui(name);
    if (!rxcui) {
      throw new Error(`Could not find information for medicine: ${name}`);
    }

    const [properties, brands, fdaInfo] = await Promise.all([
        getProperties(rxcui),
        getBrands(rxcui),
        getFdaInfo(name)
    ]);

    return {
        name: properties.name,
        synonym: properties.synonym,
        composition: properties.composition,
        brands: brands.length > 0 ? brands : ['Brand information not available'],
        warnings: fdaInfo.warnings,
        interactions: fdaInfo.interactions,
        expiry: "Typically 2-3 years from manufacturing date. Check package for details.",
    };
  }
);

export async function getMedicineInfo(input: MedicineInfoInput): Promise<MedicineInfoOutput> {
  return getMedicineInfoFlow(input);
}
