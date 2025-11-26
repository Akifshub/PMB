import { io } from 'socket.io-client';

class SocketAPI {
  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  connect() {
    if (!this.socket) {
      console.log('🔌 Attempting to connect to server at http://localhost:3001');
      this.socket = io('http://localhost:3001', {
        transports: ['websocket', 'polling'],
        forceNew: false,
        reconnection: true,
        timeout: 60000,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5
      });

      this.socket.on('connect', () => {
        console.log('✅ Connected to PMB server');
        this.isConnected = true;
      });

      this.socket.on('disconnect', () => {
        console.log('❌ Disconnected from PMB server');
        this.isConnected = false;
      });

      this.socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        this.isConnected = false;
      });
    }

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Call management
  startDemoCall() {
    if (this.socket) {
      this.socket.emit('start_demo_call');
    }
  }

  endCall() {
    if (this.socket) {
      this.socket.emit('end_call');
    }
  }

  // Step management
  completeStep(stepId) {
    if (this.socket) {
      this.socket.emit('complete_step', stepId);
    }
  }

  // Event listeners
  onCallStarted(callback) {
    if (this.socket) {
      this.socket.on('call_started', callback);
    }
  }

  onTranscriptUpdate(callback) {
    if (this.socket) {
      this.socket.on('transcript_update', callback);
    }
  }

  onSentimentUpdate(callback) {
    if (this.socket) {
      this.socket.on('sentiment_update', callback);
    }
  }

  onStepsUpdate(callback) {
    if (this.socket) {
      this.socket.on('steps_update', callback);
    }
  }

  onStepCompleted(callback) {
    if (this.socket) {
      this.socket.on('step_completed', callback);
    }
  }

  onCallEnded(callback) {
    if (this.socket) {
      this.socket.on('call_ended', callback);
    }
  }

  onDemoCallFinished(callback) {
    if (this.socket) {
      this.socket.on('demo_call_finished', callback);
    }
  }

  // Get socket instance
  getSocket() {
    return this.socket;
  }

  // Remove listeners
  off(event) {
    if (this.socket) {
      this.socket.off(event);
    }
  }
}

export default new SocketAPI();