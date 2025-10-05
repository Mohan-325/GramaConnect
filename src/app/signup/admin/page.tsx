'use client';

import * as React from 'react';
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
import { Shield, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type User } from '@/lib/types';

export default function AdminSignupPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    login({ name: 'Admin User', role: 'admin' });
    router.push('/admin');
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-100/40 dark:bg-gray-900/40">
      <Card className="w-full max-w-md shadow-2xl shadow-primary/10">
        <form onSubmit={handleSignup}>
           <CardHeader className="text-center">
            <div className='mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary'>
                <Shield className="size-8" />
            </div>
            <CardTitle className="font-headline text-2xl">Admin Registration</CardTitle>
            <CardDescription>
              Create an administrator account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Your Name" required />
            </div>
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
                placeholder="Create a strong password"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="secret-key">Secret Key</Label>
              <Input
                id="secret-key"
                type="password"
                placeholder="Enter the admin secret key"
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full">
              <UserPlus />
              Register as Admin
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an admin account?{' '}
              <Link href="/login/admin" className="font-medium text-primary hover:underline">
                Sign In
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
