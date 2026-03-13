'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { signOut } = useAuth();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="text-xl font-bold tracking-tight text-gradient">
          Resume Builder
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Dashboard
          </Link>
          <Link href="/templates" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Templates
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="ml-2 rounded-full px-4"
            onClick={async () => {
              await signOut();
              window.location.replace('/');
            }}
          >
            Logout
          </Button>
        </nav>
      </div>
    </header>
  );
}
