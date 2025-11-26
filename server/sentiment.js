const Sentiment = require('sentiment');
const sentiment = new Sentiment();

function analyzeSentiment(text) {
  const result = sentiment.analyze(text);
  
  // Normalize score to -1 to 1 range
  const normalizedScore = Math.max(-1, Math.min(1, result.comparative));
  
  return {
    score: normalizedScore,
    comparative: result.comparative,
    tokens: result.tokens,
    positive: result.positive,
    negative: result.negative,
    calculation: result.calculation
  };
}

function updateSentimentHistory(history, sentimentResult) {
  history.push({
    score: sentimentResult.score,
    timestamp: new Date(),
    comparative: sentimentResult.comparative
  });
  
  // Keep only last 10 entries for performance
  if (history.length > 10) {
    history.shift();
  }
}

function getSentimentState(score) {
  if (score >= 0.5) return 'positive';   // GREEN
  if (score >= 0.2) return 'neutral';    // YELLOW
  if (score >= -0.5) return 'concerned'; // ORANGE
  return 'negative';                     // RED
}

function getSentimentColor(score) {
  if (score >= 0.5) return '#10B981';    // GREEN
  if (score >= 0.2) return '#F59E0B';    // YELLOW
  if (score >= -0.5) return '#F97316';   // ORANGE
  return '#EF4444';                      // RED
}

module.exports = {
  analyzeSentiment,
  updateSentimentHistory,
  getSentimentState,
  getSentimentColor
};