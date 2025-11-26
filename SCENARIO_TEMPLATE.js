/**
 * SCENARIO TEMPLATE & EXTENSION GUIDE
 * 
 * Use this file as a blueprint to create additional demo scenarios
 * for different Slice support issues beyond the credit card reader.
 */

// ============================================================================
// TEMPLATE: CREATE YOUR OWN SCENARIO
// ============================================================================

const TEMPLATE_SCENARIO = {
  metadata: {
    name: "SCENARIO_NAME",
    description: "Brief description of the issue",
    difficulty: "easy|medium|hard",
    typicalDuration: "2-5 minutes",
    realWorldFrequency: "common|occasional|rare"
  },

  // ========================================================================
  // PART 1: CONVERSATION SCRIPT (16-20 lines realistic dialogue)
  // ========================================================================
  conversationScript: [
    {
      time: 0,
      speaker: 'agent',
      text: "Thank you for reaching out, this is [AGENT_NAME] from Slice Support — how can I help today?",
      sentiment: 50,
      keywords: ['greeting'],
      context: 'Opening greeting'
    },
    {
      time: 3,
      speaker: 'customer',
      text: "[SHOP_NAME]. [ISSUE_DESCRIPTION].",
      sentiment: 35, // Lower = more concerned
      keywords: ['keyword1', 'keyword2'],
      context: 'Customer states the problem'
    },
    // ... continue with realistic troubleshooting dialogue ...
    // Aim for sentiment progression: starts low, ends high
    // Make it realistic with natural back-and-forth
  ],

  // ========================================================================
  // PART 2: TROUBLESHOOTING STEPS (6-10 steps)
  // ========================================================================
  troubleshootingSteps: [
    {
      id: 'step_id',
      title: 'Clear Step Title',
      description: 'What the support agent should have the customer do',
      estimatedTime: '1-2 min',
      priority: 'high', // high|medium|low
      keywords: ['keyword', 'search', 'terms'],
      autoCompleteKeywords: [
        // Keywords that trigger auto-completion when said in conversation
        'completed keyword', 'success phrase', 'confirmation word'
      ],
      completed: false
    },
    // ... more steps ...
  ],

  // ========================================================================
  // PART 3: EXPECTED METRICS & OUTPUTS
  // ========================================================================
  expectedOutputs: {
    issueTitle: 'Short description of the issue',
    shopName: 'Example shop name',
    ownerName: 'Owner name',
    initialSentiment: 35, // % (0-100)
    finalSentiment: 92, // % (0-100)
    averageSentiment: 72, // % (0-100)
    durationSeconds: 70,
    stepsCompleted: 6,
    stepsTotal: 8,
    rootCause: 'What was actually wrong',
    resolution: 'How it was fixed',
    followUp: [
      'Recommended action 1',
      'Recommended action 2'
    ]
  }
};

// ============================================================================
// EXAMPLE SCENARIOS (ready to implement)
// ============================================================================

const PRINTER_OFFLINE_SCENARIO = {
  name: "Thermal Printer Not Printing Receipts",
  description: "Restaurant's thermal printer is offline and not printing receipts from Slice orders",
  agentGreeting: "Thank you for reaching out, this is Sarah from Slice Support — how can I help today?",
  
  conversationHighlights: [
    "Customer: My kitchen printer isn't working, I can't print receipts",
    "Agent: Is the printer powered on and connected?",
    "Customer: Yeah the light is on but the Slice app says offline",
    "Agent: Let's check the connection. Is it USB or WiFi?",
    "Customer: WiFi... let me check the network settings",
    "Agent: And try unplugging it and plugging back in",
    "Customer: Oh! It reconnected! Printing now!",
    "Agent: Perfect. If it happens again, that's your first fix to try"
  ],

  sentimentArc: "35% (frustrated) → 62% (progress) → 90% (resolved)",
  typicalDuration: "3-5 minutes",
  difficulty: "easy",
  frequency: "very common"
};

const KDS_DEVICE_SYNC_SCENARIO = {
  name: "Kitchen Display System Not Syncing Orders",
  description: "Orders aren't appearing on the KDS (kitchen display screen) in real-time",
  agentGreeting: "Hi there! This is Marcus from Slice Support. What's going on?",
  
  conversationHighlights: [
    "Customer: My kitchen display isn't getting new orders from Slice",
    "Agent: How long has this been happening?",
    "Customer: Started this afternoon, we've missed two orders already",
    "Agent: Let's check if your devices are still connected",
    "Agent: Go to Settings > Devices and tell me what you see",
    "Customer: The KDS shows as connected but orders aren't coming through",
    "Agent: Try restarting the app - close it completely and reopen",
    "Customer: Restarting now... checking orders... they're all here now!",
    "Agent: Great! That typically fixes it. The devices just needed to resync"
  ],

  sentimentArc: "40% (urgency - missing orders) → 65% (progress) → 95% (relief)",
  typicalDuration: "2-4 minutes",
  difficulty: "easy",
  frequency: "common"
};

const LOGIN_ISSUE_SCENARIO = {
  name: "Can't Log In to Slice App",
  description: "Restaurant owner can't log into their Slice account on iPad",
  agentGreeting: "Thank you for reaching out to Slice Support. How can I help?",
  
  conversationHighlights: [
    "Customer: I can't log into my Slice account. It keeps saying password incorrect",
    "Agent: Have you logged in before from this iPad?",
    "Customer: Yeah, but something changed... maybe an auto-update broke it",
    "Agent: Let's try resetting your password via email",
    "Agent: Check your email for a reset link and let me know when you get it",
    "Customer: Got the email, clicking the link now...",
    "Customer: Setting a new password... trying to log in...",
    "Customer: I'm in! It worked!",
    "Agent: Perfect! You might want to save that new password somewhere safe"
  ],

  sentimentArc: "30% (locked out/worried) → 50% (troubleshooting) → 88% (access restored)",
  typicalDuration: "4-6 minutes",
  difficulty: "medium",
  frequency: "occasional"
};

const APP_CRASH_SCENARIO = {
  name: "Slice App Keeps Crashing During Orders",
  description: "App crashes when trying to accept or reject orders",
  agentGreeting: "Hey, this is Alex from Slice Support. What's happening?",
  
  conversationHighlights: [
    "Customer: The Slice app keeps crashing when I try to accept orders",
    "Agent: That's frustrating. When did this start?",
    "Customer: This morning - we've had to turn down orders",
    "Agent: Have you tried updating the app from the App Store?",
    "Customer: Not yet, let me do that now...",
    "Customer: Updating... okay it just finished",
    "Agent: Try accepting an order now",
    "Customer: Trying... yes! It's accepting! No crash!",
    "Agent: Excellent. Updates usually fix these issues. You're all set"
  ],

  sentimentArc: "35% (losing orders) → 55% (trying fixes) → 90% (back to normal)",
  typicalDuration: "2-3 minutes",
  difficulty: "easy",
  frequency: "occasional"
};

const NETWORK_TIMEOUT_SCENARIO = {
  name: "Orders Not Coming Through - Connection Issues",
  description: "Customer's orders from Slice aren't reaching the restaurant in real-time",
  agentGreeting: "Hello, this is Jamie from Slice Support. How can I help?",
  
  conversationHighlights: [
    "Customer: We're not getting Slice orders. The app is open but nothing",
    "Agent: Let's check your connection. What's your WiFi network?",
    "Customer: SliceNetwork. It shows full signal bars",
    "Agent: Sometimes the router needs a reboot. Can you try that?",
    "Agent: Unplug the router, wait 30 seconds, then plug it back in",
    "Customer: Okay, doing that now... it's rebooting... back online",
    "Agent: Now let me send a test order to your account",
    "Customer: It just came through! We're back online!",
    "Agent: Perfect. If it happens again, router reboot is your first step"
  ],

  sentimentArc: "40% (no orders coming in) → 60% (investigating) → 92% (fixed)",
  typicalDuration: "3-5 minutes",
  difficulty: "medium",
  frequency: "common"
};

const MENU_UPLOAD_FAILURE_SCENARIO = {
  name: "Can't Upload Updated Menu",
  description: "Restaurant owner can't sync their menu updates with Slice",
  agentGreeting: "Hi! This is Ryan from Slice Support. What's going on?",
  
  conversationHighlights: [
    "Customer: I updated my menu but the changes won't save to Slice",
    "Agent: Did you get an error message?",
    "Customer: Yeah, it says 'Sync Failed' but no other details",
    "Agent: That's usually a file size or format issue",
    "Agent: Try removing any large images and uploading just the text first",
    "Customer: Okay let me try that... removed the images...",
    "Customer: Saving now... it went through! We're live!",
    "Agent: Excellent! You can add images back one category at a time",
    "Customer: Got it, thanks for walking me through that"
  ],

  sentimentArc: "35% (updates stuck) → 50% (diagnosing) → 85% (issue resolved)",
  typicalDuration: "2-4 minutes",
  difficulty: "medium",
  frequency: "occasional"
};

const PAYMENT_PROCESSING_DELAY_SCENARIO = {
  name: "Transactions Processing Slowly",
  description: "Credit card payments are taking too long to go through, holding up customer checkouts",
  agentGreeting: "This is Lee from Slice Support. How can I help you today?",
  
  conversationHighlights: [
    "Customer: Our payment processing is super slow, customers are waiting forever",
    "Agent: When did you notice this?",
    "Customer: Started yesterday, some go through in seconds, others take minutes",
    "Agent: That could be a network congestion issue",
    "Agent: Is anything else running on your WiFi or network?",
    "Customer: Oh yeah, the security cameras stream to the cloud",
    "Agent: That could be consuming bandwidth. Try moving cameras to a separate network",
    "Customer: We can do that... or can we prioritize the iPad?",
    "Agent: Yes! Your iPad can have QoS priority in the router settings",
    "Customer: Setting that up now... testing... much faster!",
    "Agent: Perfect! That should keep your payments processing smoothly"
  ],

  sentimentArc: "45% (frustrated with delays) → 65% (understanding issue) → 92% (solution found)",
  typicalDuration: "4-6 minutes",
  difficulty: "hard",
  frequency: "occasional"
};

// ============================================================================
// HOW TO USE THIS TEMPLATE
// ============================================================================

const IMPLEMENTATION_STEPS = `
STEP 1: Choose Your Scenario
  • Pick a common Slice support issue
  • Reference the examples above
  • Make sure it's realistic and solvable in 60-90 seconds

STEP 2: Create the Conversation
  • Write 14-20 realistic dialogue lines
  • Alternate between agent and customer
  • Include the agent's greeting
  • Make sentiment start low (problem) and end high (solution)
  • Add realistic keywords that will trigger step completion

STEP 3: Define Troubleshooting Steps
  • Create 6-10 actionable steps
  • Prioritize by importance (high/medium/low)
  • Add keywords that appear in conversation
  • Add autoCompleteKeywords that trigger step completion
  • Example: "Check Printer Connection"
    - triggerKeywords: ['printer offline', 'not connecting']
    - autoCompleteKeywords: ['light turned green', 'reconnected']

STEP 4: Implement in Code
  • Create demo_data/[scenario_name]_demo.js
  • Export conversationScript and troubleshootingSteps
  • Update App.jsx mockScript with new conversation
  • Update initialActions with new steps

STEP 5: Test & Refine
  • Run the demo
  • Check that steps auto-complete
  • Verify sentiment progression makes sense
  • Ensure timing feels natural (2-3 seconds between lines)

STEP 6: Document & Deploy
  • Add scenario to DEMO_FLOW.md
  • Include timing, key moments, and metrics
  • Document how to adapt it further
  • Test with fresh eyes
`;

// ============================================================================
// TIPS FOR GREAT SCENARIOS
// ============================================================================

const BEST_PRACTICES = `
DIALOGUE:
  ✓ Make it realistic - real support calls have ums, ahs, pauses
  ✓ Have the customer do something - more engaging than agent just talking
  ✓ Include natural confirmations - "Okay let me try that", "Got it"
  ✓ Build momentum - start slow, escalate a bit, then resolve
  ✓ End with satisfaction - customer should be happy and learned something

SENTIMENT:
  ✓ Start at 30-40% when issue is stated (problems are concerning)
  ✓ Jump 10-20% when customer takes action (progress feels good)
  ✓ Peak at 85-95% when resolved (satisfied customers)
  ✓ Make it a smooth arc, not jumpy
  ✓ Remember: sentiment = customer emotional state

STEPS:
  ✓ Steps should match the actual troubleshooting process
  ✓ Include the ones that will actually be completed
  ✓ Make keywords obvious but not forced
  ✓ Priority high = immediately check this
  ✓ Priority low = only if nothing else works

TIMING:
  ✓ Total conversation should be 60-90 seconds
  ✓ Agent messages: typically 5-10 seconds of dialogue
  ✓ Customer messages: typically 3-7 seconds of dialogue
  ✓ Breakthrough moments: should feel like a natural conversation flow
  ✓ Don't make pauses feel artificial - keep momentum

KEYWORDS:
  ✓ Be specific - "light turned green" not just "green"
  ✓ Match what people actually say, not technical jargon only
  ✓ Include variations - "offline", "not connecting", "no signal"
  ✓ Make them naturally trigger in the conversation
  ✓ Avoid false positives - don't trigger on common words
`;

// ============================================================================
// EXPANSION IDEAS
// ============================================================================

const FUTURE_SCENARIOS = `
SHORT TERM (easy to implement):
  [ ] Printer offline issues (similar to card reader)
  [ ] WiFi connection problems
  [ ] Login/password reset flows
  [ ] Device pairing issues
  [ ] Menu upload failures

MEDIUM TERM (moderate complexity):
  [ ] Payment processing troubleshooting
  [ ] Multiple device sync issues
  [ ] Network optimization for restaurants
  [ ] Account verification problems
  [ ] Data migration after upgrades

LONG TERM (real call integration):
  [ ] Actual call recording integration
  [ ] Real speech-to-text processing
  [ ] ML-based sentiment analysis
  [ ] Dynamic step recommendation
  [ ] Escalation automation
  [ ] Performance analytics dashboard

ADVANCED FEATURES:
  [ ] Multi-language scenarios
  [ ] Specialty cuisines/configurations
  [ ] Seasonal/time-of-day variations
  [ ] Integration with Slice API for live data
  [ ] Real-time agent performance metrics
  [ ] Customer satisfaction feedback loop
`;

// Export for use
module.exports = {
  TEMPLATE_SCENARIO,
  PRINTER_OFFLINE_SCENARIO,
  KDS_DEVICE_SYNC_SCENARIO,
  LOGIN_ISSUE_SCENARIO,
  APP_CRASH_SCENARIO,
  NETWORK_TIMEOUT_SCENARIO,
  MENU_UPLOAD_FAILURE_SCENARIO,
  PAYMENT_PROCESSING_DELAY_SCENARIO,
  IMPLEMENTATION_STEPS,
  BEST_PRACTICES,
  FUTURE_SCENARIOS
};
