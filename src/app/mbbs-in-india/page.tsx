import React from 'react';
import MbbsInIndiaClient from '@/components/india/MbbsInIndiaClient';
import indiaColleges from '@/data/colleges-india.json';
import { College } from '@/lib/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MBBS in India | State Quotas, AIQ Fees & Bond Audit - My MBBS Guide',
  description:
    'Interactive 3D state-by-state radar and audited Indian government, private, and deemed medical colleges. Transparent fee structures, seat intake, and state service bond clauses.',
};

export default function MbbsInIndiaPage() {
  return <MbbsInIndiaClient colleges={indiaColleges as College[]} />;
}
