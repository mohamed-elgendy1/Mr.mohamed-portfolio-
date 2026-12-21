import { useEffect, useRef, useState } from 'react';
import { Check, Edit3, Mail, Save, Send, X } from 'lucide-react';
import type { Language, PortfolioProfile } from '../types/portfolio';

interface ContactPanelProps {
  lang: Language;
  profile: PortfolioProfile;
  onUpdateContactEmail: (nextEmail: string) => void;
  onClose: () => void;
}

export function ContactPanel({
  lang,
  profile,
  onUpdateContactEmail,
  onClose,
}: ContactPanelProps) {
  const isRtl = lang === 'ar';
  const closeRef = useRef<HTMLButtonElement>(null);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [editingOwnerEmail, setEditingOwnerEmail] = useState(false);
  const [ownerEmailDraft, setOwnerEmailDraft] = useState(profile.contactEmail ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setOwnerEmailDraft(profile.contactEmail ?? '');
  }, [profile.contactEmail]);

  useEffect(() => {
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const configuredEmail = profile.contactEmail.trim();
  const hasValidOwnerEmail =
    configuredEmail.length > 3 && configuredEmail.includes('@') && configuredEmail.includes('.');

  const mailtoHref = hasValidOwnerEmail
    ? `mailto:${encodeURIComponent(configuredEmail)}?subject=${encodeURIComponent(
        lang === 'ar'
          ? `رسالة من ${name.trim() || 'زائر المعرض'}`
          : `Portfolio message from ${name.trim() || 'Visitor'}`
      )}&body=${encodeURIComponent(
        `${message.trim()}\n\n— ${name.trim() || (lang === 'ar' ? 'زائر' : 'Visitor')}${
          senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
        }`
      )}`
    : undefined;

  const handleSaveOwnerEmail = () => {
    onUpdateContactEmail(ownerEmailDraft.trim());
    setEditingOwnerEmail(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1412]/74 p-4 dark:bg-[#03060a]/86"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-panel-title"
        data-testid="contact-panel"
        className="animate-overlay-rise relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-amber)]">
              {lang === 'ar' ? 'تواصل مباشر' : 'Get in Touch'}
            </p>
            <h2
              id="contact-panel-title"
              className="font-display mt-1 text-2xl font-semibold text-[var(--color-forest)]"
            >
              {lang === 'ar' ? 'تواصل مع أ. محمد علاء' : 'Contact Mr. Mohamed Alaa'}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5">
          {/* Editable contact email configuration — strictly no invented contact info */}
          <div className="rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper)] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-amber)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
                    {lang === 'ar' ? 'البريد الإلكتروني المعتمد' : 'Contact Email'}
                  </p>
                  {!editingOwnerEmail && (
                    <p
                      className={`text-sm font-medium leading-snug ${
                        hasValidOwnerEmail
                          ? 'truncate text-[var(--color-forest)] ltr-inline'
                          : 'text-[var(--color-ink-muted)] italic'
                      }`}
                    >
                      {hasValidOwnerEmail
                        ? configuredEmail
                        : lang === 'ar'
                          ? 'لم يُضف بريد إلكتروني بعد — اضغط تعديل لإضافته.'
                          : 'No email configured yet — click edit to add yours.'}
                    </p>
                  )}
                </div>
              </div>

              {!editingOwnerEmail && (
                <button
                  type="button"
                  onClick={() => setEditingOwnerEmail(true)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)]"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تعديل' : 'Edit'}</span>
                </button>
              )}
            </div>

            {editingOwnerEmail && (
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  dir="ltr"
                  value={ownerEmailDraft}
                  onChange={(e) => setOwnerEmailDraft(e.target.value)}
                  placeholder="your-real-email@example.com"
                  className="min-w-0 flex-1 rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveOwnerEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-forest)] px-3.5 py-2 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'حفظ' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOwnerEmailDraft(profile.contactEmail ?? '');
                      setEditingOwnerEmail(false);
                    }}
                    className="cursor-pointer rounded-lg border border-[var(--color-paper-edge)] px-3 py-2 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                </div>
              </div>
            )}

            {savedNotice && (
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-sage)]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'ar'
                  ? 'تم حفظ البريد في هذا المتصفح.'
                  : 'Contact email saved locally in this browser.'}
              </p>
            )}
          </div>

          {/* Honest editable draft message form */}
          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-xs font-semibold text-[var(--color-forest)]"
              >
                {lang === 'ar' ? 'الاسم' : 'Name'}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'ar' ? 'اكتب اسمك هنا' : 'Your full name'}
                className="w-full rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-amber)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-xs font-semibold text-[var(--color-forest)]"
              >
                {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                id="contact-email"
                type="email"
                dir="ltr"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="name@example.com"
                className={`w-full rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-amber)] focus:outline-none ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1 block text-xs font-semibold text-[var(--color-forest)]"
              >
                {lang === 'ar' ? 'الرسالة' : 'Message'}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'اكتب رسالتك أو استفسارك التعليمي...'
                    : 'Write your message or collaboration inquiry...'
                }
                className="w-full resize-none rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-amber)] focus:outline-none"
              />
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--color-ink-muted)]">
            {lang === 'ar'
              ? 'ملاحظة: لا يوجد خادم إرسال بريد خلفي متصل حالياً. عند إضافة بريدك الإلكتروني الحقيقي أعلاه، سيفتح الزر مسودة جاهزة في تطبيق البريد بجهازك.'
              : 'Note: No backend email server is connected. Once your real contact email is saved above, the button opens a pre-filled draft in your default mail app.'}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-4 py-2 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
          >
            {lang === 'ar' ? 'إغلاق' : 'Close'}
          </button>

          {mailtoHref ? (
            <a
              href={mailtoHref}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-2 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'فتح مسودة البريد' : 'Open Email Draft'}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setEditingOwnerEmail(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-amber)]/60 bg-[var(--color-amber)]/12 px-4 py-2 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:bg-[var(--color-amber)]/20"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--color-amber)]" aria-hidden="true" />
              <span>
                {lang === 'ar' ? 'أضف البريد لتفعيل الإرسال' : 'Set email to enable sending'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
