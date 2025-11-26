/**
 * CREDIT CARD MACHINE DEMO FLOW
 * 
 * Scenario: A pizzeria owner calls Slice Support about a credit card reader
 * that's not working. The agent helps troubleshoot step-by-step while
 * Pick My Brain displays real-time troubleshooting guidance.
 * 
 * Issue: Square Credit Card Reader not accepting payments
 * Duration: ~60 seconds for live demo
 * Final Sentiment: 90+ (highly satisfied)
 */

// ============================================================================
// CONVERSATION SCRIPT
// ============================================================================

const conversationScript = [
  {
    time: 0,
    speaker: 'agent',
    text: "Thank you for reaching out, this is Alex from Slice Support — how can I help today?",
    sentiment: 55,
    keywords: ['greeting', 'support'],
    context: 'Initial greeting - neutral tone'
  },
  {
    time: 3,
    speaker: 'customer',
    text: "Hi Alex, I'm Marco from Marco's Pizza on 5th Avenue. Our Square card reader isn't working—we can't process credit card payments.",
    sentiment: 35,
    keywords: ['payment', 'card', 'square', 'reader', 'not working'],
    context: 'Customer intro and primary issue identified'
  },
  {
    time: 8,
    speaker: 'agent',
    text: "Got it, Marco—I'm sorry to hear that. Let's get this fixed. First, can you tell me if the Square reader is showing any lights or error messages?",
    sentiment: 40,
    keywords: ['card reader', 'lights', 'error', 'diagnostics'],
    context: 'Agent gathers initial diagnostic info'
  },
  {
    time: 12,
    speaker: 'customer',
    text: "The light is red, and on the iPad it says 'Card Reader Offline'. Nothing is connecting.",
    sentiment: 32,
    keywords: ['red light', 'offline', 'not connecting'],
    context: 'Clear offline status - common issue'
  },
  {
    time: 16,
    speaker: 'agent',
    text: "Okay, that tells me it's a connection issue. Let's start with the basics. Is the Square reader plugged into power?",
    sentiment: 42,
    keywords: ['power', 'plugged', 'basics'],
    context: 'Agent beginning step-by-step troubleshooting'
  },
  {
    time: 19,
    speaker: 'customer',
    text: "Yeah, it's plugged into the outlet and... wait, the cord looks a little loose. Let me push it in more firmly.",
    sentiment: 45,
    keywords: ['power cord', 'loose', 'pushing in'],
    context: 'Customer discovers potential issue'
  },
  {
    time: 24,
    speaker: 'customer',
    text: "Oh! The light just turned green! It's reconnecting.",
    sentiment: 62,
    keywords: ['green light', 'connected', 'reconnecting'],
    context: 'Issue starting to resolve - sentiment increases'
  },
  {
    time: 28,
    speaker: 'agent',
    text: "That's great! A loose power connection is a super common fix. Now let's make sure Bluetooth is working too.",
    sentiment: 65,
    keywords: ['bluetooth', 'connection', 'wireless'],
    context: 'Agent validates fix and checks secondary connection'
  },
  {
    time: 33,
    speaker: 'agent',
    text: "Can you go to your iPad Settings, then Bluetooth, and confirm you see the Square reader in the list?",
    sentiment: 68,
    keywords: ['settings', 'bluetooth', 'pairing', 'ipad'],
    context: 'Agent provides clear step-by-step guidance'
  },
  {
    time: 38,
    speaker: 'customer',
    text: "I'm in Settings... found Bluetooth... yes, I see 'Square Reader' in the available devices.",
    sentiment: 70,
    keywords: ['bluetooth', 'device', 'available'],
    context: 'Customer navigating settings successfully'
  },
  {
    time: 43,
    speaker: 'agent',
    text: "Perfect! Tap on it to connect, then open the Slice app and try processing a test transaction.",
    sentiment: 72,
    keywords: ['tap', 'connect', 'test', 'transaction'],
    context: 'Agent guides final connection steps'
  },
  {
    time: 48,
    speaker: 'customer',
    text: "Connecting now... opening Slice... let me tap the payment button. It's asking for a card...",
    sentiment: 75,
    keywords: ['payment', 'card', 'trying'],
    context: 'Customer attempting test transaction'
  },
  {
    time: 54,
    speaker: 'customer',
    text: "It's processing... success! The receipt printed! We're back in business, Alex!",
    sentiment: 92,
    keywords: ['success', 'payment', 'working', 'receipt'],
    context: 'Issue completely resolved - high satisfaction'
  },
  {
    time: 59,
    speaker: 'agent',
    text: "Awesome, Marco! So just to recap: it was a loose power cord. If this happens again, that's the first thing to check.",
    sentiment: 88,
    keywords: ['recap', 'solution', 'recap', 'future'],
    context: 'Agent summarizes for future reference'
  },
  {
    time: 65,
    speaker: 'customer',
    text: "Got it, I'll remember that. Thanks for the quick fix! You saved me from a busy Saturday night.",
    sentiment: 94,
    keywords: ['thank you', 'quick', 'help'],
    context: 'Customer expressing satisfaction'
  },
  {
    time: 70,
    speaker: 'agent',
    text: "You're very welcome! If you need anything else, don't hesitate to reach out. Have a great day!",
    sentiment: 92,
    keywords: ['welcome', 'goodbye'],
    context: 'Call conclusion - positive relationship'
  }
];

// ============================================================================
// TROUBLESHOOTING STEPS - Dynamic based on call progress
// ============================================================================

const troubleshootingSteps = [
  {
    id: 'power_check',
    title: 'Check Power Connection',
    description: 'Verify the Square reader is plugged in and the power cord is secure.',
    estimatedTime: '1-2 min',
    priority: 'high',
    keywords: ['power', 'plugged', 'cord', 'outlet'],
    completed: false,
    triggerKeywords: ['offline', 'red light', 'not connecting'],
    autoCompleteKeywords: ['green light', 'turned on', 'reconnecting', 'loose cord']
  },
  {
    id: 'bluetooth_check',
    title: 'Verify Bluetooth Connection',
    description: 'On your iPad, go to Settings > Bluetooth and confirm the Square reader appears and is connected.',
    estimatedTime: '2-3 min',
    priority: 'high',
    keywords: ['bluetooth', 'ipad', 'settings', 'pair', 'wireless'],
    completed: false,
    triggerKeywords: ['offline', 'not connecting', 'connection'],
    autoCompleteKeywords: ['bluetooth', 'settings', 'device', 'connected', 'available']
  },
  {
    id: 'reader_position',
    title: 'Check Reader Position',
    description: 'Ensure the Square reader is positioned properly on the counter and not obstructed.',
    estimatedTime: '1 min',
    priority: 'medium',
    keywords: ['position', 'placement', 'counter', 'obstruction'],
    completed: false,
    triggerKeywords: ['not working', 'connection issue'],
    autoCompleteKeywords: ['positioned', 'moved', 'clear']
  },
  {
    id: 'network_check',
    title: 'Verify WiFi Connection',
    description: 'Make sure your iPad is connected to your restaurant WiFi network.',
    estimatedTime: '1 min',
    priority: 'high',
    keywords: ['wifi', 'network', 'internet', 'connection'],
    completed: false,
    triggerKeywords: ['offline', 'connection'],
    autoCompleteKeywords: ['wifi', 'connected', 'network', 'signal']
  },
  {
    id: 'app_restart',
    title: 'Restart Slice App',
    description: 'Close and fully reopen the Slice app to refresh the connection.',
    estimatedTime: '1 min',
    priority: 'medium',
    keywords: ['restart', 'app', 'reopen', 'refresh'],
    completed: false,
    triggerKeywords: ['still offline', 'connection'],
    autoCompleteKeywords: ['reopening', 'restarted', 'opening app']
  },
  {
    id: 'test_transaction',
    title: 'Process Test Transaction',
    description: 'Try a small test payment to confirm the system is working correctly.',
    estimatedTime: '1-2 min',
    priority: 'high',
    keywords: ['test', 'payment', 'transaction', 'receipt'],
    completed: false,
    triggerKeywords: ['bluetooth', 'connected'],
    autoCompleteKeywords: ['processing', 'receipt', 'success', 'payment']
  },
  {
    id: 'cache_clear',
    title: 'Clear App Cache (if needed)',
    description: 'Go to iPad Settings > General > iPad Storage > Slice app > Offload App > Reinstall.',
    estimatedTime: '3-5 min',
    priority: 'low',
    keywords: ['cache', 'storage', 'offload', 'reinstall'],
    completed: false,
    triggerKeywords: ['still not working'],
    autoCompleteKeywords: ['cleared', 'reinstalling']
  },
  {
    id: 'hardware_reset',
    title: 'Power Cycle Reader',
    description: 'Unplug the Square reader, wait 30 seconds, then plug it back in.',
    estimatedTime: '2 min',
    priority: 'high',
    keywords: ['restart', 'reset', 'power cycle', 'unplug'],
    completed: false,
    triggerKeywords: ['still offline'],
    autoCompleteKeywords: ['unplugging', 'rebooting', 'back on', 'restarting']
  },
  {
    id: 'escalate',
    title: 'Escalate to Hardware Support',
    description: 'The reader may need hardware replacement. Get an RMA from Slice support.',
    estimatedTime: '5-10 min',
    priority: 'high',
    keywords: ['escalate', 'hardware', 'rma', 'replacement'],
    completed: false,
    triggerKeywords: ['still not working', 'doesn\'t help'],
    autoCompleteKeywords: [] // Manual escalation only
  }
];

// ============================================================================
// EXPECTED STATE TRANSITIONS
// ============================================================================

const stateTransitions = {
  // Early in call: identify the issue
  phase1: {
    range: [0, 5],
    expectedSentiment: 'low to medium (30-40)',
    displaySteps: ['power_check', 'bluetooth_check', 'network_check'],
    title: 'Issue Identification',
    description: 'Customer reporting problem, agent gathering info'
  },

  // Mid-call: troubleshooting
  phase2: {
    range: [5, 40],
    expectedSentiment: 'medium (40-70)',
    displaySteps: ['power_check', 'bluetooth_check', 'reader_position', 'network_check', 'app_restart'],
    title: 'Active Troubleshooting',
    description: 'Working through steps, sentiment improving as solutions found'
  },

  // Late call: resolution
  phase3: {
    range: [40, 70],
    expectedSentiment: 'high (70-95)',
    displaySteps: ['test_transaction', 'bluetooth_check'],
    title: 'Issue Resolution',
    description: 'Problem solved, customer confirmed working'
  },

  // Post-call: follow-up
  phase4: {
    range: [70, 100],
    expectedSentiment: 'very high (85-95)',
    displaySteps: [],
    title: 'Call Conclusion',
    description: 'Summary given, satisfaction confirmed'
  }
};

// ============================================================================
// EXPECTED OUTPUTS FOR UI
// ============================================================================

const expectedOutputs = {
  issueTitle: 'Square Card Reader Not Processing Payments',
  shopName: "Marco's Pizza on 5th Avenue",
  ownerName: 'Marco',
  initialSentiment: 35,
  finalSentiment: 92,
  resolutionRatio: 0.87, // 87% of steps completed
  durationSeconds: 70,
  keywordsSummary: ['payment', 'card reader', 'offline', 'power cord', 'bluetooth'],
  stepsCompleted: 6,
  stepsTotal: 9,
  rootCause: 'Loose power connection',
  resolution: 'Secured power cord, re-established Bluetooth connection',
  followUp: [
    'No additional action needed',
    'Customer saved recipe for future reference',
    'Satisfied customer likely to recommend'
  ]
};

module.exports = {
  conversationScript,
  troubleshootingSteps,
  stateTransitions,
  expectedOutputs,
  metadata: {
    scenario: 'Credit Card Machine Troubleshooting',
    difficulty: 'easy',
    typicalResolutionTime: '1-3 minutes',
    realWorldFrequency: 'common',
    agentGreeting: 'Thank you for reaching out, this is Alex from Slice Support — how can I help today?'
  }
};
