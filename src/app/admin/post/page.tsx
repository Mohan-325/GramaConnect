'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AnnouncementForm from "@/components/announcements/announcement-form";
import { useAuth } from '@/context/auth-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';
import { type User } from '@/lib/types';

export default function PostAnnouncementPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // If the user is not logged in or is not an admin, redirect them.
        if (!user || user.role !== 'admin') {
            router.push('/login/admin');
        }
    }, [user, router]);

    // Render a loading/placeholder state while redirecting
    if (!user || user.role !== 'admin') {
        return (
            <div className="container mx-auto max-w-2xl px-4 py-12 text-center">
                 <Card className="mt-8 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center justify-center gap-2">
                            <ShieldAlert className="h-8 w-8 text-destructive" />
                            Access Denied
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            You must be an admin to post an announcement. Redirecting...
                        </p>
                    </CardContent>
                </Card>
            </div>
        );
    }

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
            <AnnouncementForm userRole="admin" />
        </div>
    );
}
