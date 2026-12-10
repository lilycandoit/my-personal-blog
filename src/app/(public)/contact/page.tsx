import { Linkedin } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import CopyEmailButton from '@/components/CopyEmailButton';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-10 md:py-14">
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark shadow-sm p-6 md:p-10">
        <header className="mb-8">
          <h1 className="mt-0 mb-2 font-hand">Say hello ✿</h1>
          <p className="m-0 text-muted-light dark:text-muted-dark font-hand">
            A question about a post, an idea to build together, or just a friendly chat.
            I&apos;d love to hear from you.
          </p>
        </header>

        <ContactForm />
      </section>

      <div className="mt-10 flex flex-col items-center gap-4">
        <div className="flex w-full items-center gap-4 text-muted-light dark:text-muted-dark font-hand">
          <span className="h-px flex-1 bg-border-light dark:bg-border-dark" />
          or find me here
          <span className="h-px flex-1 bg-border-light dark:bg-border-dark" />
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <CopyEmailButton />
          <a
            href="https://www.linkedin.com/in/duong-lily"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-light dark:border-border-dark hover:border-primary hover:bg-transparent"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
