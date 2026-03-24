const SecurityDashboard = require('../services/securityDashboard');

describe('SecurityDashboard', () => {
    let dashboard;

    beforeEach(() => {
        dashboard = new SecurityDashboard();
    });

    describe('Security Health Score', () => {
        test('should return health score for demo company', async () => {
            const healthScore = await dashboard.getSecurityHealthScore('demo-company-001');

            expect(healthScore).toBeDefined();
            expect(healthScore.companyId).toBe('demo-company-001');
            expect(healthScore.score).toBe(75);
            expect(healthScore.level).toBe('good');
            expect(healthScore.breakdown).toBeDefined();
            expect(healthScore.breakdown.emailSecurity).toBe(68); // 75 * 0.9
        });

        test('should create default company for new company ID', async () => {
            const healthScore = await dashboard.getSecurityHealthScore('new-company');

            expect(healthScore).toBeDefined();
            expect(healthScore.companyId).toBe('new-company');
            expect(healthScore.score).toBe(60);
            expect(healthScore.level).toBe('poor');
        });

        test('should classify health levels correctly', () => {
            expect(dashboard.getHealthLevel(95)).toBe('excellent');
            expect(dashboard.getHealthLevel(85)).toBe('good');
            expect(dashboard.getHealthLevel(75)).toBe('fair');
            expect(dashboard.getHealthLevel(65)).toBe('poor');
            expect(dashboard.getHealthLevel(55)).toBe('critical');
        });
    });

    describe('Security Metrics', () => {
        test('should return metrics for demo company', async () => {
            const metrics = await dashboard.getSecurityMetrics('demo-company-001', '30d');

            expect(metrics).toBeDefined();
            expect(metrics.companyId).toBe('demo-company-001');
            expect(metrics.timeframe).toBe('30d');
            expect(metrics.metrics).toBeDefined();
            expect(metrics.metrics.totalThreats).toBe(45);
            expect(metrics.metrics.phishingAttempts).toBe(12);
            expect(metrics.metrics.trainingCompletions).toBe(23);
        });

        test('should handle different timeframes', async () => {
            const metrics7d = await dashboard.getSecurityMetrics('demo-company-001', '7d');
            const metrics90d = await dashboard.getSecurityMetrics('demo-company-001', '90d');

            expect(metrics7d.timeframe).toBe('7d');
            expect(metrics90d.timeframe).toBe('90d');
        });

        test('should calculate trends correctly', () => {
            const trends = {
                phishingTrend: [5, 8, 12, 10, 15, 12, 8],
                trainingTrend: [20, 25, 30, 28, 35, 40, 45],
                incidentTrend: [2, 1, 3, 2, 1, 2, 1]
            };

            const calculatedTrends = dashboard.calculateTrends(trends, 7);

            expect(calculatedTrends.phishing.current).toBe(8);
            expect(calculatedTrends.phishing.previous).toBe(12);
            expect(calculatedTrends.phishing.change).toBe(-33); // (8-12)/12 * 100
        });
    });

    describe('Threat Alerts', () => {
        test('should return active alerts for demo company', async () => {
            const alerts = await dashboard.getThreatAlerts('demo-company-001', 'active');

            expect(alerts).toBeDefined();
            expect(alerts.companyId).toBe('demo-company-001');
            expect(alerts.status).toBe('active');
            expect(alerts.alerts).toHaveLength(2);
            expect(alerts.summary.total).toBe(2);
            expect(alerts.summary.high).toBe(1);
            expect(alerts.summary.medium).toBe(1);
        });

        test('should return all alerts when status is all', async () => {
            const alerts = await dashboard.getThreatAlerts('demo-company-001', 'all');

            expect(alerts.status).toBe('all');
            expect(alerts.alerts.length).toBeGreaterThanOrEqual(2);
        });

        test('should include time ago in alert data', async () => {
            const alerts = await dashboard.getThreatAlerts('demo-company-001', 'active');

            expect(alerts.alerts[0]).toHaveProperty('timeAgo');
            expect(alerts.alerts[0].timeAgo).toContain('hours ago');
        });
    });

    describe('Awareness Scores', () => {
        test('should return awareness scores for demo company', async () => {
            const awareness = await dashboard.getAwarenessScores('demo-company-001');

            expect(awareness).toBeDefined();
            expect(awareness.companyId).toBe('demo-company-001');
            expect(awareness.overall.averageScore).toBe(78);
            expect(awareness.overall.departmentScores).toBeDefined();
            expect(awareness.topPerformers).toBeDefined();
            expect(awareness.areasForImprovement).toBeDefined();
        });

        test('should identify top performing departments', () => {
            const departmentScores = {
                'IT': 92,
                'HR': 85,
                'Finance': 88,
                'Sales': 65,
                'Marketing': 70
            };

            const topPerformers = dashboard.getTopPerformers(departmentScores);

            expect(topPerformers).toHaveLength(3);
            expect(topPerformers[0].department).toBe('IT');
            expect(topPerformers[0].score).toBe(92);
        });

        test('should identify areas for improvement', () => {
            const departmentScores = {
                'IT': 92,
                'HR': 85,
                'Finance': 88,
                'Sales': 65,
                'Marketing': 70
            };

            const areasForImprovement = dashboard.getAreasForImprovement(departmentScores);

            expect(areasForImprovement).toHaveLength(2);
            expect(areasForImprovement[0].department).toBe('Sales');
            expect(areasForImprovement[0].score).toBe(65);
        });
    });

    describe('Security Recommendations', () => {
        test('should generate recommendations for demo company', async () => {
            const recommendations = await dashboard.getSecurityRecommendations('demo-company-001');

            expect(recommendations).toBeDefined();
            expect(recommendations.companyId).toBe('demo-company-001');
            expect(recommendations.recommendations).toBeDefined();
            expect(recommendations.summary).toBeDefined();
        });

        test('should generate high priority recommendations for low health score', async () => {
            const recommendations = await dashboard.getSecurityRecommendations('new-company');

            expect(recommendations.recommendations.length).toBeGreaterThan(0);
            const highPriorityRecs = recommendations.recommendations.filter(r => r.priority === 'high');
            expect(highPriorityRecs.length).toBeGreaterThan(0);
        });
    });

    describe('Security Incidents', () => {
        test('should return incidents for demo company', async () => {
            const incidents = await dashboard.getSecurityIncidents('demo-company-001', 5);

            expect(incidents).toBeDefined();
            expect(incidents.companyId).toBe('demo-company-001');
            expect(incidents.incidents).toBeDefined();
            expect(incidents.incidents.length).toBeLessThanOrEqual(5);
            expect(incidents.summary).toBeDefined();
        });

        test('should include time ago in incident data', async () => {
            const incidents = await dashboard.getSecurityIncidents('demo-company-001', 2);

            if (incidents.incidents.length > 0) {
                expect(incidents.incidents[0]).toHaveProperty('timeAgo');
            }
        });
    });

    describe('Compliance Status', () => {
        test('should return compliance status for demo company', async () => {
            const compliance = await dashboard.getComplianceStatus('demo-company-001');

            expect(compliance).toBeDefined();
            expect(compliance.companyId).toBe('demo-company-001');
            expect(compliance.compliance).toBeDefined();
            expect(compliance.compliance.gdpr).toBe(85);
            expect(compliance.compliance.iso27001).toBe(70);
            expect(compliance.compliance.pci).toBe(90);
            expect(compliance.status).toBe('good');
            expect(compliance.requirements).toBeDefined();
        });

        test('should classify overall compliance status correctly', () => {
            const compliance = {
                gdpr: 85,
                iso27001: 70,
                pci: 90
            };

            const status = dashboard.getOverallComplianceStatus(compliance);
            expect(status).toBe('good');
        });
    });

    describe('Security Settings', () => {
        test('should update security settings', async () => {
            const settings = {
                emailSecurity: true,
                trainingRequired: false,
                alertThreshold: 80
            };

            const result = await dashboard.updateSecuritySettings('demo-company-001', settings);

            expect(result).toBeDefined();
            expect(result.companyId).toBe('demo-company-001');
            expect(result.settings).toBeDefined();
            expect(result.updated).toBeDefined();
        });
    });

    describe('Security Trends', () => {
        test('should return trends for demo company', async () => {
            const trends = await dashboard.getSecurityTrends('demo-company-001', '7d');

            expect(trends).toBeDefined();
            expect(trends.companyId).toBe('demo-company-001');
            expect(trends.period).toBe('7d');
            expect(trends.trends).toBeDefined();
            expect(trends.trends.phishing).toBeDefined();
            expect(trends.trends.training).toBeDefined();
            expect(trends.trends.incidents).toBeDefined();
        });
    });

    describe('Utility Functions', () => {
        test('should convert timeframes to days correctly', () => {
            expect(dashboard.getTimeframeDays('1d')).toBe(1);
            expect(dashboard.getTimeframeDays('7d')).toBe(7);
            expect(dashboard.getTimeframeDays('30d')).toBe(30);
            expect(dashboard.getTimeframeDays('90d')).toBe(90);
            expect(dashboard.getTimeframeDays('1y')).toBe(365);
            expect(dashboard.getTimeframeDays('invalid')).toBe(30); // default
        });

        test('should calculate percentage change correctly', () => {
            expect(dashboard.calculatePercentageChange(10, 5)).toBe(100);
            expect(dashboard.calculatePercentageChange(5, 10)).toBe(-50);
            expect(dashboard.calculatePercentageChange(10, 0)).toBe(10);
            expect(dashboard.calculatePercentageChange(0, 0)).toBe(0);
        });
    });
});
