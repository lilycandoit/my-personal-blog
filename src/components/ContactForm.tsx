'use client';

import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const labelClass = 'block mb-1.5 text-[1.05rem] text-gray-800 dark:text-ink-soft';
// Field look (border, hover, focus) lives in globals.css under .contact-form .contact-field
const fieldClass = 'contact-field';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  // Start the cursor in Name on desktop. Skipped on touch devices so the
  // keyboard doesn't pop up and cover the page on load.
  useEffect(() => {
    if (status === 'idle' && window.matchMedia('(pointer: fine)').matches) {
      nameRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus('sending');
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(json.error || 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('sent');
    } catch {
      setError('Could not reach the server. Please try again.');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="text-center py-8" role="status">
        <p className="text-2xl font-semibold text-primary m-0">Thank you! ✿</p>
        <p className="mt-2 text-muted-light dark:text-muted-dark">
          Your note is on its way. I&apos;ll get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-4 bg-transparent border-0 text-primary underline cursor-pointer"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form flex flex-col gap-5 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Name</label>
          <input ref={nameRef} id="contact-name" name="name" type="text" required maxLength={100} autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Email</label>
          <input id="contact-email" name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>Message</label>
        <textarea id="contact-message" name="message" required minLength={5} maxLength={5000} rows={6} className={fieldClass} />
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <p className="m-0 text-red-500 text-base" role="alert">{error}</p>
      )}

      <div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-1.5 font-hand font-normal text-lg shadow-sm hover:shadow disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <Send size={15} />
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
