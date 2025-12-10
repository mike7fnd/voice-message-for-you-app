import fs from 'fs/promises';
import path from 'path';
import type { VoiceMessage } from './types';

const messagesFilePath = path.join(process.cwd(), 'src/lib/messages.json');

/**
 * Reads all voice messages from the JSON file database.
 * @returns {Promise<VoiceMessage[]>} A promise that resolves to an array of voice messages.
 */
async function readMessages(): Promise<VoiceMessage[]> {
  try {
    const data = await fs.readFile(messagesFilePath, 'utf-8');
    return JSON.parse(data) as VoiceMessage[];
  } catch (error: any) {
    // If the file doesn't exist, it's not an error; we just start with an empty array.
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error('Failed to read messages file:', error);
    throw error;
  }
}

/**
 * Writes an array of voice messages to the JSON file database.
 * @param {VoiceMessage[]} messages - The array of messages to write.
 */
async function writeMessages(messages: VoiceMessage[]): Promise<void> {
  try {
    await fs.writeFile(messagesFilePath, JSON.stringify(messages, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to write messages file:', error);
    throw error;
  }
}

/**
 * Retrieves messages, optionally filtering by a search query.
 * @param {string} [query] - An optional search query to filter by recipient name.
 * @returns {Promise<VoiceMessage[]>} A promise that resolves to the filtered and sorted list of messages.
 */
export async function getMessages(query?: string): Promise<VoiceMessage[]> {
  const messages = await readMessages();
  // Sort messages by creation date, newest first.
  const sortedMessages = messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  if (!query) {
    return sortedMessages;
  }
  return sortedMessages.filter(msg => msg.recipientName.toLowerCase().includes(query.toLowerCase()));
}

/**
 * Retrieves a single message by its unique ID.
 * @param {string} id - The ID of the message to retrieve.
 * @returns {Promise<VoiceMessage | undefined>} A promise that resolves to the message, or undefined if not found.
 */
export async function getMessageById(id: string): Promise<VoiceMessage | undefined> {
  const messages = await readMessages();
  return messages.find(msg => msg.id === id);
}

/**
 * Adds a new voice message to the database.
 * @param {VoiceMessage} message - The new message object to add.
 */
export async function addMessage(message: VoiceMessage): Promise<void> {
  const messages = await readMessages();
  messages.push(message);
  await writeMessages(messages);
}
