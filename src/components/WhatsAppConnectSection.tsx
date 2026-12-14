import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Settings,
} from 'lucide-react';
import { PlanKey } from '../data/wealthData';

interface WhatsAppConnectSectionProps {
  preselectedPlan: PlanKey | 'ALL';
  prefilledSummary: string;
}

const DEFAULT_ADVISOR_WHATSAPP = '919903527808';
const LEGACY_PLACEHOLDER_WHATSAPP = '919876543210';
const STORAGE_KEY = 'niveshcraft_advisor_whatsapp';

const STRATEGY_OPTIONS: { value: PlanKey | 'ALL'; label: string }[] = [
  { value: 'SIP', label: '01. SIP (Wealth Building)' },
  { value: 'SWP', label: '02. SWP (Monthly Income)' },
  { value: 'STP', label: '03. STP (Lump-Sum Transfer)' },
  { value: 'ALL', label: 'Complete Portfolio Review' },
];

const MEETING_MODES = [
  'In-Person Meeting at My Location',
  'In-Person at Advisory Office',
  'WhatsApp Call First, Then Meet',
];

export function WhatsAppConnectSection({
  preselectedPlan,
  prefilledSummary,
}: WhatsAppConnectSectionProps) {
  const [advisorPhone, setAdvisorPhone] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved || saved === LEGACY_PLACEHOLDER_WHATSAPP) {
        return DEFAULT_ADVISOR_WHATSAPP;
      }
      return saved;
    } catch {
      return DEFAULT_ADVISOR_WHATSAPP;
    }
  });
  const [showAdvisorConfig, setShowAdvisorConfig] = useState(false);
  const [advisorDraft, setAdvisorDraft] = useState(advisorPhone);
  const [advisorSavedNotice, setAdvisorSavedNotice] = useState(false);

  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [strategy, setStrategy] = useState<PlanKey | 'ALL'>(preselectedPlan);
  const [meetingMode, setMeetingMode] = useState(MEETING_MODES[0]);
  const [notes, setNotes] = useState(prefilledSummary);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setStrategy(preselectedPlan);
  }, [preselectedPlan]);

  useEffect(() => {
    if (prefilledSummary) {
      setNotes(prefilledSummary);
      setSubmittedMessage(null);
    }
  }, [prefilledSummary]);

  const cleanDigits = (raw: string) => raw.replace(/\D/g, '');

  const handleSaveAdvisorNumber = () => {
    const digits = cleanDigits(advisorDraft);
    if (digits.length >= 10) {
      const normalized = digits.length === 10 ? `91${digits}` : digits;
      setAdvisorPhone(normalized);
      setAdvisorDraft(normalized);
      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch {
        // Ignore storage errors in restricted environments
      }
      setAdvisorSavedNotice(true);
      setTimeout(() => setAdvisorSavedNotice(false), 2500);
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = cleanDigits(whatsappNumber);
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.whatsappNumber = 'Enter a valid 10-digit WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (location.trim().length < 2) {
      nextErrors.location = 'Please mention your city or locality for meeting coordination.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const strategyLabel =
      STRATEGY_OPTIONS.find((opt) => opt.value === strategy)?.label || 'Mutual Fund Consultation';

    const formatted = [
      `Hello NiveshCraft Advisory Team,`,
      ``,
      `I would like to connect for a mutual fund consultation & in-person discussion:`,
      `• Name: ${fullName.trim()}`,
      `• WhatsApp: ${whatsappNumber.trim()}`,
      `• Email: ${email.trim()}`,
      `• Location: ${location.trim()}`,
      `• Focus Area: ${strategyLabel}`,
      `• Preferred Interaction: ${meetingMode}`,
      notes.trim() ? `• Plan Details / Notes: ${notes.trim()}` : '',
      ``,
      `Please reach out on WhatsApp to schedule our face-to-face meeting.`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(formatted);
    setCopied(false);
  };

  const whatsappHref = submittedMessage
    ? `https://wa.me/${cleanDigits(advisorPhone)}?text=${encodeURIComponent(submittedMessage)}`
    : '#whatsapp-connect';

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="whatsapp-connect" className="py-5 lg:py-7 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Human Advisory & Physical Meeting Promise */}
            <div className="lg:col-span-5 bg-emerald-950 text-white p-7 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium text-emerald-300 mb-2">
                    WhatsApp Connect · Personalised In-Person Advisory
                  </p>
                  <h2
                    className="font-display text-3xl sm:text-4xl font-semibold leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Turn These Numbers Into Your Real Wealth Plan
                  </h2>
                  <p className="text-sm text-emerald-100/85 leading-relaxed mt-3">
                    Submit your details below to send an instant WhatsApp message directly to our
                    advisory desk. We follow up personally to schedule a dedicated face-to-face
                    consultation at your convenience.
                  </p>
                </div>

                {/* Editorial In-Person Consultation Photo */}
                <div className="rounded-xl overflow-hidden border border-white/15 bg-emerald-900/50 aspect-[4/3]">
                  {!imgError ? (
                    <img
                      src="/src/assets/images/in_person_consultation_1797086967682.jpg"
                      alt="Financial advisor meeting a couple in person to review mutual fund charts"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <MapPin className="w-7 h-7 text-emerald-300 mb-2" />
                      <p className="font-display text-lg">Face-to-Face Wealth Planning</p>
                    </div>
                  )}
                </div>

                {/* 3-Step Physical Interaction Roadmap */}
                <ol className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-emerald-300 mt-0.5 tabular-nums">
                      01.
                    </span>
                    <div>
                      <p className="font-semibold text-white">Connect Instantly on WhatsApp</p>
                      <p className="text-xs text-emerald-100/75 mt-0.5">
                        Share your name, WhatsApp number, email, and city in 30 seconds.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-emerald-300 mt-0.5 tabular-nums">
                      02.
                    </span>
                    <div>
                      <p className="font-semibold text-white">Brief Goal &amp; Risk Alignment</p>
                      <p className="text-xs text-emerald-100/75 mt-0.5">
                        We review your SIP, SWP, or STP goals and propose convenient meeting slots.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-emerald-300 mt-0.5 tabular-nums">
                      03.
                    </span>
                    <div>
                      <p className="font-semibold text-white">In-Person Portfolio Session</p>
                      <p className="text-xs text-emerald-100/75 mt-0.5">
                        Meet face-to-face to finalize fund selection, tax strategy, and execution.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              {/* Site Owner Advisor WhatsApp Configuration Utility */}
              <div className="pt-5 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => setShowAdvisorConfig((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs text-emerald-200 hover:text-white transition-colors cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>
                    Receiving Desk: <span className="font-mono">+{advisorPhone}</span> (Configure)
                  </span>
                </button>

                {showAdvisorConfig && (
                  <div className="mt-3 p-3.5 rounded-xl bg-white/10 border border-white/15 space-y-2.5">
                    <label htmlFor="advisor-phone-input" className="block text-xs text-emerald-100">
                      Advisor WhatsApp Number (with country code, e.g. 9198XXXXXXXX)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="advisor-phone-input"
                        type="tel"
                        value={advisorDraft}
                        onChange={(e) => setAdvisorDraft(e.target.value)}
                        placeholder="919903527808"
                        className="flex-1 min-w-0 px-3 py-2 text-xs font-mono text-slate-950 bg-white rounded-lg focus:outline-2 focus:outline-emerald-400"
                      />
                      <button
                        type="button"
                        onClick={handleSaveAdvisorNumber}
                        className="px-3 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                    {advisorSavedNotice && (
                      <p className="text-xs text-emerald-300">
                        Updated receiving WhatsApp number for this browser.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Interactive Lead Form & WhatsApp Dispatch Panel */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12">
              {!submittedMessage ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
                      Request a Personal Consultation via WhatsApp
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Fill in your contact details below—your personalized inquiry will be formatted
                      instantly for WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-700">
                        Full Name *
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                        }}
                        placeholder="e.g. Rajesh Sharma"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-2 focus:outline-emerald-700 ${
                          errors.fullName ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-rose-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-700">
                        WhatsApp Number *
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={whatsappNumber}
                        onChange={(e) => {
                          setWhatsappNumber(e.target.value);
                          if (errors.whatsappNumber)
                            setErrors((prev) => ({ ...prev, whatsappNumber: '' }));
                        }}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border bg-white text-slate-900 focus:outline-2 focus:outline-emerald-700 ${
                          errors.whatsappNumber ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.whatsappNumber && (
                        <p className="text-xs text-rose-600">{errors.whatsappNumber}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="lead-email" className="block text-xs font-semibold text-slate-700">
                        Email ID *
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="e.g. rajesh@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-2 focus:outline-emerald-700 ${
                          errors.email ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-rose-600">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="lead-location" className="block text-xs font-semibold text-slate-700">
                        City / Location (For In-Person Meet) *
                      </label>
                      <input
                        id="lead-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          if (errors.location) setErrors((prev) => ({ ...prev, location: '' }));
                        }}
                        placeholder="e.g. South Kolkata / Pune / Bengaluru"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-2 focus:outline-emerald-700 ${
                          errors.location ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.location && (
                        <p className="text-xs text-rose-600">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  {/* Primary Strategy Selection */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-700">
                      What would you like to plan?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {STRATEGY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setStrategy(opt.value)}
                          className={`px-3.5 py-2.5 text-left text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            strategy === opt.value
                              ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preferred Meeting Mode */}
                  <div className="space-y-2">
                    <label htmlFor="meeting-mode" className="block text-xs font-semibold text-slate-700">
                      Preferred Interaction Mode
                    </label>
                    <select
                      id="meeting-mode"
                      value={meetingMode}
                      onChange={(e) => setMeetingMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-2 focus:outline-emerald-700"
                    >
                      {MEETING_MODES.map((mode) => (
                        <option key={mode} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Optional Calculator Plan / Goal Notes */}
                  <div className="space-y-1.5">
                    <label htmlFor="lead-notes" className="block text-xs font-semibold text-slate-700">
                      Investment Goal or Calculator Summary (Optional)
                    </label>
                    <textarea
                      id="lead-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Planning ₹20,000/mo SIP for child’s education or ₹40L retirement SWP..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-2 focus:outline-emerald-700 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Prepare &amp; Connect via WhatsApp</span>
                  </button>

                  <p className="text-xs text-slate-500 text-center">
                    Zero spam · Your details are formatted directly into your WhatsApp chat for a
                    one-on-one consultation.
                  </p>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <Check className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-emerald-950">
                        Your WhatsApp Consultation Message Is Ready
                      </h3>
                      <p className="text-sm text-emerald-900/80 mt-1">
                        Click the button below to open WhatsApp with your details pre-filled. Once
                        sent, our advisor will confirm your in-person meeting in{' '}
                        <strong>{location}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Message Preview (To: +{advisorPhone})
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                      {submittedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 max-w-full min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-6 py-3.5 sm:py-4 text-[12.5px] sm:text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                      <span className="truncate">Open WhatsApp &amp; Send Message</span>
                      <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-950 underline underline-offset-4 cursor-pointer"
                  >
                    Edit my contact details or plan notes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
