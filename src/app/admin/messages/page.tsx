import { prisma } from '@/lib/prisma';
import MessagesList from '@/components/admin/MessagesList';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true, message: true, read: true, createdAt: true },
  });

  const unread = messages.filter(m => !m.read).length;

  return (
    <div className="max-w-[900px] mx-auto">
      <div className="flex justify-between items-baseline mb-8">
        <h1 className="m-0">Inbox</h1>
        <span className="text-muted-light dark:text-muted-dark">
          {unread} unread · {messages.length} total
        </span>
      </div>

      <MessagesList
        initialMessages={messages.map(m => ({ ...m, createdAt: m.createdAt.toISOString() }))}
      />
    </div>
  );
}
