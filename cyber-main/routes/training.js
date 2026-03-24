const express = require('express');
const router = express.Router();
const TrainingManager = require('../services/trainingManager');

const trainingManager = new TrainingManager();

// Get all available training modules
router.get('/modules', async (req, res) => {
  try {
    const modules = await trainingManager.getTrainingModules();
    res.json(modules);
  } catch (error) {
    console.error('Training modules error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve training modules' 
    });
  }
});

// Get specific training module
router.get('/modules/:moduleId', async (req, res) => {
  try {
    const { moduleId } = req.params;
    const module = await trainingManager.getTrainingModule(moduleId);
    
    if (!module) {
      return res.status(404).json({ 
        error: 'Training module not found' 
      });
    }
    
    res.json(module);
  } catch (error) {
    console.error('Training module error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve training module' 
    });
  }
});

// Start a training session
router.post('/start', async (req, res) => {
  try {
    const { userId, moduleId, companyId } = req.body;
    
    if (!userId || !moduleId || !companyId) {
      return res.status(400).json({ 
        error: 'Missing required fields: userId, moduleId, companyId' 
      });
    }

    const session = await trainingManager.startTrainingSession({
      userId,
      moduleId,
      companyId
    });

    res.json(session);
  } catch (error) {
    console.error('Start training error:', error);
    res.status(500).json({ 
      error: 'Failed to start training session' 
    });
  }
});

// Submit training quiz answers
router.post('/submit-quiz', async (req, res) => {
  try {
    const { sessionId, answers } = req.body;
    
    if (!sessionId || !answers) {
      return res.status(400).json({ 
        error: 'Missing required fields: sessionId, answers' 
      });
    }

    const result = await trainingManager.submitQuizAnswers(sessionId, answers);
    res.json(result);
  } catch (error) {
    console.error('Submit quiz error:', error);
    res.status(500).json({ 
      error: 'Failed to submit quiz answers' 
    });
  }
});

// Complete training module
router.post('/complete', async (req, res) => {
  try {
    const { sessionId } = req.body;
    
    if (!sessionId) {
      return res.status(400).json({ 
        error: 'Session ID is required' 
      });
    }

    const result = await trainingManager.completeTraining(sessionId);
    res.json(result);
  } catch (error) {
    console.error('Complete training error:', error);
    res.status(500).json({ 
      error: 'Failed to complete training' 
    });
  }
});

// Get user's training progress
router.get('/progress/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const progress = await trainingManager.getUserProgress(userId);
    res.json(progress);
  } catch (error) {
    console.error('Training progress error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve training progress' 
    });
  }
});

// Get company training statistics
router.get('/stats/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const stats = await trainingManager.getCompanyStats(companyId);
    res.json(stats);
  } catch (error) {
    console.error('Training stats error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve training statistics' 
    });
  }
});

// Generate phishing simulation
router.post('/simulate-phishing', async (req, res) => {
  try {
    const { companyId, targetEmails, simulationType } = req.body;
    
    if (!companyId || !targetEmails || !Array.isArray(targetEmails)) {
      return res.status(400).json({ 
        error: 'Missing required fields: companyId, targetEmails (array)' 
      });
    }

    const simulation = await trainingManager.generatePhishingSimulation({
      companyId,
      targetEmails,
      simulationType: simulationType || 'basic'
    });

    res.json(simulation);
  } catch (error) {
    console.error('Phishing simulation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate phishing simulation' 
    });
  }
});

// Get simulation results
router.get('/simulation/:simulationId/results', async (req, res) => {
  try {
    const { simulationId } = req.params;
    const results = await trainingManager.getSimulationResults(simulationId);
    res.json(results);
  } catch (error) {
    console.error('Simulation results error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve simulation results' 
    });
  }
});

module.exports = router;
