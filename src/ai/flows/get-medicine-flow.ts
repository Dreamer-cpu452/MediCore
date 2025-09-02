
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
  composition: z.string().describe('The chemical composition of the medicine.'),
  popular_brands_india: z.array(z.object({
    name: z.string(),
    price_inr: z.string(),
  })).describe('A list of popular brand names for the medicine in India with their approximate prices.'),
  warnings: z.array(z.string()).describe('Important warnings and precautions related to the medicine.'),
  expiry: z.string().optional().describe('Typical expiry information for the medicine.'),
  interactions: z.array(z.string()).describe('Known drug interactions.'),
  usage_timings: z.array(z.string()).describe('Recommended usage timings and dosage.'),
  additional_info: z.array(z.string()).describe('Additional information like storage, overdose, and pregnancy safety.')
});
export type MedicineInfoOutput = z.infer<typeof MedicineInfoOutputSchema>;

// Mock Firestore data for medicine_guidelines
const medicineGuidelines: Record<string, any> = {
    paracetamol: {
        usage_timings: [
            "Take 1 tablet (500–650mg) every 6 hours",
            "Do not take more than 4 tablets in 24 hours"
        ],
        expiry: "Typically 2 years from date of manufacture",
        additional_info: [
            "Safe in pregnancy if prescribed",
            "Store below 25°C, away from moisture",
            "Overdose can cause liver failure"
        ],
    }
};

// Mock brand data, simulating scraping
const brandData: Record<string, any> = {
    paracetamol: [
        { name: "Dolo-650", price_inr: "₹30 (15 tablets)" },
        { name: "Crocin Advance", price_inr: "₹28 (15 tablets)" },
        { name: "Calpol", price_inr: "₹25 (15 tablets)" }
    ]
}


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
            composition: props.synonym, 
        };
    } catch (error) {
        console.error(`Error fetching properties for ${rxcui}:`, error);
        return { name: '', composition: '' };
    }
}

async function getMedlinePlusInfo(name: string): Promise<{ warnings: string[], interactions: string[] }> {
    try {
        const response = await axios.get(`https://connect.medlineplus.gov/service?mainSearchCriteria.v.c=${name}&knowledgeResponseType=application/json`);
        const entry = response.data?.feed?.entry?.[0];
        
        if (!entry) {
            return {
                warnings: ["No specific warnings found. Always consult a healthcare provider."],
                interactions: ["No specific interactions found. Inform your doctor about all medications you are taking."]
            };
        }

        const content = entry.summary._value;
        const warningsSection = content.match(/<h3>What special precautions should I follow\?<\/h3>(.*?)<h3>/s);
        const interactionsSection = content.match(/<h3>What other information should I know\?<\/h3>(.*?)<div class="page-last-updated">/s);
        
        const parseList = (html: string | undefined | null) => {
            if (!html) return [];
            return html.replace(/<\/?(ul|li|p|br)>/g, '\n').split('\n').map(s => s.trim()).filter(Boolean);
        };
        
        const warnings = warningsSection ? parseList(warningsSection[1]) : ["Consult a healthcare provider for precautions."];
        // Interactions are often mixed with other info, so we take a broader slice.
        const interactions = interactionsSection ? parseList(interactionsSection[1]).filter(line => line.toLowerCase().includes('tell your doctor')) : ["Inform your doctor about all medications."];

        return {
            warnings: warnings.length > 0 ? warnings : ["No specific warnings listed. Consult a healthcare provider."],
            interactions: interactions.length > 0 ? interactions : ["No specific interactions listed. Always consult your doctor."],
        };

    } catch (error) {
        console.error(`Error fetching MedlinePlus info for ${name}:`, error);
        return {
            warnings: ['Could not retrieve warnings. Consult a healthcare provider.'],
            interactions: ['Could not retrieve interaction data. Inform your doctor about all medications.'],
        };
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

    const [properties, medlineInfo] = await Promise.all([
        getProperties(rxcui),
        getMedlinePlusInfo(name),
    ]);

    const guidelines = medicineGuidelines[name.toLowerCase()] || {};
    const brands = brandData[name.toLowerCase()] || [];

    return {
        name: properties.name,
        composition: properties.composition,
        popular_brands_india: brands,
        warnings: medlineInfo.warnings,
        interactions: medlineInfo.interactions,
        expiry: guidelines.expiry || "Check package for details. Typically 2 years from manufacture.",
        usage_timings: guidelines.usage_timings || ["As directed by your physician."],
        additional_info: guidelines.additional_info || ["Consult a healthcare professional for more information."]
    };
  }
);

export async function getMedicineInfo(input: MedicineInfoInput): Promise<MedicineInfoOutput> {
  return getMedicineInfoFlow(input);
}
