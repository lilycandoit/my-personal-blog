'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

// Email is stored reversed + base64-encoded so it never appears as plain text
// in the HTML or JS bundle. It is only decoded when the button is clicked.
const ENCODED_EMAIL = 'aHVlZHVvbmcyODhAZ21haWwuY29t'.split('').reverse().join('');

function decodeEmail() {
  return atob(ENCODED_EMAIL.split('').reverse().join(''));
}

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(decodeEmail());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can fail on insecure origins or old browsers: fall back to the mail client
      window.location.href = `mailto:${decodeEmail()}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-light dark:border-border-dark bg-transparent text-gray-800 dark:text-gray-100 hover:border-primary hover:text-primary transition-colors"
      aria-live="polite"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? 'Copied!' : 'Copy email'}
    </button>
  );
}
