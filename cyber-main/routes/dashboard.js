const express = require('express');
const router = express.Router();
const SecurityDashboard = require('../services/securityDashboard');

const dashboard = new SecurityDashboard();

// Get overall security health score
router.get('/health-score/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const healthScore = await dashboard.getSecurityHealthScore(companyId);
    res.json(healthScore);
  } catch (error) {
    console.error('Health score error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve security health score' 
    });
  }
});

// Get security metrics
router.get('/metrics/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const { timeframe = '30d' } = req.query;
    
    const metrics = await dashboard.getSecurityMetrics(companyId, timeframe);
    res.json(metrics);
  } catch (error) {
    console.error('Security metrics error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve security metrics' 
    });
  }
});

// Get threat alerts
router.get('/alerts/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const { status = 'active' } = req.query;
    
    const alerts = await dashboard.getThreatAlerts(companyId, status);
    res.json(alerts);
  } catch (error) {
    console.error('Threat alerts error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve threat alerts' 
    });
  }
});

// Get employee security awareness scores
router.get('/awareness/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const awareness = await dashboard.getAwarenessScores(companyId);
    res.json(awareness);
  } catch (error) {
    console.error('Awareness scores error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve awareness scores' 
    });
  }
});

// Get security recommendations
router.get('/recommendations/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const recommendations = await dashboard.getSecurityRecommendations(companyId);
    res.json(recommendations);
  } catch (error) {
    console.error('Security recommendations error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve security recommendations' 
    });
  }
});

// Get incident timeline
router.get('/incidents/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const { limit = 10 } = req.query;
    
    const incidents = await dashboard.getSecurityIncidents(companyId, limit);
    res.json(incidents);
  } catch (error) {
    console.error('Security incidents error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve security incidents' 
    });
  }
});

// Get compliance status
router.get('/compliance/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const compliance = await dashboard.getComplianceStatus(companyId);
    res.json(compliance);
  } catch (error) {
    console.error('Compliance status error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve compliance status' 
    });
  }
});

// Update security settings
router.post('/settings/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const settings = req.body;
    
    const result = await dashboard.updateSecuritySettings(companyId, settings);
    res.json(result);
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ 
      error: 'Failed to update security settings' 
    });
  }
});

// Get security trends
router.get('/trends/:companyId', async (req, res) => {
  try {
    const { companyId } = req.params;
    const { period = '7d' } = req.query;
    
    const trends = await dashboard.getSecurityTrends(companyId, period);
    res.json(trends);
  } catch (error) {
    console.error('Security trends error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve security trends' 
    });
  }
});

module.exports = router;
