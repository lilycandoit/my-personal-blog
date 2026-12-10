import { Linkedin } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import CopyEmailButton from '@/components/CopyEmailButton';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-8 py-8">
      <h1 className="mb-8 text-primary font-hand">Contact</h1>
      <p className="text-lg md:text-[1.3rem] mb-2 text-gray-800 dark:text-gray-100 font-hand">
        I&apos;m always open to a friendly chat or a thoughtful question.
      </p>
      <p className="mb-8 md:mb-10 text-muted-light dark:text-muted-dark font-hand">
        A question about a post, an idea to build together, or just saying hi. Send a note below.
      </p>

      <div className="p-6 md:p-10 border border-dashed border-border-light dark:border-border-dark rounded-xl bg-white dark:bg-surface-dark">
        <ContactForm />
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <p className="m-0 text-muted-light dark:text-muted-dark font-hand">Prefer another way?</p>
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
