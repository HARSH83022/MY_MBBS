import React from 'react';
import CompareView from '@/components/compare/CompareView';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Side-by-Side Medical College Comparison | My MBBS Guide',
  description:
    'Audit up to 4 medical colleges side-by-side. Compare annual tuition, full course fees, refundable deposits, and NMC gazette compliance. Unknown figures are never counted as zero.',
};

export default function ComparePage() {
  return <CompareView />;
}
