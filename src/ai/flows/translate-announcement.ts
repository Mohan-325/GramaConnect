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
  title: z.string().describe('The announcement title to translate.'),
  content: z.string().describe('The announcement content to translate.'),
  targetLanguage: z
    .string()
    .describe(
      "The target language to translate the announcement into. Example: 'en', 'te'"
    ),
});

export type TranslateAnnouncementInput = z.infer<
  typeof TranslateAnnouncementInputSchema
>;

const TranslateAnnouncementOutputSchema = z.object({
  translatedTitle: z.string().describe('The translated title.'),
  translatedContent: z.string().describe('The translated content.'),
});

export type TranslateAnnouncementOutput = z.infer<
  typeof TranslateAnnouncementOutputSchema
>;

export async function translateAnnouncement(
  input: TranslateAnnouncementInput
): Promise<TranslateAnnouncementOutput> {
  return translateAnnouncementFlow(input);
}

const translatePrompt = ai.definePrompt({
  name: 'translateAnnouncementPrompt',
  input: {
    schema: z.object({
      title: z.string(),
      content: z.string(),
      targetLanguage: z.string(),
    }),
  },
  output: {
    schema: TranslateAnnouncementOutputSchema,
  },
  prompt: `Translate the following JSON object fields ('title' and 'content') into the language specified by 'targetLanguage'.

Input:
{
  "title": "{{title}}",
  "content": "{{content}}",
  "targetLanguage": "{{targetLanguage}}"
}

Return a JSON object with the translated text in the 'translatedTitle' and 'translatedContent' fields.`,
});

const translateAnnouncementFlow = ai.defineFlow(
  {
    name: 'translateAnnouncementFlow',
    inputSchema: TranslateAnnouncementInputSchema,
    outputSchema: TranslateAnnouncementOutputSchema,
  },
  async input => {
    const {output} = await translatePrompt(input);
    return output!;
  }
);
