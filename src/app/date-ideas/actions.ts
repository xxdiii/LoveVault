"use server";

import { suggestDateIdeas } from "@/ai/flows/suggest-date-ideas";
import { z } from "zod";

const SuggestDateIdeasActionSchema = z.object({
  userPreferences: z.string().min(10, "Please describe your preferences in a bit more detail."),
  pastActivities: z.string().min(10, "Please describe your past activities in a bit more detail."),
});

type FormState = {
    message: string;
    ideas?: string[];
    fields?: {
        userPreferences?: string;
        pastActivities?: string;
    };
}

export async function generateDateIdeasAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = SuggestDateIdeasActionSchema.safeParse({
    userPreferences: formData.get("userPreferences"),
    pastActivities: formData.get("pastActivities"),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      message: "Please check the fields below.",
      fields: {
        userPreferences: validatedFields.data?.userPreferences,
        pastActivities: validatedFields.data?.pastActivities,
      },
    };
  }

  try {
    const result = await suggestDateIdeas({
      userPreferences: validatedFields.data.userPreferences,
      pastActivities: validatedFields.data.pastActivities,
    });

    if (!result || !result.dateIdeas || result.dateIdeas.length === 0) {
        return { message: "The AI couldn't come up with ideas. Try adjusting your preferences." };
    }
    
    return { message: "Here are some ideas!", ideas: result.dateIdeas };

  } catch (error) {
    console.error(error);
    return { message: "An unexpected error occurred. Please try again later." };
  }
}
