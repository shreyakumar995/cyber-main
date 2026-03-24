const express = require('express');
const router = express.Router();
const SecurityChatbot = require('../services/securityChatbot');

const chatbot = new SecurityChatbot();

// Chat with the security assistant
router.post('/chat', async (req, res) => {
  try {
    const { message, userId, companyId, context } = req.body;
    
    if (!message) {
      return res.status(400).json({ 
        error: 'Message is required' 
      });
    }

    const response = await chatbot.processMessage({
      message,
      userId: userId || 'anonymous',
      companyId: companyId || 'default',
      context: context || {}
    });

    res.json(response);
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({ 
      error: 'Failed to process message' 
    });
  }
});

// Get quick security tips
router.get('/tips', async (req, res) => {
  try {
    const { category } = req.query;
    const tips = await chatbot.getSecurityTips(category);
    res.json(tips);
  } catch (error) {
    console.error('Security tips error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve security tips' 
    });
  }
});

// Get security FAQ
router.get('/faq', async (req, res) => {
  try {
    const { topic } = req.query;
    const faq = await chatbot.getFAQ(topic);
    res.json(faq);
  } catch (error) {
    console.error('FAQ error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve FAQ' 
    });
  }
});

// Report security incident
router.post('/report-incident', async (req, res) => {
  try {
    const { userId, companyId, incidentType, description, severity } = req.body;
    
    if (!userId || !companyId || !incidentType || !description) {
      return res.status(400).json({ 
        error: 'Missing required fields: userId, companyId, incidentType, description' 
      });
    }

    const report = await chatbot.reportIncident({
      userId,
      companyId,
      incidentType,
      description,
      severity: severity || 'medium'
    });

    res.json(report);
  } catch (error) {
    console.error('Incident report error:', error);
    res.status(500).json({ 
      error: 'Failed to report incident' 
    });
  }
});

// Get incident guidance
router.get('/incident-guidance/:incidentType', async (req, res) => {
  try {
    const { incidentType } = req.params;
    const guidance = await chatbot.getIncidentGuidance(incidentType);
    res.json(guidance);
  } catch (error) {
    console.error('Incident guidance error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve incident guidance' 
    });
  }
});

// Get conversation history
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 10 } = req.query;
    
    const history = await chatbot.getConversationHistory(userId, limit);
    res.json(history);
  } catch (error) {
    console.error('Conversation history error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve conversation history' 
    });
  }
});

module.exports = router;
