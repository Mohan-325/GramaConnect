import { Shield, Users } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function RoleSelectionSignupPage() {
  return (
    <div className="container mx-auto flex min-h-[80vh] flex-col items-center justify-center px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Join GramaConnect
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Create an account by choosing your role.
        </p>
      </div>

      <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-8 md:grid-cols-2">
        <Link href="/signup/admin" className="group">
          <Card className="h-full transform-gpu transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary/20">
            <CardHeader className="items-center text-center">
              <div className="rounded-full bg-primary/10 p-4 text-primary">
                <Shield className="h-10 w-10" />
              </div>
              <CardTitle className="font-headline pt-4 text-2xl">
                Admin Signup
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Register as an administrator to manage the platform.
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
        <Link href="/signup/villager" className="group">
          <Card className="h-full transform-gpu transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-accent/20">
            <CardHeader className="items-center text-center">
              <div className="rounded-full bg-accent/10 p-4 text-accent">
                <Users className="h-10 w-10" />
              </div>
              <CardTitle className="font-headline pt-4 text-2xl">
                Villager Signup
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Create an account to stay connected with your village community.
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
      </div>
       <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign In
          </Link>
        </p>
    </div>
  );
}
