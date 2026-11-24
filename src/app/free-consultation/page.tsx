'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Send,
  PhoneCall,
  Calendar,
  Clock,
  FileText,
  BadgeAlert,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Building2,
  Scale,
  Award,
  Globe2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FreeConsultationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [stage, setStage] = useState('Class 12 Appearing');
  const [targetYear, setTargetYear] = useState('2026');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [primaryInterest, setPrimaryInterest] = useState('Both (Comparing Options)');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    try {
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
    } catch {
      // Confetti is decorative
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const scrollToForm = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const FAQS = [
    {
      q: 'Is this strategy consultation genuinely 100% free?',
      a: 'Yes, completely. There are no consultation fees, no credit card requests, and no obligation to proceed further. We believe Indian families deserve honest, audited facts before committing lakhs of rupees to medical admissions.',
    },
    {
      q: 'My child has not taken NEET yet or mock scores are fluctuating. Can we still book?',
      a: 'Absolutely. Over 65% of our bookings are from Class 11 and 12 parents who want to understand budget brackets, category cutoffs, and backup routes well before exam pressure begins. You do not need a NEET score or admit card.',
    },
    {
      q: 'How does My MBBS Guide differ from commercial study abroad agents?',
      a: 'Commercial agents earn high broker commissions by pushing specific universities regardless of quality. My MBBS Guide accepts 0% college commission bias. We audit official NMC 2021 Gazette notifications, state DME fee circulars, and embassy accreditations, showing you the unvarnished reality.',
    },
    {
      q: 'Can both the student and parents participate in the call?',
      a: 'We strongly encourage both parents and students to join together. Decisions around medical education involve significant financial investments, hostel safety, and long-term career trajectories.',
    },
    {
      q: 'Will my phone number be shared or sold to coaching institutes?',
      a: 'Never. We enforce an encrypted, zero-third-party policy. Your details are strictly used by our senior advisory desk to coordinate your 1-on-1 strategy session.',
    },
    {
      q: 'What happens immediately after I submit this form?',
      a: 'Our coordination desk will send a confirmation message to your WhatsApp within 4 to 24 business hours to lock in a 30-minute time slot that fits your schedule.',
    },
  ];

  return (
    <div className="bg-ground text-navy min-h-screen">
      {/* Top Breadcrumb & Trust Banner */}
      <section className="border-b border-hairline bg-tint-subtle/60 py-2 dark:bg-[#081226]/60">
        <div className="container mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-navy-muted dark:text-blue-200">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary font-semibold">1:1 Strategy Session</span>
          </div>
          <div className="flex items-center gap-4 text-emerald-700 dark:text-emerald-400 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              NMC Gazette 2021 Compliant Audits
            </span>
            <span className="hidden sm:inline text-navy-muted/40">•</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Lock className="h-4 w-4" />
              Zero Third-Party Data Selling
            </span>
          </div>
        </div>
      </section>

      {/* Hero Section with The Central Strategy Card */}
      <section id="booking-form" className="relative overflow-hidden py-5 lg:py-8 bg-[radial-gradient(circle_at_top,#F1F5FF_0%,#FFFFFF_50%,#EAF9F8_100%)] dark:bg-[radial-gradient(circle_at_top,#111C32_0%,#0B1120_60%,#16243B_100%)]">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header Title */}
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white/90 dark:bg-[#070e22]/90 px-3.5 py-1 text-xs font-semibold text-primary shadow-soft-sm backdrop-blur-md">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span>Official MMG 1:1 Advisory Desk</span>
            </div>
            <h1 className="serif-display text-hero font-normal tracking-tight text-navy dark:text-white">
              Plan your MBBS journey{' '}
              <span className="serif-italic text-primary">with certainty.</span>
            </h1>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-blue-100/80 leading-relaxed max-w-2xl mx-auto font-normal">
              Get an evidence-based roadmap analyzing state merit quotas, realistic budget brackets, and NMC-verified foreign universities with a senior advisor.
            </p>
          </div>

          {/* The Exact Strategic Card (From the Specimen Image) */}
          <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[24px] border border-hairline bg-white shadow-soft-xl lg:grid-cols-[0.85fr_1.15fr] dark:bg-[#070f24]">
            {/* Left Column: Prestigious Navy Card with Curved Motif */}
            <aside className="relative min-h-[260px] overflow-hidden bg-[linear-gradient(145deg,#172B5C_0%,#263F96_70%,#087E87_145%)] p-6 sm:p-7 text-white flex flex-col justify-between">
              {/* Circular Motif Rings */}
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-white/10 pointer-events-none" />
              <div className="absolute right-6 top-24 h-28 w-28 rounded-full border-[14px] border-white/5 pointer-events-none" />

              <div className="relative z-10 space-y-2.5">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-100">
                  Early Planning
                </span>
                <h2 className="serif-display text-2xl sm:text-3xl leading-snug text-white font-normal">
                  Build your plan <span className="serif-italic text-[#CFF6F4]">before</span> the pressure begins.
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-blue-100/85 font-normal">
                  No rank or marks required. Understand your route, budget and eligibility with a one-to-one call.
                </p>

                <div className="pt-2 space-y-2.5 text-xs text-white/90">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#86E1DC] shrink-0" />
                    <span>Confidential counselling (1:1 dedicated desk)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#86E1DC] shrink-0" />
                    <span>India and abroad pathways compared objectively</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#86E1DC] shrink-0" />
                    <span>Strictly zero third-party lead selling</span>
                  </div>
                </div>
              </div>

              {/* Bottom Advisor Signature Note */}
              <div className="relative z-10 pt-4 mt-4 border-t border-white/15 flex items-center gap-2.5 text-[11px] text-blue-100/75">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white font-semibold text-[10px]">
                  MMG
                </div>
                <span>Audited directly against official Gazette notifications & DME notices.</span>
              </div>
            </aside>

            {/* Right Column: Interactive Consultation Form */}
            <div className="p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="mb-3.5 space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Pre-NEET Strategy</span>
                  <h3 className="serif-display text-xl sm:text-2xl text-navy font-normal">
                    Plan the next step with clarity.
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-muted leading-relaxed font-normal">
                    No marks or expected rank needed. Plan your options before counselling stress begins.
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 dark:bg-emerald-950/30 p-6 text-center space-y-3 animate-in fade-in zoom-in-95 duration-300">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-soft-md">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="serif-display text-xl font-normal text-navy dark:text-white">
                        Strategy Session Reserved!
                      </h4>
                      <p className="mx-auto mt-1.5 max-w-md text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                        Thank you, <strong className="text-navy dark:text-white">{name || 'Aspirant/Parent'}</strong>. Our senior MBBS counsellor has received your details and will connect via WhatsApp at <strong className="text-navy dark:text-white">{phone}</strong> to schedule your 1:1 session for NEET {targetYear}.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/80 dark:bg-[#070e22]/90 border border-emerald-200/60 p-3 text-xs text-navy dark:text-slate-200 text-left space-y-1">
                      <div className="font-semibold text-emerald-800 dark:text-emerald-400">Next Steps:</div>
                      <div className="flex items-center gap-2">✓ Background research initiated for your profile</div>
                      <div className="flex items-center gap-2">✓ WhatsApp invitation link sent within 4–24 hours</div>
                    </div>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-primary dark:text-blue-400 hover:underline inline-block pt-1"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {/* Stage Selector */}
                    <fieldset className="space-y-1.5">
                      <legend className="text-xs font-semibold text-navy dark:text-slate-200">Current stage</legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {['Class 11 Student / Parent', 'Class 12 Appearing', 'NEET Dropper / Repeater'].map((option) => (
                          <label
                            key={option}
                            className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2 sm:p-2.5 text-xs font-medium transition-all ${
                              stage === option
                                ? 'border-primary bg-primary/5 font-semibold text-primary dark:border-blue-500 dark:bg-blue-500/10 dark:text-blue-200 shadow-soft-sm'
                                : 'border-hairline bg-ground text-navy hover:bg-tint-subtle dark:border-blue-900/40 dark:bg-[#040817] dark:text-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="stage"
                              checked={stage === option}
                              onChange={() => setStage(option)}
                              className="h-3.5 w-3.5 text-primary focus:ring-primary"
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    {/* Target Year, Name, WhatsApp */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-navy dark:text-slate-200" htmlFor="target-year">
                          Target NEET year
                        </label>
                        <select
                          id="target-year"
                          value={targetYear}
                          onChange={(e) => setTargetYear(e.target.value)}
                          className="w-full rounded-xl border border-hairline bg-tint-subtle/80 dark:bg-[#0c1836] dark:border-blue-900/60 px-3 py-2 text-xs text-navy dark:text-white focus:border-primary focus:bg-white focus:outline-none transition-all"
                        >
                          <option value="2026">NEET UG 2026</option>
                          <option value="2027">NEET UG 2027</option>
                          <option value="2028">NEET UG 2028</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-navy dark:text-slate-200" htmlFor="guidance-name">
                          Parent or student name
                        </label>
                        <input
                          id="guidance-name"
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-hairline bg-tint-subtle/80 dark:bg-[#0c1836] dark:border-blue-900/60 px-3 py-2 text-xs text-navy dark:text-white focus:border-primary focus:bg-white focus:outline-none transition-all"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-navy dark:text-slate-200" htmlFor="guidance-phone">
                          WhatsApp number
                        </label>
                        <input
                          id="guidance-phone"
                          required
                          type="tel"
                          pattern="[0-9]{10}"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full rounded-xl border border-hairline bg-tint-subtle/80 dark:bg-[#0c1836] dark:border-blue-900/60 px-3 py-2 text-xs text-navy dark:text-white focus:border-primary focus:bg-white focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Primary Focus Route Selection */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-navy dark:text-slate-200">
                        Primary Guidance Focus
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {['MBBS in India (AIQ/State)', 'MBBS Abroad (NMC Compliant)', 'Both (Comparing Options)'].map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => setPrimaryInterest(opt)}
                            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium border text-left transition-all ${
                              primaryInterest === opt
                                ? 'border-primary bg-primary/10 text-primary dark:text-blue-300 font-semibold'
                                : 'border-hairline text-navy-muted dark:text-slate-400 hover:bg-tint-subtle'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-hairline dark:border-blue-900/40">
                      <div className="flex items-center gap-1.5 text-xs text-navy-muted dark:text-slate-400">
                        <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>Private enquiry. No guaranteed admission or score claims.</span>
                      </div>
                      <button
                        type="submit"
                        className="btn-signal flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-xs sm:text-sm font-bold shadow-soft-md hover:shadow-signal-glow transition-all active:scale-95"
                      >
                        <Send className="h-3.5 w-3.5 text-white" />
                        <span>Book Strategy Call</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: What We Dissect in Your 30-Minute Consultation (Detailed breakdown as user scrolls) */}
      <section className="py-12 sm:py-14 border-t border-hairline bg-white dark:bg-[#070e22]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">In-Depth Dissection</span>
            <h2 className="serif-display text-section-title font-normal text-navy dark:text-white">
              What we cover during your session.
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              Unlike generic sales pitches, our advisory desk walks you through audited administrative facts, official gazette notifications, and line-item budget sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {/* Pillar 1 */}
            <div className="rounded-3xl border border-hairline dark:border-blue-900/50 bg-tint-subtle/50 dark:bg-[#0a1532] p-6 space-y-4 hover:shadow-soft-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-400">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="serif-display text-xl font-normal text-navy dark:text-white">
                All-Inclusive Fee Audit
              </h3>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Complete breakdown of tuition, hostel tiers, refundable mess caution deposits, exam fees, and exchange rate buffer projections across 5.5 years. No surprises in year 3.
              </p>
              <div className="text-[11px] font-semibold text-primary dark:text-blue-400 pt-2 border-t border-hairline dark:border-blue-900/40">
                ✓ Original currency audit + INR benchmarks
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="rounded-3xl border border-hairline dark:border-blue-900/50 bg-tint-subtle/50 dark:bg-[#0a1532] p-6 space-y-4 hover:shadow-soft-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="serif-display text-xl font-normal text-navy dark:text-white">
                Merit & Cutoff Realities
              </h3>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Honest evaluation of AIQ 15% vs State 85% quota dynamics. We map realistic rank expectations across General, OBC, EWS, SC/ST, and management quotas without false assurances.
              </p>
              <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 pt-2 border-t border-hairline dark:border-blue-900/40">
                ✓ Previous 3-year round-by-round closing ranks
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="rounded-3xl border border-hairline dark:border-blue-900/50 bg-tint-subtle/50 dark:bg-[#0a1532] p-6 space-y-4 hover:shadow-soft-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="serif-display text-xl font-normal text-navy dark:text-white">
                NMC 2021 Gazette Verification
              </h3>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Strict screening against the 54-month English medium coursework requirement, 12-month internship at the same institution, and local licensing eligibility required to sit for NExT/FMGE.
              </p>
              <div className="text-[11px] font-semibold text-primary dark:text-blue-400 pt-2 border-t border-hairline dark:border-blue-900/40">
                ✓ Gazette notification clauses audited in writing
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="rounded-3xl border border-hairline dark:border-blue-900/50 bg-tint-subtle/50 dark:bg-[#0a1532] p-6 space-y-4 hover:shadow-soft-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <BadgeAlert className="h-6 w-6" />
              </div>
              <h3 className="serif-display text-xl font-normal text-navy dark:text-white">
                Service Bond Liability Audit
              </h3>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Detailed audit of state rural service bond duration (0 to 5 years) and bank guarantee penalty figures (₹5 Lakh to ₹50 Lakh) across government and private medical colleges before locking seat choices.
              </p>
              <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 pt-2 border-t border-hairline dark:border-blue-900/40">
                ✓ Legal bond clauses verified before choice filling
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The 4-Step Consultation Journey (Visual Protocol) */}
      <section className="py-12 sm:py-14 border-t border-hairline bg-tint-subtle/40 dark:bg-[#040817]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Clear Protocol</span>
            <h2 className="serif-display text-section-title font-normal text-navy dark:text-white">
              How your strategy session unfolds.
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              We respect your time. Here is the structured process from submission to your personalized action blueprint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto relative">
            {[
              {
                step: '01',
                title: 'Submit Academic Profile',
                desc: 'Fill out your stage (Class 11, 12, or Repeater) and target NEET year so our research team can prepare your state and budget profile.',
                badge: 'Takes 60 seconds',
              },
              {
                step: '02',
                title: 'Pre-Session Research',
                desc: 'Our academic desk pulls historical seat matrices, official DME circulars, and current NMC foreign medical university rosters tailored to you.',
                badge: 'Internal Audit',
              },
              {
                step: '03',
                title: '30-Min Private Call',
                desc: 'Join a 1:1 consultation with an experienced medical counselor. Discuss India government vs private merit, abroad safety, hostels, and total finances.',
                badge: 'Video or Phone Call',
              },
              {
                step: '04',
                title: 'Written Action Blueprint',
                desc: 'Receive official circular PDF excerpts, verified fee spreadsheets, and customized roadmap directly via WhatsApp for family review.',
                badge: 'Direct to WhatsApp',
              },
            ].map((item, idx) => (
              <div
                key={item.step}
                className="rounded-3xl border border-hairline dark:border-blue-900/40 bg-white dark:bg-[#070e22] p-6 space-y-3 relative flex flex-col justify-between shadow-soft-sm"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-hairline dark:border-blue-900/40">
                    <span className="serif-display text-3xl font-normal text-primary dark:text-blue-400">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-navy-muted dark:text-slate-400 bg-tint-subtle dark:bg-[#0c1836] px-2.5 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="serif-display text-lg font-normal text-navy dark:text-white mt-3">
                    {item.title}
                  </h4>
                  <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal mt-1.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Commercial Agents vs. My MBBS Guide (Building Deep Trust) */}
      <section className="py-12 sm:py-14 border-t border-hairline bg-white dark:bg-[#070e22]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">The Non-Broker Standard</span>
            <h2 className="serif-display text-section-title font-normal text-navy dark:text-white">
              Why Indian families choose MMG over commercial agents.
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              Compare our evidence-based advisory against traditional admission broker practices.
            </p>
          </div>

          <div className="max-w-4xl mx-auto overflow-hidden rounded-3xl border border-hairline dark:border-blue-900/50 shadow-soft-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-hairline dark:divide-blue-900/50">
              {/* Commercial Agents */}
              <div className="p-7 sm:p-8 bg-red-50/30 dark:bg-red-950/10 space-y-5">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
                  <span>Traditional Admission Brokers</span>
                </div>
                <ul className="space-y-3.5 text-xs text-navy-muted dark:text-slate-300 font-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Earn 15%–30% commissions per seat sold, incentivizing them to push substandard universities.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Fabricate admission guarantees and conceal hidden hostel/exam fees until student arrives abroad.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Sell student phone numbers to third-party telemarketing networks and aggressive coaching desks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Disregard NMC Gazette clauses, leaving graduates ineligible to practice in India.</span>
                  </li>
                </ul>
              </div>

              {/* My MBBS Guide Advisory Desk */}
              <div className="p-7 sm:p-8 bg-primary/5 dark:bg-blue-950/20 space-y-5">
                <div className="flex items-center gap-2 text-primary dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4" />
                  <span>My MBBS Guide Advisory Desk</span>
                </div>
                <ul className="space-y-3.5 text-xs text-navy dark:text-slate-200 font-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                    <span><strong>0% Commission Bias:</strong> We provide neutral, audited comparisons of government and accredited institutions.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                    <span><strong>All-Inclusive Written Audits:</strong> Complete fee disclosures in original currency + verified living costs.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                    <span><strong>Zero Data Selling:</strong> Strictly confidential communications directly between you and your counselor.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                    <span><strong>NMC Gazette Verified:</strong> Full theoretical duration, hospital bed audits, and bilingual licensing compliance.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Real Guidance Scenarios (Who This Call Is For) */}
      <section className="py-12 sm:py-14 border-t border-hairline bg-tint-subtle/50 dark:bg-[#040817]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Strategic Scenarios</span>
            <h2 className="serif-display text-section-title font-normal text-navy dark:text-white">
              Common dilemmas we resolve every day.
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              No two NEET journeys are alike. We build realistic roadmaps for your specific academic situation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="rounded-3xl border border-hairline dark:border-blue-900/40 bg-white dark:bg-[#070e22] p-6 space-y-3 shadow-soft-sm">
              <span className="text-[11px] font-bold text-primary dark:text-blue-400 uppercase tracking-wider block">
                Scenario A
              </span>
              <h4 className="serif-display text-lg font-normal text-navy dark:text-white">
                Score Range 450 – 580 (Borderline)
              </h4>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Evaluating State 85% semi-government private merit seats vs. highly accredited overseas government medical universities costing 1/4th the price.
              </p>
            </div>

            <div className="rounded-3xl border border-hairline dark:border-blue-900/40 bg-white dark:bg-[#070e22] p-6 space-y-3 shadow-soft-sm">
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Scenario B
              </span>
              <h4 className="serif-display text-lg font-normal text-navy dark:text-white">
                Total Budget Under ₹25–35 Lakh
              </h4>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Where Indian private medical college fees (₹65L–₹1.2Cr) exceed family savings, identifying top English-medium national universities in Russia, Kazakhstan, or Georgia.
              </p>
            </div>

            <div className="rounded-3xl border border-hairline dark:border-blue-900/40 bg-white dark:bg-[#070e22] p-6 space-y-3 shadow-soft-sm">
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                Scenario C
              </span>
              <h4 className="serif-display text-lg font-normal text-navy dark:text-white">
                Class 11 & 12 Early Roadmap
              </h4>
              <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
                Understanding state domicile rules, NRI/Management quota mechanics, and documentation prerequisites so you are never caught unprepared during counseling rounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Interactive FAQs Accordion */}
      <section className="py-12 sm:py-14 border-t border-hairline bg-white dark:bg-[#070e22]">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center space-y-2.5 mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Family FAQs</span>
            <h2 className="serif-display text-section-title font-normal text-navy dark:text-white">
              Frequently asked questions about the consultation.
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              Clear answers to help you feel completely comfortable booking your session.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-hairline dark:border-blue-900/40 bg-tint-subtle/40 dark:bg-[#0a1532] overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-navy dark:text-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-primary shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal border-t border-hairline/60 dark:border-blue-900/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Bottom Conversion Re-Anchor Banner */}
      <section className="py-14 border-t border-hairline bg-[linear-gradient(135deg,#172B5C_0%,#263F96_75%,#16A6B2_150%)] text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-100 border border-white/20">
            <Sparkles className="h-4 w-4 text-[#86E1DC]" />
            Zero Pressure • 100% Evidence-Based
          </span>
          <h2 className="serif-display text-3xl sm:text-4xl font-normal leading-tight text-white">
            Ready to eliminate admission confusion and plan with peace of mind?
          </h2>
          <p className="text-sm text-blue-100/85 leading-relaxed font-normal max-w-xl mx-auto">
            Book your free 30-minute consultation now. Let our senior counselors guide your family through verified facts, not sales pitches.
          </p>
          <div className="pt-2">
            <button
              onClick={scrollToForm}
              className="rounded-2xl bg-white text-navy font-bold text-sm px-8 py-3.5 shadow-soft-xl hover:bg-blue-50 transition-all active:scale-95 inline-flex items-center gap-2"
            >
              <span>Scroll to Booking Form</span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
