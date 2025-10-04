'use server';

/**
 * @fileOverview Converts text announcements to speech in a specified language.
 *
 * - textToSpeechForAnnouncements - A function that converts text to speech.
 * - TextToSpeechForAnnouncementsInput - The input type for the textToSpeechForAnnouncements function.
 * - TextToSpeechForAnnouncementsOutput - The return type for the textToSpeechForAnnouncements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const TextToSpeechForAnnouncementsInputSchema = z.object({
  text: z.string().describe('The text to be converted to speech.'),
  language: z.enum(['en', 'te']).describe('The language code (en for English, te for Telugu).'),
});

export type TextToSpeechForAnnouncementsInput = z.infer<
  typeof TextToSpeechForAnnouncementsInputSchema
>;

const TextToSpeechForAnnouncementsOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe('The audio data URI in WAV format.')
    .optional(),
});

export type TextToSpeechForAnnouncementsOutput = z.infer<
  typeof TextToSpeechForAnnouncementsOutputSchema
>;

const voiceMap: {[key: string]: string} = {
  en: 'Algenib',
  te: 'Arcturus',
};

export async function textToSpeechForAnnouncements(
  input: TextToSpeechForAnnouncementsInput
): Promise<TextToSpeechForAnnouncementsOutput> {
  return textToSpeechForAnnouncementsFlow(input);
}

const textToSpeechForAnnouncementsFlow = ai.defineFlow(
  {
    name: 'textToSpeechForAnnouncementsFlow',
    inputSchema: TextToSpeechForAnnouncementsInputSchema,
    outputSchema: TextToSpeechForAnnouncementsOutputSchema,
  },
  async input => {
    const {language, text} = input;
    const voiceName = voiceMap[language] || 'Algenib';

    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.5-flash-preview-tts',
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName: voiceName},
            },
          },
        },
        prompt: text,
      });
      if (!media) {
        throw new Error('No media returned from TTS model.');
      }
      const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
      );
      const audioDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
      return {audioDataUri};
    } catch (error: any) {
      console.error('Error during TTS conversion:', error);
      return {audioDataUri: undefined};
    }
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
