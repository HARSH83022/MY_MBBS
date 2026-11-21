'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Calendar, CheckCircle2, User, Phone, Clock } from 'lucide-react';

export default function TalkToMMGModal({ isOpen, onClose }: { isOpen?: boolean; onClose?: () => void }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isOpen !== undefined ? isOpen : internalOpen;
  const setOpen = onClose !== undefined ? onClose : () => setInternalOpen(false);

  useEffect(() => {
    const handleEventOpen = () => {
      setInternalOpen(true);
    };
    window.addEventListener('mmg-open-consultation', handleEventOpen);
    return () => window.removeEventListener('mmg-open-consultation', handleEventOpen);
  }, []);

  const [activeTab, setActiveTab] = useState<'chat' | 'callback'>('chat');
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: 'Namaste! Welcome to My MBBS Guide. I am the MMG Advisory Assistant. How can we help you navigate your NEET or MBBS Abroad journey today with verified facts?',
      time: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [callbackRequested, setCallbackRequested] = useState(false);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text, time: 'Just now' };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');

    setTimeout(() => {
      let reply = "Understood. Our regulatory team audits every notification under the NMC 2021 Gazette and state DME circulars. Would you like a verified fee comparison for your shortlisted colleges or prefer our senior advisor to call you back?";
      if (text.toLowerCase().includes('gazette') || text.toLowerCase().includes('abroad')) {
        reply = "NMC Gazette (18 Nov 2021) mandates: 54 months theoretical & practical MBBS curriculum in English + 12 months internship at the same granting institution in the awarding country. We only partner with universities that guarantee full compliance.";
      } else if (text.toLowerCase().includes('bond') || text.toLowerCase().includes('india')) {
        reply = "In India, state service bonds range from 0 years (Maharashtra Deemed, Karnataka private merit) to 1-5 years with penalty bonds ranging from ₹5 Lakh to ₹50 Lakh. We ensure this is audited before you lock your MCC choice filling.";
      }

      setMessages((prev) => [...prev, { sender: 'agent', text: reply, time: 'Just now' }]);
    }, 600);
  };

  return (
    <>
      {/* Floating launcher button in prestigious blue */}
      <button
        onClick={() => {
          if (onClose) onClose();
          else setInternalOpen(true);
        }}
        className="btn-signal fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full px-5 py-3.5 shadow-soft-xl hover:shadow-signal-glow active:scale-95 transition-all group"
        aria-label="Open Talk to MMG advisory panel"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <MessageSquare className="h-5 w-5 text-white" />
        <span className="text-sm font-bold tracking-tight text-white">
          Talk to MMG
        </span>
      </button>

      {/* Slide-over / Modal Panel */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end p-0 sm:p-6 bg-navy/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full sm:max-w-md h-[90vh] sm:h-[620px] rounded-t-4xl sm:rounded-4xl bg-ground border border-hairline shadow-soft-xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
            {/* Header */}
            <div className="bg-[linear-gradient(135deg,#172B5C_0%,#263F96_75%,#16A6B2_150%)] p-5 text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white font-bold">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    MMG Advisory Desk
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-blue-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>AI Assistant & MMG Senior Advisors Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={setOpen}
                className="h-8 w-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Close MMG Advisory Desk"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sub Nav Toggle: Chat vs Callback */}
            <div className="flex border-b border-hairline bg-tint-subtle text-xs font-semibold">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-3 text-center border-b-2 transition-colors ${
                  activeTab === 'chat'
                    ? 'border-primary text-primary bg-white'
                    : 'border-transparent text-navy-muted hover:text-navy'
                }`}
              >
                AI & Senior Advisor Chat
              </button>
              <button
                onClick={() => setActiveTab('callback')}
                className={`flex-1 py-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                  activeTab === 'callback'
                    ? 'border-primary text-primary bg-white'
                    : 'border-transparent text-navy-muted hover:text-navy'
                }`}
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                <span>Request a Callback</span>
              </button>
            </div>

            {/* Body */}
            {activeTab === 'chat' ? (
              <div className="flex-1 flex flex-col justify-between overflow-hidden p-4">
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${
                        m.sender === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                          m.sender === 'user'
                            ? 'bg-primary text-white rounded-br-none'
                            : 'bg-tint-subtle border border-hairline text-navy rounded-bl-none shadow-soft-sm'
                        }`}
                      >
                        {m.text}
                      </div>
                      <span className="text-[10px] text-navy-muted/60 mt-1 px-1">
                        {m.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Quick query prompts */}
                <div className="pt-2 pb-2 space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-navy-muted block">
                    Verified Topics
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'What is the NMC 2021 Gazette rule for MBBS abroad?',
                      'How do government vs private MBBS bonds work in India?',
                      'Compare Kazakhstan vs Georgia for 2026 intake',
                    ].map((p, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(p)}
                        className="rounded-xl border border-hairline bg-tint-subtle/80 hover:bg-tint-surface px-2.5 py-1 text-[11px] text-navy text-left transition-colors truncate max-w-full"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2 pt-2 border-t border-hairline"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about fees, NMC rules, or bonds..."
                    className="flex-1 rounded-xl border border-hairline bg-tint-subtle px-3 py-2 text-xs text-navy placeholder:text-navy-muted/60 focus:bg-white focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="btn-signal h-9 w-9 rounded-xl flex items-center justify-center shrink-0 shadow-soft-sm"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4 text-navy" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {callbackRequested ? (
                  <div className="text-center py-10 space-y-3">
                    <div className="h-12 w-12 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h4 className="serif-display text-card-title text-navy">
                      Callback Scheduled
                    </h4>
                    <p className="text-xs text-navy-muted max-w-xs mx-auto">
                      Our Senior MBBS Advisory Desk has received your request. We will connect with you at your chosen time slot.
                    </p>
                    <button
                      onClick={() => setCallbackRequested(false)}
                      className="text-xs text-primary font-semibold underline mt-2"
                    >
                      Schedule another session
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCallbackRequested(true);
                    }}
                    className="space-y-4 text-xs"
                  >
                    <div>
                      <h4 className="font-semibold text-navy text-sm">
                        Direct 1:1 Senior Counsellor Discussion
                      </h4>
                      <p className="text-navy-muted text-[11px] mt-0.5">
                        Prefer speaking directly to a senior counsellor? Pick your time slot.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label className="font-medium text-navy">Parent or Student Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-navy-muted" />
                        <input
                          required
                          type="text"
                          placeholder="e.g. Dr. Rajesh Sharma / Priya"
                          className="w-full rounded-xl border border-hairline bg-tint-subtle pl-9 pr-3 py-2 text-navy text-xs focus:bg-white focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-medium text-navy">Mobile Number (WhatsApp Enabled)</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-navy-muted" />
                        <input
                          required
                          type="tel"
                          pattern="[0-9]{10}"
                          placeholder="10-digit mobile number"
                          className="w-full rounded-xl border border-hairline bg-tint-subtle pl-9 pr-3 py-2 text-navy text-xs focus:bg-white focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-medium text-navy">Target NEET Year</label>
                        <select className="w-full rounded-xl border border-hairline bg-tint-subtle px-3 py-2 text-navy text-xs focus:bg-white focus:border-primary focus:outline-none">
                          <option>NEET 2026</option>
                          <option>NEET 2027</option>
                          <option>Class 11 Aspirant</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="font-medium text-navy">Preferred Time Slot</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-2.5 h-4 w-4 text-navy-muted" />
                          <select className="w-full rounded-xl border border-hairline bg-tint-subtle pl-9 pr-2 py-2 text-navy text-xs focus:bg-white focus:border-primary focus:outline-none">
                            <option>10:00 AM - 1:00 PM</option>
                            <option>2:00 PM - 5:00 PM</option>
                            <option>6:00 PM - 8:30 PM</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="btn-signal w-full py-3 rounded-2xl font-bold text-white shadow-soft-sm hover:shadow-signal-glow transition-all"
                      >
                        Confirm Callback Appointment
                      </button>
                      <p className="text-[10px] text-navy-muted text-center mt-2">
                        No unsolicited sales calls. Zero data sharing policy.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
