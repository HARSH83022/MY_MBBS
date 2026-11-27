import { notFound } from 'next/navigation';

const policies: Record<string, { title: string; description: string; sections: { title: string; body: string }[] }> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'How My MBBS Guide handles information submitted through the website.',
    sections: [
      {
        title: 'Information you provide',
        body: 'We may collect the name, mobile number, stage of study and target year when you submit a guidance or callback form.',
      },
      {
        title: 'How information is used',
        body: 'Submitted details are used to respond to your enquiry and provide relevant education guidance. We do not promise admission outcomes or sell personal details.',
      },
      {
        title: 'Your choices',
        body: 'You may request correction or deletion of information you submitted by contacting our advisory desk.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    description: 'The terms governing use of the My MBBS Guide website.',
    sections: [
      {
        title: 'Informational use',
        body: 'The website provides general education and admissions information. It is not an official counselling portal or a guarantee of admission.',
      },
      {
        title: 'User responsibilities',
        body: 'Users should independently verify eligibility, deadlines, fees and seat-allotment instructions with the responsible institution or counselling authority.',
      },
      {
        title: 'External services',
        body: 'Links to official or third-party websites are provided for reference. Their availability and terms are managed by their respective owners.',
      },
    ],
  },
  disclaimer: {
    title: 'Regulatory Disclaimer',
    description: 'Important limitations regarding fees, admissions and regulatory information.',
    sections: [
      {
        title: 'No guarantee',
        body: 'No rank prediction, college shortlisting, fee estimate or guidance communication constitutes a guarantee of admission or an official allotment.',
      },
      {
        title: 'Data status',
        body: 'Fees and regulatory details may be illustrative, estimated or unconfirmed until matched with a current official document.',
      },
      {
        title: 'Official verification',
        body: 'Always verify current notices, counselling schedules, recognition, course duration and fees through the relevant national, state or institutional authority.',
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(policies).map((policy) => ({ policy }));
}

export default async function PolicyPage({ params }: { params: Promise<{ policy: string }> }) {
  const { policy: policySlug } = await params;
  const policy = policies[policySlug];
  if (!policy) notFound();

  return (
    <section className="min-h-[70vh] bg-tint-subtle/50 py-16">
      <div className="container mx-auto max-w-4xl">
        <article className="rounded-[32px] border border-hairline bg-white p-8 shadow-soft-lg sm:p-12">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">My MBBS Guide</span>
          <h1 className="serif-display mt-3 text-page-title text-navy">{policy.title}</h1>
          <p className="mt-4 max-w-2xl text-navy-muted">{policy.description}</p>
          <div className="mt-10 space-y-7">
            {policy.sections.map((section) => (
              <section key={section.title} className="border-t border-hairline pt-6">
                <h2 className="serif-display text-card-title text-navy">{section.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-muted">{section.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
