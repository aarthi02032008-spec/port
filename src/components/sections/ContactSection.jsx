import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

export default function ContactSection() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    from_name: '',
    reply_to: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const isEmailJsConfigured =
    Boolean(serviceId && templateId && publicKey) &&
    serviceId !== 'your_service_id' &&
    templateId !== 'your_template_id' &&
    publicKey !== 'your_public_key';

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.from_name.trim() || !formData.reply_to.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!isEmailJsConfigured) {
      const subject = encodeURIComponent(
        formData.subject.trim() || `Portfolio Inquiry from ${formData.from_name.trim()}`
      );
      const body = encodeURIComponent(
        `Hi Aarthi,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.from_name.trim()} (${formData.reply_to.trim()})`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        message: 'Opening your default mail client with your pre-filled message.',
      });
      return;
    }

    setStatus({ type: 'sending', message: 'Sending your message...' });
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setFormData({ from_name: '', reply_to: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message: `Could not send via EmailJS right now. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        eyebrow="Get in Touch"
        title="Let's Connect & Collaborate"
        subtitle="Open to internships, collaborative AI/Web/Blockchain projects, technical mentorship, and engineering opportunities."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Contact Details */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-card rounded-3xl p-6">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Direct Contact
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
              Feel free to reach out by email, phone, or LinkedIn.
            </p>

            <div className="mt-5 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <FiMail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      Email
                    </p>
                    <a
                      href={PROFILE.links.email}
                      className="block truncate text-xs font-semibold text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400 sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400"
                >
                  {copiedField === 'email' ? (
                    <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <FiCopy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <FiPhone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      Phone
                    </p>
                    <a
                      href={PROFILE.links.phone}
                      className="block truncate text-xs font-semibold text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400 sm:text-sm"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400"
                >
                  {copiedField === 'phone' ? (
                    <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <FiCopy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <FiMapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    Location
                  </p>
                  <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100 sm:text-sm">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <FiLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <FiGithub className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
              {isEmailJsConfigured
                ? 'Powered by EmailJS — your message goes straight to my inbox.'
                : 'Ready to connect — submitting opens your email app with your message pre-filled (or configure EmailJS in .env for instant in-page delivery).'}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="from_name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  required
                  value={formData.from_name}
                  onChange={handleChange}
                  placeholder="Recruiter / Collaborator Name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label
                  htmlFor="reply_to"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="reply_to"
                  name="reply_to"
                  type="email"
                  required
                  value={formData.reply_to}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Internship Opportunity / Project Collaboration"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Share a brief note about your opportunity, project, or question..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
            </div>

            {status.message && (
              <p
                role="status"
                className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                  status.type === 'error'
                    ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                    : status.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={status.type === 'sending'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
              >
                <FiSend className="h-4 w-4" />
                {status.type === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
