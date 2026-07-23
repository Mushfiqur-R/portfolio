'use client'

import { useState } from 'react';

interface ContactProps {
  email: string;
}

export default function Contact({ email }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('loading');
    // Simulate submission delay
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-20 px-6 max-w-4xl mx-auto">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent inline-block">
          Let's Collaborate
        </h2>
        <p className="text-base text-foreground/60">
          Have an exciting project or job opportunity? Send me a message and I'll get back to you!
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-8 items-start">
        {/* Contact Info Column */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass p-6 rounded-2xl space-y-4">
            <h3 className="font-bold text-lg text-foreground">
              Contact Channels
            </h3>
            
            {/* Email Contact Detail */}
            <div className="flex items-start gap-3 text-sm text-foreground/75">
              <svg className="w-5 h-5 text-brand-primary shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div className="space-y-1">
                <p className="font-medium text-foreground/50">Direct Email</p>
                <a href={`mailto:${email}`} className="hover:text-brand-primary font-semibold break-all">
                  {email}
                </a>
              </div>
            </div>

            {/* General Location */}
            <div className="flex items-start gap-3 text-sm text-foreground/75 pt-2">
              <svg className="w-5 h-5 text-brand-primary shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div className="space-y-1">
                <p className="font-medium text-foreground/50">Location</p>
                <p className="font-semibold text-foreground/90">Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <form onSubmit={handleSubmit} className="md:col-span-3 glass p-8 rounded-2xl space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-foreground/5 text-foreground placeholder-foreground/30 focus:outline-none focus:border-brand-primary/50 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-foreground/5 text-foreground placeholder-foreground/30 focus:outline-none focus:border-brand-primary/50 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
              Your Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Hi, I'd love to chat about..."
              className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-foreground/5 text-foreground placeholder-foreground/30 focus:outline-none focus:border-brand-primary/50 text-sm resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold text-sm shadow-md hover:shadow-lg hover:opacity-95 transition-all cursor-pointer disabled:opacity-50"
          >
            {status === 'loading' ? 'Sending Message...' : 'Send Message'}
          </button>

          {/* Form Status Messages */}
          {status === 'success' && (
            <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold text-center">
              Message sent successfully! I will respond to you shortly.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
