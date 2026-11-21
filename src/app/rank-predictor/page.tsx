import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Rank Predictor | My MBBS Guide',
  description:
    'Rank Predictor availability and responsible guidance for exploring MBBS college options.',
};

export default function RankPredictorPage() {
  return (
    <section className="min-h-[60vh] bg-ground py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-4xl border border-hairline bg-white dark:bg-[#070f24] p-7 sm:p-10 shadow-soft-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tint-subtle dark:bg-[#0d1c3e] text-primary border border-hairline mb-5">
            <Calculator className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Tool availability
          </span>
          <h1 className="serif-display text-page-title text-navy mt-2">
            Rank Predictor
          </h1>
          <p className="text-base text-navy-muted leading-relaxed mt-4">
            The Rank Predictor is not available yet. This page does not calculate ranks or predict seat allotments. Admission depends on official counselling processes and applicable rules.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-7">
            <Link
              href="/compare"
              className="btn-signal inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Compare colleges
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#pre-neet-signup"
              className="inline-flex items-center justify-center rounded-xl border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              Request guidance
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
