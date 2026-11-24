'use client';

import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Send, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PreNeetSignup() {
  const [submitted, setSubmitted] = useState(false);
  const [stage, setStage] = useState('Class 12 Appearing');
  const [targetYear, setTargetYear] = useState('2026');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    try {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.8 } });
    } catch {
      // Confetti is decorative and must not block form submission.
    }
  };

  return (
    <section
      id="pre-neet-signup"
      className="border-y border-hairline bg-[linear-gradient(135deg,#F1F5FF_0%,#FFFFFF_55%,#EAF9F8_100%)] py-12 sm:py-14 dark:bg-[linear-gradient(135deg,#111C32_0%,#0B1120_70%,#16243B_100%)]"
    >
      <div className="container mx-auto">
        <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[32px] border border-hairline bg-white shadow-soft-lg lg:grid-cols-[0.72fr_1.28fr] dark:bg-[#070f24]">
          <aside className="relative min-h-[260px] overflow-hidden bg-[linear-gradient(145deg,#172B5C_0%,#263F96_70%,#087E87_145%)] p-8 text-white sm:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-white/10" />
            <div className="relative z-10">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                Early planning
              </span>
              <h2 className="serif-display mt-5 text-[2.2rem] leading-tight text-white">
                Build your plan <span className="serif-italic text-[#CFF6F4]">before</span> the pressure begins.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/85">
                No rank or marks required. Understand your route, budget and eligibility with a one-to-one call.
              </p>
              <div className="mt-8 space-y-3 text-xs text-white/90">
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#86E1DC]" /> Confidential counselling</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#86E1DC]" /> India and abroad pathways</div>
                <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-[#86E1DC]" /> No third-party lead selling</div>
              </div>
            </div>
          </aside>

          <div className="p-7 sm:p-10">
            <div className="mb-7 max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Pre-NEET strategy</span>
              <h2 className="serif-display text-section-title text-navy">Plan the next step with clarity.</h2>
              <p className="text-sm leading-relaxed text-navy-muted">
                No marks or expected rank needed. Plan your options before counselling stress begins.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-7 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="serif-display mt-4 text-card-title text-navy">Strategy Session Reserved</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-navy-muted">
                  Thank you, {name || 'Parent'}. Our senior MBBS counsellor will connect with you to discuss your preliminary roadmap for NEET {targetYear}.
                </p>
                <button onClick={() => setSubmitted(false)} className="mt-4 text-xs font-semibold text-primary underline">
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <fieldset className="space-y-2">
                  <legend className="text-xs font-semibold text-navy">Current stage</legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {['Class 11 Student / Parent', 'Class 12 Appearing', 'NEET Dropper / Repeater'].map((option) => (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-xs font-medium transition-all ${
                          stage === option
                            ? 'border-primary bg-primary/5 font-semibold text-primary'
                            : 'border-hairline bg-ground text-navy hover:bg-tint-subtle'
                        }`}
                      >
                        <input
                          type="radio"
                          name="stage"
                          checked={stage === option}
                          onChange={() => setStage(option)}
                          className="h-4 w-4 text-primary focus:ring-primary"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-navy" htmlFor="target-year">Target NEET year</label>
                    <select
                      id="target-year"
                      value={targetYear}
                      onChange={(event) => setTargetYear(event.target.value)}
                      className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-3 text-xs text-navy focus:border-primary focus:bg-white focus:outline-none"
                    >
                      <option value="2026">NEET UG 2026</option>
                      <option value="2027">NEET UG 2027</option>
                      <option value="2028">NEET UG 2028</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-navy" htmlFor="guidance-name">Parent or student name</label>
                    <input
                      id="guidance-name"
                      required
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-3 text-xs text-navy focus:border-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-navy" htmlFor="guidance-phone">WhatsApp number</label>
                    <input
                      id="guidance-phone"
                      required
                      type="tel"
                      pattern="[0-9]{10}"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-3 text-xs text-navy focus:border-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                  <div className="flex items-center gap-2 text-xs text-navy-muted">
                    <Lock className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Private enquiry. No guaranteed admission or score claims.</span>
                  </div>
                  <button
                    type="submit"
                    className="btn-signal flex w-full items-center justify-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold shadow-soft-sm transition-all active:scale-95 sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-white" />
                    <span>Book Strategy Call</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
