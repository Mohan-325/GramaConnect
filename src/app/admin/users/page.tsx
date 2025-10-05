
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminUsersPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-12">
            <header className="mb-8">
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    Manage Users
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Approve new registrations and manage existing users.
                </p>
            </header>
             <Card>
                <CardHeader>
                    <CardTitle>Users</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>No users to display.</p>
                </CardContent>
            </Card>
        </div>
    );
}
