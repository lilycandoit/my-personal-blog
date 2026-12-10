'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, MailOpen, Reply, Trash2 } from 'lucide-react';

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

const actionClass =
  'inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-[0.85rem] border-none cursor-pointer transition-all duration-200';

export default function MessagesList({ initialMessages }: { initialMessages: InboxMessage[] }) {
  const [messages, setMessages] = useState(initialMessages);
  const router = useRouter();

  const setRead = async (id: string, read: boolean) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ read }),
    });
    if (res.ok) {
      setMessages(prev => prev.map(m => (m.id === id ? { ...m, read } : m)));
      router.refresh();
    } else {
      alert('Failed to update message');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete the message from "${name}"?`)) return;
    const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessages(prev => prev.filter(m => m.id !== id));
      router.refresh();
    } else {
      alert('Failed to delete message');
    }
  };

  if (messages.length === 0) {
    return (
      <div className="admin-card text-center p-12 text-muted-light dark:text-muted-dark">
        No messages yet. They&apos;ll show up here when someone uses the contact form.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {messages.map(m => (
        <article
          key={m.id}
          className={`admin-card ${m.read ? 'opacity-75' : 'border-l-4 border-l-primary'}`}
        >
          <header className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
            <div>
              <span className="font-semibold text-gray-900 dark:text-ink-strong">{m.name}</span>{' '}
              <span className="text-muted-light dark:text-muted-dark text-[0.9rem]">&lt;{m.email}&gt;</span>
              {!m.read && (
                <span className="ml-2 text-xs py-0.5 px-2 rounded-full bg-primary/10 text-primary">New</span>
              )}
            </div>
            <time className="text-[0.85rem] text-muted-light dark:text-muted-dark" dateTime={m.createdAt}>
              {new Date(m.createdAt).toLocaleString()}
            </time>
          </header>

          <p className="m-0 whitespace-pre-wrap break-words text-gray-800 dark:text-ink-soft">{m.message}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            <a
              href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message')}`}
              onClick={() => !m.read && setRead(m.id, true)}
              className={`${actionClass} bg-primary/10 text-primary`}
            >
              <Reply size={14} /> Reply
            </a>
            <button
              type="button"
              onClick={() => setRead(m.id, !m.read)}
              className={`${actionClass} bg-slate-500/10 text-slate-600 dark:text-slate-300`}
            >
              {m.read ? <Mail size={14} /> : <MailOpen size={14} />}
              {m.read ? 'Mark unread' : 'Mark read'}
            </button>
            <button
              type="button"
              onClick={() => handleDelete(m.id, m.name)}
              className={`${actionClass} bg-red-500/10 text-red-600`}
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
