
'use server';

import { generatePersonalizedGreeting } from '@/ai/flows/personalized-new-year-greeting';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }).max(50),
});

export type FormState = {
  message: string;
  greeting?: string;
  name?: string;
  errors?: {
    name?: string[];
  };
};

export async function getGreeting(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    name: formData.get('name'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please check your input.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name } = validatedFields.data;

  try {
    const result = await generatePersonalizedGreeting({ userName: name });
    if (result.greeting) {
      return {
        message: 'Success!',
        greeting: result.greeting,
        name: name,
      };
    }
    return { message: 'Failed to generate greeting. Please try again.' };
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred. Please try again later.' };
  }
}
