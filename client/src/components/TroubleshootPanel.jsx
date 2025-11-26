import React from 'react';

const TroubleshootPanel = ({ steps, completedSteps, onCompleteStep, isCallActive }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'critical': return '🚨';
      case 'high': return '⚠️';
      case 'medium': return '📋';
      case 'low': return '✅';
      default: return '📝';
    }
  };

  const sortedSteps = steps.sort((a, b) => {
    // Completed steps go to bottom
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    
    // Sort by priority score (highest first)
    return (b.priorityScore || 0) - (a.priorityScore || 0);
  });

  return (
    <div className="bg-white rounded-xl shadow-lg h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Troubleshooting Steps
          </h2>
          <div className="text-sm text-gray-600">
            {completedSteps.length} / {steps.length} completed
          </div>
        </div>
        {steps.length > 0 && (
          <div className="mt-2 bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-pizza-orange h-full transition-all duration-300 ease-out"
              style={{ width: `${(completedSteps.length / steps.length) * 100}%` }}
            ></div>
          </div>
        )}
      </div>

      {/* Steps Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {steps.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <div className="text-4xl mb-4">🛠️</div>
            <p className="text-center">
              {isCallActive 
                ? 'Analyzing conversation for troubleshooting steps...' 
                : 'Troubleshooting steps will appear when call starts'
              }
            </p>
          </div>
        ) : (
          sortedSteps.map((step) => (
            <div 
              key={step.id}
              className={`relative bg-white border rounded-lg p-4 transition-all duration-300 ${
                step.completed 
                  ? 'bg-gray-50 border-gray-200 opacity-75' 
                  : 'border-gray-300 hover:shadow-md hover:border-gray-400'
              }`}
            >
              {/* Priority Badge */}
              <div className="absolute top-3 right-3">
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(step.priority)}`}>
                  <span className="mr-1">{getPriorityIcon(step.priority)}</span>
                  {step.priority}
                </div>
              </div>

              {/* Step Content */}
              <div className="pr-20">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      checked={step.completed || false}
                      onChange={() => !step.completed && onCompleteStep(step.id)}
                      disabled={!isCallActive || step.completed}
                      className="w-5 h-5 text-pizza-orange focus:ring-pizza-orange border-gray-300 rounded
                               disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-semibold ${
                      step.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {step.title}
                    </h3>
                    
                    <p className={`mt-1 text-sm ${
                      step.completed ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {step.description}
                    </p>
                    
                    <div className="mt-2 flex items-center space-x-4 text-xs">
                      <div className="flex items-center space-x-1 text-gray-500">
                        <span>⏱️</span>
                        <span>{step.estimatedTime}</span>
                      </div>
                      
                      {step.matchedKeywords && step.matchedKeywords.length > 0 && (
                        <div className="flex items-center space-x-1">
                          <span className="text-blue-600">🎯</span>
                          <span className="text-blue-600 font-medium">
                            Matched: {step.matchedKeywords.join(', ')}
                          </span>
                        </div>
                      )}
                      
                      {step.priorityScore > 0 && (
                        <div className="flex items-center space-x-1 text-orange-600">
                          <span>📈</span>
                          <span>Score: {step.priorityScore}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Completed Indicator */}
              {step.completed && (
                <div className="absolute inset-0 bg-green-50 rounded-lg flex items-center justify-center opacity-20">
                  <div className="text-4xl text-green-600">✓</div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {steps.length > 0 && (
        <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 rounded-b-xl flex-shrink-0">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              Next: {steps.find(s => !s.completed)?.title || 'All steps completed!'}
            </span>
            {completedSteps.length === steps.length && steps.length > 0 && (
              <div className="flex items-center space-x-2 text-green-600">
                <span>🎉</span>
                <span className="font-medium">All done!</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TroubleshootPanel;