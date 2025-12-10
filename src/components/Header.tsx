import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Mic, Search, Heart } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex-1 md:flex-none mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold sm:hidden">
              VM4U
            </span>
             <span className="hidden font-bold sm:inline-block">
              VoiceMemos4You
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center space-x-1 text-sm font-medium">
             <Link
              href="/support"
              className="transition-colors hover:text-foreground/80 text-foreground/60 hidden sm:inline-block px-2"
            >
              Support
            </Link>
             <Link
              href="/browse"
              className="transition-colors hover:text-foreground/80 text-foreground/60 hidden sm:inline-block px-2 mr-6"
            >
              Browse
            </Link>
          </nav>
          <div className="sm:hidden">
            <Button asChild variant="ghost" size="icon">
                <Link href="/support">
                    <Heart />
                    <span className="sr-only">Support</span>
                </Link>
            </Button>
            <Button asChild variant="ghost" size="icon">
                <Link href="/browse">
                    <Search />
                    <span className="sr-only">Browse</span>
                </Link>
            </Button>
           <Button asChild variant="ghost" size="icon" className="rounded-full">
            <Link href="/record">
                <Mic className="h-6 w-6" />
                <span className="sr-only">Record New</span>
            </Link>
          </Button>
          </div>
           <Button asChild className="hidden sm:flex">
             <Link href="/record">
               Record
             </Link>
           </Button>
        </div>
      </div>
    </header>
  );
}
