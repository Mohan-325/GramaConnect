
'use client';

import AnnouncementForm from "@/components/announcements/announcement-form";
import { useAuth } from '@/context/auth-context';

export default function PostAnnouncementPage() {
    const { user } = useAuth();

    return (
        <div className="container mx-auto max-w-2xl px-4 py-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                    Create a New Announcement
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Share an update, news, or an alert with the entire village.
                </p>
            </div>
            <AnnouncementForm userRole={user?.role ?? 'villager'} />
        </div>
    );
}
