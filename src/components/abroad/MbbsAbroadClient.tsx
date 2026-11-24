'use client';

import React, { useState } from 'react';
import Hero from '@/components/home/Hero';
import ExplorerView from '@/components/explorer/ExplorerView';
import { College } from '@/lib/types';

interface MbbsAbroadClientProps {
  colleges: College[];
}

export default function MbbsAbroadClient({ colleges }: MbbsAbroadClientProps) {
  const [filteredCountry, setFilteredCountry] = useState<string>('all');

  return (
    <div className="space-y-0">
      {/* 3D Interactive Earth Globe & International Corridor Radar */}
      <Hero />

      {/* College Directory Explorer filtered by abroad universities */}
      <ExplorerView
        id="abroad-colleges-explorer"
        kind="abroad"
        colleges={colleges}
        initialLocation={filteredCountry !== 'all' ? filteredCountry : undefined}
      />
    </div>
  );
}
