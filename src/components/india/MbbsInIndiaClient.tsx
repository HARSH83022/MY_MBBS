'use client';

import React, { useState } from 'react';
import IndiaHero from '@/components/india/IndiaHero';
import ExplorerView from '@/components/explorer/ExplorerView';
import { College } from '@/lib/types';

interface MbbsInIndiaClientProps {
  colleges: College[];
}

export default function MbbsInIndiaClient({ colleges }: MbbsInIndiaClientProps) {
  const [filteredState, setFilteredState] = useState<string>('all');

  const handleFilterState = (stateName: string) => {
    setFilteredState(stateName);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 3D Topographic India Map & State Regulatory Radar Hero */}
      <IndiaHero onFilterState={handleFilterState} />

      {/* College Directory Explorer filtered by selected state */}
      <ExplorerView
        id="india-colleges-explorer"
        kind="india"
        colleges={colleges}
        initialLocation={filteredState !== 'all' ? filteredState : undefined}
      />
    </div>
  );
}
