'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import type { VoiceMessage } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { CustomAudioPlayer } from '@/components/CustomAudioPlayer';

export function MessageView({ message }: { message: VoiceMessage }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    if (message) {
        setFormattedDate(format(new Date(message.createdAt), 'MMMM d, yyyy hh:mm a'));
    }
  }, [message]);

  if (!message) {
    return (
        <div className="container py-8 flex justify-center">
            <Card className="w-full max-w-3xl">
                <CardHeader>
                    <Skeleton className="h-9 w-3/4" />
                    <Skeleton className="h-5 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-20 w-full" />
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-10 w-36" />
                </CardFooter>
            </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 flex justify-center">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline flex items-center gap-3">
            A Message For {message.recipientName}
          </CardTitle>
          <CardDescription className="flex items-center gap-2 pt-2">
            {formattedDate ? `Sent on ${formattedDate}` : <Skeleton className="h-5 w-48" />}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {message.note && (
            <div className="space-y-2">
                <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
                    <p className="text-lg">{message.note}</p>
                </blockquote>
            </div>
          )}
          <div className="space-y-2">
            <CustomAudioPlayer audioUrl={message.audioUrl} />
          </div>
        </CardContent>
        <CardFooter>
            <Button variant="outline" asChild>
                <Link href="/browse">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Browse
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
