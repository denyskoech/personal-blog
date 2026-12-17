'use client';

import { useState } from 'react';
import { sendMessage } from '@/lib/contact.mjs';

export default function Contact() {
  const [result, setResult] = useState({ status: 'idle' });
  const pending = result.status === 'sending';

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const draft = Object.fromEntries(new FormData(form));
    setResult({ status: 'sending' });
    const next = await sendMessage(draft);
    if (next.status === 'sent') form.reset();
    setResult(next);
  }

  return (
    <section className="section-padding portfolio" style={{ maxWidth: '600px' }}>
      <h1 className="text-h1">Contact form demo</h1>
      <p className="text-body">
        Try the form with fictional details. This demo stores messages in a local
        database and does not send email.
      </p>
      <form className="card contact-form" onSubmit={handleSubmit}>
        <fieldset disabled={pending}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" required maxLength={100} />
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" required maxLength={254} />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={6} required maxLength={3000} />
          <button type="submit" className="btn btn-primary">
            {pending ? 'Saving…' : 'Save demo message'}
          </button>
        </fieldset>
        <div role="status">{result.status === 'sent' && 'Message saved in this demo.'}</div>
        {result.status === 'error' && <p role="alert">{result.message}</p>}
      </form>
    </section>
  );
}
