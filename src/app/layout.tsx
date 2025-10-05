import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { AuthProvider } from '@/context/auth-context';
import { LanguageProvider } from '@/context/language-context';

export const metadata: Metadata = {
  title: 'GramaConnect',
  description: 'Village announcements and feedback platform.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#F59E0B" />
      </head>
      <body className="font-body antialiased">
        <Providers>
          <AuthProvider>
            <LanguageProvider>
              <div className="relative flex min-h-dvh w-full flex-col bg-background">
                <Header />
                <main className="flex-1">{children}</main>
              </div>
              <Toaster />
            </LanguageProvider>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
