import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { StickyHeader } from '../components/common/StickyHeader';
import { portfolioConfig } from '../config/portfolio';
import { useToast } from '../context/ToastContext';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit';

export function ContactPage() {
  const { profile, web3formsAccessKey, contactFormEndpoint } = portfolioConfig;
  const { showToast } = useToast();

  const resolvedWeb3FormsKey = (
    web3formsAccessKey ||
    ''
  ).trim();

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check against automated bots
    if (botcheck) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFallbackMailtoUrl('');
      setFeedbackMessage('Please correct the highlighted fields below.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');
    setFallbackMailtoUrl('');

    try {
      if (resolvedWeb3FormsKey) {
        const res = await fetch(WEB3FORMS_SUBMIT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: resolvedWeb3FormsKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            from_name: `${profile.fullName} Portfolio`,
            replyto: form.email.trim(),
            botcheck: '',
          }),
        });

        const data = (await res.json()) as Web3FormsResponse;
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms submission failed.');
        }

        setStatus('success');
        setFeedbackMessage(`Your message has been sent to ${profile.email}!`);
        setForm({ name: '', email: '', subject: '', message: '' });
        showToast('Email sent successfully', 'success');
      } else if (contactFormEndpoint) {
        const res = await fetch(contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Submission failed.');
        }

        setStatus('success');
        setFeedbackMessage(`Your message has been sent to ${profile.email}!`);
        setForm({ name: '', email: '', subject: '', message: '' });
        showToast('Email sent successfully', 'success');
      } else {
        setStatus('error');
        setFallbackMailtoUrl(buildMailtoHref());
        setFeedbackMessage(
          `Web3Forms access key is not configured yet. Add your key from web3forms.com to web3formsAccessKey in src/config/portfolio.ts (or VITE_WEB3FORMS_ACCESS_KEY), or send directly via your mail app.`
        );
        showToast('Web3Forms key required for direct send', 'error');
      }
    } catch (err) {
      const errorMsg =
        err instanceof Error && err.message
          ? err.message
          : `Could not send message. Please email ${profile.email} directly.`;
      setStatus('error');
      setFallbackMailtoUrl(buildMailtoHref());
      setFeedbackMessage(errorMsg);
      showToast('Failed to send message', 'error');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(
      () => showToast(`Copied ${profile.email}`, 'success'),
      () => showToast('Unable to copy email', 'error')
    );
  };

  return (
    <div>
      <StickyHeader title="Contact" subtitle="Send a message or reach out directly" />

      {/* Direct Contact Strip */}
      <div className="px-5 sm:px-6 py-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]">
            <Mail className="w-4 h-4 text-[#1D9BF0] shrink-0" />
            <span className="truncate">{profile.email}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">{profile.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold border border-[var(--border-strong)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Email</span>
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold border border-[#1D9BF0] text-[#1D9BF0] hover:bg-[#1D9BF0]/10 transition-colors"
          >
            <span>Open Mail App</span>
          </a>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Status Alert */}
        {status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-2.5 p-3.5 rounded-xl border border-[#00BA7C]/40 bg-[#00BA7C]/10 text-[#00BA7C] text-[14px]"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        {status === 'error' && feedbackMessage && (
          <div
            role="alert"
            className="p-3.5 rounded-xl border border-[#F4212E]/40 bg-[#F4212E]/10 text-[#F4212E] text-[14px] space-y-2.5"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{feedbackMessage}</span>
            </div>
            {fallbackMailtoUrl && (
              <div className="pl-7">
                <a
                  href={fallbackMailtoUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold bg-[#1D9BF0] hover:bg-[#1A8CD8] text-white transition-colors"
                >
                  <span>Send via Mail App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Web3Forms Contact Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Hidden Honeypot against Spam Bots */}
          <input
            type="checkbox"
            name="botcheck"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="block text-[13px] font-semibold">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Recruiter or Hiring Manager"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[#1D9BF0] transition-colors ${
                  errors.name ? 'border-[#F4212E]' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.name && (
                <p id="error-name" className="text-[12px] text-[#F4212E]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-email" className="block text-[13px] font-semibold">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[#1D9BF0] transition-colors ${
                  errors.email ? 'border-[#F4212E]' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.email && (
                <p id="error-email" className="text-[12px] text-[#F4212E]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-subject" className="block text-[13px] font-semibold">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Software Engineering Role / Project Inquiry"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'error-subject' : undefined}
              className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[#1D9BF0] transition-colors ${
                errors.subject ? 'border-[#F4212E]' : 'border-[var(--border-subtle)]'
              }`}
            />
            {errors.subject && (
              <p id="error-subject" className="text-[12px] text-[#F4212E]">
                {errors.subject}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-message" className="block text-[13px] font-semibold">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Write your message here..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'error-message' : undefined}
              className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[#1D9BF0] transition-colors resize-y ${
                errors.message ? 'border-[#F4212E]' : 'border-[var(--border-subtle)]'
              }`}
            />
            {errors.message && (
              <p id="error-message" className="text-[12px] text-[#F4212E]">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[15px] font-bold bg-[#1D9BF0] hover:bg-[#1A8CD8] disabled:opacity-60 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
