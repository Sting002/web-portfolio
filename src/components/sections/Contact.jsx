import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import SectionTitle from '../SectionTitle';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    setError('');

    if (serviceId && templateId && publicKey) {
      setStatus('sending');
      try {
        await emailjs.sendForm(serviceId, templateId, form, { publicKey });
        setStatus('sent');
        form.reset();
      } catch {
        setStatus('error');
        setError('Message could not be sent. Please try again or email Hastings directly.');
      }
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent(
      `Name: ${data.get('from_name')}\nEmail: ${data.get('reply_to')}\n\n${data.get('message')}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('fallback');
  }

  return (
    <section className="section section-soft" id="contact">
      <div className="container">
        <SectionTitle eyebrow="Get in touch" title="Contact Me" subtitle="Have a project or opportunity in mind? Send me a message." />
        <div className="contact-grid">
          <div className="contact-details">
            <h3>Talk to me</h3>
            <a className="contact-card" href={`mailto:${profile.email}`}>
              <Mail /><strong>Email</strong><span>{profile.email}</span>
              <small>Write me <ArrowUpRight size={13} /></small>
            </a>
            <a className="contact-card" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <Phone /><strong>Phone</strong><span>{profile.phone}</span>
              <small>Call me <ArrowUpRight size={13} /></small>
            </a>
            <div className="contact-card">
              <MapPin /><strong>Location</strong><span>{profile.location}</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Write your project</h3>
            <label>Your name<input name="from_name" required autoComplete="name" placeholder="Insert your name" /></label>
            <label>Your email<input name="reply_to" type="email" required autoComplete="email" placeholder="Insert your email" /></label>
            <label>Project subject<input name="subject" required placeholder="Write your project" /></label>
            <label>Message<textarea name="message" rows="5" required placeholder="Write your message" /></label>
            <button className="button button-dark" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={15} />
            </button>
            {status === 'sent' && <p className="form-note" role="status">Your message was sent successfully.</p>}
            {status === 'fallback' && <p className="form-note" role="status">Your email application should open with the message prepared.</p>}
            {status === 'error' && <p className="form-note form-error" role="alert">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
