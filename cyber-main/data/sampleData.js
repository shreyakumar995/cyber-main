// Sample data for testing and demonstration purposes

const samplePhishingEmails = [
    {
        id: 1,
        subject: "URGENT: Verify Your Account Information",
        sender: "security@company-verification.com",
        body: `Dear Employee,

We have detected unusual activity on your account. To prevent unauthorized access, please verify your information immediately.

Click here to verify: http://company-verify-now.com/login

This is urgent - your account will be suspended in 24 hours if not verified.

Best regards,
IT Security Team`,
        isPhishing: true,
        threats: [
            "Urgent language detected",
            "Suspicious sender domain",
            "Suspicious link",
            "Threat of account suspension"
        ]
    },
    {
        id: 2,
        subject: "Meeting Request - Q4 Budget Review",
        sender: "hr@company-hr-services.net",
        body: `Hi Team,

Please find attached the Q4 budget review document. We need your input by end of day.

The document contains sensitive financial information, so please review carefully.

Download: budget_review_2024.exe

Thanks,
HR Department`,
        isPhishing: true,
        threats: [
            "Suspicious attachment (.exe file)",
            "Suspicious sender domain",
            "Generic greeting",
            "Sensitive information claim"
        ]
    },
    {
        id: 3,
        subject: "Your Amazon Order Confirmation",
        sender: "noreply@amazon.com",
        body: `Thank you for your order!

Order #12345-67890
Item: Wireless Headphones
Total: $89.99

Your order will be shipped within 2-3 business days.

Track your order: https://amazon.com/orders/12345-67890

Thank you for shopping with Amazon!`,
        isPhishing: false,
        threats: []
    },
    {
        id: 4,
        subject: "CONGRATULATIONS! You've Won $1,000,000!",
        sender: "winner@lottery-international.org",
        body: `CONGRATULATIONS!

You have been selected as the winner of our international lottery!

Prize Amount: $1,000,000 USD

To claim your prize, please send us:
- Your full name
- Address
- Phone number
- Bank account details

Reply immediately to claim your prize!

Best regards,
Lottery International`,
        isPhishing: true,
        threats: [
            "Too good to be true offer",
            "Request for personal information",
            "Urgent language",
            "Suspicious sender domain"
        ]
    }
];

const sampleSuspiciousUrls = [
    {
        id: 1,
        url: "http://company-verify-now.com/login",
        isPhishing: true,
        threats: [
            "No HTTPS encryption",
            "Suspicious domain name",
            "Typo-squatting attempt"
        ]
    },
    {
        id: 2,
        url: "https://bit.ly/3x7k9m2",
        isPhishing: true,
        threats: [
            "Short URL service",
            "Cannot verify destination"
        ]
    },
    {
        id: 3,
        url: "https://www.amazon.com/orders/12345-67890",
        isPhishing: false,
        threats: []
    },
    {
        id: 4,
        url: "http://microsoft-security-update.com",
        isPhishing: true,
        threats: [
            "No HTTPS encryption",
            "Suspicious domain mimicking Microsoft",
            "Typo-squatting attempt"
        ]
    }
];

const sampleSecurityIncidents = [
    {
        id: 1,
        type: "phishing",
        severity: "medium",
        description: "Employee clicked on suspicious link in email",
        timestamp: "2024-01-15T10:30:00Z",
        resolved: true,
        impact: "minimal",
        affectedUsers: 1
    },
    {
        id: 2,
        type: "malware",
        severity: "high",
        description: "Malware detected on workstation",
        timestamp: "2024-01-10T14:20:00Z",
        resolved: true,
        impact: "contained",
        affectedUsers: 1
    },
    {
        id: 3,
        type: "social_engineering",
        severity: "medium",
        description: "Employee provided credentials to unknown caller",
        timestamp: "2024-01-08T09:15:00Z",
        resolved: true,
        impact: "minimal",
        affectedUsers: 1
    },
    {
        id: 4,
        type: "data_breach",
        severity: "critical",
        description: "Unauthorized access to customer database",
        timestamp: "2024-01-05T16:45:00Z",
        resolved: false,
        impact: "high",
        affectedUsers: 150
    }
];

const sampleEmployees = [
    {
        id: 1,
        name: "John Smith",
        email: "john.smith@company.com",
        department: "IT",
        role: "System Administrator",
        trainingCompleted: ["phishing-awareness", "password-security"],
        lastTraining: "2024-01-10T00:00:00Z",
        awarenessScore: 92
    },
    {
        id: 2,
        name: "Sarah Johnson",
        email: "sarah.johnson@company.com",
        department: "HR",
        role: "HR Manager",
        trainingCompleted: ["phishing-awareness", "data-protection"],
        lastTraining: "2024-01-12T00:00:00Z",
        awarenessScore: 85
    },
    {
        id: 3,
        name: "Mike Davis",
        email: "mike.davis@company.com",
        department: "Finance",
        role: "Financial Analyst",
        trainingCompleted: ["password-security"],
        lastTraining: "2024-01-08T00:00:00Z",
        awarenessScore: 88
    },
    {
        id: 4,
        name: "Lisa Wilson",
        email: "lisa.wilson@company.com",
        department: "Sales",
        role: "Sales Representative",
        trainingCompleted: [],
        lastTraining: null,
        awarenessScore: 65
    },
    {
        id: 5,
        name: "David Brown",
        email: "david.brown@company.com",
        department: "Marketing",
        role: "Marketing Specialist",
        trainingCompleted: ["phishing-awareness"],
        lastTraining: "2024-01-05T00:00:00Z",
        awarenessScore: 70
    }
];

const sampleCompanyData = {
    id: "demo-company-001",
    name: "Demo SME Company",
    industry: "Technology",
    size: "25 employees",
    location: "San Francisco, CA",
    established: "2018",
    securityHealthScore: 75,
    lastSecurityAudit: "2024-01-01T00:00:00Z",
    compliance: {
        gdpr: 85,
        iso27001: 70,
        pci: 90
    },
    securitySettings: {
        emailSecurity: true,
        trainingRequired: true,
        alertThreshold: 70,
        twoFactorAuth: true,
        passwordPolicy: "strong"
    }
};

const sampleTrainingProgress = [
    {
        userId: 1,
        moduleId: "phishing-awareness",
        status: "completed",
        score: 95,
        completedAt: "2024-01-10T00:00:00Z"
    },
    {
        userId: 1,
        moduleId: "password-security",
        status: "completed",
        score: 88,
        completedAt: "2024-01-12T00:00:00Z"
    },
    {
        userId: 2,
        moduleId: "phishing-awareness",
        status: "completed",
        score: 82,
        completedAt: "2024-01-12T00:00:00Z"
    },
    {
        userId: 2,
        moduleId: "data-protection",
        status: "completed",
        score: 90,
        completedAt: "2024-01-14T00:00:00Z"
    },
    {
        userId: 3,
        moduleId: "password-security",
        status: "completed",
        score: 92,
        completedAt: "2024-01-08T00:00:00Z"
    },
    {
        userId: 4,
        moduleId: "phishing-awareness",
        status: "in_progress",
        score: null,
        completedAt: null
    },
    {
        userId: 5,
        moduleId: "phishing-awareness",
        status: "completed",
        score: 75,
        completedAt: "2024-01-05T00:00:00Z"
    }
];

const sampleChatHistory = [
    {
        userId: "demo-user",
        messages: [
            {
                id: 1,
                type: "user",
                message: "How do I identify phishing emails?",
                timestamp: "2024-01-15T10:00:00Z"
            },
            {
                id: 2,
                type: "bot",
                message: "Phishing emails often have these red flags:\n• Suspicious sender addresses\n• Urgent language or threats\n• Poor grammar and spelling\n• Unexpected attachments or links\n• Requests for passwords or personal info\n\nIf you receive a suspicious email, don't click any links or download attachments. Report it to IT immediately.",
                timestamp: "2024-01-15T10:00:05Z",
                suggestions: [
                    "What should I do if I clicked a phishing link?",
                    "How to report suspicious emails?",
                    "Password security best practices"
                ]
            }
        ]
    }
];

const sampleSecurityTips = [
    {
        id: 1,
        category: "email",
        tip: "Always verify sender email addresses before responding",
        priority: "high"
    },
    {
        id: 2,
        category: "password",
        tip: "Use a password manager to generate and store unique passwords",
        priority: "high"
    },
    {
        id: 3,
        category: "general",
        tip: "Keep your software and operating system updated",
        priority: "medium"
    },
    {
        id: 4,
        category: "network",
        tip: "Use a VPN when connecting to public Wi-Fi",
        priority: "medium"
    },
    {
        id: 5,
        category: "email",
        tip: "Be cautious of urgent requests for information",
        priority: "high"
    }
];

const sampleThreatAlerts = [
    {
        id: 1,
        type: "phishing",
        severity: "high",
        title: "Suspicious email detected",
        description: "Multiple employees received phishing emails from suspicious domain",
        timestamp: "2024-01-15T08:30:00Z",
        status: "active",
        affectedUsers: 5,
        companyId: "demo-company-001"
    },
    {
        id: 2,
        type: "training",
        severity: "medium",
        title: "Training completion overdue",
        description: "15 employees have not completed required security training",
        timestamp: "2024-01-14T09:00:00Z",
        status: "active",
        affectedUsers: 15,
        companyId: "demo-company-001"
    },
    {
        id: 3,
        type: "malware",
        severity: "high",
        title: "Malware detected",
        description: "Suspicious file detected on employee workstation",
        timestamp: "2024-01-13T14:20:00Z",
        status: "resolved",
        affectedUsers: 1,
        companyId: "demo-company-001"
    },
    {
        id: 4,
        type: "access",
        severity: "medium",
        title: "Unusual login activity",
        description: "Multiple failed login attempts detected",
        timestamp: "2024-01-12T11:15:00Z",
        status: "resolved",
        affectedUsers: 1,
        companyId: "demo-company-001"
    }
];

module.exports = {
    samplePhishingEmails,
    sampleSuspiciousUrls,
    sampleSecurityIncidents,
    sampleEmployees,
    sampleCompanyData,
    sampleTrainingProgress,
    sampleChatHistory,
    sampleSecurityTips,
    sampleThreatAlerts
};
