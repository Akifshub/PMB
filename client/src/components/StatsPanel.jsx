import React, { useState, useEffect } from 'react';

const StatsPanel = ({ 
  sentiment, 
  sentimentState, 
  completedSteps, 
  totalSteps, 
  callStartTime, 
  isCallActive, 
  callSummary 
}) => {
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let interval = null;
    if (isCallActive && callStartTime) {
      interval = setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now - callStartTime) / 1000);
        setCallDuration(diff);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCallActive, callStartTime]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentColor = (state) => {
    switch (state) {
      case 'positive': return 'text-green-600';
      case 'neutral': return 'text-yellow-600';
      case 'concerned': return 'text-orange-600';
      case 'negative': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSentimentBg = (state) => {
    switch (state) {
      case 'positive': return 'bg-green-50 border-green-200';
      case 'neutral': return 'bg-yellow-50 border-yellow-200';
      case 'concerned': return 'bg-orange-50 border-orange-200';
      case 'negative': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getCompletionRate = () => {
    if (totalSteps === 0) return 0;
    return Math.round((completedSteps.length / totalSteps) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Current Stats Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Call Statistics</h2>
        
        <div className="space-y-4">
          {/* Sentiment Meter */}
          <div className={`p-4 rounded-lg border ${getSentimentBg(sentimentState)}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Current Sentiment</span>
              <span className={`text-sm font-bold ${getSentimentColor(sentimentState)}`}>
                {sentimentState.toUpperCase()}
              </span>
            </div>
            <div className="bg-white rounded-full h-3 overflow-hidden shadow-inner">
              <div 
                className={`h-full transition-all duration-500 ${
                  sentimentState === 'positive' ? 'bg-green-500' :
                  sentimentState === 'neutral' ? 'bg-yellow-500' :
                  sentimentState === 'concerned' ? 'bg-orange-500' :
                  'bg-red-500'
                }`}
                style={{ width: `${Math.max(0, (sentiment.rolling + 1) * 50)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>Negative</span>
              <span>Neutral</span>
              <span>Positive</span>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">
                {(sentiment.rolling * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-blue-600 font-medium">Rolling Avg</div>
            </div>
            
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-600">
                {formatDuration(callDuration)}
              </div>
              <div className="text-xs text-purple-600 font-medium">Duration</div>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-bold text-gray-900">
                {completedSteps.length} / {totalSteps}
              </span>
            </div>
            <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-pizza-orange h-full transition-all duration-300"
                style={{ width: `${getCompletionRate()}%` }}
              ></div>
            </div>
            <div className="text-xs text-gray-600 mt-1">
              {getCompletionRate()}% Complete
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      {isCallActive && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <button
            onClick={() => {/* This could mark issue as resolved */}}
            disabled={getCompletionRate() < 50}
            className="w-full px-4 py-3 bg-green-500 text-white font-semibold rounded-lg
                     hover:bg-green-600 transition-colors disabled:bg-gray-300 
                     disabled:cursor-not-allowed shadow-md"
          >
            {getCompletionRate() < 50 ? (
              '🔧 Keep Troubleshooting'
            ) : (
              '✅ Mark Issue Resolved'
            )}
          </button>
        </div>
      )}

      {/* Call Summary */}
      {callSummary && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Call Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Duration</span>
              <span className="text-sm font-medium">{formatDuration(callSummary.duration)}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Overall Sentiment</span>
              <span className={`text-sm font-medium ${getSentimentColor(
                callSummary.overallSentiment >= 0.5 ? 'positive' :
                callSummary.overallSentiment >= 0.2 ? 'neutral' :
                callSummary.overallSentiment >= -0.5 ? 'concerned' : 'negative'
              )}`}>
                {(callSummary.overallSentiment * 100).toFixed(0)}%
              </span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Issue Resolved</span>
              <span className={`text-sm font-medium ${
                callSummary.issueResolved ? 'text-green-600' : 'text-red-600'
              }`}>
                {callSummary.issueResolved ? '✅ Yes' : '❌ No'}
              </span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Steps Completed</span>
              <span className="text-sm font-medium">
                {callSummary.stepsCompleted} / {callSummary.totalSteps}
              </span>
            </div>

            {/* Follow-up Actions */}
            {callSummary.recommendedFollowUp && callSummary.recommendedFollowUp.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Recommended Follow-up:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {callSummary.recommendedFollowUp.map((action, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2">•</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Real-time Indicators */}
      {isCallActive && (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="animate-pulse">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <div>
              <div className="font-semibold">Live Monitoring</div>
              <div className="text-sm opacity-90">
                AI analyzing conversation in real-time
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsPanel;