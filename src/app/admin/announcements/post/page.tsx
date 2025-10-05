
'use client';

import AnnouncementForm from "@/components/announcements/announcement-form";
import { useAuth } from '@/context/auth-context';

export default function PostAnnouncementPage() {
    const { user } = useAuth();

    return (
        <div className="container mx-auto max-w-3xl px-4 py-12">
            <header className="mb-8">
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    New Announcement
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Share an update, news, or an alert with the entire village.
                </p>
            </header>
            <AnnouncementForm userRole={user?.role ?? 'villager'} />
        </div>
    );
}
