import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE, PROFILE_LINKS } from '../data/portfolioData';
import { submitContactForm, type ContactApiSuccess } from '../utils/api';
import { type ContactPayload, validateContactInput } from '../utils/contactValidation';

const INITIAL_FORM: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ContactApiSuccess['data'] | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateContactInput(form);
    if (!validation.valid || !validation.sanitized) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await submitContactForm(validation.sanitized);
      if (!response.ok) {
        setServerError(response.message);
        if (response.errors) {
          setFieldErrors(response.errors);
        }
        return;
      }

      setReceipt(response.data);
      setForm(INITIAL_FORM);
    } catch {
      setServerError(
        'Network error while reaching the API. Please check your connection or email directly.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0F17] text-balance sm:text-4xl">
              Let&apos;s build something meaningful together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Open to software engineering internships, AI and automation collaborations, and
              full-stack web projects. Messages submitted here are saved directly through the
              Express and MongoDB backend.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-[#0B0F17] hover:text-[#2563EB]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 py-4">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Phone</div>
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono text-sm font-semibold text-[#0B0F17] tabular-nums hover:text-[#2563EB]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Location</div>
                  <div className="text-sm font-semibold text-[#0B0F17]">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                Coding &amp; Social Profiles
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PROFILE_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B0F17] transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                  >
                    <span className="truncate">{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              {receipt ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message Saved Successfully</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0B0F17]">
                    Thank you, {receipt.name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Your inquiry regarding <span className="font-semibold text-[#0B0F17]">{receipt.subject}</span> has
                    been recorded. I will get back to you via email soon.
                  </p>

                  <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-4 text-xs">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-slate-500">Reference ID</dt>
                      <dd className="font-mono text-[#0B0F17] tabular-nums">{receipt.id}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-slate-500">Submitted At</dt>
                      <dd className="font-mono text-[#0B0F17] tabular-nums">
                        {new Date(receipt.createdAt).toLocaleString()}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0B0F17] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B0F17]">
                      Send a Message
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Fill in your details below to reach out directly.
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B0F17]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        aria-invalid={Boolean(fieldErrors.name)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-2 focus:outline-[#2563EB]/25"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0B0F17]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-2 focus:outline-[#2563EB]/25"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#0B0F17]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Internship opportunity, AI project, or collaboration"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                      aria-invalid={Boolean(fieldErrors.subject)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-2 focus:outline-[#2563EB]/25"
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{fieldErrors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0B0F17]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about the role, project timeline, or idea..."
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      aria-invalid={Boolean(fieldErrors.message)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-2 focus:outline-[#2563EB]/25"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{fieldErrors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-500">
                      Protected with validation and saved via Express + MongoDB.
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? 'Sending Message...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
