# CyberNetra - Digital Detective & Cybersecurity Platform

## 📋 Project Information

### Team Details
- **Team Number**: 29
- **Team Members**: 
  - Swayam Barik
  - Shreya Kumar
  - Alisha Subudhi
  - Harshit Panda
- **Institute Name(s)**: Trident Academy of Technology


### Project Description
CyberNetra is an interactive cyber-hygiene awareness and learning platform designed for everyday digital users, especially students, young internet users, and the general public. The platform transforms cybersecurity education into an engaging, gamified learning experience using real-life threat simulations, intuitive lessons, and role-play–based missions.

CyberNetra focuses on awareness, engagement, and empowerment, enabling users to safely navigate the digital world while recognizing cyber threats before they become victims.

---

## 🛠️ Technology Stack (100% Open Source)

### Backend Technologies
- **Runtime**: Node.js (v14.0 or higher) - Open Source
- **Framework**: Express.js (v4.18.2) - Open Source (MIT License)
- **Real-time Communication**: Socket.io (v4.7.2) - Open Source (MIT License)
- **Security Middleware**: 
  - Helmet.js (v7.0.0) - Open Source (MIT License)
  - CORS (v2.8.5) - Open Source (MIT License)
  - express-rate-limit (v6.10.0) - Open Source (MIT License)
- **AI/NLP**: 
  - Natural.js (v6.5.0) - Open Source (MIT License)
  - Compromise (v14.10.0) - Open Source (MIT License)
  - Sentiment (v5.0.2) - Open Source (MIT License)
- **Data Processing**: 
  - Cheerio (v1.0.0-rc.12) - Open Source (MIT License)
  - Axios (v1.5.0) - Open Source (MIT License)
- **Utilities**: 
  - UUID (v9.0.0) - Open Source (MIT License)
  - Moment.js (v2.29.4) - Open Source (MIT License)
  - bcryptjs (v2.4.3) - Open Source (MIT License)
  - jsonwebtoken (v9.0.2) - Open Source (MIT License)
  - Multer (v1.4.5-lts.1) - Open Source (MIT License)
  - Nodemailer (v6.9.4) - Open Source (MIT License)

### Frontend Technologies
- **Core**: Vanilla JavaScript (ES6+) - No framework dependencies
- **Styling**: CSS3 with CSS Variables and Modern Layout (Flexbox, Grid)
- **Icons**: Font Awesome 6.0.0 (via CDN) - Open Source (Font Awesome Free License)
- **Fonts**: 
  - Google Fonts (Orbitron, Poppins, Noto Sans Odia) - Open Source
- **Charts**: Chart.js (v4.4.0) - Open Source (MIT License)
- **QR Code Generation**: QRCode.js (v1.5.3) - Open Source (MIT License)

### Database
- **Storage Type**: In-Memory Storage + Browser LocalStorage
- **No External Database Required**: The application uses:
  - In-memory data structures for server-side session management
  - Browser LocalStorage for client-side data persistence (game progress, language preferences, campaign stats)
- **Sample Data**: Included in `/data/sampleData.js` (no database setup needed)

### Development Tools
- **Testing**: Jest (v29.6.2) - Open Source (MIT License)
- **Development Server**: Nodemon (v3.0.1) - Open Source (MIT License)

### GUI Framework
- **Type**: Single Page Application (SPA) with vanilla JavaScript
- **Architecture**: Client-side routing with hash-based navigation
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Multi-language Support**: i18n system with JSON translation files (English & Odia)

---

## 💻 System Requirements

### Operating System
- **Windows**: Windows 10 or higher (64-bit recommended)
- **macOS**: macOS 10.14 (Mojave) or higher
- **Linux**: Ubuntu 18.04+ / Debian 10+ / Fedora 30+ / CentOS 8+ (or any Linux distribution with Node.js support)

### Software Requirements
- **Node.js**: Version 14.0.0 or higher (LTS version recommended: 16.x or 18.x)
- **npm**: Version 6.0.0 or higher (comes with Node.js)
- **Web Browser**: 
  - Google Chrome 80+ (Recommended)
  - Mozilla Firefox 75+
  - Microsoft Edge 80+
  - Safari 13+ (macOS)
  - Opera 70+

### Hardware Requirements
- **Minimum**:
  - RAM: 4GB
  - Storage: 1GB free space
  - Processor: Dual-core 2.0 GHz or equivalent
  - Internet: Stable connection for initial setup (downloading dependencies)
- **Recommended**:
  - RAM: 8GB or more
  - Storage: 2GB free space
  - Processor: Quad-core 2.5 GHz or equivalent
  - Internet: Broadband connection

---

## 📦 Installation & Setup Guide

### Step 1: Install Node.js

#### For Windows:
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version for Windows
3. Run the installer (`.msi` file)
4. Follow the installation wizard (accept defaults)
5. Verify installation by opening Command Prompt or PowerShell:
   ```cmd
   node --version
   npm --version
   ```
   You should see version numbers (e.g., `v18.17.0` and `9.6.7`)

#### For macOS:
**Option A: Using Homebrew (Recommended)**
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verify installation
node --version
npm --version
```

**Option B: Direct Download**
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the macOS installer (`.pkg` file)
3. Run the installer and follow the instructions
4. Verify installation in Terminal:
   ```bash
   node --version
   npm --version
   ```

#### For Linux (Ubuntu/Debian):
```bash
# Update package index
sudo apt update

# Install Node.js and npm
sudo apt install nodejs npm

# Verify installation
node --version
npm --version

# If versions are too old, use NodeSource repository:
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### For Linux (Fedora/CentOS):
```bash
# Install Node.js and npm
sudo dnf install nodejs npm

# Or for CentOS/RHEL:
sudo yum install nodejs npm

# Verify installation
node --version
npm --version
```

### Step 2: Download/Extract Project Files

1. **If you have a ZIP file:**
   - Extract the ZIP file to your desired location
   - Example: `C:\Users\YourName\cyber-main` (Windows) or `~/cyber-main` (Linux/macOS)

2. **If you have a Git repository:**
   ```bash
   git clone <repository-url>
   cd cyber-main
   ```

3. **Navigate to the project directory:**
   ```bash
   # Windows (Command Prompt or PowerShell)
   cd C:\Users\YourName\cyber-main\cyber-main\cyber-main
   
   # Linux/macOS (Terminal)
   cd ~/cyber-main/cyber-main/cyber-main
   ```

### Step 3: Install Project Dependencies

1. **Open Terminal/Command Prompt in the project directory**

2. **Install all required packages:**
   ```bash
   npm install
   ```
   
   This command will:
   - Read `package.json` file
   - Download and install all dependencies listed in the file
   - Create a `node_modules` folder with all packages
   - This may take 2-5 minutes depending on your internet speed

3. **Verify installation:**
   ```bash
   # Check if node_modules folder exists
   ls node_modules  # Linux/macOS
   dir node_modules  # Windows
   
   # List installed packages
   npm list --depth=0
   ```

### Step 4: Verify Project Structure

Ensure your project has the following structure:
```
cyber-main/
├── public/
│   ├── index.html          # Main frontend file
│   ├── styles.css          # All CSS styles
│   ├── script.js           # Frontend JavaScript
│   └── locales/
│       ├── en.json         # English translations
│       └── od.json         # Odia translations
├── routes/
│   ├── phishing.js        # Phishing detection API routes
│   ├── training.js        # Training API routes
│   ├── dashboard.js       # Dashboard API routes
│   └── chatbot.js         # Chatbot API routes
├── services/
│   ├── phishingDetector.js
│   ├── trainingManager.js
│   ├── securityDashboard.js
│   └── securityChatbot.js
├── data/
│   └── sampleData.js      # Sample datasets
├── utils/
│   └── validators.js
├── tests/                 # Test files
├── server.js              # Main backend server file
├── package.json           # Project dependencies
└── README.md             # This file
```

### Step 5: Start the Application

#### Development Mode (Recommended for first run):
```bash
npm run dev
```

This will:
- Start the server with auto-reload (nodemon)
- Server will restart automatically when you make code changes
- Access the application at: `http://localhost:3000`

#### Production Mode:
```bash
npm start
```

This will:
- Start the server normally
- No auto-reload
- Access the application at: `http://localhost:3000`

### Step 6: Access the Application

1. **Open your web browser** (Chrome, Firefox, Edge, or Safari)

2. **Navigate to:**
   ```
   http://localhost:3000
   ```

3. **You should see:**
   - The CyberNetra homepage with police-themed design
   - Navigation menu with sections: Dashboard, Threat Detection, Training, AI Assistant, Awareness Campaigns, Digital Detective
   - Language switcher (English/Odia) in the top-right corner

### Step 7: Verify All Features

Test the following features to ensure everything works:

1. **Dashboard**: Click "Dashboard" - should show security metrics
2. **Threat Detection**: Click "Threat Detection" - test phishing email/URL detection
3. **Training**: Click "Training" - view training modules
4. **AI Assistant**: Click "AI Assistant" - interact with chatbot
5. **Awareness Campaigns**: Click "Awareness Campaigns" - generate QR codes and referral links
6. **Digital Detective**: Click "Digital Detective" - access gameplay system
7. **Language Switcher**: Click globe icon - switch between English and Odia

---

OR

You can Run it by clicking Go Live in VS CODE by clicking in the public directory Index.html

## 📊 Dataset Information

### Included Datasets

The project includes sample datasets located in `/data/sampleData.js`:

1. **Phishing Email Samples**
   - Various types of phishing email examples
   - Suspicious email patterns
   - Legitimate email examples for comparison

2. **Suspicious URL Database**
   - Examples of malicious URLs
   - Legitimate URLs for testing
   - URL patterns for threat detection

3. **Security Incident Samples**
   - Historical incident data
   - Incident types and severity levels
   - Response procedures

4. **Training Module Content**
   - Training questions and answers
   - Module descriptions
   - Quiz content

5. **Chatbot Knowledge Base**
   - Common security questions
   - Response templates
   - FAQ content

### How to Use Datasets

The datasets are automatically loaded when the server starts. No additional configuration is needed.

**To modify or add data:**
1. Open `/data/sampleData.js`
2. Edit the data objects as needed
3. Restart the server:
   ```bash
   # Stop the server (Ctrl+C)
   npm start  # or npm run dev
   ```

**Dataset Format:**
```javascript
// Example structure in sampleData.js
module.exports = {
  phishingEmails: [
    {
      subject: "Urgent: Verify your account",
      body: "Click here to verify...",
      sender: "noreply@suspicious.com",
      isPhishing: true
    }
  ],
  // ... more data
};
```

---

## 🎮 Using the Application

### Frontend (GUI) Usage

#### 1. Navigation
- **Click menu items** in the top navigation bar to switch between sections
- **Hash-based routing**: URLs like `#dashboard`, `#phishing`, `#gameplay` work
- **Back/Forward buttons**: Browser navigation works with hash routes

#### 2. Dashboard Section
- View security health score
- Monitor threat analytics
- Check recent alerts
- View compliance status

#### 3. Threat Detection (Phishing Detection)
- **Email Analysis**:
  1. Click "Threat Detection" in navigation
  2. Paste email content in the text area
  3. Click "Analyze Email"
  4. View threat score and analysis results

- **URL Analysis**:
  1. Enter URL in the input field
  2. Click "Analyze URL"
  3. View threat assessment

#### 4. Training Section
- Browse available training modules
- Click "Start Training" on any module
- Complete interactive quizzes
- Track your progress

#### 5. AI Assistant (Chatbot)
- Type your security question in the chat input
- Press Enter or click Send
- Receive AI-powered responses
- Report security incidents through the chatbot

#### 6. Awareness Campaigns
- **Generate QR Codes**:
  1. Navigate to "Awareness Campaigns"
  2. QR codes are automatically generated
  3. Click "Download" to save QR code images
  4. Click "Copy Link" to copy the URL

- **Create Referral Links**:
  1. Enter your name/organization
  2. Click "Generate Referral Link"
  3. Copy and share the unique link
  4. Track clicks and referrals

#### 7. Digital Detective Gameplay
- **View Your Profile**:
  - See your current rank (Cadet, Officer, Inspector, Cyber Commander)
  - Check your points, badges, and mission progress
  - View day streak

- **Complete Missions**:
  1. Click on any mission card
  2. Review case file information
  3. Gather evidence (click to reveal)
  4. Answer challenge questions
  5. Click "Submit Investigation"
  6. Earn points and badges

- **Badge Collection**:
  - View all available badges
  - See which badges you've earned
  - Locked badges show in grayscale

#### 8. Language Switching
- Click the globe icon (🌐) in the top-right corner
- Select "English" or "ଓଡ଼ିଆ" (Odia)
- All text updates immediately without page reload

### Backend API Usage

The backend provides RESTful APIs for all features:

#### Base URL
```
http://localhost:3000/api
```

#### Available Endpoints

**Phishing Detection:**
- `POST /api/phishing/detect-email` - Analyze email for phishing
- `POST /api/phishing/detect-url` - Analyze URL for threats

**Training:**
- `GET /api/training/modules` - Get all training modules
- `POST /api/training/start` - Start a training session
- `POST /api/training/submit-quiz` - Submit quiz answers

**Dashboard:**
- `GET /api/dashboard/health-score/:companyId` - Get security health score
- `GET /api/dashboard/metrics/:companyId` - Get security metrics
- `GET /api/dashboard/alerts/:companyId` - Get threat alerts

**Chatbot:**
- `POST /api/chatbot/chat` - Chat with security assistant
- `POST /api/chatbot/report-incident` - Report security incident

**Example API Call (using curl):**
```bash
curl -X POST http://localhost:3000/api/phishing/detect-email \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Urgent: Verify your account",
    "body": "Click here to verify",
    "sender": "noreply@suspicious.com"
  }'
```

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Specific Test Files
```bash
# Test phishing detection
npm test testPhishingDetector.js

# Test training manager
npm test testTrainingManager.js

# Test security dashboard
npm test testSecurityDashboard.js

# Test security chatbot
npm test testSecurityChatbot.js
```

### Test Coverage
- Phishing detection algorithms
- Training module functionality
- Security dashboard metrics
- Chatbot response generation
- API endpoint validation
- Input validation and sanitization

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Issue 1: "npm: command not found"
**Solution:**
- Ensure Node.js is installed: `node --version`
- If Node.js is installed but npm is not found, reinstall Node.js
- On Linux, you may need to install npm separately: `sudo apt install npm`

#### Issue 2: "Port 3000 already in use"
**Solution:**
```bash
# Find process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Linux/macOS:
lsof -ti:3000 | xargs kill -9

# Or change port in server.js (line with PORT variable)
```

#### Issue 3: "Cannot find module" errors
**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json  # Linux/macOS
rmdir /s node_modules & del package-lock.json  # Windows

# Reinstall dependencies
npm install
```

#### Issue 4: QR codes not showing
**Solution:**
- Ensure internet connection (QRCode.js loads from CDN)
- Check browser console for errors (F12)
- Clear browser cache and reload

#### Issue 5: Language switcher not working
**Solution:**
- Check that `/public/locales/en.json` and `/public/locales/od.json` exist
- Clear browser localStorage: `localStorage.clear()` in browser console
- Reload the page

#### Issue 6: Game progress not saving
**Solution:**
- Ensure browser allows localStorage
- Check browser console for errors
- Try in a different browser

---

## 📁 Project Structure Details

```
cyber-main/
│
├── public/                    # Frontend files (served to browser)
│   ├── index.html            # Main HTML file with all sections
│   ├── styles.css            # All CSS styles (4000+ lines)
│   ├── script.js             # Frontend JavaScript (3000+ lines)
│   └── locales/              # Translation files
│       ├── en.json           # English translations
│       └── od.json           # Odia translations
│
├── routes/                    # API route handlers
│   ├── phishing.js           # Phishing detection endpoints
│   ├── training.js           # Training module endpoints
│   ├── dashboard.js          # Dashboard data endpoints
│   └── chatbot.js            # Chatbot endpoints
│
├── services/                  # Business logic
│   ├── phishingDetector.js   # Phishing detection algorithms
│   ├── trainingManager.js    # Training session management
│   ├── securityDashboard.js  # Dashboard data processing
│   └── securityChatbot.js   # Chatbot AI logic
│
├── data/                      # Sample datasets
│   └── sampleData.js         # All sample data (emails, URLs, etc.)
│
├── utils/                     # Utility functions
│   └── validators.js          # Input validation helpers
│
├── tests/                     # Test files
│   ├── testPhishingDetector.js
│   ├── testTrainingManager.js
│   ├── testSecurityDashboard.js
│   └── testSecurityChatbot.js
│
├── phishing-simulator/        # Standalone phishing simulator
│   ├── simulator.html
│   ├── simulator.css
│   └── simulator.js
│
├── server.js                  # Main server file (entry point)
├── package.json               # Dependencies and scripts
├── package-lock.json          # Locked dependency versions
└── README.md                  # This documentation file
```

---

## 🔒 Security Features

### Built-in Security Measures
- **Rate Limiting**: Prevents API abuse (100 requests per 15 minutes per IP)
- **Input Validation**: All user inputs are sanitized
- **CORS Protection**: Controlled cross-origin requests
- **Helmet.js**: Security headers (XSS protection, content security policy)
- **Error Handling**: Secure error responses (no sensitive data leaked)

### Data Protection
- **No Sensitive Data Storage**: All data is simulated for demo purposes
- **Input Sanitization**: Prevents XSS and injection attacks
- **Secure Headers**: Implements security best practices
- **LocalStorage Encryption**: Game progress stored securely in browser

---

## 🚀 Deployment

### Production Deployment

1. **Set Environment Variables:**
   Create a `.env` file (optional):
   ```env
   PORT=3000
   NODE_ENV=production
   ```

2. **Install Production Dependencies:**
   ```bash
   npm install --production
   ```

3. **Start the Application:**
   ```bash
   npm start
   ```

### Docker Deployment (Optional)

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t cybernetra .
docker run -p 3000:3000 cybernetra
```

---

## 📝 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

All dependencies used are open source and licensed under permissive licenses (MIT, Apache 2.0, etc.).

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the FAQ section in the chatbot
- Review the API documentation in `API_DOCUMENTATION.md`
- Check the setup guide in `SETUP.md`

---

## 📚 Additional Documentation

- **API Documentation**: See `API_DOCUMENTATION.md` for detailed API reference
- **Setup Guide**: See `SETUP.md` for detailed setup instructions
- **Code Comments**: All major functions are documented with comments

---

## 🎯 Key Features Summary

1. **Phishing Detection**: AI-powered email and URL analysis
2. **Security Training**: Interactive modules with progress tracking
3. **Security Dashboard**: Real-time metrics and health monitoring
4. **AI Chatbot**: 24/7 cybersecurity guidance
5. **Awareness Campaigns**: QR code generation and referral links
6. **Digital Detective Gameplay**: Role-play missions with ranks and badges
7. **Multi-language Support**: English and Odia translations
8. **Responsive Design**: Works on desktop, tablet, and mobile

---

## ✅ Verification Checklist

Before submitting, ensure:
- [ ] All team member names are filled in
- [ ] Team number is specified
- [ ] Institute name is specified
- [ ] Application runs without errors (`npm start`)
- [ ] All features are accessible and functional
- [ ] Tests pass (`npm test`)
- [ ] README is complete and accurate
- [ ] All datasets are included in `/data` folder
- [ ] No proprietary software is used (all open source)

---

**Built with ❤️ using 100% Open Source Technologies**

**Last Updated**: [Current Date]
