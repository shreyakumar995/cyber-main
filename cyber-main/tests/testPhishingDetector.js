const PhishingDetector = require('../services/phishingDetector');
const { samplePhishingEmails, sampleSuspiciousUrls } = require('../data/sampleData');

describe('PhishingDetector', () => {
    let detector;

    beforeEach(() => {
        detector = new PhishingDetector();
    });

    describe('Email Analysis', () => {
        test('should detect phishing email with urgent language', async () => {
            const phishingEmail = samplePhishingEmails[0]; // URGENT: Verify Your Account Information
            
            const result = await detector.analyzeEmail({
                subject: phishingEmail.subject,
                body: phishingEmail.body,
                sender: phishingEmail.sender
            });

            expect(result.isPhishing).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.5);
            expect(result.riskLevel).toBe('HIGH');
            expect(result.threats).toContain('Urgent language detected - common phishing tactic');
        });

        test('should detect phishing email with suspicious attachment', async () => {
            const phishingEmail = samplePhishingEmails[1]; // Meeting Request with .exe attachment
            
            const result = await detector.analyzeEmail({
                subject: phishingEmail.subject,
                body: phishingEmail.body,
                sender: phishingEmail.sender,
                attachments: [{ name: 'budget_review_2024.exe' }]
            });

            expect(result.isPhishing).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.5);
            expect(result.threats).toContain('Suspicious file attachment: budget_review_2024.exe');
        });

        test('should identify legitimate email correctly', async () => {
            const legitimateEmail = samplePhishingEmails[2]; // Amazon order confirmation
            
            const result = await detector.analyzeEmail({
                subject: legitimateEmail.subject,
                body: legitimateEmail.body,
                sender: legitimateEmail.sender
            });

            expect(result.isPhishing).toBe(false);
            expect(result.confidence).toBeLessThan(0.5);
            expect(result.riskLevel).toBe('MINIMAL');
        });

        test('should detect lottery scam email', async () => {
            const lotteryEmail = samplePhishingEmails[3]; // Lottery winner email
            
            const result = await detector.analyzeEmail({
                subject: lotteryEmail.subject,
                body: lotteryEmail.body,
                sender: lotteryEmail.sender
            });

            expect(result.isPhishing).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.7);
            expect(result.riskLevel).toBe('CRITICAL');
            expect(result.threats).toContain('Urgent language detected - common phishing tactic');
        });
    });

    describe('URL Analysis', () => {
        test('should detect suspicious URL without HTTPS', async () => {
            const suspiciousUrl = sampleSuspiciousUrls[0]; // http://company-verify-now.com/login
            
            const result = await detector.analyzeUrl(suspiciousUrl.url);

            expect(result.isPhishing).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.5);
            expect(result.threats).toContain('URL does not use HTTPS encryption');
        });

        test('should detect short URL service', async () => {
            const shortUrl = sampleSuspiciousUrls[1]; // bit.ly URL
            
            const result = await detector.analyzeUrl(shortUrl.url);

            expect(result.isPhishing).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.3);
            expect(result.threats).toContain('URL uses suspicious short URL service');
        });

        test('should identify legitimate URL correctly', async () => {
            const legitimateUrl = sampleSuspiciousUrls[2]; // Amazon URL
            
            const result = await detector.analyzeUrl(legitimateUrl.url);

            expect(result.isPhishing).toBe(false);
            expect(result.confidence).toBeLessThan(0.5);
        });

        test('should detect typo-squatting domain', async () => {
            const typoSquattingUrl = sampleSuspiciousUrls[3]; // microsoft-security-update.com
            
            const result = await detector.analyzeUrl(typoSquattingUrl.url);

            expect(result.isPhishing).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.5);
            expect(result.threats).toContain('URL does not use HTTPS encryption');
        });
    });

    describe('Statistics', () => {
        test('should track analysis statistics', async () => {
            // Perform some analyses
            await detector.analyzeEmail({
                subject: "Test phishing email",
                body: "This is a test phishing email",
                sender: "test@phishing.com"
            });

            await detector.analyzeUrl("http://suspicious-site.com");

            const stats = await detector.getStatistics();
            
            expect(stats.totalScans).toBe(2);
            expect(stats.phishingDetected).toBeGreaterThan(0);
        });
    });

    describe('Feedback System', () => {
        test('should record false positive feedback', async () => {
            await detector.reportFeedback({
                type: 'email',
                content: 'test@legitimate.com',
                isPhishing: true,
                actualResult: false
            });

            const stats = await detector.getStatistics();
            expect(stats.falsePositives).toBe(1);
        });

        test('should record false negative feedback', async () => {
            await detector.reportFeedback({
                type: 'email',
                content: 'test@phishing.com',
                isPhishing: false,
                actualResult: true
            });

            const stats = await detector.getStatistics();
            expect(stats.falseNegatives).toBe(1);
        });
    });

    describe('Risk Level Classification', () => {
        test('should classify risk levels correctly', () => {
            expect(detector.getRiskLevel(0.9)).toBe('CRITICAL');
            expect(detector.getRiskLevel(0.7)).toBe('HIGH');
            expect(detector.getRiskLevel(0.5)).toBe('MEDIUM');
            expect(detector.getRiskLevel(0.3)).toBe('LOW');
            expect(detector.getRiskLevel(0.1)).toBe('MINIMAL');
        });
    });

    describe('Recommendation Generation', () => {
        test('should generate appropriate recommendations for high-risk threats', () => {
            const threats = ['Urgent language', 'Suspicious domain'];
            const recommendations = detector.generateRecommendations(threats, 'HIGH');

            expect(recommendations).toContain('DO NOT click any links or download attachments');
            expect(recommendations).toContain('Report this as a potential phishing attempt');
        });

        test('should generate recommendations for suspicious domains', () => {
            const threats = ['Suspicious sender domain'];
            const recommendations = detector.generateRecommendations(threats, 'MEDIUM');

            expect(recommendations).toContain('Verify the sender through official channels');
        });
    });
});
