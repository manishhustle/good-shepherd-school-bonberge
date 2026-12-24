import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { CLASS_OPTIONS, SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { calculateAgeYears, sanitizeInput } from '../utils/security';
import type { AdmissionApplication } from '../types/cms';

type ApplicantType = 'new' | 'transfer';

interface FormState {
  studentName: string;
  dateOfBirth: string;
  applyingClass: string;
  admissionType: ApplicantType;
  sdmsCode: string;
  previousSchool: string;
  lastGrade: string;
  parentName: string;
  parentPhone: string;
  notes: string;
  privacyConsent: boolean;
  attachmentName: string;
  attachmentType: string;
  website: string; // Honeypot spam trap
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface ReceiptState {
  application: AdmissionApplication;
  whatsappUrl: string;
  formattedMessage: string;
}

export function AdmissionForm({ preselectedClass }: { preselectedClass?: string }) {
  const { t } = useLanguage();
  const { navigate } = useRouter();
  const { submitAdmission } = useCms();

  const [form, setForm] = useState<FormState>({
    studentName: '',
    dateOfBirth: '',
    applyingClass: preselectedClass || CLASS_OPTIONS[0],
    admissionType: 'new',
    sdmsCode: '',
    previousSchool: '',
    lastGrade: '',
    parentName: '',
    parentPhone: '',
    notes: '',
    privacyConsent: false,
    attachmentName: '',
    attachmentType: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedClass && CLASS_OPTIONS.includes(preselectedClass)) {
      setForm((prev) => ({ ...prev, applyingClass: preselectedClass }));
    }
  }, [preselectedClass]);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const switchType = (type: ApplicantType) => {
    setForm((prev) => ({
      ...prev,
      admissionType: type,
      sdmsCode: type === 'new' ? '' : prev.sdmsCode,
      previousSchool: type === 'new' ? '' : prev.previousSchool,
      lastGrade: type === 'new' ? '' : prev.lastGrade,
      attachmentName: '',
      attachmentType: '',
    }));
    setErrors({});
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      updateField('attachmentName', '');
      updateField('attachmentType', '');
      return;
    }
    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrors((prev) => ({
        ...prev,
        attachmentName: 'File must be under 5 MB (PDF, JPG, or PNG).',
      }));
      return;
    }
    updateField('attachmentName', sanitizeInput(file.name, 180));
    updateField('attachmentType', file.type || 'document');
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.studentName.trim()) {
      next.studentName = 'Please enter the student’s full name.';
    }
    if (!form.dateOfBirth) {
      next.dateOfBirth = 'Please select the student’s date of birth.';
    } else if (form.admissionType === 'new') {
      const age = calculateAgeYears(form.dateOfBirth);
      if (age !== null && age < 3) {
        next.dateOfBirth =
          'New Beginners must be at least 3 years old to enroll in Nursery 1 (Baby Class).';
      }
    }

    if (form.admissionType === 'new') {
      if (!form.attachmentName) {
        next.attachmentName = 'Please attach the child’s birth certificate (PDF or image).';
      }
    } else {
      if (!form.sdmsCode.trim()) {
        next.sdmsCode = 'Rwanda SDMS Student Code is strictly required for Transfer Students.';
      }
      if (!form.previousSchool.trim()) {
        next.previousSchool = 'Please enter the previous school name.';
      }
      if (!form.lastGrade.trim()) {
        next.lastGrade = 'Please specify the last grade completed.';
      }
      if (!form.attachmentName) {
        next.attachmentName =
          'Please attach the Previous Report Card or Transfer Letter (PDF or image).';
      }
    }

    if (!form.parentName.trim()) {
      next.parentName = 'Please enter the parent or guardian’s full name.';
    }
    const digits = form.parentPhone.replace(/\D/g, '');
    if (digits.length < 9) {
      next.parentPhone = 'Please enter a valid phone or WhatsApp number (at least 9 digits).';
    }
    if (!form.privacyConsent) {
      next.privacyConsent =
        'You must agree to the Data Privacy Consent under Rwanda Law N° 058/2021 to proceed.';
    }

    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitAdmission({
      studentName: sanitizeInput(form.studentName, 160),
      dateOfBirth: form.dateOfBirth,
      applyingClass: form.applyingClass,
      admissionType: form.admissionType,
      sdmsCode: form.admissionType === 'transfer' ? sanitizeInput(form.sdmsCode, 60).toUpperCase() : '',
      previousSchool:
        form.admissionType === 'transfer' ? sanitizeInput(form.previousSchool, 160) : '',
      lastGrade: form.admissionType === 'transfer' ? sanitizeInput(form.lastGrade, 60) : '',
      parentName: sanitizeInput(form.parentName, 160),
      parentPhone: sanitizeInput(form.parentPhone, 40),
      notes: sanitizeInput(form.notes, 1000),
      privacyConsent: form.privacyConsent,
      attachmentName: form.attachmentName,
      attachmentType: form.attachmentType,
      website: form.website,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    const app = result.application;
    const typeLabel =
      app.admissionType === 'transfer' ? 'Transfer Student' : 'New Beginner';

    const formattedMessage = [
      `*Admission Application — ${SCHOOL_INFO.name}*`,
      `Reference: ${app.reference}`,
      `NESA Code: ${SCHOOL_INFO.nesaCode}`,
      '',
      `Applicant Type: ${typeLabel}`,
      `Student Full Name: ${app.studentName}`,
      `Date of Birth: ${app.dateOfBirth}`,
      `Applying For Class: ${app.applyingClass}`,
      ...(app.admissionType === 'transfer'
        ? [
            `Rwanda SDMS Code: ${app.sdmsCode}`,
            `Previous School: ${app.previousSchool}`,
            `Last Grade Completed: ${app.lastGrade}`,
          ]
        : []),
      ...(app.attachmentName ? [`Uploaded Document: ${app.attachmentName}`] : []),
      `Parent / Guardian: ${app.parentName}`,
      `Parent Phone / WhatsApp: ${app.parentPhone}`,
      ...(app.notes ? [`Notes: ${app.notes}`] : []),
      `Data Privacy Consent: Confirmed (Law N° 058/2021)`,
    ].join('\n');

    setReceipt({
      application: app,
      formattedMessage,
      whatsappUrl: `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
        formattedMessage
      )}`,
    });
  };

  const handleCopy = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'mt-1.5 block w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-[15px] text-[#1C1917] placeholder:text-[#A8A29E] transition-colors focus:border-[#1B4332]';

  if (receipt) {
    const app = receipt.application;
    return (
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(27,67,50,0.05)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DFD3] pb-6">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="w-7 h-7 text-[#1B4332] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1B4332]">
                Application Saved &amp; Ready
              </h3>
              <p className="mt-1 text-sm text-[#57534E] tabular-nums">
                Reference <strong className="text-[#1C1917]">{app.reference}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              switchType('new');
              setForm((prev) => ({
                ...prev,
                studentName: '',
                dateOfBirth: '',
                parentName: '',
                parentPhone: '',
                notes: '',
                privacyConsent: false,
              }));
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#F2EEE6] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Application
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-5 text-sm">
          <div>
            <dt className="text-xs text-[#57534E]">{t.admissions.applicantType}</dt>
            <dd className="mt-0.5 font-semibold text-[#1B4332]">
              {app.admissionType === 'transfer' ? t.admissions.transferStudent : t.admissions.newBeginner}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">{t.admissions.studentName}</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1917]">{app.studentName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">{t.admissions.applyingClass}</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1917]">{app.applyingClass}</dd>
          </div>
          {app.admissionType === 'transfer' && (
            <>
              <div>
                <dt className="text-xs text-[#57534E]">SDMS Code</dt>
                <dd className="mt-0.5 font-semibold text-[#1B4332] tabular-nums">{app.sdmsCode}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">{t.admissions.previousSchool}</dt>
                <dd className="mt-0.5 font-semibold text-[#1C1917]">{app.previousSchool}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">{t.admissions.lastGrade}</dt>
                <dd className="mt-0.5 font-semibold text-[#1C1917]">{app.lastGrade}</dd>
              </div>
            </>
          )}
          <div>
            <dt className="text-xs text-[#57534E]">Document Attached</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1917] truncate">
              {app.attachmentName || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">{t.admissions.parentName}</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1917]">
              {app.parentName} ({app.parentPhone})
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <a
            href={receipt.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326]"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-6 py-3 text-sm font-semibold text-[#1B4332] hover:bg-[#F2EEE6] cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied Summary' : 'Copy Summary'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(27,67,50,0.05)] space-y-6"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="adm-website">Website</label>
        <input
          id="adm-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className="border-b border-[#E5DFD3] pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <h3 className="font-serif text-2xl font-semibold text-[#1B4332]">
          {t.admissions.formTitle}
        </h3>
        <p className="text-xs text-[#57534E]">{t.admissions.requiredNote}</p>
      </div>

      {/* Applicant Type Selector */}
      <fieldset>
        <legend className="text-sm font-semibold text-[#1C1917]">
          {t.admissions.applicantType} <span className="text-red-600">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <label
            className={`flex min-h-[64px] cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
              form.admissionType === 'new'
                ? 'border-[#1B4332] bg-[#E9F0EC]/70'
                : 'border-[#D6CFC2] bg-white hover:bg-[#FAF8F5]'
            }`}
          >
            <input
              type="radio"
              name="applicantType"
              value="new"
              checked={form.admissionType === 'new'}
              onChange={() => switchType('new')}
              className="mt-1 h-4 w-4 accent-[#1B4332]"
            />
            <div>
              <span className="block text-sm font-semibold text-[#1B4332]">
                {t.admissions.newBeginner}
              </span>
              <span className="block mt-0.5 text-xs text-[#57534E]">
                {t.admissions.newBeginnerHint}
              </span>
            </div>
          </label>

          <label
            className={`flex min-h-[64px] cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
              form.admissionType === 'transfer'
                ? 'border-[#1B4332] bg-[#E9F0EC]/70'
                : 'border-[#D6CFC2] bg-white hover:bg-[#FAF8F5]'
            }`}
          >
            <input
              type="radio"
              name="applicantType"
              value="transfer"
              checked={form.admissionType === 'transfer'}
              onChange={() => switchType('transfer')}
              className="mt-1 h-4 w-4 accent-[#1B4332]"
            />
            <div>
              <span className="block text-sm font-semibold text-[#1B4332]">
                {t.admissions.transferStudent}
              </span>
              <span className="block mt-0.5 text-xs text-[#57534E]">
                {t.admissions.transferStudentHint}
              </span>
            </div>
          </label>
        </div>
      </fieldset>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="adm-studentName" className="block text-sm font-semibold text-[#1C1917]">
            {t.admissions.studentName} <span className="text-red-600">*</span>
          </label>
          <input
            id="adm-studentName"
            type="text"
            value={form.studentName}
            onChange={(e) => updateField('studentName', e.target.value)}
            placeholder="e.g., Uwase Keza Marie"
            className={`${inputBase} ${errors.studentName ? 'border-red-500' : 'border-[#D6CFC2]'}`}
          />
          {errors.studentName && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="adm-dob" className="block text-sm font-semibold text-[#1C1917]">
            {t.admissions.dob} <span className="text-red-600">*</span>
          </label>
          <input
            id="adm-dob"
            type="date"
            value={form.dateOfBirth}
            onChange={(e) => updateField('dateOfBirth', e.target.value)}
            className={`${inputBase} tabular-nums ${
              errors.dateOfBirth ? 'border-red-500' : 'border-[#D6CFC2]'
            }`}
          />
          {form.admissionType === 'new' && !errors.dateOfBirth && (
            <p className="mt-1 text-xs text-[#57534E]">{t.admissions.dobHintNew}</p>
          )}
          {errors.dateOfBirth && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.dateOfBirth}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="adm-class" className="block text-sm font-semibold text-[#1C1917]">
            {t.admissions.applyingClass} <span className="text-red-600">*</span>
          </label>
          <select
            id="adm-class"
            value={form.applyingClass}
            onChange={(e) => updateField('applyingClass', e.target.value)}
            className={`${inputBase} border-[#D6CFC2]`}
          >
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Conditional Transfer Student Block (Rwanda SDMS) */}
      {form.admissionType === 'transfer' && (
        <div className="rounded-xl border border-[#D97706]/45 bg-[#FEF3C7]/35 p-5 space-y-5">
          <div>
            <label htmlFor="adm-sdms" className="block text-sm font-semibold text-[#1C1917]">
              {t.admissions.sdmsCode} <span className="text-red-600 font-bold">*</span>
            </label>
            <input
              id="adm-sdms"
              type="text"
              value={form.sdmsCode}
              onChange={(e) => updateField('sdmsCode', e.target.value)}
              placeholder="e.g., 120408XXXXXX"
              className={`${inputBase} tabular-nums ${
                errors.sdmsCode ? 'border-red-600' : 'border-[#D97706]/50'
              }`}
            />
            <p className="mt-1.5 text-xs leading-relaxed text-[#78350F]">
              {t.admissions.sdmsHelper}
            </p>
            {errors.sdmsCode && (
              <p role="alert" className="mt-1 text-xs font-semibold text-red-600">
                {errors.sdmsCode}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="adm-prevSchool" className="block text-sm font-semibold text-[#1C1917]">
                {t.admissions.previousSchool} <span className="text-red-600">*</span>
              </label>
              <input
                id="adm-prevSchool"
                type="text"
                value={form.previousSchool}
                onChange={(e) => updateField('previousSchool', e.target.value)}
                placeholder="Name of previous school"
                className={`${inputBase} ${
                  errors.previousSchool ? 'border-red-600' : 'border-[#D97706]/40'
                }`}
              />
              {errors.previousSchool && (
                <p role="alert" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.previousSchool}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="adm-lastGrade" className="block text-sm font-semibold text-[#1C1917]">
                {t.admissions.lastGrade} <span className="text-red-600">*</span>
              </label>
              <input
                id="adm-lastGrade"
                type="text"
                value={form.lastGrade}
                onChange={(e) => updateField('lastGrade', e.target.value)}
                placeholder="e.g., Primary 3"
                className={`${inputBase} ${
                  errors.lastGrade ? 'border-red-600' : 'border-[#D97706]/40'
                }`}
              />
              {errors.lastGrade && (
                <p role="alert" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.lastGrade}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Conditional File Upload */}
      <div>
        <label htmlFor="adm-file" className="block text-sm font-semibold text-[#1C1917]">
          {form.admissionType === 'new'
            ? t.admissions.birthCertUpload
            : t.admissions.reportCardUpload}{' '}
          <span className="text-red-600">*</span>
        </label>
        <label
          htmlFor="adm-file"
          className={`mt-1.5 flex min-h-[58px] cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-3 transition-colors ${
            errors.attachmentName
              ? 'border-red-500 bg-red-50/40'
              : 'border-[#1B4332]/35 bg-[#FAF8F5] hover:bg-[#E9F0EC]/50'
          }`}
        >
          <Upload className="w-5 h-5 text-[#1B4332] shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[#1C1917] truncate">
              {form.attachmentName || 'Click to choose PDF, JPG, or PNG (max 5 MB)'}
            </p>
          </div>
          <input
            id="adm-file"
            type="file"
            accept=".pdf,image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {errors.attachmentName && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.attachmentName}
          </p>
        )}
      </div>

      {/* Parent Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="adm-parentName" className="block text-sm font-semibold text-[#1C1917]">
            {t.admissions.parentName} <span className="text-red-600">*</span>
          </label>
          <input
            id="adm-parentName"
            type="text"
            value={form.parentName}
            onChange={(e) => updateField('parentName', e.target.value)}
            placeholder="Full name"
            className={`${inputBase} ${errors.parentName ? 'border-red-500' : 'border-[#D6CFC2]'}`}
          />
          {errors.parentName && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="adm-parentPhone" className="block text-sm font-semibold text-[#1C1917]">
            {t.admissions.parentPhone} <span className="text-red-600">*</span>
          </label>
          <input
            id="adm-parentPhone"
            type="tel"
            value={form.parentPhone}
            onChange={(e) => updateField('parentPhone', e.target.value)}
            placeholder="+250 788 123 456"
            className={`${inputBase} tabular-nums ${
              errors.parentPhone ? 'border-red-500' : 'border-[#D6CFC2]'
            }`}
          />
          {errors.parentPhone && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.parentPhone}
            </p>
          )}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="adm-notes" className="block text-sm font-semibold text-[#1C1917]">
          {t.admissions.notes}
        </label>
        <textarea
          id="adm-notes"
          rows={3}
          value={form.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Preferred term start date, sibling enrollment, or learner support notes..."
          className="mt-1.5 block w-full rounded-xl border border-[#D6CFC2] bg-white px-4 py-3 text-[15px] text-[#1C1917] focus:border-[#1B4332]"
        />
      </div>

      {/* Rwanda Law N° 058/2021 Data Privacy Consent */}
      <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => updateField('privacyConsent', e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#1B4332] shrink-0"
          />
          <span className="text-xs leading-relaxed text-[#1C1917]">
            {t.admissions.privacyConsentPrefix}
            <button
              type="button"
              onClick={() => navigate('/privacy')}
              className="underline font-semibold text-[#1B4332] hover:text-[#B45309] cursor-pointer"
            >
              {t.admissions.privacyConsentLink}
            </button>
            {t.admissions.privacyConsentSuffix}{' '}
            <span className="text-red-600 font-bold">*</span>
          </span>
        </label>
        {errors.privacyConsent && (
          <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
            {errors.privacyConsent}
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-700">
          {submitError}
        </p>
      )}

      <div className="flex justify-end border-t border-[#E5DFD3] pt-5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#1B4332] px-8 py-3.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {submitting ? 'Submitting...' : t.admissions.submitBtn}
        </button>
      </div>
    </form>
  );
}
