import React from 'react';
import ExplorerView from '@/components/explorer/ExplorerView';
import indiaColleges from '@/data/colleges-india.json';
import { College } from '@/lib/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MBBS in India | State Quotas, AIQ Fees & Bond Audit - My MBBS Guide',
  description:
    'Search and compare audited Indian government, private, and deemed medical colleges. Transparent fee structures, seat intake, and state service bond clauses.',
};

export default function MbbsInIndiaPage() {
  return <ExplorerView kind="india" colleges={indiaColleges as College[]} />;
}
