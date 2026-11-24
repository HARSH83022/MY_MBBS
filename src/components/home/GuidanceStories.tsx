import { Quote, CheckCircle2, CalendarClock, Compass } from 'lucide-react';

const stories = [
  {
    icon: Compass,
    label: 'Decision clarity',
    title: 'Compare every route without pressure',
    quote: 'The strongest outcome is a clear shortlist based on budget, eligibility and current official information—not a promise of a seat.',
    accent: 'bg-[#EEF3FF] text-primary',
  },
  {
    icon: CalendarClock,
    label: 'Counselling readiness',
    title: 'Know which date and notice matters',
    quote: 'A useful guidance process keeps forms, counselling dates and source links organised so important deadlines do not get missed.',
    accent: 'bg-[#EAF8F6] text-[#087E87]',
  },
  {
    icon: CheckCircle2,
    label: 'Evidence first',
    title: 'See what is verified or still pending',
    quote: 'Families benefit most when every fee, recognition detail and policy is labelled by source, date and verification status.',
    accent: 'bg-[#F4EBF3] text-[#8E168A]',
  },
];

export default function GuidanceStories() {
  return (
    <section className="py-12 sm:py-14 bg-[#FBFCFE] dark:bg-[#08101E]" aria-labelledby="guidance-stories-title">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">The MMG experience</span>
            <h2 id="guidance-stories-title" className="serif-display mt-3 text-section-title text-navy">
              Guidance should feel <span className="serif-italic text-primary">clear and accountable.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy-muted">
            A practical advisory experience built around transparent information, careful questions and no guaranteed-outcome claims.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {stories.map(({ icon: Icon, label, title, quote, accent }) => (
            <article key={title} className="group relative overflow-hidden rounded-[28px] border border-hairline bg-white p-7 shadow-soft-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft-lg dark:bg-[#0C1829]">
              <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <Quote className="h-7 w-7 text-primary/15" />
              </div>
              <span className="mt-6 block text-[11px] font-bold uppercase tracking-[0.16em] text-primary">{label}</span>
              <h3 className="serif-display mt-2 text-card-title text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-muted">{quote}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-primary/30 via-hairline to-transparent" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
