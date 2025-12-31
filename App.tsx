import React, { useState } from 'react';
import { analyzeFeedback } from './services/gemini';
import { AnalysisResult } from './types';
import SentimentCard from './components/SentimentCard';

const App: React.FC = () => {
  const [feedback, setFeedback] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!feedback.trim()) {
      setError("Please enter some feedback to analyze.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeFeedback(feedback);
      setResult(data);
    } catch (err) {
      setError("An error occurred while analyzing the feedback. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFeedback('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4 sm:px-6 lg:px-8 font-sans text-gray-100">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            Sentiment Analyzer
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Unlock insights from customer feedback instantly using advanced AI.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 border border-gray-700">
          <div className="mb-4">
            <label htmlFor="feedback" className="block text-sm font-medium text-gray-300 mb-2">
              Paste Customer Feedback
            </label>
            <div className="relative">
              <textarea
                id="feedback"
                className="w-full h-40 p-4 rounded-xl border-2 border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none text-white placeholder-gray-500 text-lg shadow-inner bg-gray-900 focus:bg-gray-900"
                placeholder="e.g., 'The product works great, but the shipping was delayed by three weeks and customer support was unhelpful...'"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                disabled={loading}
              />
              {feedback && (
                <button 
                  onClick={handleClear}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 transition-colors"
                  aria-label="Clear text"
                  disabled={loading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={loading || !feedback.trim()}
              className={`
                group relative inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white transition-all duration-200 ease-in-out bg-indigo-600 rounded-full 
                hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md hover:shadow-lg
                ${(loading || !feedback.trim()) ? 'opacity-50 cursor-not-allowed' : 'transform hover:-translate-y-0.5'}
              `}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze Feedback
                  <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/30 border-l-4 border-red-500 p-4 rounded-md shadow-sm animate-fade-in">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-200">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Result Section */}
        {result && (
          <div className="animate-fade-in-up">
            <SentimentCard result={result} />
          </div>
        )}
        
      </div>
      
      {/* Footer */}
      <footer className="mt-16 text-center text-gray-500 text-sm">
        <p>Powered by Google Gemini API</p>
      </footer>
    </div>
  );
};

export default App;