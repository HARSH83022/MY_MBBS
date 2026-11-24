import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

const questions: {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}[] = [
  {
    question: 'Where can I explore MBBS colleges in India or abroad?',
    answer:
      'Use the MBBS in India and MBBS Abroad pages to explore the options and information available for each route.',
  },
  {
    question: 'What fee information is available?',
    answer:
      'Fee details are shown where available, with sources and qualification such as estimated or unconfirmed values. Always verify current tuition, hostel and other charges with the official institution or counselling authority.',
  },
  {
    question: 'How does college comparison work?',
    answer:
      'The comparison page lets you shortlist up to four colleges and review the data currently available for them, such as tuition, deposits and regulatory information.',
  },
  {
    question: 'Can I get a guaranteed rank or admission prediction?',
    answer:
      'No. The Rank Predictor is not available yet, and no estimate can guarantee a seat. Allotments are determined by the relevant official counselling authorities.',
  },
  {
    question: 'Where should I check eligibility and counselling updates?',
    answer:
      'Start with the relevant official notice and its source link, then check current eligibility and deadlines with the responsible authority. The guidance on this site is informational.',
  },
  {
    question: 'How can I ask for personal guidance?',
    answer:
      'Use the Pre-NEET form or open the Talk to MMG consultation panel from the page.',
    link: { href: '/#pre-neet-signup', label: 'Go to the guidance form' },
  },
  {
    question: 'What is the process for MBBS abroad?',
    answer:
      'The usual process is eligibility verification, university selection, admission documentation, fee verification, visa formalities and pre-departure planning. Requirements and timelines vary by university and country.',
  },
  {
    question: 'How can I verify a college or university?',
    answer:
      'Check the responsible regulatory authority, university recognition status, official course documentation and current fee notifications. MMG marks unconfirmed details clearly and links supporting sources where available.',
  },
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden py-12 sm:py-14 bg-transparent dark:bg-transparent border-y border-slate-200/40 dark:border-white/5"
      aria-labelledby="faq-title"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-6 sm:mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Common questions
          </span>
          <h2 id="faq-title" className="serif-display text-section-title text-navy dark:text-white">
            Clear answers for students and parents.
          </h2>
        </div>

        <div className="max-w-4xl mx-auto overflow-hidden rounded-[28px] border border-slate-200/80 dark:border-white/10 bg-white/95 p-2 shadow-soft-md dark:bg-slate-900/90 backdrop-blur-xl sm:p-3 space-y-1.5">
          {questions.map(({ question, answer, link }) => (
            <details
              key={question}
              className="group rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-950/80 px-5 py-4 shadow-soft-sm transition-[border-color,box-shadow] duration-200 open:border-primary/40 open:shadow-soft-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy dark:text-white">
                <span>{question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-sm text-navy-muted dark:text-slate-300 leading-relaxed mt-3">{answer}</p>
              {link && (
                <Link
                  href={link.href}
                  className="inline-flex items-center mt-3 text-sm font-semibold text-primary hover:text-primary-hover"
                >
                  {link.label}
                </Link>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
