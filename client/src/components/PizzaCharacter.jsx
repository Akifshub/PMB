import React, { useState, useEffect } from 'react';

const PizzaCharacter = ({ sentimentState, sentimentScore, isActive }) => {
  const [isJumping, setIsJumping] = useState(false);
  const [lastSentiment, setLastSentiment] = useState('neutral');
  const [eyeBlinkState, setEyeBlinkState] = useState(false);

  // Trigger jump animation when sentiment improves significantly
  useEffect(() => {
    if (sentimentState === 'positive' && lastSentiment !== 'positive') {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 600);
    }
    setLastSentiment(sentimentState);
  }, [sentimentState]);

  // Eye blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlinkState(true);
      setTimeout(() => setEyeBlinkState(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  const getCharacterColor = () => {
    switch (sentimentState) {
      case 'positive': return '#10B981';   // Green
      case 'neutral': return '#F59E0B';    // Yellow
      case 'concerned': return '#F97316';  // Orange
      case 'negative': return '#EF4444';   // Red
      default: return '#F59E0B';
    }
  };

  const getGlowClass = () => {
    switch (sentimentState) {
      case 'positive': return 'sentiment-glow-positive';
      case 'neutral': return 'sentiment-glow-neutral';
      case 'concerned': return 'sentiment-glow-concerned';
      case 'negative': return 'sentiment-glow-negative';
      default: return 'sentiment-glow-neutral';
    }
  };

  const getAnimationClass = () => {
    if (isJumping) return 'animate-jump';
    if (sentimentState === 'negative') return 'animate-shake';
    if (isActive) return 'animate-bounce-gentle';
    return 'animate-pulse-soft';
  };

  const pizzaColor = getCharacterColor();

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Character Name */}
      <div className="text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-1">Slice</h3>
        <p className="text-sm text-gray-600">
          Your AI Assistant • {sentimentState.charAt(0).toUpperCase() + sentimentState.slice(1)}
        </p>
      </div>

      {/* Pizza Character SVG */}
      <div className={`relative ${getAnimationClass()} ${getGlowClass()}`}>
        <svg 
          width="200" 
          height="200" 
          viewBox="0 0 200 200" 
          className="pizza-shadow"
        >
          {/* Pizza Slice Body */}
          <path
            d="M100 20 L30 160 L170 160 Z"
            fill={pizzaColor}
            stroke="#8B4513"
            strokeWidth="3"
          />
          
          {/* Pizza Crust */}
          <path
            d="M30 160 L170 160 L165 170 L35 170 Z"
            fill="#D2691E"
            stroke="#8B4513"
            strokeWidth="2"
          />
          
          {/* Cheese/Toppings (Pepperoni dots) */}
          <circle cx="80" cy="100" r="8" fill="#DC143C" />
          <circle cx="120" cy="80" r="6" fill="#DC143C" />
          <circle cx="90" cy="130" r="7" fill="#DC143C" />
          <circle cx="110" cy="120" r="5" fill="#DC143C" />
          
          {/* Cheese highlights */}
          <ellipse cx="70" cy="90" rx="12" ry="8" fill="#FFF8DC" opacity="0.8" />
          <ellipse cx="130" cy="110" rx="10" ry="6" fill="#FFF8DC" opacity="0.8" />
          
          {/* Arms */}
          <g transform="translate(100,100)">
            {/* Left arm */}
            <line 
              x1="-45" y1="10" 
              x2="-65" y2="30" 
              stroke={pizzaColor} 
              strokeWidth="8" 
              strokeLinecap="round"
              className={sentimentState === 'negative' ? 'animate-wiggle' : ''}
            />
            <circle cx="-65" cy="30" r="6" fill={pizzaColor} /> {/* Hand */}
            
            {/* Right arm */}
            <line 
              x1="45" y1="10" 
              x2="65" y2="30" 
              stroke={pizzaColor} 
              strokeWidth="8" 
              strokeLinecap="round"
              className={sentimentState === 'negative' ? 'animate-wiggle' : ''}
            />
            <circle cx="65" cy="30" r="6" fill={pizzaColor} /> {/* Hand */}
          </g>
          
          {/* Legs */}
          <g transform="translate(100,160)">
            {/* Left leg */}
            <line 
              x1="-15" y1="0" 
              x2="-15" y2="25" 
              stroke={pizzaColor} 
              strokeWidth="8" 
              strokeLinecap="round"
            />
            <ellipse cx="-15" cy="30" rx="8" ry="4" fill="#654321" /> {/* Shoe */}
            
            {/* Right leg */}
            <line 
              x1="15" y1="0" 
              x2="15" y2="25" 
              stroke={pizzaColor} 
              strokeWidth="8" 
              strokeLinecap="round"
            />
            <ellipse cx="15" cy="30" rx="8" ry="4" fill="#654321" /> {/* Shoe */}
          </g>
          
          {/* Face */}
          <g transform="translate(100,80)">
            {/* Eyes */}
            <g className={eyeBlinkState ? 'animate-blink' : ''}>
              <circle cx="-15" cy="0" r="8" fill="white" />
              <circle cx="15" cy="0" r="8" fill="white" />
              
              {/* Eye pupils */}
              <circle cx="-15" cy="0" r="4" fill="black" />
              <circle cx="15" cy="0" r="4" fill="black" />
              
              {/* Eye highlights */}
              <circle cx="-13" cy="-2" r="2" fill="white" />
              <circle cx="17" cy="-2" r="2" fill="white" />
            </g>
            
            {/* Mouth based on sentiment */}
            {sentimentState === 'positive' && (
              <path d="M -15 15 Q 0 25 15 15" stroke="black" strokeWidth="3" fill="none" strokeLinecap="round" />
            )}
            {sentimentState === 'neutral' && (
              <line x1="-10" y1="20" x2="10" y2="20" stroke="black" strokeWidth="3" strokeLinecap="round" />
            )}
            {sentimentState === 'concerned' && (
              <path d="M -15 25 Q 0 15 15 25" stroke="black" strokeWidth="3" fill="none" strokeLinecap="round" />
            )}
            {sentimentState === 'negative' && (
              <path d="M -15 30 Q 0 20 15 30" stroke="black" strokeWidth="3" fill="none" strokeLinecap="round" />
            )}
            
            {/* Eyebrows for concerned/negative states */}
            {(sentimentState === 'concerned' || sentimentState === 'negative') && (
              <g>
                <path d="M -25 -10 L -5 -15" stroke="black" strokeWidth="2" strokeLinecap="round" />
                <path d="M 5 -15 L 25 -10" stroke="black" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}
          </g>
          
          {/* Nerdy glasses */}
          <g transform="translate(100,80)" opacity="0.9">
            <circle cx="-15" cy="0" r="12" fill="none" stroke="black" strokeWidth="2" />
            <circle cx="15" cy="0" r="12" fill="none" stroke="black" strokeWidth="2" />
            <line x1="-3" y1="0" x2="3" y2="0" stroke="black" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* Status and Sentiment Display */}
      <div className="text-center space-y-2">
        <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          sentimentState === 'positive' ? 'bg-green-100 text-green-800' :
          sentimentState === 'neutral' ? 'bg-yellow-100 text-yellow-800' :
          sentimentState === 'concerned' ? 'bg-orange-100 text-orange-800' :
          'bg-red-100 text-red-800'
        }`}>
          <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: pizzaColor }}></div>
          Sentiment: {(sentimentScore * 100).toFixed(0)}%
        </div>
        
        {isActive && (
          <div className="flex items-center justify-center space-x-2 text-xs text-gray-600">
            <div className="animate-pulse">●</div>
            <span>Actively monitoring call...</span>
          </div>
        )}
      </div>

      {/* Thought Bubble */}
      {isActive && (
        <div className="relative">
          <div className="bg-white rounded-lg shadow-lg p-3 max-w-xs text-center text-sm text-gray-700 border">
            {sentimentState === 'positive' && "Great! The customer seems happy! 😊"}
            {sentimentState === 'neutral' && "Working on the issue... 🤔"}
            {sentimentState === 'concerned' && "Customer is getting frustrated... 😟"}
            {sentimentState === 'negative' && "This needs immediate attention! 🚨"}
          </div>
          {/* Speech bubble pointer */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -translate-y-1 w-4 h-4 bg-white border-r border-b shadow-lg rotate-45"></div>
        </div>
      )}
    </div>
  );
};

export default PizzaCharacter;