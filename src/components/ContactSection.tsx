'use client';

import React, { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { toast } from 'sonner';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactTranslations } from '@/data/translations/contact';

type FormValues = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  timeline?: string;
  message: string;
};

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; title: string; description: string }
  | { type: 'error'; title: string; description: string };

const ContactSection = () => {
  const { language } = useLanguage();
  const t = contactTranslations[language] || contactTranslations.en;
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);

  const formSchema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, {
          message:
            language === 'id'
              ? 'Nama lengkap minimal 2 karakter.'
              : 'Full name must be at least 2 characters.',
        }),
        email: z.string().trim().email({
          message:
            language === 'id'
              ? 'Masukkan alamat email yang valid.'
              : 'Please enter a valid email address.',
        }),
        company: z.string().optional(),
        budget: z.string().optional(),
        timeline: z.string().optional(),
        message: z.string().trim().min(10, {
          message:
            language === 'id'
              ? 'Pesan minimal 10 karakter agar kebutuhan dapat dipahami.'
              : 'Message must be at least 10 characters.',
        }),
      }),
    [language]
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      budget: '',
      timeline: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

  const phoneDigits = t.details.phone.replace(/\D/g, '');
  const waBaseUrl = `https://wa.me/${phoneDigits}`;

  const onSubmit = async (values: FormValues) => {
    setHasSubmittedOnce(true);
    setSubmitStatus({ type: 'idle' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok) {
        const errorTitle = t.form.errors.failedTitle;
        const errorDesc = t.form.errors.failedDescription;
        setSubmitStatus({ type: 'error', title: errorTitle, description: errorDesc });
        toast.error(errorTitle, { description: errorDesc });
        return;
      }

      setSubmitStatus({
        type: 'success',
        title: t.form.success.title,
        description: t.form.success.description,
      });
      toast.success(t.form.success.title, {
        description: t.form.success.description,
      });
      form.reset();
    } catch {
      const errorTitle = t.form.errors.unexpectedTitle;
      const errorDesc = t.form.errors.failedDescription;
      setSubmitStatus({ type: 'error', title: errorTitle, description: errorDesc });
      toast.error(errorTitle, { description: errorDesc });
    }
  };

  const handleWhatsAppContact = () => {
    const values = form.getValues();
    const notSpecified =
      language === 'id' ? 'Tidak disebutkan' : 'Not specified';
    const message =
      language === 'id'
        ? `Halo Arizal, saya ingin mendiskusikan peran atau proyek pengembangan sistem.\n\nDetail:\n- Nama: ${values.name || notSpecified}\n- Organisasi: ${values.company || notSpecified}\n- Anggaran: ${values.budget || 'Didiskusikan bersama'}\n- Target Waktu: ${values.timeline || 'Fleksibel'}\n\nPesan: ${values.message || 'Menantikan diskusi lebih lanjut.'}`
        : `Hi Arizal, I'd like to discuss a role or engineering project.\n\nDetails:\n- Name: ${values.name || notSpecified}\n- Organization: ${values.company || notSpecified}\n- Budget: ${values.budget || 'To be discussed'}\n- Timeline: ${values.timeline || 'Flexible'}\n\nMessage: ${values.message || 'Looking forward to discussing the scope.'}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `${waBaseUrl}?text=${encodedMessage}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const inputClassName =
    'tactile-input min-h-[44px] w-full rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)] px-4 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] aria-[invalid=true]:border-[#DC2626] dark:aria-[invalid=true]:border-[#F87171] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--text-muted)] md:text-sm';

  const submitState = isSubmitting
    ? 'sending'
    : submitStatus.type === 'success'
      ? 'success'
      : 'idle';

  const sentLabel = language === 'id' ? 'Terkirim' : 'Sent';

  return (
    <section
      id="contact"
      className="below-fold-section section-surface-wash border-t border-[var(--border-subtle)] py-16 md:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 className="section-title mt-4">{t.title}</h2>
            <p className="section-description">{t.description}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
          {/* Left Column: Direct Channels & Location */}
          <Reveal delayMs={45} variant="subtle">
            <div className="flex flex-col gap-5">
              {/* WhatsApp Card */}
              <article className="editorial-card-interactive ring-1 ring-[var(--accent-border)] p-6">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {t.methods.whatsapp.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {t.methods.whatsapp.description}
                    </p>
                    <button
                      type="button"
                      onClick={handleWhatsAppContact}
                      className="project-btn primary mt-4 min-h-[44px] w-full cursor-pointer px-4 py-2.5 text-sm sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.methods.whatsapp.action}</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Email Card */}
              <article className="editorial-card-interactive p-6">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--bg-tertiary)] text-[var(--text-primary)]"
                  >
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {t.methods.email.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {t.methods.email.description}
                    </p>
                    <a
                      href={`mailto:${t.details.email}`}
                      className="project-btn secondary mt-4 min-h-[44px] w-full px-4 py-2.5 text-sm no-underline sm:w-auto"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.methods.email.action}</span>
                    </a>
                  </div>
                </div>
              </article>

              {/* Public Contact Details */}
              <div className="editorial-card p-6">
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3 text-[var(--text-secondary)]">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{t.details.location}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone
                      className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <a
                      href={waBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${t.details.phone}`}
                      className="tactile-link inline-flex min-h-[32px] items-center font-mono text-[var(--text-primary)] no-underline hover:text-[var(--accent-primary)]"
                    >
                      {t.details.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail
                      className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${t.details.email}`}
                      aria-label={`Email ${t.details.email}`}
                      className="tactile-link inline-flex min-h-[32px] items-center break-all font-mono text-[var(--text-primary)] no-underline hover:text-[var(--accent-primary)]"
                    >
                      {t.details.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Accessible Inquiry Form */}
          <Reveal delayMs={90} variant="subtle">
            <div className="editorial-card p-6 md:p-8">
              <div>
                <h3
                  id="contact-form-heading"
                  className="font-display text-xl font-bold text-[var(--text-primary)]"
                >
                  {t.form.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.form.description}
                </p>
              </div>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  onChange={() => {
                    if (submitStatus.type !== 'idle') {
                      setSubmitStatus({ type: 'idle' });
                    }
                  }}
                  noValidate
                  aria-labelledby="contact-form-heading"
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-[var(--text-primary)]">
                            {t.form.fields.name}
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="text"
                              required
                              autoComplete="name"
                              placeholder={t.form.placeholders.name}
                              className={inputClassName}
                            />
                          </FormControl>
                          <FormMessage className="panel-enter text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-[var(--text-primary)]">
                            {t.form.fields.email}
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              required
                              autoComplete="email"
                              autoCapitalize="none"
                              spellCheck={false}
                              placeholder={t.form.placeholders.email}
                              className={inputClassName}
                            />
                          </FormControl>
                          <FormMessage className="panel-enter text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-[var(--text-primary)]">
                            {t.form.fields.company}
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="text"
                              autoComplete="organization"
                              placeholder={t.form.placeholders.company}
                              className={inputClassName}
                            />
                          </FormControl>
                          <FormMessage className="panel-enter text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-[var(--text-primary)]">
                            {t.form.fields.budget}
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="text"
                              autoComplete="off"
                              placeholder={t.form.placeholders.budget}
                              className={inputClassName}
                            />
                          </FormControl>
                          <FormMessage className="panel-enter text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="timeline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-[var(--text-primary)]">
                          {t.form.fields.timeline}
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="text"
                            autoComplete="off"
                            placeholder={t.form.placeholders.timeline}
                            className={inputClassName}
                          />
                        </FormControl>
                        <FormMessage className="panel-enter text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-[var(--text-primary)]">
                          {t.form.fields.message}
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            required
                            rows={5}
                            placeholder={t.form.placeholders.message}
                            className="tactile-input min-h-[140px] w-full resize-y rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] aria-[invalid=true]:border-[#DC2626] dark:aria-[invalid=true]:border-[#F87171] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--text-muted)] md:text-sm"
                          />
                        </FormControl>
                        <FormMessage className="panel-enter text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]" />
                      </FormItem>
                    )}
                  />

                  {/* Accessible live status feedback */}
                  <div role="status" aria-live="polite" aria-atomic="true">
                    {submitStatus.type !== 'idle' && (
                      <div
                        key={submitStatus.type}
                        className={`panel-enter flex items-start gap-3 rounded-lg border p-4 text-sm ${
                          submitStatus.type === 'success'
                            ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--text-primary)]'
                            : 'border-[#DC2626]/40 bg-[#DC2626]/10 text-[var(--text-primary)]'
                        }`}
                      >
                        {submitStatus.type === 'success' ? (
                          <CheckCircle2
                            className="motion-icon-swap mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <AlertCircle
                            className="motion-icon-swap mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C] dark:text-[#FCA5A5]"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="font-semibold">{submitStatus.title}</p>
                          <p className="mt-0.5 text-[var(--text-secondary)]">
                            {submitStatus.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      data-submit-state={submitState}
                      className="project-btn primary min-h-[44px] min-w-[156px] cursor-pointer px-5 py-2.5 text-sm"
                    >
                      {submitState === 'sending' ? (
                        <>
                          <span
                            key="icon-sending"
                            className="motion-icon-swap inline-flex items-center justify-center"
                          >
                            <Loader2
                              className="h-4 w-4 animate-spin motion-reduce:animate-none"
                              aria-hidden="true"
                            />
                          </span>
                          <span key="label-sending" className="choreo-fade">
                            {t.form.actions.sending}
                          </span>
                        </>
                      ) : submitState === 'success' ? (
                        <>
                          <CheckCircle2
                            key="icon-success"
                            className="motion-icon-swap h-4 w-4"
                            aria-hidden="true"
                          />
                          <span key="label-success" className="choreo-fade">
                            {sentLabel}
                          </span>
                        </>
                      ) : (
                        <>
                          <Send
                            key="icon-idle"
                            className={`icon-nudge-up-right h-4 w-4 ${
                              hasSubmittedOnce ? 'motion-icon-swap' : ''
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            key="label-idle"
                            className={hasSubmittedOnce ? 'choreo-fade' : undefined}
                          >
                            {t.form.actions.send}
                          </span>
                        </>
                      )}
                    </Button>

                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {t.form.actions.alternative}
                    </span>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleWhatsAppContact}
                      className="project-btn secondary min-h-[44px] cursor-pointer px-4 py-2.5 text-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.form.actions.whatsapp}</span>
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
