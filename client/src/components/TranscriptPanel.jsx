import React, { useEffect, useRef } from 'react';

const TranscriptPanel = ({ transcript, isCallActive, sentimentState }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to bottom when new transcript lines are added
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const getSentimentColor = (score) => {
    if (score >= 0.5) return 'text-green-600';
    if (score >= 0.2) return 'text-yellow-600';
    if (score >= -0.5) return 'text-orange-600';
    return 'text-red-600';
  };

  const getSentimentIcon = (score) => {
    if (score >= 0.5) return '😊';
    if (score >= 0.2) return '😐';
    if (score >= -0.5) return '😟';
    return '😠';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Live Transcript
          </h2>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
            isCallActive 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-600'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              isCallActive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
            }`}></div>
            <span>{isCallActive ? 'LIVE' : 'INACTIVE'}</span>
          </div>
        </div>
      </div>

      {/* Transcript Content */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-4 space-y-3"
      >
        {transcript.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <div className="text-4xl mb-4">🎤</div>
            <p className="text-center">
              {isCallActive 
                ? 'Listening for customer conversation...' 
                : 'Start a demo call to see transcript streaming'
              }
            </p>
          </div>
        ) : (
          transcript.map((entry, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-400 
                         transform transition-all duration-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 font-mono">
                    {formatTime(entry.timestamp)}
                  </span>
                  {entry.sentiment && (
                    <div className="flex items-center space-x-1">
                      <span className="text-sm">
                        {getSentimentIcon(entry.sentiment.score)}
                      </span>
                      <span className={`text-xs font-medium ${getSentimentColor(entry.sentiment.score)}`}>
                        {(entry.sentiment.score * 100).toFixed(0)}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <p className="text-gray-800 leading-relaxed">
                "{entry.line}"
              </p>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 rounded-b-xl flex-shrink-0">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Lines: {transcript.length}</span>
          {isCallActive && (
            <div className="flex items-center space-x-2 text-green-600">
              <div className="animate-pulse">●</div>
              <span>Streaming...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TranscriptPanel;