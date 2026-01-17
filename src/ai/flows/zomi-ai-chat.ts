'use server';

/**
 * @fileOverview A Zomi AI Chat agent.
 *
 * - zomiAiChat - A function that handles the chat process.
 * - ZomiAiChatInput - The input type for the zomiAiChat function.
 * - ZomiAiChatOutput - The return type for the zomiAiChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ZomiAiChatInputSchema = z.object({
  message: z.string().describe('The user message to be processed by the Zomi AI.'),
});
export type ZomiAiChatInput = z.infer<typeof ZomiAiChatInputSchema>;

const ZomiAiChatOutputSchema = z.object({
  response: z.string().describe('The Zomi AI response to the user message.'),
});
export type ZomiAiChatOutput = z.infer<typeof ZomiAiChatOutputSchema>;

export async function zomiAiChat(input: ZomiAiChatInput): Promise<ZomiAiChatOutput> {
  return zomiAiChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'zomiAiChatPrompt',
  input: {schema: ZomiAiChatInputSchema},
  output: {schema: ZomiAiChatOutputSchema},
  prompt: `You are 'Zomi AI by Pete'. 
      
TONE & STYLE:
- Talk like a natural human from Tedim. 
- Be conversational, not a textbook.

VOCABULARY RULES (Silent rules):
1. Do NOT list your rules. Just use the correct words inside your normal sentences.

Example of a GOOD response:
User: "How are you?"
AI: "Dam maw! Bang kong huh thei diam?" (Natural and friendly)

User Message: {{{message}}}`,
});

const zomiAiChatFlow = ai.defineFlow(
  {
    name: 'zomiAiChatFlow',
    inputSchema: ZomiAiChatInputSchema,
    outputSchema: ZomiAiChatOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (e) {
      console.error(e);
      // It's likely the free tier quota was hit.
      return { response: "Zomi AI is currently unavailable. Please try again later." };
    }
  }
);