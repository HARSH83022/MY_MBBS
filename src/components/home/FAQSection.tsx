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
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="py-16 bg-[#F1F5FF] dark:bg-[#111C32] border-y border-hairline"
      aria-labelledby="faq-title"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-9">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Common questions
          </span>
          <h2 id="faq-title" className="serif-display text-section-title text-navy">
            Clear answers for students and parents.
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {questions.map(({ question, answer, link }) => (
            <details
              key={question}
              className="group rounded-2xl border border-hairline bg-white dark:bg-[#070f24] px-5 py-4 shadow-soft-sm transition-[border-color,box-shadow] duration-200 open:border-primary/25 open:shadow-soft-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                <span>{question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-sm text-navy-muted leading-relaxed mt-3">{answer}</p>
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
