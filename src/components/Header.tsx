import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center bg-background">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <Logo className="h-6 w-6" />
        <span className="ml-2 font-bold text-lg">WasteWise</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Button variant="outline" asChild>
          <Link href="/login" prefetch={false}>
            Login
          </Link>
        </Button>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/signup" prefetch={false}>
            Sign Up
          </Link>
        </Button>
      </nav>
    </header>
  );
}
