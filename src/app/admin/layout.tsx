
'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, LayoutDashboard, Megaphone, MessageSquareWarning, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/announcements', icon: Megaphone, label: 'Announcements' },
  { href: '/admin/complaints', icon: MessageSquareWarning, label: 'Complaints' },
  { href: '/admin/users', icon: Users, label: 'Users' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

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
        <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
            <aside className="hidden border-r bg-muted/40 lg:block">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-16 items-center border-b px-6">
                         <Link href="/" className="flex items-center gap-2 font-semibold">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-6 w-6 text-primary"
                            >
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                            <span className="font-headline text-lg font-bold">GramaConnect</span>
                        </Link>
                    </div>
                    <nav className="flex-1 px-4 py-4">
                        <ul className="space-y-1">
                            {navItems.map(item => (
                                <li key={item.href}>
                                    <Link href={item.href} legacyBehavior passHref>
                                        <a className={cn(
                                            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                            (pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))) && "bg-primary/10 text-primary"
                                        )}>
                                            <item.icon className="h-5 w-5" />
                                            {item.label}
                                        </a>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </aside>
            <main className="flex flex-1 flex-col">
                {children}
            </main>
        </div>
    );
}
