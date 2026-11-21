'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { College } from '@/lib/types';
import indiaColleges from '@/data/colleges-india.json';
import abroadColleges from '@/data/colleges-abroad.json';

interface ShortlistContextType {
  shortlist: College[];
  addToShortlist: (college: College) => boolean;
  removeFromShortlist: (collegeId: string) => void;
  isInShortlist: (collegeId: string) => boolean;
  clearShortlist: () => void;
  maxLimit: number;
}

const ShortlistContext = createContext<ShortlistContextType | undefined>(undefined);

const MAX_LIMIT = 4;
const ALL_COLLEGES: College[] = [...(indiaColleges as College[]), ...(abroadColleges as College[])];

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [shortlist, setShortlist] = useState<College[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const stored = localStorage.getItem('mmg_shortlist_ids');
      if (stored) {
        const ids: string[] = JSON.parse(stored);
        const matched = ids
          .map((id) => ALL_COLLEGES.find((c) => c.id === id))
          .filter((c): c is College => Boolean(c));
        setShortlist(matched);
      } else {
        // Start clean with an empty shortlist so the homepage hero and 3D globe remain completely unobstructed
        setShortlist([]);
      }
    } catch {
      // Fallback
    }
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    try {
      const ids = shortlist.map((c) => c.id);
      localStorage.setItem('mmg_shortlist_ids', JSON.stringify(ids));
    } catch {
      // Fallback
    }
  }, [shortlist, isMounted]);

  const addToShortlist = (college: College): boolean => {
    if (shortlist.some((c) => c.id === college.id)) return true;
    if (shortlist.length >= MAX_LIMIT) return false;
    setShortlist((prev) => [...prev, college]);
    return true;
  };

  const removeFromShortlist = (collegeId: string) => {
    setShortlist((prev) => prev.filter((c) => c.id !== collegeId));
  };

  const isInShortlist = (collegeId: string) => {
    return shortlist.some((c) => c.id === collegeId);
  };

  const clearShortlist = () => {
    setShortlist([]);
  };

  return (
    <ShortlistContext.Provider
      value={{
        shortlist,
        addToShortlist,
        removeFromShortlist,
        isInShortlist,
        clearShortlist,
        maxLimit: MAX_LIMIT,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const context = useContext(ShortlistContext);
  if (!context) {
    throw new Error('useShortlist must be used within a ShortlistProvider');
  }
  return context;
}
