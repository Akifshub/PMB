/**
 * SIMULATE TRANSCRIPT - Card Reader Demo
 * 
 * This module plays back the credit card reader demo conversation
 * in real-time, emitting transcript updates and sentiment values
 * to the client for live UI updates.
 */

const { conversationScript, troubleshootingSteps, expectedOutputs } = require('./demo_data/credit_card_demo');

// Track demo state per client
const demoStates = new Map();

function startDemoTranscript(socket, callState) {
  console.log(`🎬 Starting credit card reader demo for ${socket.id}`);

  const demoState = {
    socketId: socket.id,
    currentIndex: 0,
    startTime: Date.now(),
    transcript: [],
    completedSteps: [],
    sentiment: 50
  };

  demoStates.set(socket.id, demoState);

  // Initialize troubleshooting steps
  callState.troubleshootingSteps = JSON.parse(JSON.stringify(troubleshootingSteps));

  function processNextLine() {
    if (demoState.currentIndex >= conversationScript.length) {
      console.log(`✅ Demo complete for ${socket.id}`);
      endDemoCall(socket, callState, demoState);
      return;
    }

    const line = conversationScript[demoState.currentIndex];
    const elapsedTime = Math.floor((Date.now() - demoState.startTime) / 1000);

    console.log(`📱 [${elapsedTime}s] Demo [${demoState.currentIndex + 1}/${conversationScript.length}] ${line.speaker}: ${line.text}`);

    // Add to transcript
    demoState.transcript.push({
      speaker: line.speaker,
      text: line.text,
      sentiment: line.sentiment,
      timestamp: new Date().toLocaleTimeString()
    });

    // Update sentiment
    demoState.sentiment = line.sentiment;

    // Emit to client
    socket.emit('demo_update', {
      transcript: demoState.transcript,
      sentiment: line.sentiment,
      callTime: elapsedTime,
      currentLine: demoState.currentIndex + 1,
      totalLines: conversationScript.length,
      speaker: line.speaker,
      text: line.text
    });

    // Auto-complete troubleshooting steps based on keywords
    updateStepsFromTranscript(callState, line, demoState);

    demoState.currentIndex++;

    // Schedule next line with realistic timing
    const delay = 2000 + Math.random() * 1500;
    setTimeout(processNextLine, delay);
  }

  // Start after brief delay
  setTimeout(processNextLine, 1000);
}

function updateStepsFromTranscript(callState, line, demoState) {
  const keywords = (line.keywords || []).map(k => k.toLowerCase());
  const text = line.text.toLowerCase();

  callState.troubleshootingSteps.forEach(step => {
    if (!step.completed) {
      // Check if step should be auto-completed based on keywords
      const stepKeywords = (step.autoCompleteKeywords || []).map(k => k.toLowerCase());
      const stepMatches = stepKeywords.some(k => text.includes(k));

      if (stepMatches) {
        console.log(`✅ Auto-completing step: ${step.title}`);
        step.completed = true;
        step.completedAt = new Date();
        if (!demoState.completedSteps.includes(step.id)) {
          demoState.completedSteps.push(step.id);
        }
      }
    }
  });
}

function endDemoCall(socket, callState, demoState) {
  const duration = Math.floor((Date.now() - demoState.startTime) / 1000);

  const summary = {
    duration: duration,
    transcript: demoState.transcript,
    finalSentiment: demoState.sentiment,
    issueResolved: demoState.sentiment > 80,
    stepsCompleted: demoState.completedSteps.length,
    totalSteps: troubleshootingSteps.length,
    completedSteps: troubleshootingSteps.filter(s => s.completed),
    shopName: "Marco's Pizza on 5th Avenue",
    customerName: 'Marco',
    issue: 'Square Card Reader Not Processing Payments',
    rootCause: 'Loose power connection',
    recommendation: 'No further action needed - customer educated on prevention',
    averageSentiment: Math.round(
      demoState.transcript.reduce((sum, t) => sum + t.sentiment, 0) / demoState.transcript.length
    )
  };

  socket.emit('call_ended', {
    summary: summary,
    success: true,
    message: 'Demo call completed successfully'
  });

  demoStates.delete(socket.id);
  callState.isActive = false;
}

function resumeDemoForClient(socket) {
  console.log(`🔄 Attempting to resume demo for ${socket.id}`);
  const demoState = demoStates.get(socket.id);
  if (demoState) {
    console.log(`📊 Demo already in progress at index ${demoState.currentIndex}`);
    return true;
  }
  return false;
}

module.exports = {
  startDemoTranscript,
  resumeDemoForClient,
  conversationScript,
  troubleshootingSteps,
  expectedOutputs
};
