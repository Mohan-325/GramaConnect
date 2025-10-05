'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/auth-context';
import { LogIn, Shield } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login({ name: 'Admin User', role: 'admin' });
    router.push('/admin');
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-100/40 dark:bg-gray-900/40">
      <Card className="w-full max-w-md shadow-2xl shadow-primary/10">
        <form onSubmit={handleLogin}>
          <CardHeader className="text-center">
            <div className='mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary'>
                <Shield className="size-8" />
            </div>
            <CardTitle className="font-headline text-2xl">Admin Login</CardTitle>
            <CardDescription>
              Enter your credentials to access the dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                required
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full">
              <LogIn />
              Sign In
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Not an admin? Go to{' '}
              <Link href="/login/villager" className="font-medium text-primary hover:underline">
                Villager Login
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
