'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ScoreCard from '@/components/ScoreCard';
import StrengthWeakness from '@/components/StrengthWeakness';
import RewriteSuggestions from '@/components/RewriteSuggestions';
import ReviewSummary from '@/components/ReviewSummary';

export default function ResultsPage() {
  const [result] = useState(() => {
    if (typeof window !== 'undefined') {
      const data = sessionStorage.getItem('cvReviewResult');
      return data ? JSON.parse(data) : null;
    }
    return null;
  });
  const router = useRouter();

  if (!result) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Tidak ada data hasil review.</h1>
        <button
          onClick={() => router.push('/')}
          className="border-4 border-black bg-yellow-300 px-6 py-3 font-bold uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          Kembali ke Beranda
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-4">
        <h1 className="text-3xl font-black uppercase bg-yellow-300 px-4 py-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Hasil Review CV
        </h1>
        <button
          onClick={() => router.push('/')}
          className="border-2 border-black bg-white hover:bg-gray-100 font-bold px-4 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          Upload CV Lain
        </button>
      </div>

      <ScoreCard overallScore={result.overall_score} atsScore={result.ats_score} />
      <ReviewSummary summary={result.summary} />
      <StrengthWeakness strengths={result.strengths} weaknesses={result.weaknesses} />
      <RewriteSuggestions suggestions={result.rewrite_suggestions} />
    </main>
  );
}
