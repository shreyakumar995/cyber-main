# API Documentation - Cybersecurity SME Protection Platform

This document provides comprehensive API documentation for the Cybersecurity SME Protection Platform.

## 🔗 Base URL

```
http://localhost:3000/api
```

## 🔐 Authentication

Currently, the API uses demo authentication. In production, implement proper JWT or session-based authentication.

## 📊 Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 🎯 Phishing Detection API

### Analyze Email for Phishing

**Endpoint**: `POST /api/phishing/detect-email`

**Description**: Analyzes email content for potential phishing threats using AI/ML algorithms.

**Request Body**:
```json
{
  "subject": "Email subject line",
  "body": "Email content (HTML or plain text)",
  "sender": "sender@example.com",
  "attachments": ["file1.exe", "document.pdf"]
}
```

**Response**:
```json
{
  "isPhishing": true,
  "confidence": 0.85,
  "riskLevel": "HIGH",
  "threats": [
    "Urgent language detected - common phishing tactic",
    "Suspicious sender domain detected"
  ],
  "recommendations": [
    "DO NOT click any links or download attachments",
    "Report this as a potential phishing attempt",
    "Delete the email immediately"
  ],
  "analysis": {
    "sender": {
      "score": 0.4,
      "threats": ["Suspicious sender domain detected"]
    },
    "subject": {
      "urgencyScore": 0.3,
      "threats": ["Urgent language detected"]
    },
    "body": {
      "riskScore": 0.6,
      "threats": ["Suspicious links detected"]
    }
  },
  "riskScore": 0.75
}
```

**Risk Levels**:
- `CRITICAL`: Score ≥ 0.8
- `HIGH`: Score ≥ 0.6
- `MEDIUM`: Score ≥ 0.4
- `LOW`: Score ≥ 0.2
- `MINIMAL`: Score < 0.2

### Analyze URL for Phishing

**Endpoint**: `POST /api/phishing/detect-url`

**Description**: Analyzes URLs for potential phishing threats.

**Request Body**:
```json
{
  "url": "https://suspicious-website.com"
}
```

**Response**:
```json
{
  "isPhishing": true,
  "confidence": 0.7,
  "riskLevel": "HIGH",
  "threats": [
    "URL does not use HTTPS encryption",
    "Suspicious domain pattern detected"
  ],
  "recommendations": [
    "Do not visit this URL",
    "Verify the destination through official channels"
  ],
  "analysis": {
    "domain": {
      "score": 0.6,
      "threats": ["Suspicious domain pattern"]
    },
    "path": {
      "score": 0.3,
      "threats": ["Suspicious path detected"]
    }
  },
  "riskScore": 0.65
}
```

### Get Phishing Statistics

**Endpoint**: `GET /api/phishing/stats`

**Description**: Returns statistics about phishing detection performance.

**Response**:
```json
{
  "totalScans": 150,
  "phishingDetected": 45,
  "falsePositives": 3,
  "falseNegatives": 2,
  "accuracy": 0.97
}
```

### Report False Positive/Negative

**Endpoint**: `POST /api/phishing/report`

**Description**: Report feedback on phishing detection accuracy.

**Request Body**:
```json
{
  "type": "email",
  "content": "email content or URL",
  "isPhishing": true,
  "actualResult": false
}
```

**Response**:
```json
{
  "message": "Feedback recorded successfully"
}
```

## 📚 Training API

### Get Training Modules

**Endpoint**: `GET /api/training/modules`

**Description**: Returns all available training modules.

**Response**:
```json
[
  {
    "id": "phishing-awareness",
    "title": "Phishing Awareness Training",
    "description": "Learn to identify and avoid phishing attacks",
    "duration": 15,
    "difficulty": "Beginner",
    "category": "Email Security"
  },
  {
    "id": "password-security",
    "title": "Password Security Best Practices",
    "description": "Learn how to create and manage secure passwords",
    "duration": 10,
    "difficulty": "Beginner",
    "category": "Access Control"
  }
]
```

### Get Specific Training Module

**Endpoint**: `GET /api/training/modules/{moduleId}`

**Description**: Returns detailed information about a specific training module.

**Response**:
```json
{
  "id": "phishing-awareness",
  "title": "Phishing Awareness Training",
  "description": "Learn to identify and avoid phishing attacks",
  "duration": 15,
  "difficulty": "Beginner",
  "category": "Email Security",
  "content": {
    "sections": [
      {
        "title": "What is Phishing?",
        "content": "Phishing is a cyber attack that uses disguised email...",
        "type": "text"
      }
    ]
  },
  "quiz": {
    "questions": [
      {
        "id": 1,
        "question": "What is the primary goal of a phishing attack?",
        "options": [
          "To improve email security",
          "To trick users into revealing sensitive information",
          "To send legitimate business emails",
          "To test email systems"
        ],
        "correct": 1,
        "explanation": "Phishing attacks aim to trick users..."
      }
    ]
  }
}
```

### Start Training Session

**Endpoint**: `POST /api/training/start`

**Description**: Starts a new training session for a user.

**Request Body**:
```json
{
  "userId": "user123",
  "moduleId": "phishing-awareness",
  "companyId": "company456"
}
```

**Response**:
```json
{
  "id": "session-uuid",
  "userId": "user123",
  "moduleId": "phishing-awareness",
  "companyId": "company456",
  "startTime": "2024-01-15T10:30:00Z",
  "status": "in_progress",
  "currentSection": 0,
  "answers": [],
  "score": null
}
```

### Submit Quiz Answers

**Endpoint**: `POST /api/training/submit-quiz`

**Description**: Submits quiz answers and calculates score.

**Request Body**:
```json
{
  "sessionId": "session-uuid",
  "answers": [
    {
      "questionId": 1,
      "answer": 1
    },
    {
      "questionId": 2,
      "answer": 0
    }
  ]
}
```

**Response**:
```json
{
  "sessionId": "session-uuid",
  "score": {
    "total": 3,
    "correct": 2,
    "percentage": 67
  },
  "results": [
    {
      "questionId": 1,
      "question": "What is the primary goal of a phishing attack?",
      "userAnswer": 1,
      "correctAnswer": 1,
      "isCorrect": true,
      "explanation": "Phishing attacks aim to trick users..."
    }
  ]
}
```

### Complete Training

**Endpoint**: `POST /api/training/complete`

**Description**: Marks a training session as completed.

**Request Body**:
```json
{
  "sessionId": "session-uuid"
}
```

**Response**:
```json
{
  "sessionId": "session-uuid",
  "status": "completed",
  "score": {
    "total": 3,
    "correct": 2,
    "percentage": 67
  },
  "completionTime": "2024-01-15T10:45:00Z"
}
```

### Get User Progress

**Endpoint**: `GET /api/training/progress/{userId}`

**Description**: Returns training progress for a specific user.

**Response**:
```json
{
  "userId": "user123",
  "completedModules": [
    {
      "moduleId": "phishing-awareness",
      "score": {
        "total": 3,
        "correct": 3,
        "percentage": 100
      },
      "completionTime": "2024-01-15T10:45:00Z"
    }
  ],
  "totalScore": 100,
  "averageScore": 100,
  "lastActivity": "2024-01-15T10:45:00Z"
}
```

### Get Company Training Statistics

**Endpoint**: `GET /api/training/stats/{companyId}`

**Description**: Returns training statistics for a company.

**Response**:
```json
{
  "companyId": "company456",
  "totalEmployees": 25,
  "completedTrainings": 15,
  "averageScore": 78,
  "moduleCompletions": {
    "phishing-awareness": 12,
    "password-security": 8,
    "social-engineering": 5
  },
  "lastUpdated": "2024-01-15T10:45:00Z"
}
```

### Generate Phishing Simulation

**Endpoint**: `POST /api/training/simulate-phishing`

**Description**: Generates a phishing simulation for testing employee awareness.

**Request Body**:
```json
{
  "companyId": "company456",
  "targetEmails": ["user1@company.com", "user2@company.com"],
  "simulationType": "basic"
}
```

**Response**:
```json
{
  "id": "simulation-uuid",
  "companyId": "company456",
  "type": "basic",
  "targetEmails": ["user1@company.com", "user2@company.com"],
  "email": {
    "subject": "Urgent: Verify Your Account Information",
    "sender": "security@company-verification.com",
    "content": "Dear Employee,\n\nWe have detected unusual activity...",
    "indicators": [
      "Urgent language",
      "Suspicious sender domain",
      "Suspicious link"
    ]
  },
  "status": "sent",
  "sentTime": "2024-01-15T10:30:00Z",
  "responses": [],
  "results": null
}
```

### Get Simulation Results

**Endpoint**: `GET /api/training/simulation/{simulationId}/results`

**Description**: Returns results of a phishing simulation.

**Response**:
```json
{
  "simulationId": "simulation-uuid",
  "results": {
    "totalSent": 10,
    "clicked": 2,
    "reported": 7,
    "responded": 1,
    "riskLevel": "MEDIUM"
  },
  "email": {
    "subject": "Urgent: Verify Your Account Information",
    "sender": "security@company-verification.com",
    "content": "Dear Employee...",
    "indicators": ["Urgent language", "Suspicious sender domain"]
  },
  "indicators": [
    "Urgent language",
    "Suspicious sender domain",
    "Suspicious link"
  ]
}
```

## 📊 Dashboard API

### Get Security Health Score

**Endpoint**: `GET /api/dashboard/health-score/{companyId}`

**Description**: Returns overall security health score for a company.

**Response**:
```json
{
  "companyId": "company456",
  "score": 75,
  "level": "good",
  "lastUpdated": "2024-01-15T10:30:00Z",
  "breakdown": {
    "emailSecurity": 68,
    "trainingCompliance": 60,
    "incidentResponse": 53,
    "accessControl": 64
  }
}
```

### Get Security Metrics

**Endpoint**: `GET /api/dashboard/metrics/{companyId}?timeframe=30d`

**Description**: Returns security metrics for a specific timeframe.

**Query Parameters**:
- `timeframe`: `1d`, `7d`, `30d`, `90d`, `1y` (default: `30d`)

**Response**:
```json
{
  "companyId": "company456",
  "timeframe": "30d",
  "period": {
    "start": "2023-12-16T10:30:00Z",
    "end": "2024-01-15T10:30:00Z"
  },
  "metrics": {
    "totalThreats": 45,
    "phishingAttempts": 12,
    "trainingCompletions": 23,
    "securityIncidents": 3,
    "employeeCount": 25,
    "threatBlockRate": 95.2,
    "trainingCompletionRate": 92
  },
  "trends": {
    "phishing": {
      "current": 8,
      "previous": 12,
      "change": -33
    },
    "training": {
      "current": 45,
      "previous": 40,
      "change": 12
    }
  }
}
```

### Get Threat Alerts

**Endpoint**: `GET /api/dashboard/alerts/{companyId}?status=active`

**Description**: Returns security alerts for a company.

**Query Parameters**:
- `status`: `active`, `resolved`, `all` (default: `active`)

**Response**:
```json
{
  "companyId": "company456",
  "status": "active",
  "alerts": [
    {
      "id": "alert-uuid",
      "type": "phishing",
      "severity": "high",
      "title": "Suspicious email detected",
      "description": "Multiple employees received phishing emails",
      "timestamp": "2024-01-15T08:30:00Z",
      "timeAgo": "2 hours ago",
      "status": "active",
      "affectedUsers": 5
    }
  ],
  "summary": {
    "total": 2,
    "high": 1,
    "medium": 1,
    "low": 0
  }
}
```

### Get Awareness Scores

**Endpoint**: `GET /api/dashboard/awareness/{companyId}`

**Description**: Returns security awareness scores for a company.

**Response**:
```json
{
  "companyId": "company456",
  "overall": {
    "averageScore": 78,
    "departmentScores": {
      "IT": 92,
      "HR": 85,
      "Finance": 88,
      "Sales": 65,
      "Marketing": 70
    },
    "recentImprovements": 12
  },
  "topPerformers": [
    {
      "department": "IT",
      "score": 92
    },
    {
      "department": "Finance",
      "score": 88
    }
  ],
  "areasForImprovement": [
    {
      "department": "Sales",
      "score": 65
    },
    {
      "department": "Marketing",
      "score": 70
    }
  ],
  "recommendations": [
    "Conduct mandatory security awareness training for all employees",
    "Implement regular security awareness campaigns"
  ]
}
```

### Get Security Recommendations

**Endpoint**: `GET /api/dashboard/recommendations/{companyId}`

**Description**: Returns security recommendations for a company.

**Response**:
```json
{
  "companyId": "company456",
  "recommendations": [
    {
      "id": "rec-uuid",
      "priority": "high",
      "category": "training",
      "title": "Improve Security Training Completion",
      "description": "Increase training completion rates to improve overall security posture",
      "impact": "high",
      "effort": "medium",
      "timeline": "2 weeks"
    }
  ],
  "summary": {
    "total": 3,
    "high": 1,
    "medium": 2,
    "low": 0
  }
}
```

### Get Security Incidents

**Endpoint**: `GET /api/dashboard/incidents/{companyId}?limit=10`

**Description**: Returns security incidents for a company.

**Query Parameters**:
- `limit`: Number of incidents to return (default: 10)

**Response**:
```json
{
  "companyId": "company456",
  "incidents": [
    {
      "id": "incident-uuid",
      "type": "phishing",
      "severity": "medium",
      "description": "Employee clicked on suspicious link in email",
      "timestamp": "2024-01-12T14:20:00Z",
      "timeAgo": "3 days ago",
      "resolved": true,
      "impact": "minimal"
    }
  ],
  "summary": {
    "total": 5,
    "resolved": 4,
    "active": 1
  }
}
```

### Get Compliance Status

**Endpoint**: `GET /api/dashboard/compliance/{companyId}`

**Description**: Returns compliance status for a company.

**Response**:
```json
{
  "companyId": "company456",
  "compliance": {
    "gdpr": 85,
    "iso27001": 70,
    "pci": 90,
    "lastAudit": "2023-12-01T00:00:00Z"
  },
  "status": "good",
  "nextAudit": "2024-03-01T00:00:00Z",
  "requirements": [
    {
      "framework": "GDPR",
      "score": 85,
      "status": "compliant",
      "requirements": [
        "Data protection policies",
        "Employee training",
        "Incident reporting"
      ]
    }
  ]
}
```

### Update Security Settings

**Endpoint**: `POST /api/dashboard/settings/{companyId}`

**Description**: Updates security settings for a company.

**Request Body**:
```json
{
  "emailSecurity": true,
  "trainingRequired": true,
  "alertThreshold": 70,
  "twoFactorAuth": true,
  "passwordPolicy": "strong"
}
```

**Response**:
```json
{
  "companyId": "company456",
  "settings": {
    "emailSecurity": true,
    "trainingRequired": true,
    "alertThreshold": 70,
    "twoFactorAuth": true,
    "passwordPolicy": "strong"
  },
  "updated": "2024-01-15T10:30:00Z"
}
```

### Get Security Trends

**Endpoint**: `GET /api/dashboard/trends/{companyId}?period=7d`

**Description**: Returns security trends for a company.

**Query Parameters**:
- `period`: `7d`, `30d`, `90d` (default: `7d`)

**Response**:
```json
{
  "companyId": "company456",
  "period": "7d",
  "trends": {
    "phishing": {
      "data": [5, 8, 12, 10, 15, 12, 8],
      "trend": "increasing",
      "change": "+15%"
    },
    "training": {
      "data": [20, 25, 30, 28, 35, 40, 45],
      "trend": "improving",
      "change": "+25%"
    },
    "incidents": {
      "data": [2, 1, 3, 2, 1, 2, 1],
      "trend": "stable",
      "change": "0%"
    }
  }
}
```

## 🤖 Chatbot API

### Chat with Security Assistant

**Endpoint**: `POST /api/chatbot/chat`

**Description**: Sends a message to the security assistant chatbot.

**Request Body**:
```json
{
  "message": "How do I identify phishing emails?",
  "userId": "user123",
  "companyId": "company456",
  "context": {}
}
```

**Response**:
```json
{
  "messageId": "msg-uuid",
  "response": "Phishing emails often have these red flags:\n• Suspicious sender addresses\n• Urgent language or threats\n• Poor grammar and spelling\n• Unexpected attachments or links\n• Requests for passwords or personal info\n\nIf you receive a suspicious email, don't click any links or download attachments. Report it to IT immediately.",
  "actions": [
    "Don't click on suspicious links",
    "Don't download unexpected attachments",
    "Report the email to IT security",
    "Delete the email immediately"
  ],
  "suggestions": [
    "What should I do if I clicked a phishing link?",
    "How to report suspicious emails?",
    "Password security best practices"
  ],
  "confidence": 0.95,
  "category": "phishing",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Get Security Tips

**Endpoint**: `GET /api/chatbot/tips?category=email`

**Description**: Returns security tips for a specific category.

**Query Parameters**:
- `category`: `general`, `email`, `password`, `network` (optional)

**Response**:
```json
{
  "category": "email",
  "tips": [
    {
      "id": 1,
      "tip": "Always verify sender email addresses before responding",
      "category": "email"
    },
    {
      "id": 2,
      "tip": "Don't click on links in suspicious emails",
      "category": "email"
    }
  ],
  "total": 6
}
```

### Get FAQ

**Endpoint**: `GET /api/chatbot/faq?topic=phishing`

**Description**: Returns frequently asked questions for a specific topic.

**Query Parameters**:
- `topic`: `general`, `phishing`, `password` (optional)

**Response**:
```json
{
  "topic": "phishing",
  "questions": [
    {
      "question": "How can I identify a phishing email?",
      "answer": "Look for suspicious sender addresses, urgent language, poor grammar, unexpected attachments, and requests for sensitive information."
    },
    {
      "question": "What should I do if I clicked on a phishing link?",
      "answer": "Immediately change your passwords, run antivirus scans, monitor your accounts for suspicious activity, and report the incident to IT security."
    }
  ],
  "total": 2
}
```

### Report Security Incident

**Endpoint**: `POST /api/chatbot/report-incident`

**Description**: Reports a security incident through the chatbot.

**Request Body**:
```json
{
  "userId": "user123",
  "companyId": "company456",
  "incidentType": "phishing",
  "description": "Received suspicious email asking for password",
  "severity": "medium"
}
```

**Response**:
```json
{
  "incidentId": "incident-uuid",
  "status": "reported",
  "message": "Incident reported successfully. IT security has been notified.",
  "guidance": {
    "title": "Phishing Incident Response",
    "steps": [
      "Don't click any links or download attachments",
      "Don't reply to the email",
      "Report the incident to IT security",
      "Delete the email",
      "If you clicked a link, change your passwords immediately",
      "Monitor your accounts for suspicious activity"
    ],
    "priority": "high"
  },
  "nextSteps": [
    "Contact IT security immediately",
    "Document all details of the incident",
    "Follow the provided guidance steps",
    "Monitor for any additional suspicious activity"
  ],
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Get Incident Guidance

**Endpoint**: `GET /api/chatbot/incident-guidance/{incidentType}`

**Description**: Returns guidance for handling specific types of security incidents.

**Response**:
```json
{
  "incidentType": "phishing",
  "guidance": {
    "title": "Phishing Incident Response",
    "steps": [
      "Don't click any links or download attachments",
      "Don't reply to the email",
      "Report the incident to IT security",
      "Delete the email",
      "If you clicked a link, change your passwords immediately",
      "Monitor your accounts for suspicious activity"
    ],
    "priority": "high"
  },
  "additionalResources": [
    "Phishing awareness training module",
    "Email security best practices guide",
    "How to report suspicious emails"
  ]
}
```

### Get Conversation History

**Endpoint**: `GET /api/chatbot/history/{userId}?limit=10`

**Description**: Returns conversation history for a specific user.

**Query Parameters**:
- `limit`: Number of messages to return (default: 10)

**Response**:
```json
{
  "userId": "user123",
  "history": [
    {
      "id": "msg-uuid-1",
      "type": "user",
      "message": "How do I identify phishing emails?",
      "timestamp": "2024-01-15T10:00:00Z"
    },
    {
      "id": "msg-uuid-2",
      "type": "bot",
      "message": "Phishing emails often have these red flags...",
      "timestamp": "2024-01-15T10:00:05Z",
      "actions": ["Don't click on suspicious links"],
      "suggestions": ["What should I do if I clicked a phishing link?"]
    }
  ],
  "total": 2
}
```

## 🔧 Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request validation failed |
| `NOT_FOUND` | Resource not found |
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Access denied |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `INTERNAL_ERROR` | Server error |

## 📝 Rate Limiting

- **Default**: 100 requests per 15 minutes per IP
- **Headers**: 
  - `X-RateLimit-Limit`: Request limit
  - `X-RateLimit-Remaining`: Remaining requests
  - `X-RateLimit-Reset`: Reset time

## 🔒 Security Headers

The API includes these security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security: max-age=31536000`

## 📊 WebSocket Events

### Real-time Updates

Connect to WebSocket for real-time updates:

```javascript
const socket = io('http://localhost:3000');

// Join company room
socket.emit('join-company', 'company456');

// Listen for security alerts
socket.on('security-alert', (alert) => {
  console.log('New security alert:', alert);
});

// Listen for training updates
socket.on('training-update', (update) => {
  console.log('Training update:', update);
});
```

## 🧪 Testing

### Sample Requests

Use these sample requests to test the API:

#### Test Phishing Detection
```bash
curl -X POST http://localhost:3000/api/phishing/detect-email \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "URGENT: Verify Your Account",
    "body": "Click here to verify: http://suspicious-site.com",
    "sender": "security@fake-company.com"
  }'
```

#### Test Training Start
```bash
curl -X POST http://localhost:3000/api/training/start \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test-user",
    "moduleId": "phishing-awareness",
    "companyId": "test-company"
  }'
```

#### Test Chatbot
```bash
curl -X POST http://localhost:3000/api/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "How do I create a strong password?",
    "userId": "test-user",
    "companyId": "test-company"
  }'
```

---

**Note**: This API documentation is for the demo version. In production, implement proper authentication, rate limiting, and security measures.
