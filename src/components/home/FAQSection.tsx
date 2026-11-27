import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

const questions: {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}[] = [
  {
    question: 'Where can I explore MBBS colleges in India or abroad?',
    answer:
      'Use the MBBS in India and MBBS Abroad pages to explore verified options, hospital bed capacities, and statutory gazette compliance for each route.',
  },
  {
    question: 'What fee information is available?',
    answer:
      'Fee details are extracted directly from official State Fee Regulatory Committees (FRC) and university circulars. We clearly flag estimated versus unconfirmed charges so families avoid hidden broker markups.',
  },
  {
    question: 'How does college comparison work?',
    answer:
      'The comparison engine lets you shortlist up to four colleges and benchmark audited parameters side-by-side, including tuition, hospital bed occupancy, bond clauses, and international licensure recognition.',
  },
  {
    question: 'Can I get a guaranteed rank or admission prediction?',
    answer:
      'No. Predictor algorithms cannot guarantee seats. Official allotments are strictly determined by MCC and State DME centralized merit rounds.',
  },
  {
    question: 'Where should I check eligibility and counselling updates?',
    answer:
      'We reference official NTA Information Bulletins, MCC circulars, and State DME portals. Always cross-check dates and criteria against primary government notices.',
  },
  {
    question: 'How can I ask for personal guidance?',
    answer:
      'Schedule a confidential 1:1 consultation with an accredited NMC physician or admissions counselor via the Free Consultation link or consultation panel.',
    link: { href: '/free-consultation', label: 'Go to Strategy Session booking' },
  },
  {
    question: 'What is the process for MBBS abroad?',
    answer:
      'Our protocol covers NEET score audit, NMC 2021 Gazette eligibility checks (54 months coursework + 12 months clinical internship in English medium), university selection, apostille & MEA verification, student visa, and on-ground campus reception.',
  },
  {
    question: 'How can I verify a foreign medical university?',
    answer:
      'Verify that the institution is recognized in the host country, listed on the WHO World Directory of Medical Schools, offers English-medium clinical training, and satisfies all NMC FMGL Regulations 2021 clauses.',
  },
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden py-20 sm:py-28 bg-transparent text-navy dark:text-white border-t border-slate-200/40 dark:border-white/5"
      aria-labelledby="faq-title"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ASYMMETRICAL EDITORIAL SECTION HEADER (Tempo Reference Style) */}
        <div className="max-w-6xl mx-auto mb-14 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 id="faq-title" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
                <span className="relative inline-flex items-center px-2.5 sm:px-3.5 py-0.5 my-0.5 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-navy dark:text-white shadow-[0_3px_12px_rgba(217,119,6,0.20),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_26px_rgba(251,191,36,0.32)]">
                  Clear answers
                </span>{' '}
                for students and parents.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Honest regulatory explanations addressing common questions about cutoffs, fee structures, bonds, and foreign degrees.
              </p>
            </div>
          </div>
        </div>

        {/* Master Frosted Glass Accordion Container */}
        <FrostedCard variant="elevated" className="max-w-4xl mx-auto p-3 sm:p-5 space-y-2.5">
          {questions.map(({ question, answer, link }) => (
            <details
              key={question}
              className="group rounded-2xl backdrop-blur-md border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-950/70 px-5 py-4 transition-all duration-200 open:border-primary/50 open:bg-white/95 dark:open:bg-slate-900/90 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-sm sm:text-base text-navy dark:text-white">
                <span>{question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3 border-t border-slate-200/50 dark:border-white/5 pt-3">
                {answer}
              </p>
              {link && (
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 mt-3 text-xs sm:text-sm font-bold text-primary hover:text-primary-hover"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              )}
            </details>
          ))}
        </FrostedCard>
      </div>
    </section>
  );
}
