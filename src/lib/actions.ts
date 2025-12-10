'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';
import { redirect } from 'next/navigation';

import { addMessage } from './data';
import type { VoiceMessage } from './types';

const MessageSchema = z.object({
  recipientName: z.string().min(1, 'Recipient name is required.').max(100, 'Name is too long.'),
  note: z.string().max(280, 'Note is too long.').optional(),
  audio: z
    .instanceof(File)
    .refine(file => file.size > 0, 'Audio recording is required.')
    .refine(file => file.type.startsWith('audio/'), 'File must be an audio recording.'),
});

export type FormState = {
  message: string;
  errors?: {
    recipientName?: string[];
    note?: string[];
    audio?: string[];
  };
};


// This is the main server action for saving a voice message.
export async function saveMessage(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = MessageSchema.safeParse({
    recipientName: formData.get('recipientName'),
    note: formData.get('note'),
    audio: formData.get('audio'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { recipientName, note, audio } = validatedFields.data;
  const id = crypto.randomUUID();
  const audioPath = `/recordings/${id}.webm`;
  const filePath = path.join(process.cwd(), 'public', audioPath);
  let messageId = '';

  try {
    const recordingsDir = path.dirname(filePath);
    await fs.mkdir(recordingsDir, { recursive: true });

    const buffer = Buffer.from(await audio.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    const newMessage: VoiceMessage = {
      id,
      recipientName,
      note,
      audioUrl: audioPath,
      createdAt: new Date().toISOString(),
    };
    
    messageId = id;
    await addMessage(newMessage);

  } catch (error) {
    console.error('Failed to save message:', error);
    return { 
      message: 'An unexpected error occurred. Could not save the message.',
     };
  }

  revalidatePath('/browse');
  redirect(`/message/${messageId}`);
}
