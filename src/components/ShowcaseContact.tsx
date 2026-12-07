import { useState, type FormEvent } from 'react';

export function ShowcaseContact() {
  const [saved, setSaved] = useState<{ email: string; message: string } | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const fields = new FormData(event.currentTarget);
    setSaved({
      email: String(fields.get('email') || ''),
      message: String(fields.get('message') || ''),
    });
  };
  return (
    <section
      id="contact-vybee"
      aria-labelledby="contact-heading"
      className="page-gutter mx-auto my-8 w-full max-w-3xl scroll-mt-6"
    >
      <form
        className="flex min-w-0 flex-col gap-5 rounded-xl border border-neutral-500 bg-surface p-6"
        onSubmit={submit}
      >
        <h2 id="contact-heading" className="text-2xl font-semibold">
          Contact Vybee
        </h2>
        <p className="text-sm leading-6 text-neutral-300">
          Try the contact form. Messages stay in this page and are not sent.
        </p>
        <label className="flex flex-col gap-2">
          Your email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="min-h-12 rounded-lg border border-neutral-500 bg-page px-3 text-base"
            onChange={() => setSaved(null)}
          />
        </label>
        <label className="flex flex-col gap-2">
          Message
          <textarea
            name="message"
            required
            rows={4}
            className="rounded-lg border border-neutral-500 bg-page p-3 text-base"
            onChange={() => setSaved(null)}
          />
        </label>
        <button type="submit" className="primary-action">
          Preview message
        </button>
        {saved && (
          <section
            aria-label="Message preview"
            className="flex min-w-0 flex-col gap-3 border-t border-divider pt-5"
          >
            <h3 className="font-semibold">Message preview</h3>
            <p className="break-words text-sm text-neutral-300">From: {saved.email}</p>
            <p className="whitespace-pre-wrap break-words">{saved.message}</p>
            <p role="status" className="text-sm text-neutral-300">
              Message preview complete. No message was sent.
            </p>
          </section>
        )}
      </form>
    </section>
  );
}
