'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, PlayCircle } from 'lucide-react';
import type { VoiceMessage } from '@/lib/types';

export function MessageCard({ message }: { message: VoiceMessage }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(format(new Date(message.createdAt), 'MM/dd/yyyy hh:mm a'));
  }, [message.createdAt]);


  return (
    <Card key={message.id} className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>{message.recipientName}</span>
        </CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <Clock className="h-4 w-4" />
          {formattedDate ? `Sent on ${formattedDate}`: 'Loading date...'}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {message.note && (
          <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
            <p>{message.note}</p>
          </blockquote>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full font-bold">
          <Link href={`/message/${message.id}`}>
            <PlayCircle className="mr-2 h-5 w-5" />
            Listen to Message
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
