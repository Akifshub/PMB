# Pick My Brain – Hackathon Prototype (Slice)

An AI support agent tool for real-time phone calls with animated pizza slice character that responds to customer sentiment.

## Features

- 🍕 Animated pizza slice character that changes color based on sentiment
- 📞 Real-time transcript streaming via Socket.io
- 🧠 AI-powered troubleshooting with dynamic step prioritization
- 📊 Live sentiment analysis and call statistics
- 🎯 Demo call scenario with realistic customer interaction

## Tech Stack

**Backend:**
- Node.js (Express)
- Socket.io for real-time communication
- Sentiment analysis
- JSON-based mock data storage

**Frontend:**
- React + Vite
- TailwindCSS
- Socket.io-client
- SVG + CSS animations

## Getting Started

### 1. Install Backend Dependencies
```bash
cd server
npm install
```

### 2. Install Frontend Dependencies
```bash
cd client
npm install
```

### 3. Start the Backend Server
```bash
cd server
node index.js
```

### 4. Start the Frontend Development Server
```bash
cd client
npm run dev
```

### 5. Run Demo Call
Open the application in your browser and click "Start Demo Call" to see the system in action!

## Project Structure

```
PMB/
├── README.md
├── server/
│   ├── package.json
│   ├── index.js
│   ├── sentiment.js
│   ├── troubleshooter.js
│   ├── simulate_transcript.js
│   ├── mock_knowledge/
│   │   └── knowledge.json
│   └── db_calls.json
└── client/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── postcss.config.js
    ├── tailwind.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api/
        │   └── socket.js
        ├── components/
        │   ├── TranscriptPanel.jsx
        │   ├── TroubleshootPanel.jsx
        │   ├── PizzaCharacter.jsx
        │   └── StatsPanel.jsx
        └── styles/
            └── tailwind.css
```

## Character States

The pizza slice character changes based on sentiment:
- 🟢 **Green**: Positive sentiment (>= 0.5)
- 🟡 **Yellow**: Neutral/Working (0.2 - 0.49)
- 🟠 **Orange**: Concerned (-0.5 - 0.19)
- 🔴 **Red**: Unhappy customer (<= -0.5)

## Demo Call Features

- Realistic customer interaction scenario
- Real-time sentiment analysis
- Dynamic troubleshooting step prioritization
- Automatic call summary generation
- Pizza character animations responding to mood

Enjoy troubleshooting with your animated pizza slice assistant! 🍕