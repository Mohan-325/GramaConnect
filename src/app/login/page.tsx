import { Shield, Users } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function RoleSelectionLoginPage() {
  return (
    <div className="container mx-auto flex min-h-[80vh] flex-col items-center justify-center px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Welcome to GramaConnect
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Please select your role to continue.
        </p>
      </div>

      <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-8 md:grid-cols-2">
        <Link href="/login/admin" className="group">
          <Card className="h-full transform-gpu transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary/20">
            <CardHeader className="items-center text-center">
              <div className="rounded-full bg-primary/10 p-4 text-primary">
                <Shield className="h-10 w-10" />
              </div>
              <CardTitle className="font-headline pt-4 text-2xl">
                Admin Login
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Access the dashboard to manage village announcements and content.
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
        <Link href="/login/villager" className="group">
          <Card className="h-full transform-gpu transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-accent/20">
            <CardHeader className="items-center text-center">
              <div className="rounded-full bg-accent/10 p-4 text-accent">
                <Users className="h-10 w-10" />
              </div>
              <CardTitle className="font-headline pt-4 text-2xl">
                Villager Login
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Connect with your community, view announcements, and share your voice.
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
      </div>
       <p className="mt-8 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            Sign Up
          </Link>
        </p>
    </div>
  );
}
