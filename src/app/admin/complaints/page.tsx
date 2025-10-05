
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminComplaintsPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-12">
            <header className="mb-8">
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    Manage Complaints
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    View, assign, and track the status of all submitted complaints.
                </p>
            </header>
             <Card>
                <CardHeader>
                    <CardTitle>Complaints</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>No complaints have been submitted yet.</p>
                </CardContent>
            </Card>
        </div>
    );
}
