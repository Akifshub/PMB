// Demo transcript simulation - Realistic TMm30 Printer Support Call
const mockCallScript = [
  { time: 0, speaker: 'agent', text: "Hi! Thanks for calling Slice support. What's going on today?", sentiment: 50 },
  { time: 3, speaker: 'customer', text: "My Epson TMm30 printer isn't working. It says offline on the Slice register app.", sentiment: 40 },
  { time: 8, speaker: 'agent', text: "Okay, I can help with that. Let's check a few things. First, is the printer powered on?", sentiment: 42 },
  { time: 12, speaker: 'customer', text: "Yes, it's on. The light is green.", sentiment: 38 },
  { time: 15, speaker: 'agent', text: "Good. Now can you check if your iPad is connected to the Slice WiFi network?", sentiment: 40 },
  { time: 19, speaker: 'customer', text: "Let me see... Yeah, it says I'm on 'SliceNetwork5G'", sentiment: 42 },
  { time: 23, speaker: 'agent', text: "Perfect. Now let's try rebooting the printer. Unplug it, wait 10 seconds, then plug it back in.", sentiment: 45 },
  { time: 28, speaker: 'customer', text: "Okay, doing that now... It's back on.", sentiment: 48 },
  { time: 33, speaker: 'agent', text: "Great! Now go to Settings in the Slice app, then tap Printers, and hit 'Discover Printers'.", sentiment: 52 },
  { time: 38, speaker: 'customer', text: "I'm in Settings... okay found Printers... clicking Discover now.", sentiment: 55 },
  { time: 43, speaker: 'customer', text: "It found it! TMm30 is showing up now!", sentiment: 75 },
  { time: 46, speaker: 'agent', text: "Awesome! Tap on it to connect, then try printing a test receipt.", sentiment: 78 },
  { time: 50, speaker: 'customer', text: "It's printing! Perfect! Thank you so much!", sentiment: 90 },
  { time: 53, speaker: 'agent', text: "You're welcome! If it goes offline again, just repeat those steps - reboot and rediscover.", sentiment: 92 }
];

let activeDemo = null; // Track active demo globally

function startDemoTranscript(socket, callState) {
  let currentIndex = 0;
  
  // Store demo state globally so it persists across disconnections
  activeDemo = {
    socket: socket,
    callState: callState,
    currentIndex: 0,
    isRunning: true
  };
  
  function sendNextLine() {
    if (!activeDemo || !activeDemo.isRunning || activeDemo.currentIndex >= mockCallScript.length) {
      return;
    }
    
    const dialogLine = mockCallScript[activeDemo.currentIndex];
    const timestamp = new Date();
    
    // Use sentiment from mock script (convert from 0-100 to 0-1 range)
    const sentimentScore = dialogLine.sentiment / 100;
    
    // Process transcript line internally
    const transcriptData = {
      line: dialogLine.text,
      speaker: dialogLine.speaker,
      timestamp: timestamp,
      sentiment: { score: (sentimentScore - 0.5) * 2 } // Convert to -1 to 1 range
    };
    
    // Emit to ALL connected clients, not just the original socket
    if (activeDemo.socket && activeDemo.socket.connected) {
      activeDemo.socket.emit('transcript_update', transcriptData);
    }
    // Also broadcast to all clients in case of reconnections
    activeDemo.socket.broadcast.emit('transcript_update', transcriptData);
    
    // Update sentiment
    const sentimentData = {
      current: (sentimentScore - 0.5) * 2,
      rolling: (sentimentScore - 0.5) * 2,
      comparative: sentimentScore - 0.5
    };
    if (activeDemo.socket && activeDemo.socket.connected) {
      activeDemo.socket.emit('sentiment_update', sentimentData);
    }
    activeDemo.socket.broadcast.emit('sentiment_update', sentimentData);
    
    // Emit troubleshooting steps based on conversation progress
    const stepToComplete = getStepForTranscriptLine(activeDemo.currentIndex, dialogLine.text);
    if (stepToComplete) {
      if (activeDemo.socket && activeDemo.socket.connected) {
        activeDemo.socket.emit('step_completed', stepToComplete);
      }
      activeDemo.socket.broadcast.emit('step_completed', stepToComplete);
    }
      
    console.log(`Demo transcript [${activeDemo.currentIndex + 1}/${mockCallScript.length}] ${dialogLine.speaker}: "${dialogLine.text}" (sentiment: ${sentimentScore})`);
    
    activeDemo.currentIndex++;
    
    // Schedule next line (2-3 seconds delay for realistic timing)
    const delay = 2000 + Math.random() * 1000;
    setTimeout(sendNextLine, delay);
    
    // Check if demo is complete
    if (activeDemo.currentIndex >= mockCallScript.length) {
      console.log('Demo transcript completed');
      
      // Wait a moment then end the call
      setTimeout(() => {
        activeDemo.isRunning = false;
        if (activeDemo.socket && activeDemo.socket.connected) {
          activeDemo.socket.emit('demo_call_finished');
        }
        activeDemo.socket.broadcast.emit('demo_call_finished');
        activeDemo = null; // Reset demo state
      }, 3000);
    }
  }
  
  // Start sending lines after a brief delay
  setTimeout(() => {
    console.log('Starting TMm30 printer support demo...');
    sendNextLine();
  }, 1000);
}

// Alternative manual transcript control (for testing)
function sendManualTranscriptLine(socket, line, callState) {
  if (callState.isActive) {
    const timestamp = new Date();
    
    socket.emit('process_transcript_line', {
      line: line,
      timestamp: timestamp
    });
    
    return true;
  }
  return false;
}

// Map conversation lines to troubleshooting steps
function getStepForTranscriptLine(lineIndex, text) {
  const stepMappings = {
    3: { // Customer confirms printer is on with green light
      id: 'step_1',
      title: 'Verify printer is powered on',
      description: 'Confirmed: Epson TMm30 printer is powered on with green status light',
      category: 'printer_hardware',
      priority: 'high',
      completed: true
    },
    5: { // Customer confirms WiFi connection
      id: 'step_2',
      title: 'Check iPad connected to Slice WiFi',
      description: 'Verified: iPad connected to SliceNetwork5G with stable connection',
      category: 'network_connection', 
      priority: 'high',
      completed: true
    },
    7: { // Customer reboots printer
      id: 'step_3',
      title: 'Reboot the Epson TMm30 printer',
      description: 'Completed: Power cycled printer - unplugged for 10 seconds and restarted',
      category: 'printer_hardware',
      priority: 'high', 
      completed: true
    },
    9: { // Customer navigates to Settings > Printers
      id: 'step_4',
      title: 'Go to Settings > Printers in Slice app',
      description: 'Navigated: Successfully accessed printer settings in Slice application',
      category: 'app_navigation',
      priority: 'medium',
      completed: true
    },
    10: { // Customer discovers printers
      id: 'step_5',
      title: 'Tap "Discover Printers" button',
      description: 'Executed: Printer discovery scan initiated and TMm30 detected',
      category: 'printer_discovery',
      priority: 'medium',
      completed: true
    },
    11: { // Printer connects successfully  
      id: 'step_6',
      title: 'Connect to discovered TMm30 printer',
      description: 'Connected: Successfully established connection to TMm30 printer',
      category: 'printer_connection',
      priority: 'medium',
      completed: true
    },
    12: { // Test print successful
      id: 'step_7', 
      title: 'Print test receipt to verify',
      description: 'Verified: Test receipt printed successfully - printer fully operational',
      category: 'printer_testing',
      priority: 'low',
      completed: true
    }
  };
  
  return stepMappings[lineIndex] || null;
}

// Function to resume demo for reconnected clients
function resumeDemoForClient(socket) {
  if (activeDemo && activeDemo.isRunning) {
    console.log('Resuming demo for reconnected client');
    
    // Send all previous transcript lines
    for (let i = 0; i < activeDemo.currentIndex; i++) {
      const dialogLine = mockCallScript[i];
      const sentimentScore = dialogLine.sentiment / 100;
      
      socket.emit('transcript_update', {
        line: dialogLine.text,
        speaker: dialogLine.speaker,
        timestamp: new Date(),
        sentiment: { score: (sentimentScore - 0.5) * 2 }
      });
      
      // Send completed steps
      const stepToComplete = getStepForTranscriptLine(i, dialogLine.text);
      if (stepToComplete) {
        socket.emit('step_completed', stepToComplete);
      }
    }
    
    // Update active demo socket to new connection
    activeDemo.socket = socket;
  }
}

module.exports = {
  startDemoTranscript,
  sendManualTranscriptLine,
  mockCallScript,
  getStepForTranscriptLine,
  resumeDemoForClient
};