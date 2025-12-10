'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import Link from 'next/link';

const PayPalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mr-2 h-6 w-6">
      <path
        fill="#009cde"
        d="M20.92,8.4H9.52c-0.21,0-0.4,0.14-0.46,0.34l-2.4,10.19c-0.05,0.22,0.1,0.44,0.33,0.44h4.48c0.21,0,0.4-0.14,0.46-0.34l0.42-1.76c0.05-0.22-0.1-0.44-0.33-0.44H10.5l0.6-2.52h3.33c4.6,0,7.03-2.27,7.42-6.52C21.9,7.66,21.47,8.4,20.92,8.4z"
      />
      <path
        fill="#002f86"
        d="M21.73,6.33C21.23,2.95,18.73,1,15.1,1H7.26c-0.21,0-0.4,0.14-0.46,0.34L3.1,14.53c-0.05,0.22,0.1,0.44,0.33,0.44h4.48c0.21,0,0.4-0.14,0.46-0.34l0.69-2.91c0.05-0.22-0.1-0.44-0.33-0.44H6.26l0.6-2.52h4.59c4.22,0,6.53,2.05,6.99,5.77C18.66,10.22,19.38,6.85,21.73,6.33z"
      />
    </svg>
);


export default function SupportPage() {
  return (
    <div className="container py-12 flex justify-center">
      <div className="w-full max-w-2xl">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                <Heart className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl font-bold font-headline">Support the Creator</CardTitle>
            <CardDescription className="text-lg pt-2">
              This project is a labor of love. Your support helps keep it running.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-6">
              If you find this application useful or enjoyable, please consider making a small contribution. Every little bit helps cover server costs and fuels future development. Thank you!
            </p>
            
            <Button size="lg" asChild className="font-bold text-lg px-8 py-7">
                <Link href="/donate">
                    <PayPalIcon />
                    Donate via PayPal
                </Link>
            </Button>

            <p className="text-xs text-muted-foreground mt-4">
                You will be redirected to PayPal to complete your contribution securely.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
