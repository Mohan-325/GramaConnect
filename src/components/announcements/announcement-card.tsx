
'use client';

import { useState, useEffect, useRef, useTransition } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import {
  Volume2,
  AlertTriangle,
  LoaderCircle,
  Pause,
  RefreshCcw,
  Heart,
  MessageSquare,
  Share2,
  PartyPopper,
  Info,
  Calendar,
  Flower2,
} from 'lucide-react';
import { type Announcement, type AnnouncementCategory } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage } from '@/context/language-context';
import { textToSpeechForAnnouncements } from '@/ai/flows/text-to-speech-for-announcements';
import { translateAnnouncement } from '@/ai/flows/translate-announcement';
import { Separator } from '../ui/separator';

type TranslationState = {
  title: string;
  content: string;
};

const categoryIcons: Record<AnnouncementCategory, React.ReactNode> = {
    Information: <Info className="h-4 w-4" />,
    Event: <Calendar className="h-4 w-4" />,
    Celebration: <PartyPopper className="h-4 w-4" />,
    Obituary: <Flower2 className="h-4 w-4" />,
    Emergency: <AlertTriangle className="h-4 w-4" />,
};

const categoryColors: Record<AnnouncementCategory, string> = {
    Information: 'bg-blue-500',
    Event: 'bg-purple-500',
    Celebration: 'bg-pink-500',
    Obituary: 'bg-gray-500',
    Emergency: 'bg-red-600',
};

export default function AnnouncementCard({
  announcement,
  index,
}: {
  announcement: Announcement;
  index: number;
}) {
  const { language } = useLanguage();
  const [isTranslating, startTransition] = useTransition();
  const [displayedText, setDisplayedText] = useState<TranslationState>({
    title: announcement.title,
    content: announcement.content,
  });

  const [isAudioLoading, setAudioLoading] = useState(false);
  const [isAudioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const translateContent = () => {
    if (language === 'en') {
      setDisplayedText({
        title: announcement.title,
        content: announcement.content,
      });
      return;
    }

    startTransition(async () => {
       // Stagger the API call based on the card's index
      await new Promise(resolve => setTimeout(resolve, index * 300));
      try {
        const result = await translateAnnouncement({
          title: announcement.title,
          content: announcement.content,
          targetLanguage: language,
        });

        setDisplayedText({
          title: result.translatedTitle,
          content: result.translatedContent,
        });
      } catch (error) {
        console.error('Translation failed:', error);
        // Fallback to original text on error
        setDisplayedText({
          title: announcement.title,
          content: announcement.content,
        });
      }
    });
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setAudioPlaying(false);
      setAudioLoading(false);
    }
    translateContent();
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

  const isPending = isTranslating;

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
        <div className='flex items-center justify-between gap-2'>
            <Badge className={`${categoryColors[announcement.category]} text-primary-foreground`}>
                {categoryIcons[announcement.category]}
                {announcement.category}
            </Badge>
             <span className="text-sm text-muted-foreground">{formattedDate}</span>
        </div>
        <CardTitle
            className='font-headline text-2xl font-bold pt-2'
        >
            {isPending ? (
                <Skeleton className="h-8 w-3/4" />
            ) : (
                displayedText.title
            )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isPending ? (
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>
        ) : (
            <p className='text-base text-muted-foreground'>
                {displayedText.content}
            </p>
        )}
      </CardContent>
      <Separator />
      <CardFooter className="grid grid-cols-3 divide-x p-0">
          <Button variant="ghost" className="h-auto rounded-none p-3">
              <Heart className="mr-2 h-5 w-5 text-red-500" />
              Like ({announcement.likes ?? 0})
          </Button>
          <Button variant="ghost" className="h-auto rounded-none p-3">
              <MessageSquare className="mr-2 h-5 w-5 text-blue-500" />
              Comment ({announcement.comments ?? 0})
          </Button>
          <Button variant="ghost" className="h-auto rounded-none p-3">
              <Share2 className="mr-2 h-5 w-5 text-green-500" />
              Share ({announcement.shares ?? 0})
          </Button>
      </CardFooter>
      <div className="flex items-center justify-end gap-2 bg-muted/50 p-2">
          <Button
              variant="outline"
              size="icon"
              onClick={translateContent}
              disabled={isPending}
              aria-label="Retry Translation"
          >
              <RefreshCcw className={`h-5 w-5 ${isPending ? "animate-spin" : ""}`} />
          </Button>
          <Button
          variant="outline"
          size="icon"
          onClick={handlePlayAudio}
          disabled={isAudioLoading || isPending}
          aria-label="Read announcement aloud"
          >
          {isAudioLoading ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
          ) : isAudioPlaying ? (
              <Pause className="h-5 w-5" />
          ) : (
              <Volume2 className="h-5 w-5" />
          )}
          </Button>
      </div>
    </Card>
  );
}
