'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AnnouncementList from "@/components/announcements/announcement-list";
import { useAuth } from '@/context/auth-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PenSquare, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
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
            <div className="container mx-auto max-w-4xl px-4 py-12 text-center">
                 <Card className="mt-8 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center justify-center gap-2">
                            <ShieldAlert className="h-8 w-8 text-destructive" />
                            Access Denied
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            You must be an admin to view this page. Redirecting to login...
                        </p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-4xl px-4 py-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                    Admin Dashboard
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Manage all village announcements from here.
                </p>
            </div>
             <div className="my-8 flex justify-end">
                <Button asChild size="lg">
                    <Link href="/admin/post">
                        <PenSquare />
                        Post New Announcement
                    </Link>
                </Button>
            </div>
            <AnnouncementList />
        </div>
    );
}
