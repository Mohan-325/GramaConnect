'use client';

import AnnouncementList from '@/components/announcements/announcement-list';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/context/auth-context';
import { Send, PenSquare } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <section className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Village Announcements
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Stay updated with the latest news and notices in the village.
        </p>
      </section>

      {user?.role === 'villager' && (
         <div className="mb-8 flex justify-end">
            <Button asChild>
              <Link href="/admin/post">
                <PenSquare />
                Post Announcement
              </Link>
            </Button>
        </div>
      )}

      <AnnouncementList />

      {user && (
        <>
          <Separator className="my-12" />
          <section className="flex flex-col items-center gap-4 rounded-lg border bg-card p-8 text-center shadow-sm">
            <h2 className="font-headline text-2xl font-bold">Have Feedback or a Complaint?</h2>
            <p className="max-w-prose text-muted-foreground">
              Your voice matters. Share your thoughts to help us
              improve our village.
            </p>
            <Button asChild size="lg">
              <Link href="/feedback">
                <Send />
                Submit Feedback
              </Link>
            </Button>
          </section>
        </>
      )}
    </div>
  );
}
