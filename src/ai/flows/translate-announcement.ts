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
  targetLanguages: z
    .array(z.string())
    .describe('The list of target languages to translate the announcement into. Example: [\'en\', \'te\']'),
});

export type TranslateAnnouncementInput = z.infer<typeof TranslateAnnouncementInputSchema>;

const TranslateAnnouncementOutputSchema = z.object({
  translations: z.record(z.string(), z.string()).describe('A map of language code to translated text.'),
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
    const {text, targetLanguages} = input;
    const translations: {[key: string]: string} = {};

    for (const language of targetLanguages) {
      try {
        const {output} = await translatePrompt({
          text: text,
          targetLanguage: language,
        });
        translations[language] = output!.translation;
      } catch (error: any) {
        console.error(`Translation to ${language} failed:`, error);
        translations[language] = `Translation to ${language} failed.`;
      }
    }

    return {translations};
  }
);
