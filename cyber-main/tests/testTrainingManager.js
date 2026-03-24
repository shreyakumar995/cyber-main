const TrainingManager = require('../services/trainingManager');

describe('TrainingManager', () => {
    let trainingManager;

    beforeEach(() => {
        trainingManager = new TrainingManager();
    });

    describe('Training Modules', () => {
        test('should return all available training modules', async () => {
            const modules = await trainingManager.getTrainingModules();
            
            expect(modules).toHaveLength(4);
            expect(modules[0]).toHaveProperty('id');
            expect(modules[0]).toHaveProperty('title');
            expect(modules[0]).toHaveProperty('description');
            expect(modules[0]).toHaveProperty('duration');
        });

        test('should return specific training module by ID', async () => {
            const module = await trainingManager.getTrainingModule('phishing-awareness');
            
            expect(module).toBeDefined();
            expect(module.id).toBe('phishing-awareness');
            expect(module.title).toBe('Phishing Awareness Training');
            expect(module.content).toBeDefined();
            expect(module.quiz).toBeDefined();
        });

        test('should return null for non-existent module', async () => {
            const module = await trainingManager.getTrainingModule('non-existent');
            
            expect(module).toBeNull();
        });
    });

    describe('Training Sessions', () => {
        test('should start a new training session', async () => {
            const session = await trainingManager.startTrainingSession({
                userId: 'test-user',
                moduleId: 'phishing-awareness',
                companyId: 'test-company'
            });

            expect(session).toBeDefined();
            expect(session.userId).toBe('test-user');
            expect(session.moduleId).toBe('phishing-awareness');
            expect(session.status).toBe('in_progress');
            expect(session.currentSection).toBe(0);
        });

        test('should throw error for non-existent module', async () => {
            await expect(
                trainingManager.startTrainingSession({
                    userId: 'test-user',
                    moduleId: 'non-existent',
                    companyId: 'test-company'
                })
            ).rejects.toThrow('Training module not found');
        });
    });

    describe('Quiz Submission', () => {
        let sessionId;

        beforeEach(async () => {
            const session = await trainingManager.startTrainingSession({
                userId: 'test-user',
                moduleId: 'phishing-awareness',
                companyId: 'test-company'
            });
            sessionId = session.id;
        });

        test('should submit quiz answers and calculate score', async () => {
            const answers = [
                { questionId: 1, answer: 1 }, // Correct answer
                { questionId: 2, answer: 1 }, // Correct answer
                { questionId: 3, answer: 2 }  // Correct answer
            ];

            const result = await trainingManager.submitQuizAnswers(sessionId, answers);

            expect(result).toBeDefined();
            expect(result.score.total).toBe(3);
            expect(result.score.correct).toBe(3);
            expect(result.score.percentage).toBe(100);
            expect(result.results).toHaveLength(3);
        });

        test('should calculate partial score correctly', async () => {
            const answers = [
                { questionId: 1, answer: 1 }, // Correct answer
                { questionId: 2, answer: 0 }, // Wrong answer
                { questionId: 3, answer: 2 }  // Correct answer
            ];

            const result = await trainingManager.submitQuizAnswers(sessionId, answers);

            expect(result.score.total).toBe(3);
            expect(result.score.correct).toBe(2);
            expect(result.score.percentage).toBe(67);
        });

        test('should throw error for non-existent session', async () => {
            const answers = [{ questionId: 1, answer: 1 }];

            await expect(
                trainingManager.submitQuizAnswers('non-existent', answers)
            ).rejects.toThrow('Training session not found');
        });
    });

    describe('Training Completion', () => {
        let sessionId;

        beforeEach(async () => {
            const session = await trainingManager.startTrainingSession({
                userId: 'test-user',
                moduleId: 'phishing-awareness',
                companyId: 'test-company'
            });
            sessionId = session.id;

            // Submit quiz first
            const answers = [
                { questionId: 1, answer: 1 },
                { questionId: 2, answer: 1 },
                { questionId: 3, answer: 2 }
            ];
            await trainingManager.submitQuizAnswers(sessionId, answers);
        });

        test('should complete training successfully', async () => {
            const result = await trainingManager.completeTraining(sessionId);

            expect(result).toBeDefined();
            expect(result.status).toBe('completed');
            expect(result.score).toBeDefined();
            expect(result.completionTime).toBeDefined();
        });

        test('should update user progress after completion', async () => {
            await trainingManager.completeTraining(sessionId);
            
            const progress = await trainingManager.getUserProgress('test-user');
            
            expect(progress.completedModules).toHaveLength(1);
            expect(progress.completedModules[0].moduleId).toBe('phishing-awareness');
            expect(progress.averageScore).toBeGreaterThan(0);
        });

        test('should update company stats after completion', async () => {
            await trainingManager.completeTraining(sessionId);
            
            const stats = await trainingManager.getCompanyStats('test-company');
            
            expect(stats.completedTrainings).toBe(1);
            expect(stats.moduleCompletions['phishing-awareness']).toBe(1);
        });
    });

    describe('User Progress', () => {
        test('should return empty progress for new user', async () => {
            const progress = await trainingManager.getUserProgress('new-user');
            
            expect(progress.userId).toBe('new-user');
            expect(progress.completedModules).toHaveLength(0);
            expect(progress.averageScore).toBe(0);
        });

        test('should track multiple module completions', async () => {
            // Complete first module
            const session1 = await trainingManager.startTrainingSession({
                userId: 'test-user',
                moduleId: 'phishing-awareness',
                companyId: 'test-company'
            });
            
            const answers1 = [
                { questionId: 1, answer: 1 },
                { questionId: 2, answer: 1 },
                { questionId: 3, answer: 2 }
            ];
            await trainingManager.submitQuizAnswers(session1.id, answers1);
            await trainingManager.completeTraining(session1.id);

            // Complete second module
            const session2 = await trainingManager.startTrainingSession({
                userId: 'test-user',
                moduleId: 'password-security',
                companyId: 'test-company'
            });
            
            const answers2 = [
                { questionId: 1, answer: 2 },
                { questionId: 2, answer: 1 }
            ];
            await trainingManager.submitQuizAnswers(session2.id, answers2);
            await trainingManager.completeTraining(session2.id);

            const progress = await trainingManager.getUserProgress('test-user');
            
            expect(progress.completedModules).toHaveLength(2);
            expect(progress.completedModules[0].moduleId).toBe('phishing-awareness');
            expect(progress.completedModules[1].moduleId).toBe('password-security');
        });
    });

    describe('Phishing Simulations', () => {
        test('should generate basic phishing simulation', async () => {
            const simulation = await trainingManager.generatePhishingSimulation({
                companyId: 'test-company',
                targetEmails: ['user1@company.com', 'user2@company.com'],
                simulationType: 'basic'
            });

            expect(simulation).toBeDefined();
            expect(simulation.companyId).toBe('test-company');
            expect(simulation.targetEmails).toHaveLength(2);
            expect(simulation.type).toBe('basic');
            expect(simulation.email).toBeDefined();
            expect(simulation.email.subject).toContain('Urgent');
        });

        test('should generate advanced phishing simulation', async () => {
            const simulation = await trainingManager.generatePhishingSimulation({
                companyId: 'test-company',
                targetEmails: ['user1@company.com'],
                simulationType: 'advanced'
            });

            expect(simulation).toBeDefined();
            expect(simulation.type).toBe('advanced');
            expect(simulation.email.indicators).toContain('Suspicious attachment (.exe file)');
        });

        test('should get simulation results', async () => {
            const simulation = await trainingManager.generatePhishingSimulation({
                companyId: 'test-company',
                targetEmails: ['user1@company.com', 'user2@company.com'],
                simulationType: 'basic'
            });

            const results = await trainingManager.getSimulationResults(simulation.id);

            expect(results).toBeDefined();
            expect(results.simulationId).toBe(simulation.id);
            expect(results.results).toBeDefined();
            expect(results.results.totalSent).toBe(2);
            expect(results.email).toBeDefined();
            expect(results.indicators).toBeDefined();
        });

        test('should throw error for non-existent simulation', async () => {
            await expect(
                trainingManager.getSimulationResults('non-existent')
            ).rejects.toThrow('Simulation not found');
        });
    });
});
