'use server';

/**
 * @fileOverview Generates a personalized New Year greeting using AI.
 *
 * - generatePersonalizedGreeting - A function that generates a personalized New Year greeting.
 * - PersonalizedGreetingInput - The input type for the generatePersonalizedGreeting function.
 * - PersonalizedGreetingOutput - The return type for the generatePersonalizedGreeting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGreetingInputSchema = z.object({
  userName: z.string().describe('The name of the user to greet.'),
});
export type PersonalizedGreetingInput = z.infer<typeof PersonalizedGreetingInputSchema>;

const PersonalizedGreetingOutputSchema = z.object({
  greeting: z.string().describe('The personalized New Year greeting.'),
});
export type PersonalizedGreetingOutput = z.infer<typeof PersonalizedGreetingOutputSchema>;

export async function generatePersonalizedGreeting(input: PersonalizedGreetingInput): Promise<PersonalizedGreetingOutput> {
  return personalizedNewYearGreetingFlow(input);
}

const personalizedNewYearGreetingPrompt = ai.definePrompt({
  name: 'personalizedNewYearGreetingPrompt',
  input: {schema: PersonalizedGreetingInputSchema},
  output: {schema: PersonalizedGreetingOutputSchema},
  prompt: `Generate a heartfelt and touching New Year greeting for {{userName}} for the year 2026. The greeting should be concise, exactly 5 lines long. It should reflect on personal success and achievements from the past year. Make it sound special, inspiring, and suitable for sharing on social media. Include 1-2 relevant emojis in the greeting.`,
});

const personalizedNewYearGreetingFlow = ai.defineFlow(
  {
    name: 'personalizedNewYearGreetingFlow',
    inputSchema: PersonalizedGreetingInputSchema,
    outputSchema: PersonalizedGreetingOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedNewYearGreetingPrompt(input, {
        temperature: 1, // Increase creativity
      }
    );
    return output!;
  }
);
