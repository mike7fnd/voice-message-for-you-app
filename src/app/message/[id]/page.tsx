import { getMessageById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { MessageView } from '@/components/MessageView';

export default async function MessagePage({ params }: { params: { id: string } }) {
  const message = await getMessageById(params.id);

  if (!message) {
    notFound();
  }

  return <MessageView message={message} />;
}
