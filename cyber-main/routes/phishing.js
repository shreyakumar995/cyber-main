const express = require('express');
const router = express.Router();
const PhishingDetector = require('../services/phishingDetector');
const { validateEmail, validateUrl } = require('../utils/validators');

const phishingDetector = new PhishingDetector();

// Detect phishing in email content
router.post('/detect-email', async (req, res) => {
  try {
    const { subject, body, sender, attachments } = req.body;
    
    if (!subject || !body || !sender) {
      return res.status(400).json({ 
        error: 'Missing required fields: subject, body, sender' 
      });
    }

    // Validate email format
    if (!validateEmail(sender)) {
      return res.status(400).json({ 
        error: 'Invalid sender email format' 
      });
    }

    const result = await phishingDetector.analyzeEmail({
      subject,
      body,
      sender,
      attachments: attachments || []
    });

    res.json({
      isPhishing: result.isPhishing,
      confidence: result.confidence,
      riskLevel: result.riskLevel,
      threats: result.threats,
      recommendations: result.recommendations,
      analysis: result.analysis
    });

  } catch (error) {
    console.error('Phishing detection error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze email for phishing' 
    });
  }
});

// Detect phishing in URL
router.post('/detect-url', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ 
        error: 'URL is required' 
      });
    }

    if (!validateUrl(url)) {
      return res.status(400).json({ 
        error: 'Invalid URL format' 
      });
    }

    const result = await phishingDetector.analyzeUrl(url);

    res.json({
      isPhishing: result.isPhishing,
      confidence: result.confidence,
      riskLevel: result.riskLevel,
      threats: result.threats,
      recommendations: result.recommendations,
      analysis: result.analysis
    });

  } catch (error) {
    console.error('URL phishing detection error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze URL for phishing' 
    });
  }
});

// Get phishing statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await phishingDetector.getStatistics();
    res.json(stats);
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve phishing statistics' 
    });
  }
});

// Report false positive/negative
router.post('/report', async (req, res) => {
  try {
    const { type, content, isPhishing, actualResult } = req.body;
    
    if (!type || !content || isPhishing === undefined || actualResult === undefined) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      });
    }

    await phishingDetector.reportFeedback({
      type,
      content,
      isPhishing,
      actualResult
    });

    res.json({ 
      message: 'Feedback recorded successfully' 
    });

  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ 
      error: 'Failed to record feedback' 
    });
  }
});

module.exports = router;
