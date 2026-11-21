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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {
      // fallback
    }
  };

  return (
    <section id="pre-neet-signup" className="py-16 bg-[linear-gradient(135deg,#F1F5FF_0%,#FFFFFF_55%,#EAF9F8_100%)] dark:bg-[linear-gradient(135deg,#111C32_0%,#0B1120_70%,#16243B_100%)] border-y border-hairline transition-colors duration-300">
      <div className="container mx-auto">
        <div className="relative max-w-4xl mx-auto overflow-hidden rounded-[32px] bg-white dark:bg-[#070f24] border border-hairline p-8 sm:p-12 shadow-soft-lg">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-primary via-[#18A6B3] to-[#8E168C]" />
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Early Planning
            </span>
            <h2 className="serif-display text-section-title text-navy">
              Pre-NEET Guidance Plan
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted leading-relaxed">
              No marks or expected rank needed. Plan your options before counselling stress begins.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-3 bg-emerald-50 rounded-3xl border border-emerald-200 p-6">
              <div className="h-12 w-12 mx-auto rounded-full bg-emerald-600 text-white flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h4 className="serif-display text-card-title text-navy">
                Strategy Session Reserved
              </h4>
              <p className="text-xs text-navy-muted max-w-md mx-auto">
                Thank you, {name || 'Parent'}. Our senior MBBS counsellor will connect with you to formulate your preliminary college roadmap for NEET {targetYear}.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-primary font-semibold underline mt-2"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Radio Selector: Stage */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-navy">
                  Current Stage
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Class 11 Student / Parent', 'Class 12 Appearing', 'NEET Dropper / Repeater'].map((s, idx) => (
                    <label
                      key={idx}
                      className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs font-medium cursor-pointer transition-all ${
                        stage === s
                          ? 'border-primary bg-primary/5 text-primary font-semibold'
                          : 'border-hairline bg-ground hover:bg-tint-subtle text-navy'
                      }`}
                    >
                      <input
                        type="radio"
                        name="stage"
                        checked={stage === s}
                        onChange={() => setStage(s)}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Target Year & Contact inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-navy">
                    Target NEET Year
                  </label>
                  <select
                    value={targetYear}
                    onChange={(e) => setTargetYear(e.target.value)}
                    className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-3 text-xs text-navy focus:bg-white focus:border-primary focus:outline-none"
                  >
                    <option value="2026">NEET UG 2026</option>
                    <option value="2027">NEET UG 2027</option>
                    <option value="2028">NEET UG 2028</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-navy">
                    Parent or Student Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Parent or Student Name"
                    className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-3 text-xs text-navy focus:bg-white focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-navy">
                    WhatsApp Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-3 text-xs text-navy focus:bg-white focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit CTA & Privacy Note */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-navy-muted">
                  <Lock className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Zero spam guarantee. We do not sell numbers to third-party telemarketers.</span>
                </div>

                <button
                  type="submit"
                  className="btn-signal w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold text-white text-sm shadow-soft-sm hover:shadow-signal-glow transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4 text-white" />
                  <span>Book Pre-NEET Strategy Call</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
