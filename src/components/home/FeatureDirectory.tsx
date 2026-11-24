import Link from 'next/link';
import { ArrowRight, Bell, Calculator, CircleDollarSign, Scale } from 'lucide-react';

const features = [
  {
    title: 'Compare colleges',
    description:
      'Review up to four colleges side by side, including available fee, deposit and regulatory details.',
    icon: Scale,
    links: [{ href: '/compare', label: 'Open comparison' }],
  },
  {
    title: 'Understand fees and costs',
    description:
      'Explore available fee information by route. Values marked as estimates or unconfirmed should be checked against their cited sources.',
    icon: CircleDollarSign,
    links: [
      { href: '/mbbs-in-india', label: 'India fees' },
      { href: '/mbbs-abroad', label: 'Abroad costs' },
    ],
  },
  {
    title: 'Rank Predictor',
    description:
      'A predictor is not available yet. We do not generate rank estimates or promise admission outcomes.',
    icon: Calculator,
    links: [{ href: '/rank-predictor', label: 'View status' }],
  },
  {
    title: 'Counselling notices',
    description:
      'Check the listed notice, date and source, then confirm current guidance with the responsible official authority.',
    icon: Bell,
    links: [{ href: '#updates', label: 'View official notice' }],
  },
];

export default function FeatureDirectory() {
  return (
    <section
      id="explore-tools"
      className="relative overflow-hidden py-12 sm:py-14 bg-ground"
      aria-labelledby="feature-directory-title"
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Explore the platform
          </span>
          <h2
            id="feature-directory-title"
            className="serif-display text-section-title text-navy"
          >
            Find the right information for your next step.
          </h2>
          <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
            Explore colleges, compare available data and follow official notices without treating estimates as guarantees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {features.map(({ title, description, icon: Icon, links }) => (
            <article
              key={title}
              className="premium-card group relative overflow-hidden bg-white dark:bg-[#070f24] p-6 flex flex-col min-h-[280px]"
            >
              <div className={`absolute inset-x-0 top-0 h-1 ${title === 'Rank Predictor' ? 'bg-[#8E168C]' : title === 'Understand fees and costs' ? 'bg-[#18A6B3]' : 'bg-primary'}`} />
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tint-subtle dark:bg-[#0d1c3e] text-primary border border-hairline mb-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-2">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="serif-display text-card-title text-navy">{title}</h3>
              <p className="text-sm text-navy-muted leading-relaxed mt-2 flex-1">
                {description}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-5 pt-4 border-t border-hairline">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover"
                  >
                    {link.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
