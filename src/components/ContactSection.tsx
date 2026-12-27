import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Instagram,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { EVENT_FORMATS } from '../data/portfolioData';
import { MagneticButton, ScrollReveal, SpotlightCard } from './MotionPrimitives';

interface InquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  city: string;
  eventType: string;
  targetWindow: string;
  summary: string;
}

interface SavedBrief extends InquiryFormState {
  refId: string;
  submittedAt: string;
}

const STORAGE_KEY = 'nexus_entertainments_briefs_v3';

const CITY_OPTIONS = [...SITE_CONFIG.cities, 'Other City'];

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  city: 'Bengaluru',
  eventType: EVENT_FORMATS[0],
  targetWindow: '',
  summary: '',
};

function buildPlainTextBrief(brief: SavedBrief): string {
  return [
    'NEXUS ENTERTAINMENTS — CONSULTATION BRIEF',
    `Reference: ${brief.refId}`,
    `Date: ${brief.submittedAt}`,
    '',
    `Name: ${brief.fullName}`,
    `Email: ${brief.email}`,
    `Phone: ${brief.phone || 'Not provided'}`,
    `Organization / Team: ${brief.organization || 'Not specified'}`,
    `City: ${brief.city}`,
    `Event Type: ${brief.eventType}`,
    `Target Date / Month: ${brief.targetWindow || 'Not specified'}`,
    '',
    'Event Details:',
    brief.summary,
  ].join('\n');
}

function buildEmailSubject(brief: SavedBrief): string {
  return `[${brief.refId}] ${brief.eventType} — ${brief.city} (${brief.fullName})`;
}

function buildMailtoHref(brief: SavedBrief): string {
  return `mailto:${SITE_CONFIG.recipientEmail}?subject=${encodeURIComponent(
    buildEmailSubject(brief)
  )}&body=${encodeURIComponent(buildPlainTextBrief(brief))}`;
}

function buildGmailComposeHref(brief: SavedBrief): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_CONFIG.recipientEmail
  )}&su=${encodeURIComponent(buildEmailSubject(brief))}&body=${encodeURIComponent(
    buildPlainTextBrief(brief)
  )}`;
}

export default function ContactSection() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [submittedBrief, setSubmittedBrief] = useState<SavedBrief | null>(null);
  const [savedBriefs, setSavedBriefs] = useState<SavedBrief[]>([]);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'brief' | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedBriefs(parsed);
      }
    } catch {
      // Ignore restricted storage environments
    }
  }, []);

  const handleCopy = async (value: string, key: 'email' | 'phone' | 'brief') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored safely
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.summary.trim().length < 15) {
      nextErrors.summary = 'Share a short description of your event and requirements.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const refId = `NX-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const brief: SavedBrief = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      organization: form.organization.trim(),
      targetWindow: form.targetWindow.trim(),
      summary: form.summary.trim(),
      refId,
      submittedAt: now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [brief, ...savedBriefs].slice(0, 5);
    setSavedBriefs(updated);
    setSubmittedBrief(brief);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore write failures
    }

    // Trigger pre-filled mail draft directly to nexuseventsblr@gmail.com
    const link = document.createElement('a');
    link.href = buildMailtoHref(brief);
    link.click();
  };

  const downloadBriefSummary = (brief: SavedBrief) => {
    const blob = new Blob([buildPlainTextBrief(brief)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${brief.refId}-nexus-brief.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#0D0D10] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Direct Studio Details */}
          <ScrollReveal className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#D4A853]">Book a Consultation</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F2ED]">
                Tell us about the event, the city, and the date.
              </h2>
              <p className="mt-4 max-w-[42ch] text-sm sm:text-base leading-relaxed text-[#A19E97]">
                Operating across {SITE_CONFIG.citiesLine}. Send your brief directly to{' '}
                <a
                  href={SITE_CONFIG.emailHref}
                  className="text-[#F4F2ED] underline decoration-white/25 underline-offset-4 hover:text-[#D4A853] hover:decoration-[#D4A853] transition-colors"
                >
                  {SITE_CONFIG.recipientEmail}
                </a>{' '}
                or connect with us on phone and Instagram.
              </p>

              <dl className="mt-10 divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <dt className="text-xs text-[#A19E97]">Email</dt>
                    <dd className="mt-0.5 font-medium text-[#F4F2ED] truncate">
                      <a
                        href={SITE_CONFIG.emailHref}
                        className="inline-flex items-center gap-2 hover:text-[#D4A853] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#D4A853] shrink-0" />
                        <span className="truncate">{SITE_CONFIG.recipientEmail}</span>
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_CONFIG.recipientEmail, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F4F2ED] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#D4A853]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <dt className="text-xs text-[#A19E97]">Phone</dt>
                    <dd className="mt-0.5 font-medium text-[#F4F2ED] tabular-nums">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="inline-flex items-center gap-2 hover:text-[#D4A853] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#D4A853] shrink-0" />
                        <span>{SITE_CONFIG.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_CONFIG.phoneRaw, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F4F2ED] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#D4A853]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <dt className="text-xs text-[#A19E97]">Instagram</dt>
                    <dd className="mt-0.5 font-medium text-[#F4F2ED]">
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-[#D4A853] transition-colors"
                      >
                        <Instagram className="h-3.5 w-3.5 text-[#D4A853] shrink-0" />
                        <span>{SITE_CONFIG.instagramHandle}</span>
                      </a>
                    </dd>
                  </div>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F4F2ED] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="py-4">
                  <dt className="text-xs text-[#A19E97]">Operating Cities</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F2ED]">{SITE_CONFIG.citiesLine}</dd>
                </div>
              </dl>
            </div>

            {savedBriefs.length > 0 && (
              <div>
                <p className="text-xs font-medium text-[#A19E97]">
                  Saved Briefs on This Device ({savedBriefs.length})
                </p>
                <ul className="mt-2.5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {savedBriefs.slice(0, 3).map((item) => (
                    <li
                      key={item.refId}
                      className="flex items-center justify-between gap-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-[#F4F2ED] tabular-nums">
                          {item.refId}
                        </span>
                        <span aria-hidden="true" className="text-[#A19E97]">
                          {' '}
                          ·{' '}
                        </span>
                        <span className="text-[#A19E97] truncate">
                          {item.city} · {item.eventType}
                        </span>
                      </div>
                      <a
                        href={buildGmailComposeHref(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D4A853] hover:underline whitespace-nowrap shrink-0"
                      >
                        Send via Gmail
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ScrollReveal>

          {/* Validated Inquiry Form */}
          <ScrollReveal delay={90} className="lg:col-span-7">
            <SpotlightCard className="rounded-xl border border-white/10 bg-[#111114] p-6 sm:p-8 lg:p-9">
              {submittedBrief ? (
                <div className="space-y-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D4A853]/15 text-[#D4A853]">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#D4A853] tabular-nums">
                      Brief Ready · Reference {submittedBrief.refId}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F4F2ED]">
                      Thank you, {submittedBrief.fullName}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A19E97]">
                      Your brief is pre-addressed to{' '}
                      <span className="text-[#F4F2ED]">{SITE_CONFIG.recipientEmail}</span>. Use{' '}
                      <strong className="font-medium text-[#F4F2ED]">Open in Gmail</strong> or your
                      mail app below to send it immediately.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-white/10 py-5 text-sm">
                    <div>
                      <dt className="text-xs text-[#A19E97]">City</dt>
                      <dd className="mt-0.5 font-medium text-[#F4F2ED]">{submittedBrief.city}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#A19E97]">Event Type</dt>
                      <dd className="mt-0.5 font-medium text-[#F4F2ED]">
                        {submittedBrief.eventType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#A19E97]">Target Date</dt>
                      <dd className="mt-0.5 font-medium text-[#F4F2ED]">
                        {submittedBrief.targetWindow || 'To be confirmed'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#A19E97]">Phone</dt>
                      <dd className="mt-0.5 font-medium text-[#F4F2ED] tabular-nums">
                        {submittedBrief.phone || 'Not provided'}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildGmailComposeHref(submittedBrief)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#D4A853] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#E2BC6F] transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Gmail</span>
                    </a>
                    <a
                      href={buildMailtoHref(submittedBrief)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[#F4F2ED] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                    >
                      <span>Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(buildPlainTextBrief(submittedBrief), 'brief')}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[#F4F2ED] hover:border-white/40 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'brief' ? (
                        <>
                          <Check className="h-4 w-4 text-[#D4A853]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadBriefSummary(submittedBrief)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[#F4F2ED] hover:border-white/40 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      <span>.txt</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedBrief(null);
                        setForm(INITIAL_FORM);
                        setErrors({});
                      }}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-[#A19E97] hover:text-[#F4F2ED] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>New Brief</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-[#D8D5CD]">
                        Full name <span className="text-[#D4A853]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] placeholder:text-[#6B6964] focus:border-[#D4A853] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#D8D5CD]">
                        Your email address <span className="text-[#D4A853]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] placeholder:text-[#6B6964] focus:border-[#D4A853] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-[#D8D5CD]">
                        Phone number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Optional"
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] placeholder:text-[#6B6964] focus:border-[#D4A853] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-medium text-[#D8D5CD]"
                      >
                        Company / college / team
                      </label>
                      <input
                        id="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Optional"
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] placeholder:text-[#6B6964] focus:border-[#D4A853] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="city" className="block text-xs font-medium text-[#D8D5CD]">
                        City
                      </label>
                      <select
                        id="city"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] focus:border-[#D4A853] focus:outline-none"
                      >
                        {CITY_OPTIONS.map((city) => (
                          <option key={city} value={city} className="bg-[#111114] text-[#F4F2ED]">
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-xs font-medium text-[#D8D5CD]"
                      >
                        Event type
                      </label>
                      <select
                        id="eventType"
                        value={form.eventType}
                        onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] focus:border-[#D4A853] focus:outline-none"
                      >
                        {EVENT_FORMATS.map((type) => (
                          <option key={type} value={type} className="bg-[#111114] text-[#F4F2ED]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="targetWindow"
                        className="block text-xs font-medium text-[#D8D5CD]"
                      >
                        Target date
                      </label>
                      <input
                        id="targetWindow"
                        type="text"
                        value={form.targetWindow}
                        onChange={(e) => setForm({ ...form, targetWindow: e.target.value })}
                        placeholder="Month / year"
                        className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 text-sm text-[#F4F2ED] placeholder:text-[#6B6964] focus:border-[#D4A853] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="summary" className="block text-xs font-medium text-[#D8D5CD]">
                      Event details &amp; services needed <span className="text-[#D4A853]">*</span>
                    </label>
                    <textarea
                      id="summary"
                      rows={4}
                      required
                      value={form.summary}
                      onChange={(e) => {
                        setForm({ ...form, summary: e.target.value });
                        if (errors.summary) setErrors({ ...errors, summary: undefined });
                      }}
                      placeholder="Venue, expected crowd, artist coordination, sponsorships, promotions, ticketing, or production needs..."
                      aria-invalid={Boolean(errors.summary)}
                      className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0B0E] px-3.5 py-3 text-sm text-[#F4F2ED] placeholder:text-[#6B6964] focus:border-[#D4A853] focus:outline-none resize-y"
                    />
                    {errors.summary && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.summary}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#A19E97]">
                      Opens a pre-filled email addressed to {SITE_CONFIG.recipientEmail}.
                    </p>
                    <MagneticButton
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#D4A853] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E2BC6F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
                    >
                      Send Consultation Brief
                    </MagneticButton>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
