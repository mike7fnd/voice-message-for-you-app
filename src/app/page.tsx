import { Button } from '@/components/ui/button';
import { Mic } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="container">
      <section className="flex flex-col items-center justify-center space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:pt-12 lg:pb-24">
        <div className="max-w-3xl text-center">
            <Image 
                src="https://img.freepik.com/premium-photo/cassette-tape-isolated-white-background_386188-894.jpg?w=2000" 
                alt="Cassette Tape"
                width={400}
                height={300}
                className="mx-auto mb-6 rounded-lg"
            />
          <p className="mt-4 max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            record, dedicate and send.
          </p>
          <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.1] font-headline">
            Voice Message For You
          </h1>
        </div>
        <div className="flex w-full items-center justify-center space-x-4 pt-4">
          <Button asChild size="lg" className="font-bold text-lg px-8 py-6">
            <Link href="/record">
              <Mic className="mr-2 h-5 w-5" />
              Record a New Message
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
