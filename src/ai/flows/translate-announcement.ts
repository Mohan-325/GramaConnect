 'use server';

/**
 * @fileOverview A flow for translating announcements into multiple languages.
 *
 * - translateAnnouncement - A function that handles the announcement translation process.
 * - TranslateAnnouncementInput - The input type for the translateAnnouncement function.
 * - TranslateAnnouncementOutput - The return type for the translateAnnouncement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateAnnouncementInputSchema = z.object({
  text: z.string().describe('The announcement text to translate.'),
  targetLanguage: z.string().describe('The target language to translate the announcement into. Example: \'en\', \'te\''),
});

export type TranslateAnnouncementInput = z.infer<typeof TranslateAnnouncementInputSchema>;

const TranslateAnnouncementOutputSchema = z.object({
  translation: z.string().describe('The translated text.'),
});

export type TranslateAnnouncementOutput = z.infer<typeof TranslateAnnouncementOutputSchema>;

export async function translateAnnouncement(
  input: TranslateAnnouncementInput
): Promise<TranslateAnnouncementOutput> {
  return translateAnnouncementFlow(input);
}

const translatePrompt = ai.definePrompt({
  name: 'translateAnnouncementPrompt',
  input: {
    schema: z.object({
      text: z.string(),
      targetLanguage: z.string(),
    }),
  },
  output: {
    schema: z.object({
      translation: z.string(),
    }),
  },
  prompt: `Translate the following text into {{targetLanguage}}:\n\n{{{text}}}`,
});

const translateAnnouncementFlow = ai.defineFlow(
  {
    name: 'translateAnnouncementFlow',
    inputSchema: TranslateAnnouncementInputSchema,
    outputSchema: TranslateAnnouncementOutputSchema,
  },
  async input => {
    try {
      const {output} = await translatePrompt(input);
      return {translation: output!.translation};
    } catch (error: any) {
      console.error(`Translation to ${input.targetLanguage} failed:`, error);
      return {translation: `Translation to ${input.targetLanguage} failed.`};
    }
  }
);
