
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PenSquare, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-12">
            <header className="mb-8">
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    Admin Dashboard
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Today’s notices, complaint summary, and quick actions.
                </p>
            </header>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                 <Card>
                    <CardHeader>
                        <CardTitle>Today's Notices</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>No notices scheduled for today.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Complaint Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <p>Total: 0</p>
                            <p>Pending: 0</p>
                            <p>Resolved: 0</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col space-y-4">
                        <Button asChild>
                            <Link href="/admin/announcements/post">
                                <PenSquare />
                                New Announcement
                            </Link>
                        </Button>
                        <Button asChild variant="destructive">
                             <Link href="/admin/announcements/post?emergency=true">
                                <ShieldAlert />
                                New Emergency Alert
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
