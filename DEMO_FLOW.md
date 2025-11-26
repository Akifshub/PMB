# Pick My Brain - Demo Flow Documentation

## 🎯 Project Overview

**Pick My Brain** is an AI-powered real-time support assistant that listens to Slice support calls and provides dynamic troubleshooting guidance to support agents.

### How It Works in a Live Call

1. **Real Agent Answers**: A Slice support agent (like "Alex") answers the phone when a shop calls with an issue
2. **Call Recording**: The conversation is recorded/streamed to Pick My Brain 
3. **Real-Time Analysis**: Pick My Brain listens to both the agent and customer
4. **Dynamic Guidance**: Troubleshooting steps appear on the right side of the interface, updating live
5. **Smart Completion**: Steps auto-complete when relevant keywords are detected in the call
6. **Call Summary**: After the call ends, a detailed summary shows sentiment progression, issue resolution, and next steps

---

## 📞 Current Demo Scenario: Credit Card Reader

### The Situation
- **Shop**: Marco's Pizza on 5th Avenue
- **Owner**: Marco
- **Issue**: Square credit card reader not processing payments (offline)
- **Duration**: ~70 seconds
- **Result**: Issue resolved by securing a loose power cord
- **Final Sentiment**: 92% (very satisfied)

### Agent Greeting
> "Thank you for reaching out, this is Alex from Slice Support — how can I help today?"

### The Conversation Flow

| Time | Speaker | Text | Sentiment | What Happens |
|------|---------|------|-----------|--------------|
| 0s | **Agent** | Greeting | 55% | Initial contact established |
| 3s | **Customer** | Reports card reader offline | 35% | Issue identified; sentiment drops |
| 8s | **Agent** | Asks about lights/errors | 40% | Agent gathering diagnostics |
| 12s | **Customer** | Red light, offline | 32% | Clear problem statement |
| 16s | **Agent** | Asks if powered on | 42% | Begins step-by-step troubleshooting |
| 19s | **Customer** | Cord is loose! | 45% | Customer discovers root cause |
| 24s | **Customer** | Light turned green! | 62% | *Sentiment jumps* - breakthrough moment |
| 28s | **Agent** | Confirms fix, checks Bluetooth | 65% | Validating solution |
| 33s | **Agent** | Check Bluetooth in Settings | 68% | Clear guidance for iPad |
| 38s | **Customer** | Found Square Reader | 70% | Following steps successfully |
| 43s | **Agent** | Tap to connect, test payment | 72% | Final steps |
| 48s | **Customer** | Opening Slice app, trying payment | 75% | Attempt in progress |
| 54s | **Customer** | Success! Receipt printed! | 92% | *Sentiment soars* - issue resolved |
| 59s | **Agent** | Recap the solution | 88% | Educating for future prevention |
| 65s | **Customer** | Thanks, saved from busy night | 94% | High satisfaction |
| 70s | **Agent** | Closing remarks | 92% | Professional conclusion |

### Troubleshooting Steps Displayed

The system displays up to 8 troubleshooting steps in priority order:

#### ⚡ High Priority
1. **Check Power Connection** - Verify plugged in and secure (✅ *auto-completed at 19s*)
2. **Verify Bluetooth Connection** - iPad Settings > Bluetooth (✅ *auto-completed at 38s*)
3. **Verify WiFi Connection** - Confirm network connection
4. **Power Cycle Reader** - Unplug 30s, replug
5. **Process Test Transaction** - Test payment (✅ *auto-completed at 54s*)

#### 📋 Medium Priority
6. **Check Reader Position** - Ensure proper placement
7. **Restart Slice App** - Close and reopen

#### 🔧 Low Priority
8. **Clear App Cache** - Offload and reinstall (if needed)

### Key Moments for the Demo

1. **0:19 - The Breakthrough** 🎯
   - Customer discovers loose power cord
   - Pick My Brain automatically marks "Check Power Connection" as complete
   - Sentiment jumps from 45% → 62%

2. **0:24 - Confirmation** ✅
   - Light turns green, reader online again
   - Step progress updates visually

3. **0:54 - Resolution** 🎉
   - Test payment succeeds, receipt prints
   - Multiple steps auto-complete
   - Sentiment peaks at 92%
   - Call is essentially won

4. **0:70 - Close** 📞
   - Agent summarizes key learning
   - Customer leaves satisfied

---

## 🛠️ Technical Implementation

### File Structure

```
server/
├── index.js                           # Main server with Socket.io
├── simulate_demo.js                   # Demo transcript playback
├── sentiment.js                       # Sentiment analysis
├── troubleshooter.js                  # Step management
└── demo_data/
    └── credit_card_demo.js           # Demo conversation script

client/
├── src/
│   ├── App.jsx                       # Main React component with UI
│   ├── api/
│   │   └── socket.js                 # Socket.io connection
│   └── styles/
│       └── tailwind.css              # Styling
```

### Client-Side Flow (App.jsx)

```javascript
// User clicks "Start Demo Call"
startCall() {
  1. Set callState = 'active'
  2. Initialize mockScript (16-line conversation)
  3. Initialize actions (8 troubleshooting steps)
  4. Start simulateNextLine() closure:
     - Every 2-3 seconds, emit next line
     - Update transcript state
     - Update sentiment
     - System auto-marks completed steps
  5. When script ends, set callState = 'idle'
}
```

### Server-Side Flow (simulate_demo.js)

```javascript
// On 'start_demo_call' event
startDemoTranscript(socket, callState) {
  1. Initialize demoState for this socket
  2. Load conversationScript
  3. Loop through each line:
     - Check if keywords trigger step completion
     - Emit 'demo_update' to client
     - Auto-complete matching troubleshooting steps
     - Wait 2-3 seconds
  4. On completion:
     - Calculate call summary
     - Emit 'call_ended' with full metrics
}
```

### UI Real-Time Updates

The interface shows:

- **Left Panel**: Live transcript with agent (blue) vs customer (white) messages
- **Right Panel**: Troubleshooting steps with visual progress indicators
- **Top Bar**: Sentiment meter (red → yellow → green as satisfaction increases)
- **Pizza Character**: Expressions change based on sentiment (worried → happy)
- **Timer**: Call duration in MM:SS format
- **Connection Status**: Green dot = connected, red = offline

---

## 🎨 UI Components Updated for Demo

### Troubleshooting Steps Panel

Each step shows:
- Checkbox (auto-checks on completion)
- Step title and description
- Priority badge (high/medium/low)
- Auto-complete triggers based on call keywords

### Sentiment Visualization

- **0-20%** 🔴 Red - Customer very concerned
- **20-40%** 🟠 Orange - Customer worried
- **40-60%** 🟡 Yellow - Neutral/working through it
- **60-80%** 🔵 Blue - Improving, making progress
- **80-100%** 🟢 Green - Satisfied, issue resolved

### Pizza Character Expressions

The animated pizza character responds to sentiment:

- **Sentiment > 80%**: 😊 Happy smile, bouncing, sparkles
- **Sentiment 60-80%**: 🙂 Pleasant, neutral posture
- **Sentiment 40-60%**: 😐 Neutral mouth, attentive
- **Sentiment 20-40%**: 😟 Frown, concerned eyebrows
- **Sentiment < 20%**: 😢 Very worried, angled eyebrows

---

## 📊 Call Summary Output

After the demo completes, the system displays:

```
CALL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Duration:           70 seconds
Messages:           16 (8 agent, 8 customer)
Average Sentiment:  72%
Final Sentiment:    92%
Issue Resolved:     ✅ Yes

Completed Steps:    6 / 8 (75%)
- ✅ Check Power Connection
- ✅ Verify Bluetooth Connection
- ✅ Process Test Transaction
- ⏳ Check Reader Position
- ⏳ Restart Slice App
- ⏳ Clear App Cache

ROOT CAUSE:         Loose power cord
RESOLUTION:         Secured power connection
CUSTOMER:           Marco (Marco's Pizza)
RECOMMENDATION:     No escalation needed

SENTIMENT CHART:
50% ▁▂▃▄▅▆ 92%
    └─ Improvement over call duration
```

---

## 🔄 How to Modify for Other Scenarios

### Create a New Demo

1. **Create new file**: `server/demo_data/your_scenario_demo.js`

2. **Define conversation script**:
   ```javascript
   const conversationScript = [
     {
       time: 0,
       speaker: 'agent',
       text: "Your agent greeting here",
       sentiment: 55,
       keywords: ['greeting'],
       context: 'Description'
     },
     // ... more lines
   ];
   ```

3. **Define troubleshooting steps**:
   ```javascript
   const troubleshootingSteps = [
     {
       id: 'step_id',
       title: 'Step Title',
       description: 'What to do',
       estimatedTime: '1-2 min',
       priority: 'high',
       keywords: ['keyword1', 'keyword2'],
       autoCompleteKeywords: ['success keyword', 'completion keyword']
     }
   ];
   ```

4. **Add sentiment progression**: Make sure sentiment values reflect realistic emotional flow (starts low for problems, ends high for resolution)

5. **Link in App.jsx**: Update `mockScript` array with your new conversation

### Example: Device Not Showing Up in Slice App

```javascript
const conversationScript = [
  {
    time: 0,
    speaker: 'agent',
    text: "Hi! What device isn't showing up?",
    sentiment: 50,
    keywords: ['greeting', 'device']
  },
  {
    time: 3,
    speaker: 'customer',
    text: "My kitchen display screen is offline",
    sentiment: 35,
    keywords: ['offline', 'kds', 'kitchen']
  },
  // ... continue with troubleshooting steps and resolution
];
```

---

## 🧪 Testing the Demo

### Prerequisites
- Node.js running on port 3001
- React dev server running on port 5173
- Browser with console open (F12)

### Steps to Test

1. **Start backend**:
   ```bash
   cd server
   node index.js
   ```

2. **Start frontend**:
   ```bash
   cd client
   npm run dev
   ```

3. **Open browser**: `http://localhost:5173`

4. **Watch console** for debug messages:
   ```
   🎬 Starting demo call...
   📱 Demo [1/16] agent: Thank you for reaching out...
   📱 Demo [2/16] customer: Hi Alex, I'm Marco...
   ✅ Auto-completing step: Check Power Connection
   ```

5. **Observe UI updates**:
   - Transcript appears line by line
   - Sentiment bar updates in real-time
   - Steps auto-complete with checkmarks
   - Pizza character changes expression
   - Timer counts up

6. **View summary**: After ~70 seconds, click "Back" to see final metrics

---

## 📈 Metrics & Insights

The system tracks:

- **Call Duration**: Total time from start to resolution
- **Sentiment Progression**: How customer emotions change
- **Step Completion Rate**: % of troubleshooting steps used
- **Key Moments**: When sentiment spikes (breakdowns and breakthroughs)
- **Issue Resolution**: Was the problem solved?
- **Agent Effectiveness**: How quickly issue was identified and resolved
- **Follow-up Actions**: What should happen after the call

### Example Metrics for Card Reader Demo

| Metric | Value | Notes |
|--------|-------|-------|
| **Call Duration** | 70s | Quick resolution |
| **Initial Sentiment** | 35% | Customer very concerned |
| **Final Sentiment** | 92% | Highly satisfied |
| **Sentiment Improvement** | +57% | Significant positive arc |
| **Steps Used** | 6/8 | 75% of available steps |
| **Root Cause Found** | 19s | Early breakthrough |
| **Issue Resolved** | 54s | At 77% of call duration |
| **Agent Recommendation** | No escalation | Issue fully resolved |

---

## 🚀 Hackathon Demo Tips

### What Makes This Impressive

1. **Real-Time Updates**: Transcript updates live as conversation progresses
2. **Smart Step Completion**: System learns from context and auto-checks steps
3. **Sentiment Tracking**: Visual meter shows emotional arc of the call
4. **Animated Character**: Pizza mascot reacts to sentiment changes
5. **Complete Integration**: Shows how AI could enhance human support agents

### Talking Points

- "This demo shows how AI can assist support agents in real-time"
- "The system learns from keywords in the conversation"
- "Troubleshooting steps auto-complete based on context"
- "Sentiment tracking helps identify when customers are satisfied"
- "Can be adapted to any support scenario (printer issues, app bugs, etc.)"

### What to Highlight

1. **Click "Start Demo Call"** - Show the full conversation flowing in real-time
2. **Point to troubleshooting steps** - Notice how they auto-complete with checkmarks
3. **Show sentiment meter** - Watch it jump when customer says "It's working!"
4. **Look at pizza character** - Animation changes expression based on sentiment
5. **Explain the data** - Show how metrics are calculated post-call

---

## 🔧 Extending the System

### Add Real Call Integration

Currently the demo is simulated client-side. To add real call support:

1. **Add call recording stream** to server
2. **Process audio with speech-to-text** (e.g., Deepgram, Assemby.ai)
3. **Analyze sentiment** with NLP (current: simple keyword matching)
4. **Stream transcript** to Pick My Brain UI in real-time
5. **Auto-complete steps** based on call context

### Add to More Scenarios

Create demos for:
- Printer offline issues
- Account verification problems
- Menu configuration errors
- Payment terminal issues
- WiFi/connectivity problems
- Slice app crashes
- iPad device sync failures

Each would follow the same pattern:
1. Agent greeting
2. Issue identification (sentiment drops)
3. Troubleshooting steps
4. Breakthrough moment (sentiment jumps)
5. Resolution confirmation
6. Call conclusion

---

## 📝 File Reference

### `credit_card_demo.js` 
Main demo data file containing:
- `conversationScript` - 16-line realistic call
- `troubleshootingSteps` - 8 troubleshooting options
- `stateTransitions` - UI phases during call
- `expectedOutputs` - Metrics and summary data

### `simulate_demo.js`
Server-side playback engine:
- `startDemoTranscript()` - Begins demo simulation
- `updateStepsFromTranscript()` - Auto-completes steps based on keywords
- `endDemoCall()` - Generates call summary

### `App.jsx` - Client UI
- `startCall()` - Initiates demo with mockScript
- `PizzaSliceCharacter()` - Animated character component
- Displays transcript, sentiment, steps, timer

---

## ✅ Ready for Demo!

The system is now ready for a live hackathon demonstration. Simply:

1. Start both servers
2. Open browser to localhost:5173
3. Click "Start Demo Call"
4. Watch the full conversation unfold in real-time
5. Show the call summary at the end

The entire flow takes ~70-75 seconds and clearly demonstrates how Pick My Brain can enhance Slice support calls.
