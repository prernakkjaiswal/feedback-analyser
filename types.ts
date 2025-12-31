export enum SentimentType {
  POSITIVE = 'Positive',
  NEGATIVE = 'Negative',
  NEUTRAL = 'Neutral'
}

export interface AnalysisResult {
  sentiment: SentimentType;
  painPoint: string;
  positiveQuote: string;
}

export interface ApiError {
  message: string;
}