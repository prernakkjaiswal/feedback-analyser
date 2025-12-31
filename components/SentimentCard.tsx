import React from 'react';
import { AnalysisResult, SentimentType } from '../types';

interface SentimentCardProps {
  result: AnalysisResult;
}

const SentimentCard: React.FC<SentimentCardProps> = ({ result }) => {
  const { sentiment, painPoint, positiveQuote } = result;

  let borderColor = 'border-gray-700';
  let bgColor = 'bg-gray-800';
  let icon = '😐';
  let titleColor = 'text-gray-200';
  let badgeColor = 'bg-gray-700 text-gray-300';

  switch (sentiment) {
    case SentimentType.POSITIVE:
      borderColor = 'border-green-500/30';
      bgColor = 'bg-green-900/20';
      icon = '😃';
      titleColor = 'text-green-400';
      badgeColor = 'bg-green-900/50 text-green-300 border border-green-700/50';
      break;
    case SentimentType.NEGATIVE:
      borderColor = 'border-red-500/30';
      bgColor = 'bg-red-900/20';
      icon = '😠';
      titleColor = 'text-red-400';
      badgeColor = 'bg-red-900/50 text-red-300 border border-red-700/50';
      break;
    case SentimentType.NEUTRAL:
      borderColor = 'border-blue-500/30';
      bgColor = 'bg-blue-900/20';
      icon = '😐';
      titleColor = 'text-blue-400';
      badgeColor = 'bg-blue-900/50 text-blue-300 border border-blue-700/50';
      break;
  }

  return (
    <div className={`w-full rounded-xl border ${borderColor} ${bgColor} p-6 shadow-lg transition-all duration-500 ease-in-out`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-2xl font-bold flex items-center gap-3 ${titleColor}`}>
          <span className="text-3xl">{icon}</span>
          {sentiment} Sentiment
        </h2>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wide ${badgeColor}`}>
          Confidence: High
        </span>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-900/50 p-4 rounded-lg border border-white/5">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Key Pain Point
          </h3>
          <p className="text-gray-200 font-medium leading-relaxed">
            {painPoint}
          </p>
        </div>

        <div className="bg-gray-900/50 p-4 rounded-lg border border-white/5">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            Top Positive Highlight
          </h3>
          <p className="text-gray-200 italic relative pl-4 border-l-4 border-indigo-500">
            "{positiveQuote}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default SentimentCard;