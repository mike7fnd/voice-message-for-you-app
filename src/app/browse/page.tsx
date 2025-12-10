import Link from 'next/link';
import { getMessages } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search as SearchIcon } from 'lucide-react';
import { MessageCard } from '@/components/MessageCard';

export default async function BrowsePage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const query = searchParams?.q || '';
  const messages = await getMessages(query);

  return (
    <div className="container py-8">
      <div className="flex flex-col items-center text-center gap-4 mb-8">
        <h1 className="text-3xl font-bold font-headline">Browse Messages</h1>
        <form className="flex w-full max-w-sm items-center space-x-2">
          <Input type="search" name="q" placeholder="Search by recipient name..." defaultValue={query} className="flex-1" aria-label="Search by recipient name"/>
          <Button type="submit" size="icon" className="rounded-full">
            <SearchIcon className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </Button>
        </form>
      </div>

      {messages.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 md:max-w-4xl md:mx-auto">
          {messages.map((message) => (
            <MessageCard key={message.id} message={message} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold">No Messages Found</h2>
          <p className="text-muted-foreground mt-2">
            {query ? `No messages found for "${query}". Try another name.` : 'There are no messages yet. Be the first!'}
          </p>
          <Button asChild className="mt-4">
            <Link href="/record">Record a Message</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
