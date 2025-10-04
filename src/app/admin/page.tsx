import AnnouncementForm from "@/components/announcements/announcement-form";

export default function AdminPage() {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                    Admin Dashboard
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Create and publish new announcements for the village.
                </p>
            </div>
            <AnnouncementForm />
        </div>
    );
}
