
import AnnouncementList from "@/components/announcements/announcement-list";
import { Button } from "@/components/ui/button";
import { PenSquare } from "lucide-react";
import Link from "next/link";


export default function AdminAnnouncementsPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-12">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="font-headline text-4xl font-bold tracking-tight">
                        Manage Announcements
                    </h1>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Create, edit, delete, and view all village announcements.
                    </p>
                </div>
                <Button asChild size="lg">
                    <Link href="/admin/announcements/post">
                        <PenSquare />
                        Post New Announcement
                    </Link>
                </Button>
            </header>
            <AnnouncementList />
        </div>
    );
}
