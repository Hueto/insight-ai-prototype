'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import type { AnalysisState } from '@/lib/types';

interface AnalysisContextType {
  analysisState: AnalysisState;
  setAnalysisState: React.Dispatch<React.SetStateAction<AnalysisState>>;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    startupData: null,
    dealNote: null,
    riskIndicators: null,
    benchmark: null,
    recommendation: null,
    claimValidation: null,
  });

  return (
    <AnalysisContext.Provider value={{ analysisState, setAnalysisState }}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const context = useContext(AnalysisContext);
  if (context === undefined) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
}
