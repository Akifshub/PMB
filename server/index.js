const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const { analyzeSentiment, updateSentimentHistory } = require('./sentiment');
const { getTroubleshootingSteps, updateStepPriority } = require('./troubleshooter');
const { startDemoTranscript } = require('./simulate_transcript');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling'],
  allowEIO3: true
});

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// Store active calls and their state
const activeCalls = new Map();

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Initialize call state
  const callState = {
    id: socket.id,
    transcript: [],
    sentimentHistory: [],
    troubleshootingSteps: [],
    startTime: new Date(),
    isActive: false,
    completedSteps: [],
    currentSentiment: 0,
    rollingSentiment: 0
  };
  
  activeCalls.set(socket.id, callState);

  // Handle demo call start
  socket.on('start_demo_call', () => {
    console.log('Starting demo call for client:', socket.id);
    
    // Check if demo is already running, if so, resume it
    const { resumeDemoForClient } = require('./simulate_transcript');
    resumeDemoForClient(socket);
    
    callState.isActive = true;
    callState.startTime = new Date();
    
    // Initialize troubleshooting steps
    callState.troubleshootingSteps = getTroubleshootingSteps();
    
    socket.emit('call_started', {
      message: 'Demo call started',
      timestamp: callState.startTime
    });
    
    // Send initial empty steps to client (they'll be populated as conversation progresses)
    socket.emit('steps_update', {
      steps: [],
      completedCount: 0
    });
    
    // Start the demo transcript simulation
    startDemoTranscript(socket, callState);
  });

  // Handle transcript line processing
  socket.on('process_transcript_line', (data) => {
    const { line, speaker, timestamp, sentiment } = data;
    
    // Use provided sentiment or analyze it
    let sentimentResult;
    if (sentiment !== undefined) {
      // Use pre-calculated sentiment from demo
      sentimentResult = {
        score: (sentiment - 0.5) * 2, // Convert 0-1 to -1-1 range
        comparative: sentiment - 0.5,
        tokens: line.split(' ')
      };
    } else {
      // Analyze sentiment for real calls
      sentimentResult = analyzeSentiment(line);
    }
    
    // Add to transcript
    callState.transcript.push({ 
      line, 
      speaker: speaker || 'customer', 
      timestamp, 
      sentiment: sentimentResult 
    });
    
    updateSentimentHistory(callState.sentimentHistory, sentimentResult);
    
    // Update call state
    callState.currentSentiment = sentimentResult.score;
    callState.rollingSentiment = callState.sentimentHistory
      .slice(-5)
      .reduce((sum, s) => sum + s.score, 0) / Math.min(callState.sentimentHistory.length, 5);
    
    // Update troubleshooting steps based on sentiment and keywords
    callState.troubleshootingSteps = updateStepPriority(
      callState.troubleshootingSteps,
      line,
      callState.rollingSentiment,
      callState.completedSteps.length
    );
    
      // Auto-complete steps based on conversation progress
      if (speaker === 'customer') {
        // Account verification completed
        if (line.toLowerCase().includes('kenneth from kenneth\'s pizza') || line.toLowerCase().includes('555-123-4567')) {
          const accountStep = callState.troubleshootingSteps.find(s => s.title.includes('Account'));
          if (accountStep && !accountStep.completed) {
            accountStep.completed = true;
            callState.completedSteps.push(accountStep.id);
          }
        }
        
        // Power verification completed
        if (line.toLowerCase().includes('solid green') || line.toLowerCase().includes('power light')) {
          const powerStep = callState.troubleshootingSteps.find(s => s.keywords.includes('power'));
          if (powerStep && !powerStep.completed) {
            powerStep.completed = true;
            callState.completedSteps.push(powerStep.id);
          }
        }
        
        // Network verification completed
        if (line.toLowerCase().includes('kenneth_pizza_5g') || line.toLowerCase().includes('full signal')) {
          const networkStep = callState.troubleshootingSteps.find(s => s.keywords.includes('wifi') || s.keywords.includes('network'));
          if (networkStep && !networkStep.completed) {
            networkStep.completed = true;
            callState.completedSteps.push(networkStep.id);
          }
        }
        
        // Printer reboot completed
        if (line.toLowerCase().includes('back on') || line.toLowerCase().includes('green light came back')) {
          const rebootStep = callState.troubleshootingSteps.find(s => s.keywords.includes('reboot') || s.keywords.includes('unplug'));
          if (rebootStep && !rebootStep.completed) {
            rebootStep.completed = true;
            callState.completedSteps.push(rebootStep.id);
          }
        }
        
        // Settings navigation completed
        if (line.toLowerCase().includes('opening it now') || line.toLowerCase().includes('i see the printers')) {
          const settingsStep = callState.troubleshootingSteps.find(s => s.keywords.includes('settings'));
          if (settingsStep && !settingsStep.completed) {
            settingsStep.completed = true;
            callState.completedSteps.push(settingsStep.id);
          }
        }
        
        // Printer discovery completed
        if (line.toLowerCase().includes('epson tmm30') && line.toLowerCase().includes('showing up')) {
          const discoverStep = callState.troubleshootingSteps.find(s => s.keywords.includes('discover'));
          if (discoverStep && !discoverStep.completed) {
            discoverStep.completed = true;
            callState.completedSteps.push(discoverStep.id);
          }
        }
        
        // Connection completed
        if (line.toLowerCase().includes('connected') || line.toLowerCase().includes('tapping it')) {
          const connectStep = callState.troubleshootingSteps.find(s => s.keywords.includes('connect'));
          if (connectStep && !connectStep.completed) {
            connectStep.completed = true;
            callState.completedSteps.push(connectStep.id);
          }
        }
        
        // Final test completed - mark all remaining steps
        if (line.toLowerCase().includes('it\'s printing') || line.toLowerCase().includes('perfectly')) {
          callState.troubleshootingSteps.forEach(step => {
            if (!step.completed) {
              step.completed = true;
              if (!callState.completedSteps.includes(step.id)) {
                callState.completedSteps.push(step.id);
              }
            }
          });
        }
      }    // Emit updates to client
    socket.emit('transcript_update', {
      line,
      speaker: speaker || 'customer',
      timestamp,
      sentiment: sentimentResult
    });
    
    socket.emit('sentiment_update', {
      current: callState.currentSentiment,
      rolling: callState.rollingSentiment,
      comparative: sentimentResult.comparative,
      tokens: sentimentResult.tokens
    });
    
    socket.emit('steps_update', {
      steps: callState.troubleshootingSteps,
      completedCount: callState.completedSteps.length
    });
    
    console.log(`Processed [${speaker}]: "${line}" - Sentiment: ${sentimentResult.score.toFixed(2)}`);
  });

  // Handle step completion
  socket.on('complete_step', (stepId) => {
    if (!callState.completedSteps.includes(stepId)) {
      callState.completedSteps.push(stepId);
      
      // Mark step as completed
      const step = callState.troubleshootingSteps.find(s => s.id === stepId);
      if (step) {
        step.completed = true;
        step.completedAt = new Date();
      }
      
      socket.emit('step_completed', {
        stepId,
        completedSteps: callState.completedSteps,
        timestamp: new Date()
      });
      
      // Check if we need escalation
      if (callState.completedSteps.length >= 3 && callState.rollingSentiment < -0.3) {
        const escalationStep = {
          id: 'escalate',
          title: 'Escalate to Engineering',
          description: 'Customer still experiencing issues after multiple attempts',
          estimatedTime: '5-10 min',
          priority: 'high',
          keywords: ['escalation'],
          completed: false
        };
        
        if (!callState.troubleshootingSteps.find(s => s.id === 'escalate')) {
          callState.troubleshootingSteps.unshift(escalationStep);
          socket.emit('steps_update', {
            steps: callState.troubleshootingSteps,
            completedCount: callState.completedSteps.length
          });
        }
      }
    }
  });

  // Handle call end
  socket.on('end_call', () => {
    finalizCall(socket.id, callState);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    if (callState.isActive) {
      finalizCall(socket.id, callState);
    }
    activeCalls.delete(socket.id);
  });
});

function finalizCall(socketId, callState) {
  const endTime = new Date();
  const duration = Math.round((endTime - callState.startTime) / 1000);
  
  const summary = {
    id: socketId,
    startTime: callState.startTime,
    endTime: endTime,
    duration: duration,
    transcript: callState.transcript,
    overallSentiment: callState.rollingSentiment,
    issueResolved: callState.rollingSentiment > 0,
    stepsCompleted: callState.completedSteps.length,
    totalSteps: callState.troubleshootingSteps.length,
    completedSteps: callState.troubleshootingSteps.filter(s => s.completed),
    troubleshootingPath: callState.troubleshootingSteps.map(s => ({
      title: s.title,
      completed: s.completed,
      completedAt: s.completedAt
    })),
    recommendedFollowUp: generateFollowUpActions(callState),
    agentNotes: ''
  };
  
  // Save to database
  saveCallSummary(summary);
  
  // Send final summary to client
  const socket = io.sockets.sockets.get(socketId);
  if (socket) {
    socket.emit('call_ended', {
      summary: summary,
      message: 'Call has been finalized'
    });
  }
  
  callState.isActive = false;
  console.log(`Call ${socketId} finalized - Duration: ${duration}s`);
}

function generateFollowUpActions(callState) {
  const actions = [];
  
  if (callState.rollingSentiment < 0) {
    actions.push('Follow up with customer in 24 hours');
    actions.push('Review troubleshooting process');
  }
  
  if (callState.completedSteps.length < 2) {
    actions.push('Provide additional training materials');
  }
  
  if (callState.rollingSentiment > 0.5) {
    actions.push('Request customer feedback/review');
  }
  
  return actions;
}

function saveCallSummary(summary) {
  const dbPath = path.join(__dirname, 'db_calls.json');
  let calls = [];
  
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      calls = JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading calls database:', error);
  }
  
  calls.push(summary);
  
  try {
    fs.writeFileSync(dbPath, JSON.stringify(calls, null, 2));
    console.log('Call summary saved to database');
  } catch (error) {
    console.error('Error saving call summary:', error);
  }
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🍕 Pick My Brain server running on port ${PORT}`);
  console.log(`🚀 Socket.io server ready for connections`);
});