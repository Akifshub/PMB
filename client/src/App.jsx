import React, { useState, useEffect, useRef } from 'react';
import { Phone, Clock, X, CheckCircle, Activity, Wifi, Check, CheckSquare, MessageSquare } from 'lucide-react';
import socketAPI from './api/socket';

const App = () => {
  const [callState, setCallState] = useState('idle');
  const [sentiment, setSentiment] = useState(50);
  const [callTime, setCallTime] = useState(0);
  const [transcript, setTranscript] = useState([]);
  const [actions, setActions] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [callSummary, setCallSummary] = useState(null);
  const [visibleStepCount, setVisibleStepCount] = useState(0);
  const [currentTypingText, setCurrentTypingText] = useState('');
  const [currentTypingIndex, setCurrentTypingIndex] = useState(0);
  const [currentTypingSpeaker, setCurrentTypingSpeaker] = useState('');
  const transcriptRef = useRef(null);

  // Clean Modern Pizza Character Component
  const PizzaSliceCharacter = ({ sentiment }) => {
    const [isBlinking, setIsBlinking] = useState(false);
    const [bounce, setBounce] = useState(false);

    // Simple blink animation
    useEffect(() => {
      const blinkInterval = setInterval(() => {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }, 4000 + Math.random() * 2000);
      return () => clearInterval(blinkInterval);
    }, []);

    // Bounce on high sentiment
    useEffect(() => {
      if (sentiment > 80) {
        setBounce(true);
        setTimeout(() => setBounce(false), 600);
      }
    }, [sentiment]);

    const getCharacterColor = () => {
      if (sentiment >= 80) return '#10B981'; // Green - happy
      if (sentiment >= 60) return '#3B82F6'; // Blue - good
      if (sentiment >= 40) return '#F59E0B'; // Yellow - neutral
      if (sentiment >= 20) return '#F97316'; // Orange - concern
      return '#EF4444'; // Red - worried
    };

    const getExpression = () => {
      if (sentiment >= 80) return {
        eyeStyle: { transform: 'scaleY(0.8) translateY(-1px)' },
        mouthPath: 'M 8 16 Q 12 19 16 16',
        eyebrowStyle: { transform: 'translateY(-1px)' }
      };
      if (sentiment >= 60) return {
        eyeStyle: { transform: 'scaleY(1)' },
        mouthPath: 'M 9 15 Q 12 17 15 15',
        eyebrowStyle: { transform: 'translateY(0)' }
      };
      if (sentiment >= 40) return {
        eyeStyle: { transform: 'scaleY(1)' },
        mouthPath: 'M 10 15 L 14 15',
        eyebrowStyle: { transform: 'translateY(0)' }
      };
      if (sentiment >= 20) return {
        eyeStyle: { transform: 'scaleY(0.9)' },
        mouthPath: 'M 9 16 Q 12 18 15 16',
        eyebrowStyle: { transform: 'translateY(1px)' }
      };
      return {
        eyeStyle: { transform: 'scaleY(0.7) translateY(1px)' },
        mouthPath: 'M 8 17 Q 12 19 16 17',
        eyebrowStyle: { transform: 'translateY(2px) rotate(-5deg)' }
      };
    };

    const expression = getExpression();
    const characterColor = getCharacterColor();

    return (
      <div className="relative w-32 h-32 mx-auto">
        {/* Glow Effect */}
        <div 
          className={`absolute inset-0 rounded-full opacity-20 blur-lg transition-all duration-500 ${bounce ? 'animate-pulse' : ''}`}
          style={{ backgroundColor: characterColor }}
        />
        
        {/* Main Character */}
        <div className={`w-full h-full transition-all duration-300 ${bounce ? 'animate-bounce' : ''} ${
          callState === 'active' ? 'scale-105' : 'hover:scale-110'
        }`}>
          
          {/* Pizza Slice SVG */}
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-lg">
            <defs>
              <linearGradient id="pizzaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="50%" stopColor="#FCD34D" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <linearGradient id="crustGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#92400E" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            
            {/* Pizza Slice Shape */}
            <path
              d="M 12 2 L 3 20 L 21 20 Z"
              fill="url(#pizzaGrad)"
              stroke="url(#crustGrad)"
              strokeWidth="1"
            />
            
            {/* Crust Bottom */}
            <path
              d="M 3 20 Q 6 21.5 9 20 Q 12 21.5 15 20 Q 18 21.5 21 20"
              fill="url(#crustGrad)"
            />
            
            {/* Simple Cheese Spots */}
            <circle cx="9" cy="12" r="1.5" fill="#FEF3C7" opacity="0.7" />
            <circle cx="15" cy="14" r="1.8" fill="#FEF3C7" opacity="0.7" />
            <circle cx="12" cy="8" r="1" fill="#FEF3C7" opacity="0.7" />
            
            {/* Pepperoni */}
            <circle cx="10" cy="15" r="1.2" fill="#DC2626" />
            <circle cx="14" cy="11" r="1" fill="#DC2626" />
            <circle cx="8" cy="9" r="0.8" fill="#DC2626" />
            
            {/* Eyes */}
            <g className="transition-all duration-200">
              <ellipse 
                cx="9.5" 
                cy="10" 
                rx="1.2" 
                ry="1" 
                fill="white" 
                style={isBlinking ? { transform: 'scaleY(0.1)' } : expression.eyeStyle}
              />
              <ellipse 
                cx="14.5" 
                cy="10" 
                rx="1.2" 
                ry="1" 
                fill="white" 
                style={isBlinking ? { transform: 'scaleY(0.1)' } : expression.eyeStyle}
              />
              
              {/* Pupils */}
              {!isBlinking && (
                <>
                  <circle cx="9.5" cy="10" r="0.6" fill="#1F2937" />
                  <circle cx="14.5" cy="10" r="0.6" fill="#1F2937" />
                  
                  {/* Eye highlights */}
                  <circle cx="9.7" cy="9.7" r="0.2" fill="white" opacity="0.8" />
                  <circle cx="14.7" cy="9.7" r="0.2" fill="white" opacity="0.8" />
                </>
              )}
            </g>
            
            {/* Eyebrows */}
            <g className="transition-all duration-300">
              <path 
                d="M 8.5 8.5 Q 9.5 7.8 10.5 8.5" 
                stroke="#78350F" 
                strokeWidth="0.8" 
                fill="none" 
                strokeLinecap="round"
                style={expression.eyebrowStyle}
              />
              <path 
                d="M 13.5 8.5 Q 14.5 7.8 15.5 8.5" 
                stroke="#78350F" 
                strokeWidth="0.8" 
                fill="none" 
                strokeLinecap="round"
                style={expression.eyebrowStyle}
              />
            </g>
            
            {/* Mouth */}
            <path
              d={expression.mouthPath}
              stroke="#78350F"
              strokeWidth="1"
              fill={sentiment > 60 ? '#DC2626' : 'none'}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            
            {/* Simple Arms */}
            <g className="transition-all duration-500">
              <line x1="6" y1="14" x2="3" y2="17" stroke={characterColor} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="18" y1="14" x2="21" y2="17" stroke={characterColor} strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Hands */}
              <circle cx="3" cy="17" r="0.8" fill={characterColor} />
              <circle cx="21" cy="17" r="0.8" fill={characterColor} />
            </g>
            
            {/* Simple Legs */}
            <g>
              <line x1="9" y1="19" x2="8" y2="22" stroke={characterColor} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="15" y1="19" x2="16" y2="22" stroke={characterColor} strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Feet */}
              <ellipse cx="7.5" cy="22" rx="1" ry="0.5" fill={characterColor} />
              <ellipse cx="16.5" cy="22" rx="1" ry="0.5" fill={characterColor} />
            </g>
            
            {/* Sparkles for high sentiment */}
            {sentiment > 80 && (
              <g>
                <circle cx="6" cy="6" r="0.3" fill="#FDE047" className="animate-ping" />
                <circle cx="18" cy="6" r="0.3" fill="#FDE047" className="animate-ping" style={{animationDelay: '0.2s'}} />
                <circle cx="12" cy="4" r="0.2" fill="#FDE047" className="animate-ping" style={{animationDelay: '0.4s'}} />
              </g>
            )}
          </svg>
        </div>
        
        {/* Status Indicator */}
        <div className="absolute -bottom-1 -right-1">
          <div 
            className="w-4 h-4 rounded-full border-2 border-white shadow-sm transition-colors duration-300"
            style={{ backgroundColor: isConnected ? '#10B981' : '#9CA3AF' }}
            title={isConnected ? 'Connected' : 'Disconnected'}
          />
        </div>
        
        {/* Call State Indicator */}
        {callState === 'active' && (
          <div className="absolute -top-1 -right-1">
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const initialActions = [
    { id: 1, text: 'Check if Device is Connected to Slice Network', priority: 'high', completed: false, keywords: ['network', 'connected', 'slice', 'connection'] },
    { id: 2, text: 'Verify Paper Inside is Thermal Paper', priority: 'high', completed: false, keywords: ['paper', 'thermal', 'roll', 'paper inside'] },
    { id: 3, text: 'Reboot the Printer', priority: 'high', completed: false, keywords: ['reboot', 'restart', 'power cycle', 'turn off'] },
    { id: 4, text: 'Force Close Slice Register App', priority: 'high', completed: false, keywords: ['force close', 'closing', 'app', 'reopening'] },
    { id: 5, text: 'Verify Printer is Online in Slice Register App', priority: 'high', completed: false, keywords: ['online', 'slice register', 'showing', 'appearing'] }
  ];

  // Character reactions to user interactions
  const handlePizzaInteraction = (interactionType) => {
    console.log(`🍕 Pizza interaction: ${interactionType}`);
  };

  useEffect(() => {
    // Connect to socket
    console.log('🔌 Initializing socket connection...');
    const socket = socketAPI.connect();
    
    if (!socket) {
      console.error('❌ Failed to create socket');
      return;
    }

    console.log('Socket object created:', socket.connected ? 'Already connected' : 'Connecting...');
    
    socket.on('connect', () => {
      console.log('✅ Socket connected successfully');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('❌ Socket disconnected');
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('❌ Socket connection error:', error);
      setIsConnected(false);
    });

    socket.on('demo_update', (data) => {
      console.log('Demo update received:', data);
      
      if (data.transcript) {
        setTranscript(data.transcript);
      }
      
      if (data.sentiment !== undefined) {
        setSentiment(data.sentiment);
      }
      
      if (data.callState) {
        setCallState(data.callState);
      }
      
      if (data.callTime !== undefined) {
        setCallTime(data.callTime);
      }

      if (data.actions) {
        setActions(data.actions);
      } else if (data.transcript && data.transcript.length > 0) {
        // Initialize actions if we have transcript but no actions
        setActions(initialActions);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    let interval = null;
    if (callState === 'active') {
      interval = setInterval(() => {
        setCallTime(time => time + 1);
      }, 1000);
    } else if (callState !== 'active') {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [callState]);

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [transcript]);

  const startCall = () => {
    console.log('🎬 Starting demo call...');
    handlePizzaInteraction('button-press');
    setCallState('active');
    setCallTime(0);
    setTranscript([]);
    setActions(initialActions);
    setSentiment(50);
    
    // Mock demo transcript for local simulation - EPSON PRINTER ISSUE (LONGER VERSION)
    const mockScript = [
      { time: 0, speaker: 'agent', text: "Thank you for calling Slice Support, this is Sarah. What can I help you with today?", sentiment: 50, showSteps: 1 },
      { time: 4, speaker: 'customer', text: "Hi Sarah, my Epson TMm30 printer isn't printing receipts. It shows offline on the Slice Register app.", sentiment: 35, showSteps: 1 },
      { time: 10, speaker: 'agent', text: "I understand, that's frustrating. Let me walk you through some troubleshooting. First, can you confirm your iPad tablet is connected to the Slice network?", sentiment: 42, showSteps: 1 },
      { time: 17, speaker: 'customer', text: "Yes, my iPad is connected to the WiFi network. The printer is also on the same network and powered on.", sentiment: 50, showSteps: 2 },
      { time: 24, speaker: 'agent', text: "Great! Thanks for confirming that. Now let's check the paper. Is the paper you're using thermal paper?", sentiment: 55, showSteps: 2 },
      { time: 31, speaker: 'customer', text: "Yes, I've been using the same thermal paper rolls from the beginning.", sentiment: 60, showSteps: 3 },
      { time: 37, speaker: 'agent', text: "Perfect. Since the network and paper are both good, let's try rebooting the printer. That often fixes these offline issues. Can you power it off and back on?", sentiment: 65, showSteps: 3 },
      { time: 48, speaker: 'customer', text: "Okay, powering it down... giving it about 30 seconds... and turning it back on now. The light is coming back on.", sentiment: 70, showSteps: 4 },
      { time: 56, speaker: 'agent', text: "Great! Now let's also force close the Slice Register app on your iPad. This will refresh the connection to the printer.", sentiment: 72, showSteps: 4 },
      { time: 63, speaker: 'customer', text: "Okay, force closing the app now... and reopening it.", sentiment: 75, showSteps: 5 },
      { time: 70, speaker: 'customer', text: "Perfect! The printer is showing online in the app now! The status shows connected.", sentiment: 88, showSteps: 5 },
      { time: 77, speaker: 'agent', text: "Excellent! The reboot and app refresh worked perfectly. Now let me verify everything - try printing a test receipt to make sure everything is working properly.", sentiment: 82, showSteps: 5 },
      { time: 84, speaker: 'customer', text: "Printing now... yes! The receipt came out perfectly! Everything is working great now. Thank you so much, Sarah, you're a lifesaver!", sentiment: 95, showSteps: 5 }
    ];
    
    // Simulate the demo locally with proper state management
    let currentIndex = 0;
    
    const typeMessage = (text, speaker, callback) => {
      const words = text.split(' ');
      let wordIndex = 0;
      setCurrentTypingSpeaker(speaker);
      
      const typeNextWord = () => {
        if (wordIndex < words.length) {
          setCurrentTypingText(words.slice(0, wordIndex + 1).join(' '));
          wordIndex++;
          setTimeout(typeNextWord, 100); // Type each word every 100ms
        } else {
          callback();
        }
      };
      
      typeNextWord();
    };
    
    const simulateNextLine = () => {
      if (currentIndex < mockScript.length) {
        const line = mockScript[currentIndex];
        console.log(`📱 Demo [${currentIndex + 1}/${mockScript.length}] ${line.speaker}: ${line.text}`);
        
        // Type the message first
        typeMessage(line.text, line.speaker, () => {
          // After typing, add to transcript
          setTranscript(prev => [...prev, { speaker: line.speaker, text: line.text, sentiment: line.sentiment }]);
          setCurrentTypingText('');
          setCurrentTypingSpeaker('');
          setSentiment(line.sentiment);
          
          // Update visible steps count
          if (line.showSteps) {
            setVisibleStepCount(line.showSteps);
          }
          
          // Auto-complete steps based on keywords in conversation
          const lowerText = line.text.toLowerCase();
          setActions(prev => prev.map(action => {
            if (!action.completed && action.keywords) {
              const hasKeyword = action.keywords.some(keyword => lowerText.includes(keyword));
              if (hasKeyword) {
                console.log(`✅ Auto-completing: ${action.text}`);
                return { ...action, completed: true };
              }
            }
            return action;
          }));
          
          currentIndex++;
          const delay = 1500 + Math.random() * 500;
          setTimeout(simulateNextLine, delay);
        });
      } else {
        console.log('✅ Demo conversation complete!');
        setCallState('summary');
      }
    };
    
    // Start simulation after a brief delay
    console.log('⏱️ Starting demo in 1 second...');
    setTimeout(simulateNextLine, 1000);
    
    // Emit to server to start demo (if connected)
    const socket = socketAPI.getSocket();
    if (socket && socket.connected) {
      console.log('📡 Sending start_demo_call to server');
      socket.emit('start_demo_call');
    } else {
      console.log('⚠️ Socket not connected - running demo locally only');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentColor = (sentiment) => {
    if (sentiment >= 80) return { bg: 'bg-green-50', color: 'text-green-700' };
    if (sentiment >= 60) return { bg: 'bg-blue-50', color: 'text-blue-700' };
    if (sentiment >= 40) return { bg: 'bg-yellow-50', color: 'text-yellow-700' };
    if (sentiment >= 20) return { bg: 'bg-orange-50', color: 'text-orange-700' };
    return { bg: 'bg-red-50', color: 'text-red-700' };
  };

  const sentimentLabel = getSentimentColor(sentiment);

  if (callState === 'idle') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-8">
        <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center shadow-2xl">
          <div className="mb-8 pizza-interactive" 
               onClick={() => handlePizzaInteraction('character-tap')}
               onMouseEnter={() => handlePizzaInteraction('character-hover')}
               title="Hey there! I'm your AI support buddy 🍕">
            <PizzaSliceCharacter sentiment={75} />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Pick My Brain</h1>
          <p className="text-gray-600 mb-8 text-lg">AI Assistant for Support Calls</p>
          <div className={`rounded-xl p-4 mb-8 border ${
            isConnected 
              ? 'bg-emerald-50 border-emerald-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <p className={`text-sm font-medium ${
              isConnected ? 'text-emerald-700' : 'text-red-700'
            }`}>
              {isConnected ? '● Ready for incoming calls' : '● Connecting to server...'}
            </p>
          </div>
          <button
            onClick={() => {
              handlePizzaInteraction('button-press');
              startCall();
            }}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed btn-pizza-enhanced group"
            onMouseEnter={() => handlePizzaInteraction('hover-start')}
            onMouseLeave={() => handlePizzaInteraction('hover-end')}
          >
            <Phone className="w-5 h-5" />
            Start Demo Call
            <div className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              🍕
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (callState === 'summary') {
    const avgSentiment = transcript.length > 0 ? Math.round(transcript.reduce((acc, t) => acc + t.sentiment, 0) / transcript.length) : 50;
    const completedActions = actions.filter(a => a.completed).length;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">Call Summary</h2>
              <p className="text-blue-100 mt-1">Duration: {formatTime(callTime)} • Final Sentiment: {sentiment}%</p>
            </div>
            <button
              onClick={() => {
                handlePizzaInteraction('reset');
                setCallState('idle');
              }}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition btn-pizza-enhanced group"
              onMouseEnter={() => handlePizzaInteraction('hover-close')}
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="p-8 space-y-6">
            {/* Statistics Row */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                <div className="text-blue-600 text-sm font-medium mb-1">Call Duration</div>
                <div className="text-2xl font-bold text-gray-800">{formatTime(callTime)}</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
                <div className="text-purple-600 text-sm font-medium mb-1">Messages</div>
                <div className="text-2xl font-bold text-gray-800">{transcript.length}</div>
              </div>
              <div className={`bg-gradient-to-br ${sentimentLabel.bg} rounded-xl p-4 border-2`}>
                <div className={`${sentimentLabel.color} text-sm font-medium mb-1`}>Avg Sentiment</div>
                <div className="text-2xl font-bold text-gray-800">{avgSentiment}%</div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
                <div className="text-green-600 text-sm font-medium mb-1">Steps Completed</div>
                <div className="text-2xl font-bold text-gray-800">{completedActions}/{actions.length}</div>
              </div>
            </div>

            {/* Issue & Resolution */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                <div className="text-orange-600 text-sm font-medium mb-1">🔧 Issue</div>
                <div className="text-gray-800 font-semibold">Epson TMm30 Printer Offline</div>
                <div className="text-xs text-gray-600 mt-1">Not appearing in Slice Register App</div>
              </div>
              <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                <div className="text-green-600 text-sm font-medium mb-1">✓ Resolution</div>
                <div className="text-gray-800 font-semibold">Printer Rebooted & Online</div>
                <div className="text-xs text-gray-600 mt-1">Network verified • Thermal paper confirmed</div>
              </div>
            </div>

            {/* Troubleshooting Journey */}
            <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 Troubleshooting Journey</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Network Connection Verified</span>
                  <span className="text-xs bg-blue-200 text-blue-800 px-3 py-1 rounded-full font-medium">50% sentiment</span>
                </div>
                <div className="w-full h-1 bg-gradient-to-r from-orange-300 via-yellow-300 to-blue-300 rounded-full"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Thermal Paper Confirmed</span>
                  <span className="text-xs bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full font-medium">60% sentiment</span>
                </div>
                <div className="w-full h-1 bg-gradient-to-r from-yellow-300 via-lime-300 to-green-300 rounded-full"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Printer Rebooted</span>
                  <span className="text-xs bg-lime-200 text-lime-800 px-3 py-1 rounded-full font-medium">85% sentiment</span>
                </div>
                <div className="w-full h-1 bg-gradient-to-r from-green-300 to-emerald-400 rounded-full"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">✅ Printer Online & Test Print Successful</span>
                  <span className="text-xs bg-green-200 text-green-800 px-3 py-1 rounded-full font-medium">95% sentiment</span>
                </div>
              </div>
            </div>

            {/* Transcript Summary */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Call Transcript</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {transcript.map((msg, index) => (
                  <div key={index} className={`p-3 rounded-lg ${
                    msg.speaker === 'agent' 
                      ? 'bg-blue-100 border-l-4 border-blue-500' 
                      : 'bg-gray-100 border-l-4 border-gray-400'
                  }`}>
                    <div className="text-xs text-gray-600 mb-1">
                      {msg.speaker === 'agent' ? '👨‍💼 Slice Support' : '👤 Customer'} • Sentiment: {msg.sentiment}%
                    </div>
                    <div className="text-gray-800 text-sm">{msg.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 flex items-center justify-between border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 pizza-interactive cursor-pointer" 
                 onClick={() => handlePizzaInteraction('active-character-tap')}
                 onMouseEnter={() => handlePizzaInteraction('active-character-hover')}
                 title={`I'm ${sentiment > 70 ? 'feeling great' : sentiment > 40 ? 'working hard' : 'concerned'} about this call! 🍕`}>
              <PizzaSliceCharacter sentiment={sentiment} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Pick My Brain</h1>
              <p className="text-gray-600 text-sm">AI Support Assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`${sentimentLabel.bg} px-4 py-2 rounded-lg border-2 ${sentimentLabel.color.replace('text', 'border')}`}>
              <div className="text-xs text-gray-600 mb-0.5">Sentiment</div>
              <div className={`text-lg font-bold ${sentimentLabel.color}`}>{sentiment}%</div>
            </div>
            <div className="bg-gray-100 px-4 py-2 rounded-lg border border-gray-300">
              <div className="text-xs text-gray-600 mb-0.5 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Duration
              </div>
              <div className="text-lg font-bold text-gray-800">{formatTime(callTime)}</div>
            </div>
            <div className={`px-4 py-2 rounded-lg border-2 ${
              isConnected 
                ? 'bg-green-50 border-green-300' 
                : 'bg-red-50 border-red-300'
            }`}>
              <div className="text-xs text-gray-600 mb-0.5 flex items-center gap-1">
                <Wifi className="w-3 h-3" />
                Status
              </div>
              <div className={`text-sm font-bold ${
                isConnected ? 'text-green-700' : 'text-red-700'
              }`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Transcript Panel */}
          <div className="col-span-8 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Live Transcript
              </h2>
            </div>
            
            <div 
              ref={transcriptRef}
              className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50"
            >
              {transcript.length === 0 && currentTypingText === '' ? (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <div className="text-center">
                    <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Waiting for conversation to start...</p>
                  </div>
                </div>
              ) : (
                <>
                  {transcript.map((msg, index) => (
                    <div key={index} className={`flex ${msg.speaker === 'agent' ? 'justify-start' : 'justify-end'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl shadow-sm border ${
                        msg.speaker === 'agent'
                          ? 'bg-blue-500 text-white border-blue-600'
                          : 'bg-white text-gray-800 border-gray-200'
                      }`}>
                        <div className="text-xs opacity-75 mb-1">
                          {msg.speaker === 'agent' ? 'Sarah' : 'Customer'} • {msg.timestamp}
                        </div>
                        <div className="text-sm">{msg.text}</div>
                        <div className="text-xs opacity-75 mt-1">
                          Sentiment: {msg.sentiment}%
                        </div>
                      </div>
                    </div>
                  ))}
                  {currentTypingText && (
                    <div className={`flex ${currentTypingSpeaker === 'agent' ? 'justify-start' : 'justify-end'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl shadow-sm border ${
                        currentTypingSpeaker === 'agent' 
                          ? 'bg-blue-500 text-white border-blue-600' 
                          : 'bg-white text-gray-800 border-gray-300'
                      }`}>
                        <div className={`text-xs opacity-75 mb-1 flex items-center gap-2 ${currentTypingSpeaker === 'agent' ? 'text-blue-100' : 'text-gray-600'}`}>
                          {currentTypingSpeaker === 'agent' ? 'Sarah' : 'Customer'}
                          <div className="flex items-center gap-0.5">
                            <span className="inline-block w-1 h-3 bg-current animate-[bounce_0.4s_infinite_0s]"></span>
                            <span className="inline-block w-1 h-4 bg-current animate-[bounce_0.4s_infinite_0.1s]"></span>
                            <span className="inline-block w-1 h-3 bg-current animate-[bounce_0.4s_infinite_0.2s]"></span>
                            <span className="inline-block w-1 h-2 bg-current animate-[bounce_0.4s_infinite_0.3s]"></span>
                          </div>
                        </div>
                        <div className="text-sm min-h-5">
                          {currentTypingText}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Actions Panel */}
          <div className="col-span-4 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600" />
                Troubleshooting Steps
              </h2>
            </div>
            <div className="p-4 space-y-3">
              {actions.slice(0, visibleStepCount).map(action => (
                <label key={action.id} className="flex items-start gap-3 p-3 rounded-lg border-2 border-gray-200 hover:border-blue-300 cursor-pointer transition-all group interactive-glow">
                  <input
                    type="checkbox"
                    checked={action.completed}
                    onChange={() => {
                      handlePizzaInteraction('step_toggle');
                      setActions(prev => prev.map(a => 
                        a.id === action.id ? { ...a, completed: !a.completed } : a
                      ));
                    }}
                    className="w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 mt-0.5"
                  />
                  <div className="flex-1">
                    <span className={`text-sm font-medium ${action.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {action.text}
                    </span>
                    <div className={`text-xs mt-1 px-2 py-1 rounded-full inline-block ${
                      action.priority === 'high' ? 'bg-red-100 text-red-700' :
                      action.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {action.priority} priority
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;