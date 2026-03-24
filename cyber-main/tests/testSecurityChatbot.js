const SecurityChatbot = require('../services/securityChatbot');

describe('SecurityChatbot', () => {
    let chatbot;

    beforeEach(() => {
        chatbot = new SecurityChatbot();
    });

    describe('Message Processing', () => {
        test('should respond to phishing-related questions', async () => {
            const response = await chatbot.processMessage({
                message: 'How do I identify phishing emails?',
                userId: 'test-user',
                companyId: 'test-company'
            });

            expect(response).toBeDefined();
            expect(response.response).toContain('phishing');
            expect(response.category).toBe('phishing');
            expect(response.confidence).toBeGreaterThan(0.5);
            expect(response.suggestions).toBeDefined();
        });

        test('should respond to password-related questions', async () => {
            const response = await chatbot.processMessage({
                message: 'What makes a strong password?',
                userId: 'test-user',
                companyId: 'test-company'
            });

            expect(response).toBeDefined();
            expect(response.response).toContain('password');
            expect(response.category).toBe('password');
            expect(response.confidence).toBeGreaterThan(0.5);
        });

        test('should respond to malware-related questions', async () => {
            const response = await chatbot.processMessage({
                message: 'How do I detect malware on my computer?',
                userId: 'test-user',
                companyId: 'test-company'
            });

            expect(response).toBeDefined();
            expect(response.response).toContain('malware');
            expect(response.category).toBe('malware');
            expect(response.confidence).toBeGreaterThan(0.5);
        });

        test('should respond to social engineering questions', async () => {
            const response = await chatbot.processMessage({
                message: 'What is social engineering?',
                userId: 'test-user',
                companyId: 'test-company'
            });

            expect(response).toBeDefined();
            expect(response.response).toContain('social engineering');
            expect(response.category).toBe('social');
            expect(response.confidence).toBeGreaterThan(0.5);
        });

        test('should provide default response for unrelated questions', async () => {
            const response = await chatbot.processMessage({
                message: 'What is the weather like today?',
                userId: 'test-user',
                companyId: 'test-company'
            });

            expect(response).toBeDefined();
            expect(response.category).toBe('general');
            expect(response.confidence).toBeLessThan(0.5);
            expect(response.suggestions).toBeDefined();
        });

        test('should store conversation history', async () => {
            await chatbot.processMessage({
                message: 'Test message',
                userId: 'test-user',
                companyId: 'test-company'
            });

            const history = await chatbot.getConversationHistory('test-user', 10);
            
            expect(history.userId).toBe('test-user');
            expect(history.history.length).toBeGreaterThan(0);
            expect(history.history[0].type).toBe('user');
            expect(history.history[0].message).toBe('Test message');
        });
    });

    describe('Security Tips', () => {
        test('should return general security tips', async () => {
            const tips = await chatbot.getSecurityTips('general');

            expect(tips).toBeDefined();
            expect(tips.category).toBe('general');
            expect(tips.tips).toBeDefined();
            expect(tips.tips.length).toBeGreaterThan(0);
            expect(tips.tips[0]).toHaveProperty('id');
            expect(tips.tips[0]).toHaveProperty('tip');
        });

        test('should return email-specific tips', async () => {
            const tips = await chatbot.getSecurityTips('email');

            expect(tips).toBeDefined();
            expect(tips.category).toBe('email');
            expect(tips.tips).toBeDefined();
            expect(tips.tips.length).toBeGreaterThan(0);
        });

        test('should return password-specific tips', async () => {
            const tips = await chatbot.getSecurityTips('password');

            expect(tips).toBeDefined();
            expect(tips.category).toBe('password');
            expect(tips.tips).toBeDefined();
            expect(tips.tips.length).toBeGreaterThan(0);
        });

        test('should return network-specific tips', async () => {
            const tips = await chatbot.getSecurityTips('network');

            expect(tips).toBeDefined();
            expect(tips.category).toBe('network');
            expect(tips.tips).toBeDefined();
            expect(tips.tips.length).toBeGreaterThan(0);
        });
    });

    describe('FAQ', () => {
        test('should return general FAQ', async () => {
            const faq = await chatbot.getFAQ('general');

            expect(faq).toBeDefined();
            expect(faq.topic).toBe('general');
            expect(faq.questions).toBeDefined();
            expect(faq.questions.length).toBeGreaterThan(0);
            expect(faq.questions[0]).toHaveProperty('question');
            expect(faq.questions[0]).toHaveProperty('answer');
        });

        test('should return phishing-specific FAQ', async () => {
            const faq = await chatbot.getFAQ('phishing');

            expect(faq).toBeDefined();
            expect(faq.topic).toBe('phishing');
            expect(faq.questions).toBeDefined();
            expect(faq.questions.length).toBeGreaterThan(0);
        });

        test('should return password-specific FAQ', async () => {
            const faq = await chatbot.getFAQ('password');

            expect(faq).toBeDefined();
            expect(faq.topic).toBe('password');
            expect(faq.questions).toBeDefined();
            expect(faq.questions.length).toBeGreaterThan(0);
        });
    });

    describe('Incident Reporting', () => {
        test('should report phishing incident', async () => {
            const report = await chatbot.reportIncident({
                userId: 'test-user',
                companyId: 'test-company',
                incidentType: 'phishing',
                description: 'Received suspicious email asking for password',
                severity: 'medium'
            });

            expect(report).toBeDefined();
            expect(report.incidentId).toBeDefined();
            expect(report.status).toBe('reported');
            expect(report.guidance).toBeDefined();
            expect(report.guidance.title).toBe('Phishing Incident Response');
            expect(report.nextSteps).toBeDefined();
        });

        test('should report malware incident', async () => {
            const report = await chatbot.reportIncident({
                userId: 'test-user',
                companyId: 'test-company',
                incidentType: 'malware',
                description: 'Computer running slowly, suspicious pop-ups',
                severity: 'high'
            });

            expect(report).toBeDefined();
            expect(report.incidentId).toBeDefined();
            expect(report.guidance.title).toBe('Malware Incident Response');
            expect(report.guidance.priority).toBe('critical');
        });

        test('should report data breach incident', async () => {
            const report = await chatbot.reportIncident({
                userId: 'test-user',
                companyId: 'test-company',
                incidentType: 'data_breach',
                description: 'Unauthorized access to customer database',
                severity: 'critical'
            });

            expect(report).toBeDefined();
            expect(report.guidance.title).toBe('Data Breach Response');
            expect(report.guidance.priority).toBe('critical');
        });

        test('should report social engineering incident', async () => {
            const report = await chatbot.reportIncident({
                userId: 'test-user',
                companyId: 'test-company',
                incidentType: 'social_engineering',
                description: 'Received phone call asking for login credentials',
                severity: 'high'
            });

            expect(report).toBeDefined();
            expect(report.guidance.title).toBe('Social Engineering Response');
            expect(report.guidance.priority).toBe('high');
        });
    });

    describe('Incident Guidance', () => {
        test('should return phishing incident guidance', async () => {
            const guidance = await chatbot.getIncidentGuidance('phishing');

            expect(guidance).toBeDefined();
            expect(guidance.incidentType).toBe('phishing');
            expect(guidance.guidance).toBeDefined();
            expect(guidance.guidance.title).toBe('Phishing Incident Response');
            expect(guidance.guidance.steps).toBeDefined();
            expect(guidance.guidance.steps.length).toBeGreaterThan(0);
            expect(guidance.additionalResources).toBeDefined();
        });

        test('should return error for non-existent incident type', async () => {
            const guidance = await chatbot.getIncidentGuidance('non-existent');

            expect(guidance).toBeDefined();
            expect(guidance.error).toBe('Incident type not found');
            expect(guidance.availableTypes).toBeDefined();
        });
    });

    describe('Conversation History', () => {
        test('should return conversation history for user', async () => {
            // Add some messages first
            await chatbot.processMessage({
                message: 'First message',
                userId: 'test-user',
                companyId: 'test-company'
            });

            await chatbot.processMessage({
                message: 'Second message',
                userId: 'test-user',
                companyId: 'test-company'
            });

            const history = await chatbot.getConversationHistory('test-user', 5);

            expect(history).toBeDefined();
            expect(history.userId).toBe('test-user');
            expect(history.history.length).toBeGreaterThanOrEqual(4); // 2 user + 2 bot messages
            expect(history.total).toBeGreaterThanOrEqual(4);
        });

        test('should limit history to specified number', async () => {
            // Add multiple messages
            for (let i = 0; i < 5; i++) {
                await chatbot.processMessage({
                    message: `Message ${i}`,
                    userId: 'test-user',
                    companyId: 'test-company'
                });
            }

            const history = await chatbot.getConversationHistory('test-user', 3);

            expect(history.history.length).toBeLessThanOrEqual(3);
        });

        test('should return empty history for new user', async () => {
            const history = await chatbot.getConversationHistory('new-user', 10);

            expect(history).toBeDefined();
            expect(history.userId).toBe('new-user');
            expect(history.history.length).toBe(0);
            expect(history.total).toBe(0);
        });
    });

    describe('Response Generation', () => {
        test('should generate appropriate response for phishing keywords', () => {
            const response = chatbot.generateResponse('I received a suspicious email', {});

            expect(response).toBeDefined();
            expect(response.text).toContain('phishing');
            expect(response.category).toBe('phishing');
            expect(response.confidence).toBeGreaterThan(0);
        });

        test('should generate appropriate response for password keywords', () => {
            const response = chatbot.generateResponse('How do I create a strong password?', {});

            expect(response).toBeDefined();
            expect(response.text).toContain('password');
            expect(response.category).toBe('password');
            expect(response.confidence).toBeGreaterThan(0);
        });

        test('should generate default response for unrelated text', () => {
            const response = chatbot.generateResponse('Hello, how are you?', {});

            expect(response).toBeDefined();
            expect(response.category).toBe('general');
            expect(response.confidence).toBeLessThan(0.5);
            expect(response.suggestions).toBeDefined();
        });
    });

    describe('Utility Functions', () => {
        test('should get related suggestions for phishing category', () => {
            const suggestions = chatbot.getRelatedSuggestions('phishing');

            expect(suggestions).toBeDefined();
            expect(suggestions.length).toBeGreaterThan(0);
            expect(suggestions[0]).toContain('phishing');
        });

        test('should get related suggestions for password category', () => {
            const suggestions = chatbot.getRelatedSuggestions('password');

            expect(suggestions).toBeDefined();
            expect(suggestions.length).toBeGreaterThan(0);
            expect(suggestions[0]).toContain('password');
        });

        test('should return empty array for unknown category', () => {
            const suggestions = chatbot.getRelatedSuggestions('unknown');

            expect(suggestions).toBeDefined();
            expect(suggestions.length).toBe(0);
        });

        test('should get next steps for different severity levels', () => {
            const highSteps = chatbot.getNextSteps('phishing', 'high');
            const mediumSteps = chatbot.getNextSteps('phishing', 'medium');
            const lowSteps = chatbot.getNextSteps('phishing', 'low');

            expect(highSteps).toBeDefined();
            expect(mediumSteps).toBeDefined();
            expect(lowSteps).toBeDefined();
            expect(highSteps.length).toBeGreaterThan(0);
            expect(mediumSteps.length).toBeGreaterThan(0);
            expect(lowSteps.length).toBeGreaterThan(0);
        });

        test('should get additional resources for different incident types', () => {
            const phishingResources = chatbot.getAdditionalResources('phishing');
            const malwareResources = chatbot.getAdditionalResources('malware');
            const dataBreachResources = chatbot.getAdditionalResources('data_breach');

            expect(phishingResources).toBeDefined();
            expect(malwareResources).toBeDefined();
            expect(dataBreachResources).toBeDefined();
            expect(phishingResources.length).toBeGreaterThan(0);
            expect(malwareResources.length).toBeGreaterThan(0);
            expect(dataBreachResources.length).toBeGreaterThan(0);
        });
    });
});
