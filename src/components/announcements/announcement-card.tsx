'use client';

import { useState, useEffect, useRef, useTransition } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import {
  Volume2,
  AlertTriangle,
  LoaderCircle,
  Pause,
} from 'lucide-react';
import { type Announcement } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/context/language-context';
import { textToSpeechForAnnouncements } from '@/ai/flows/text-to-speech-for-announcements';
import { translateAnnouncement } from '@/ai/flows/translate-announcement';

type TranslationState = {
  title: string;
  content: string;
};

export default function AnnouncementCard({
  announcement,
}: {
  announcement: Announcement;
}) {
  const { language } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const [displayedText, setDisplayedText] = useState<TranslationState>({
    title: announcement.title,
    content: announcement.content,
  });

  const [isAudioLoading, setAudioLoading] = useState(false);
  const [isAudioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // When language or announcement changes, stop and clear any existing audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setAudioPlaying(false);
      setAudioLoading(false);
    }

    startTransition(async () => {
      if (language === 'en') {
        setDisplayedText({
          title: announcement.title,
          content: announcement.content,
        });
        return;
      }
      
      try {
        const [titleTranslation, contentTranslation] = await Promise.all([
          translateAnnouncement({
            text: announcement.title,
            targetLanguages: [language],
          }),
          translateAnnouncement({
            text: announcement.content,
            targetLanguages: [language],
          }),
        ]);
        
        setDisplayedText({
          title: titleTranslation.translations[language] || announcement.title,
          content: contentTranslation.translations[language] || announcement.content,
        });
      } catch (error) {
        console.error("Translation failed:", error);
        // Fallback to original text on error
        setDisplayedText({
          title: announcement.title,
          content: announcement.content,
        });
      }
    });
  }, [language, announcement]);

  const handlePlayAudio = async () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
      } else {
        if (audioRef.current.ended) {
          audioRef.current.currentTime = 0;
        }
        audioRef.current.play();
      }
      return;
    }

    setAudioLoading(true);
    try {
      const { audioDataUri } = await textToSpeechForAnnouncements({
        text: displayedText.content,
        language: language,
      });

      if (audioDataUri) {
        const audio = new Audio(audioDataUri);
        audioRef.current = audio;

        audio.onplay = () => setAudioPlaying(true);
        audio.onpause = () => setAudioPlaying(false);
        audio.onended = () => {
          setAudioPlaying(false);
        };

        audio.play();
      }
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setAudioLoading(false);
    }
  };

  const formattedDate = formatDistanceToNow(new Date(announcement.createdAt), {
    addSuffix: true,
  });

  return (
    <Card
      className={`overflow-hidden shadow-lg transition-all hover:shadow-xl ${
        announcement.isEmergency
          ? 'border-destructive border-2'
          : 'border'
      }`}
    >
      {announcement.imageUrl && (
        <div className="relative h-60 w-full">
          <Image
            src={announcement.imageUrl}
            alt={announcement.title}
            data-ai-hint={announcement.imageHint}
            fill
            className="object-cover"
          />
          {announcement.isEmergency && (
            <div className="absolute inset-0 bg-destructive/30" />
          )}
        </div>
      )}
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle
            className={`font-headline text-2xl font-bold ${
              isPending ? 'opacity-50' : ''
            }`}
          >
            {displayedText.title}
          </CardTitle>
          {announcement.isEmergency && (
            <Badge variant="destructive" className="flex-shrink-0">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Urgent
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className={`text-base text-muted-foreground ${isPending ? 'opacity-50' : ''}`}>
          {displayedText.content}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-muted/50 p-4">
        <span className="text-sm text-muted-foreground">{formattedDate}</span>
        <Button
          variant="outline"
          size="icon"
          onClick={handlePlayAudio}
          disabled={isAudioLoading || isPending}
          aria-label="Read announcement aloud"
        >
          {isAudioLoading ? (
            <LoaderCircle className="animate-spin" />
          ) : isAudioPlaying ? (
            <Pause />
          ) : (
            <Volume2 />
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
