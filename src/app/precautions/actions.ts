"use server";

import { z } from "zod";
import { getPersonalizedPrecautions } from "@/ai/flows/personalized-precautions";

const schema = z.object({
  healthData: z.string().min(20, {
    message: "Please provide a more detailed description of your health data (at least 20 characters).",
  }),
});

export async function getPrecautions(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    healthData: formData.get("healthData"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.healthData?.[0] || "Invalid input.",
      data: null,
    };
  }

  try {
    const result = await getPersonalizedPrecautions({
      healthData: validatedFields.data.healthData,
    });
    return { data: result.precautions, error: null };
  } catch (e) {
    console.error(e);
    return {
      error: "An unexpected error occurred. Please try again later.",
      data: null,
    };
  }
}
