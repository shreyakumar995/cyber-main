# Dataset Information

## Overview

This document describes all datasets included in the CyberNetra project. All datasets are located in the `/data/sampleData.js` file and are used for demonstration and testing purposes.

## Dataset Location

**File Path**: `cyber-main/data/sampleData.js`

## Included Datasets

### 1. Phishing Email Samples

**Purpose**: Training and testing the phishing detection system

**Structure**:
```javascript
{
  id: number,
  subject: string,
  sender: string,
  body: string,
  isPhishing: boolean,
  threats: string[]
}
```

**Contents**:
- 10+ sample phishing emails with various attack patterns
- Examples include:
  - Urgent account verification requests
  - Suspicious attachments
  - Fake order confirmations
  - Prize/winner notifications
  - Password reset requests
  - Social engineering attempts

**Usage**:
- Automatically loaded when server starts
- Used by phishing detection API endpoints
- Can be used for training module demonstrations

### 2. Suspicious URL Database

**Purpose**: URL threat assessment and testing

**Structure**:
```javascript
{
  id: number,
  url: string,
  isMalicious: boolean,
  threatLevel: string,
  reasons: string[]
}
```

**Contents**:
- 15+ sample URLs (both malicious and legitimate)
- Examples include:
  - Suspicious domains
  - Shortened URLs
  - Legitimate websites for comparison
  - URLs with suspicious patterns

**Usage**:
- Used by URL analysis endpoint
- Helps train users to identify suspicious links
- Demonstrates threat detection capabilities

### 3. Security Incident Samples

**Purpose**: Dashboard and training demonstrations

**Structure**:
```javascript
{
  id: number,
  type: string,
  severity: string,
  description: string,
  timestamp: string,
  status: string
}
```

**Contents**:
- Historical incident data
- Various incident types (phishing, malware, data breach, etc.)
- Different severity levels
- Status tracking (active, resolved, investigating)

**Usage**:
- Populates security dashboard
- Used in training scenarios
- Demonstrates incident management

### 4. Training Module Content

**Purpose**: Interactive training modules

**Structure**:
```javascript
{
  moduleId: string,
  title: string,
  description: string,
  duration: string,
  questions: [
    {
      id: number,
      question: string,
      options: string[],
      correctAnswer: number,
      explanation: string
    }
  ]
}
```

**Contents**:
- Multiple training modules:
  - Phishing Awareness
  - Password Security
  - Data Protection
  - Social Engineering
- Each module contains:
  - Module description
  - 5-10 quiz questions
  - Answer explanations
  - Learning objectives

**Usage**:
- Loaded by training API endpoints
- Used in interactive training sessions
- Tracks user progress and scores

### 5. Chatbot Knowledge Base

**Purpose**: AI chatbot responses

**Structure**:
```javascript
{
  intent: string,
  patterns: string[],
  responses: string[],
  relatedTopics: string[]
}
```

**Contents**:
- Common security questions and answers
- FAQ content
- Response templates for:
  - Phishing identification
  - Password security
  - Incident reporting
  - Best practices
  - Compliance questions

**Usage**:
- Powers the security chatbot
- Provides instant answers to user queries
- Supports natural language processing

### 6. Sample Company Data

**Purpose**: Dashboard demonstrations

**Structure**:
```javascript
{
  companyId: string,
  name: string,
  healthScore: number,
  metrics: {
    threatsDetected: number,
    trainingCompleted: number,
    incidentsResolved: number
  }
}
```

**Contents**:
- Sample company profiles
- Security health scores
- Historical metrics
- Compliance status

**Usage**:
- Dashboard data visualization
- Demonstrates multi-tenant capabilities
- Training and testing

## How to Use Datasets

### Automatic Loading

Datasets are automatically loaded when the server starts. No manual configuration is required.

### Accessing Datasets in Code

**Backend (Node.js)**:
```javascript
const sampleData = require('./data/sampleData.js');

// Access phishing emails
const phishingEmails = sampleData.phishingEmails;

// Access URLs
const suspiciousUrls = sampleData.suspiciousUrls;
```

**Frontend (Browser)**:
Datasets are accessed through API endpoints, not directly in the browser.

### Modifying Datasets

1. **Open the dataset file**:
   ```bash
   # Navigate to project directory
   cd cyber-main
   
   # Open in text editor
   # Windows: notepad data/sampleData.js
   # Linux/macOS: nano data/sampleData.js
   ```

2. **Edit the data objects**:
   - Add new entries following the existing structure
   - Modify existing entries as needed
   - Ensure data format matches the structure

3. **Restart the server**:
   ```bash
   # Stop server (Ctrl+C)
   npm start  # or npm run dev
   ```

### Adding New Datasets

1. **Create data structure** in `sampleData.js`:
   ```javascript
   const newDataset = [
     {
       id: 1,
       field1: "value1",
       field2: "value2"
     }
   ];
   ```

2. **Export the dataset**:
   ```javascript
   module.exports = {
     // ... existing datasets
     newDataset: newDataset
   };
   ```

3. **Use in your code**:
   ```javascript
   const sampleData = require('./data/sampleData.js');
   const data = sampleData.newDataset;
   ```

## Dataset Statistics

- **Total Phishing Emails**: 10+
- **Total URLs**: 15+
- **Training Modules**: 4+
- **Training Questions**: 30+
- **Chatbot Intents**: 20+
- **Sample Companies**: 3+

## Data Privacy and Security

### Important Notes:

1. **No Real Data**: All datasets contain simulated/sample data only
2. **No Personal Information**: No real email addresses, names, or personal data
3. **Educational Purpose**: Datasets are for demonstration and training only
4. **Not Production Ready**: These are sample datasets, not production-grade data

### For Production Use:

If deploying to production:
- Replace sample data with real data sources
- Implement proper data validation
- Add data encryption
- Implement access controls
- Follow data privacy regulations (GDPR, etc.)

## Dataset Format Standards

### Naming Conventions:
- Use camelCase for variable names
- Use descriptive names (e.g., `phishingEmails` not `data1`)
- Include type information in comments

### Data Validation:
- All IDs should be unique
- Required fields should always be present
- Data types should be consistent
- Arrays should not be empty (at least one example)

### Documentation:
- Each dataset should have a comment explaining its purpose
- Complex structures should have inline comments
- Examples should be realistic but clearly fake

## Troubleshooting

### Issue: Datasets not loading
**Solution**: 
- Check file path: `data/sampleData.js` exists
- Verify file syntax (no JavaScript errors)
- Check server console for error messages

### Issue: Data format errors
**Solution**:
- Verify data structure matches expected format
- Check for missing required fields
- Ensure proper JSON/JavaScript syntax

### Issue: Outdated data
**Solution**:
- Update datasets in `sampleData.js`
- Restart the server
- Clear browser cache if needed

## License

All sample datasets are provided for educational and demonstration purposes only. They are part of the open-source project and follow the same MIT License as the main project.

---

**Last Updated**: [Current Date]

**Maintained By**: CyberNetra Development Team

