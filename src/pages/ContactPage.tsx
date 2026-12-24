import { ArrowUpRight, Loader2, Lock, Mail } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { FormEvent, useEffect, useState } from 'react';
import {
  BRAND,
  CONTACT_SUBJECTS,
  type ContactSubject,
} from '../data/siteData';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface ContactPageProps {
  prefillSubject?: ContactSubject;
  prefillProductName?: string;
  onClearPrefill?: () => void;
  onOpenOwnerInbox: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({
  prefillSubject,
  prefillProductName,
  onClearPrefill,
  onOpenOwnerInbox,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<ContactSubject>('General enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedMailtoHref, setSubmittedMailtoHref] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setSubject(prefillSubject);
    }
    if (prefillProductName) {
      setMessage(`Hello Rich Lanka, I would like to enquire about ${prefillProductName}.`);
      onClearPrefill?.();
    }
  }, [prefillSubject, prefillProductName, onClearPrefill]);

  const validate = () => {
    const next: Record<string, string> = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    } else if (trimmedName.length > 100) {
      next.name = 'Name must be 100 characters or fewer.';
    }

    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 160) {
      next.email = 'Please enter a valid email address.';
    }

    if (trimmedMessage.length < 5) {
      next.message = 'Please enter a brief message (at least 5 characters).';
    } else if (trimmedMessage.length > 2000) {
      next.message = 'Message must be 2,000 characters or fewer.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmittedRef(null);
    setSubmittedMailtoHref(null);

    if (!validate()) {
      setShaking(false);
      window.requestAnimationFrame(() => {
        setShaking(true);
        window.setTimeout(() => setShaking(false), 400);
      });
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    setSubmitting(true);
    const path = 'enquiries';
    try {
      const docRef = await addDoc(collection(db, path), {
        name: cleanName,
        email: cleanEmail,
        subject,
        message: cleanMessage,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      const mailSubject = `[Rich Lanka Enquiry] ${subject} — ${cleanName}`;
      const mailBody = [
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Subject: ${subject}`,
        '',
        cleanMessage,
      ].join('\n');
      setSubmittedRef(docRef.id.slice(0, 8).toUpperCase());
      setSubmittedMailtoHref(
        `${BRAND.emailHref}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`
      );
      setName('');
      setEmail('');
      setSubject('General enquiry');
      setMessage('');
      setErrors({});
    } catch (err) {
      setSubmitError(
        `Your message could not be sent right now. Please try again, email ${BRAND.email}, or call ${BRAND.phoneDisplay}.`
      );
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        // Already logged structured error context
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative animate-page-in overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-24">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-5">
            / CONTACT
          </p>
          <h1 className="font-display font-extrabold text-[56px] sm:text-[78px] xl:text-[100px] leading-[0.88] tracking-[-0.02em] uppercase mb-6">
            <span className="text-white">SAY </span>
            <span className="inline-flex items-baseline">
              <span className="text-outline-white">HELLO.</span>
              <span
                className="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[#D3FF33] ml-2 shrink-0"
                aria-hidden="true"
              />
            </span>
          </h1>
          <p className="text-base md:text-lg text-neutral-300 leading-relaxed max-w-xl">
            Questions about the collection, wholesale quantities, or the mill itself? Leave a message and we’ll come back to you.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-[#111111]/85 backdrop-blur-md p-6 sm:p-8 md:p-10">
              {submittedRef && (
                <div
                  key={submittedRef}
                  role="status"
                  className="mb-8 rounded-xl border border-[#D3FF33]/45 bg-[#D3FF33]/10 p-5 flex items-start gap-4 animate-success-pop"
                >
                  <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full border border-[#D3FF33] animate-ring-pulse"
                      aria-hidden="true"
                    />
                    <span className="relative w-9 h-9 rounded-full bg-[#D3FF33] text-[#0A0A0A] flex items-center justify-center shadow-[0_0_24px_rgba(211,255,51,0.35)]">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" className="animate-check-draw" />
                      </svg>
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-white text-base">
                      Message received.
                    </p>
                    <p className="text-sm text-neutral-300 mt-1">
                      Thank you for writing to Rich Grinding Mill. We’ll get back to you soon.
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D3FF33] mt-2">
                      REF: {submittedRef}
                    </p>
                    {submittedMailtoHref && (
                      <div className="mt-4">
                        <a
                          href={submittedMailtoHref}
                          className="inline-flex items-center gap-2 rounded-full border border-[#D3FF33]/50 bg-[#0A0A0A]/80 px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#D3FF33] hover:bg-[#D3FF33] hover:text-[#0A0A0A] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          Email directly to {BRAND.email}
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                noValidate
                className={`space-y-6 ${shaking ? 'animate-form-shake' : ''}`}
              >
                {/* NAME */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300 mb-2"
                  >
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#D3FF33] transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300 mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#D3FF33] transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* SUBJECT */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300 mb-2"
                  >
                    SUBJECT
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value as ContactSubject)}
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D3FF33] transition-colors cursor-pointer"
                  >
                    {CONTACT_SUBJECTS.map((option) => (
                      <option key={option} value={option} className="bg-[#0A0A0A] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300 mb-2"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What can we help with?"
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#D3FF33] transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-[11px] text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p role="alert" className="text-sm text-red-400 leading-relaxed">
                    {submitError}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.18em] uppercase px-7 py-3.5 hover:bg-[#e1ff66] active:scale-[0.97] disabled:opacity-60 transition-all duration-150 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        SENDING…
                      </>
                    ) : (
                      'SEND MESSAGE'
                    )}
                  </button>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-md">
                    This form saves your name, email and message for the mill. Messages are not public. Do not send sensitive information.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenOwnerInbox}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-neutral-500 hover:text-[#D3FF33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    Owner inbox
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Direct Info */}
          <div className="lg:col-span-5 space-y-12 pt-2">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
                / VISIT THE MILL
              </p>
              <p className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.01em] text-white leading-snug mb-5">
                {BRAND.address}
              </p>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#D3FF33] hover:text-white transition-colors pb-1 border-b border-[#D3FF33]/50 hover:border-white"
              >
                OPEN IN GOOGLE MAPS
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-white/15 pt-10">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
                / CALL US
              </p>
              <a
                href={BRAND.phoneHref}
                className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.01em] tabular-nums text-white hover:text-[#D3FF33] transition-colors"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>

            <div className="border-t border-white/15 pt-10">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
                / EMAIL US
              </p>
              <a
                href={BRAND.emailHref}
                className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-white hover:text-[#D3FF33] transition-colors break-all"
              >
                {BRAND.email}
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#D3FF33]" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-white/15 pt-8">
              <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-neutral-400">
                {BRAND.businessType}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
