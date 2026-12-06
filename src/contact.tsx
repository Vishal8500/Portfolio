import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from './data';

const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const configured = Boolean(service && template && key);

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    if (values.get('company_site')) return;
    const name = String(values.get('name')).trim();
    const email = String(values.get('email')).trim();
    const subject = String(values.get('subject')).trim();
    const message = String(values.get('message')).trim();
    setError(false);
    if (!name || !email || !subject || !message) {
      setError(true);
      setFeedback('Please complete every field.');
      return;
    }
    if (!configured) {
      const query = 'subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
      window.location.href = 'mailto:' + profile.email + '?' + query;
      setFeedback('Send the prefilled draft from your email app to deliver your message.');
      return;
    }
    setSending(true);
    setFeedback('');
    try {
      const { send } = await import('@emailjs/browser');
      await send(service, template, { from_name: name, reply_to: email, subject, message },
        { publicKey: key, limitRate: { id: 'portfolio-contact', throttle: 10000 } });
      form.reset();
      setFeedback('Your message was sent.');
    } catch {
      setError(true);
      setFeedback('The message could not be sent. Try again or reach me by email.');
    } finally {
      setSending(false);
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="two-col"><label>Name<input name="name" autoComplete="name" maxLength={100} required/></label>
    <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required/></label></div>
    <label>Subject<input name="subject" maxLength={150} required/></label>
    <label>Message<textarea name="message" rows={5} maxLength={3000} required/></label>
    <div hidden aria-hidden="true"><label>Company website<input tabIndex={-1} autoComplete="off" name="company_site"/></label></div>
    <button className="button primary" disabled={sending} type="submit">{sending ? 'Sending…' : configured ? 'Send Message' : 'Open Email Draft'} <ArrowUpRight size={17}/></button>
    {feedback && <p className="form-feedback" role={error ? 'alert' : 'status'}>{feedback}</p>}
  </form>;
}
