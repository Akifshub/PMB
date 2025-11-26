const fs = require('fs');
const path = require('path');

// Load knowledge base
function loadKnowledgeBase() {
  try {
    const knowledgePath = path.join(__dirname, 'mock_knowledge', 'knowledge.json');
    const data = fs.readFileSync(knowledgePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading knowledge base:', error);
    return { troubleshootingSteps: [] };
  }
}

function getTroubleshootingSteps() {
  const knowledge = loadKnowledgeBase();
  return knowledge.troubleshootingSteps.map((step, index) => ({
    ...step,
    id: `step_${index + 1}`,
    completed: false,
    matchedKeywords: [],
    priorityScore: step.basePriority || 0
  }));
}

function updateStepPriority(steps, transcriptLine, sentimentScore, completedStepsCount) {
  const line = transcriptLine.toLowerCase();
  
  // Update priority based on keyword matches and sentiment
  steps.forEach(step => {
    let priorityBoost = 0;
    const matchedKeywords = [];
    
    // Check for keyword matches
    step.keywords.forEach(keyword => {
      if (line.includes(keyword.toLowerCase())) {
        matchedKeywords.push(keyword);
        priorityBoost += 10;
      }
    });
    
    step.matchedKeywords = matchedKeywords;
    
    // Boost priority based on sentiment (worse sentiment = higher priority)
    if (sentimentScore < -0.3) {
      priorityBoost += 5;
    } else if (sentimentScore < 0) {
      priorityBoost += 2;
    }
    
    // Update priority score
    step.priorityScore = (step.basePriority || 0) + priorityBoost;
    
    // Set priority level based on score
    if (step.priorityScore >= 15) {
      step.priority = 'critical';
    } else if (step.priorityScore >= 10) {
      step.priority = 'high';
    } else if (step.priorityScore >= 5) {
      step.priority = 'medium';
    } else {
      step.priority = 'low';
    }
  });
  
  // Sort by priority score (highest first), but keep completed steps at bottom
  return steps.sort((a, b) => {
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    return b.priorityScore - a.priorityScore;
  });
}

function detectIssueCategory(transcriptLine) {
  const line = transcriptLine.toLowerCase();
  
  if (line.includes('tmm30') || line.includes('printer') || line.includes('epson')) {
    return 'printer_hardware';
  }
  
  if (line.includes('offline') || line.includes('not working') || line.includes('isn\'t working')) {
    return 'printer_connection';
  }
  
  if (line.includes('wifi') || line.includes('network') || line.includes('slice') && line.includes('network')) {
    return 'network_connection';
  }
  
  if (line.includes('settings') || line.includes('app') || line.includes('discover')) {
    return 'app_navigation';
  }
  
  if (line.includes('printing') || line.includes('print') || line.includes('receipt')) {
    return 'printer_testing';
  }
  
  return 'general';
}

module.exports = {
  getTroubleshootingSteps,
  updateStepPriority,
  detectIssueCategory,
  loadKnowledgeBase
};