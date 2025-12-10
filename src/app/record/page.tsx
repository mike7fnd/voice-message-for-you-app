'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Mic, StopCircle, Send, AudioWaveform } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { saveMessage, type FormState } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CustomAudioPlayer } from '@/components/CustomAudioPlayer';

type RecordingStatus = 'idle' | 'recording' | 'recorded' | 'error';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full font-bold">
      {pending ? 'Sending...' : <> <Send className="mr-2 h-4 w-4" /> Send Message </>}
    </Button>
  );
}

const initialState: FormState = {
    message: '',
    errors: {},
};

export default function RecordPage() {
  const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>('idle');
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const { toast } = useToast();
  const [formState, formAction] = useActionState(saveMessage, initialState);

  const startTimer = () => {
    setTimer(0);
    timerIntervalRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setRecordingStatus('recording');
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = event => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setRecordingStatus('recorded');
        stream.getTracks().forEach(track => track.stop()); // Release microphone
      };

      mediaRecorderRef.current.start();
      startTimer();
    } catch (err) {
      console.error('Error accessing microphone:', err);
      toast({
        variant: 'destructive',
        title: 'Microphone Error',
        description: 'Could not access the microphone. Please check your browser permissions.',
      });
      setRecordingStatus('error');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recordingStatus === 'recording') {
      mediaRecorderRef.current.stop();
      stopTimer();
    }
  };

  const resetRecording = () => {
    setRecordingStatus('idle');
    setAudioBlob(null);
    setAudioUrl(null);
    setTimer(0);
    audioChunksRef.current = [];
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
  };
  
  const handleFormAction = (formData: FormData) => {
    if (!audioBlob) {
        toast({
            variant: 'destructive',
            title: 'No Recording',
            description: 'Please record a message before sending.',
        });
        return;
    }
    formData.append('audio', audioBlob, 'recording.webm');
    formAction(formData);
  };

  useEffect(() => {
    return () => {
      // Cleanup timer on component unmount
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container py-8 flex justify-center">
        <div className="w-full max-w-2xl">
            <Card>
                <CardHeader>
                <CardTitle className="text-3xl font-bold font-headline">Record a New Message</CardTitle>
                <CardDescription>Dedicate a voice message to someone special.</CardDescription>
                </CardHeader>
                <form action={handleFormAction}>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                    <Label htmlFor="recipientName" className="text-lg">To (Recipient's Name)</Label>
                    <Input id="recipientName" name="recipientName" placeholder="e.g., Jane Doe" required className="text-base py-6" />
                    {formState?.errors?.recipientName && <p className="text-sm text-destructive">{formState.errors.recipientName[0]}</p>}
                    </div>
                    
                    <div className="space-y-2">
                    <Label htmlFor="note" className="text-lg">Optional Note</Label>
                    <Textarea id="note" name="note" placeholder="A short note to accompany your message... (max 280 chars)" rows={3} />
                    {formState?.errors?.note && <p className="text-sm text-destructive">{formState.errors.note[0]}</p>}
                    </div>

                    <div className="space-y-4 text-center p-6 bg-muted/50 rounded-lg">
                        <h3 className="text-lg font-medium">Recording</h3>
                        {recordingStatus === 'idle' && (
                            <Button type="button" onClick={startRecording} size="lg" className="w-40 h-16 rounded-full font-bold">
                                <Mic className="mr-2 h-6 w-6" /> Start
                            </Button>
                        )}
                        {recordingStatus === 'recording' && (
                            <div className="flex flex-col items-center gap-4">
                                <Button type="button" onClick={stopRecording} variant="destructive" size="lg" className="w-40 h-16 rounded-full font-bold">
                                    <StopCircle className="mr-2 h-6 w-6" /> Stop
                                </Button>
                                <div className="flex items-center gap-2 text-lg font-mono">
                                    <AudioWaveform className="animate-pulse text-destructive" />
                                    <span>{formatTime(timer)}</span>
                                </div>
                            </div>
                        )}
                        {recordingStatus === 'recorded' && audioUrl && (
                            <div className="flex flex-col items-center gap-4">
                                <CustomAudioPlayer audioUrl={audioUrl} />
                                <Button type="button" onClick={resetRecording} variant="outline">Record Again</Button>
                            </div>
                        )}
                        {recordingStatus === 'error' && (
                            <Alert variant="destructive">
                            <AlertTitle>Permission Denied</AlertTitle>
                            <AlertDescription>Please enable microphone access in your browser settings to record a message.</AlertDescription>
                            </Alert>
                        )}
                    </div>
                </CardContent>
                <CardFooter>
                    <SubmitButton />
                </CardFooter>
                </form>
            </Card>
        </div>
    </div>
  );
}
