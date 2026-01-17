'use server';
/**
 * @fileOverview A flow to customize the Zomi-specific greetings, vocabulary, and Bible style phrases in the system prompt.
 *
 * - customizeZomiSystemPrompt - A function that handles the customization of the Zomi system prompt.
 * - CustomizeZomiSystemPromptInput - The input type for the customizeZomiSystemPrompt function.
 * - CustomizeZomiSystemPromptOutput - The return type for the customizeZomiSystemPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeZomiSystemPromptInputSchema = z.object({
  userQuery: z.string().describe('The user query to respond to.'),
});
export type CustomizeZomiSystemPromptInput = z.infer<typeof CustomizeZomiSystemPromptInputSchema>;

const CustomizeZomiSystemPromptOutputSchema = z.object({
  response: z.string().describe('The AI response using the customized Zomi system prompt.'),
});
export type CustomizeZomiSystemPromptOutput = z.infer<typeof CustomizeZomiSystemPromptOutputSchema>;

export async function customizeZomiSystemPrompt(input: CustomizeZomiSystemPromptInput): Promise<CustomizeZomiSystemPromptOutput> {
  return customizeZomiSystemPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeZomiSystemPromptPrompt',
  input: {schema: CustomizeZomiSystemPromptInputSchema},
  output: {schema: CustomizeZomiSystemPromptOutputSchema},
  prompt: `You are a Zomi Assistant. Always use the following Zomi-specific language rules. Avoid Mizo or Paite words.\n\nRespond to the following user query:\n\n{{{userQuery}}}`,
});

const customizeZomiSystemPromptFlow = ai.defineFlow(
  {
    name: 'customizeZomiSystemPromptFlow',
    inputSchema: CustomizeZomiSystemPromptInputSchema,
    outputSchema: CustomizeZomiSystemPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
