# Setup Guide - Cybersecurity SME Protection Platform

This guide will help you set up and run the Cybersecurity SME Protection Platform on your local machine.

## 📋 System Requirements

### Minimum Requirements
- **Operating System**: Windows 10, macOS 10.14, or Linux (Ubuntu 18.04+)
- **Node.js**: Version 14.0 or higher
- **npm**: Version 6.0 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 1GB free space
- **Browser**: Chrome 80+, Firefox 75+, Safari 13+, or Edge 80+

### Recommended Requirements
- **Node.js**: Version 16.0 or higher
- **RAM**: 8GB or more
- **Storage**: 2GB free space
- **Internet**: Stable connection for downloading dependencies

## 🔧 Installation Steps

### Step 1: Install Node.js

#### Windows
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Run the installer and follow the setup wizard
3. Verify installation:
   ```cmd
   node --version
   npm --version
   ```

#### macOS
```bash
# Using Homebrew (recommended)
brew install node

# Or download from nodejs.org
# Verify installation
node --version
npm --version
```

#### Linux (Ubuntu/Debian)
```bash
# Update package index
sudo apt update

# Install Node.js
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

### Step 2: Clone the Repository

```bash
# Clone the repository
git clone <repository-url>
cd cybersecurity-sme-protection

# Verify files are present
ls -la
```

### Step 3: Install Dependencies

```bash
# Install all dependencies
npm install

# This will install:
# - Express.js (web framework)
# - Socket.io (real-time communication)
# - Natural.js (NLP for AI features)
# - Cheerio (HTML parsing)
# - And other required packages
```

### Step 4: Verify Installation

```bash
# Check if all dependencies are installed
npm list --depth=0

# Run a quick test
npm test
```

## 🚀 Running the Application

### Development Mode (Recommended for first run)

```bash
# Start in development mode with auto-reload
npm run dev

# The application will start on http://localhost:3000
# You'll see output like:
# 🚀 Cybersecurity SME Protection Server running on port 3000
# 📊 Dashboard: http://localhost:3000
# 🔒 Security features enabled
```

### Production Mode

```bash
# Start in production mode
npm start

# The application will start on http://localhost:3000
```

### Custom Port

```bash
# Set custom port
PORT=8080 npm start

# Or set environment variable
export PORT=8080
npm start
```

## 🌐 Accessing the Application

1. **Open your web browser**
2. **Navigate to**: `http://localhost:3000`
3. **You should see**: The Cybersecurity SME Protection dashboard

### Default Demo Data
The application comes with pre-loaded demo data:
- **Company**: Demo SME Company
- **Users**: Sample employees with different training levels
- **Incidents**: Historical security incidents
- **Alerts**: Active security alerts

## 🧪 Testing the Features

### 1. Phishing Detection
- Go to the "Phishing Detection" tab
- Try analyzing the sample phishing email:
  ```
  Subject: URGENT: Verify Your Account Information
  Sender: security@company-verification.com
  Body: We have detected unusual activity on your account...
  ```

### 2. Training Modules
- Go to the "Training" tab
- Start the "Phishing Awareness Training" module
- Complete the quiz to see scoring in action

### 3. Security Dashboard
- View the main dashboard for security metrics
- Check the health score and breakdown
- Review active alerts and incidents

### 4. Security Assistant
- Go to the "Security Assistant" tab
- Ask questions like:
  - "How do I identify phishing emails?"
  - "What makes a strong password?"
  - "How do I report a security incident?"

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Security Settings
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Optional: External Services (for future enhancements)
# EMAIL_SERVICE_API_KEY=your_api_key
# SMS_SERVICE_API_KEY=your_api_key
```

### Customizing Security Settings

Edit `server.js` to modify:
- Rate limiting settings
- CORS configuration
- Security headers
- Port configuration

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Error: Port 3000 is already in use
# Solution: Use a different port
PORT=3001 npm start
```

#### Permission Denied (Linux/macOS)
```bash
# Error: Permission denied
# Solution: Fix npm permissions
sudo chown -R $(whoami) ~/.npm
```

#### Node.js Version Issues
```bash
# Error: Node.js version too old
# Solution: Update Node.js
# Windows: Download from nodejs.org
# macOS: brew upgrade node
# Linux: sudo apt update && sudo apt upgrade nodejs
```

#### Dependencies Installation Failed
```bash
# Error: npm install failed
# Solution: Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### Module Not Found Errors
```bash
# Error: Cannot find module
# Solution: Reinstall dependencies
rm -rf node_modules
npm install
```

### Browser Issues

#### JavaScript Disabled
- Enable JavaScript in your browser settings
- Check browser console for errors (F12)

#### CORS Errors
- The application includes CORS headers
- If issues persist, check browser security settings

#### Localhost Not Loading
- Verify the server is running (check terminal output)
- Try `http://127.0.0.1:3000` instead of `localhost:3000`
- Check firewall settings

## 📊 Performance Optimization

### For Better Performance

1. **Close unnecessary browser tabs**
2. **Use Chrome or Firefox** (best compatibility)
3. **Ensure stable internet connection**
4. **Close other Node.js applications**

### Memory Usage
- The application uses approximately 50-100MB RAM
- Monitor with: `htop` (Linux/macOS) or Task Manager (Windows)

## 🔒 Security Considerations

### Development Environment
- The application is designed for local development
- All data is simulated and not persistent
- No real security threats are processed

### Production Deployment
- Change default configurations
- Implement proper authentication
- Use HTTPS in production
- Set up proper logging and monitoring

## 📱 Mobile Testing

### Responsive Design
The application is mobile-responsive and can be tested on:
- **Mobile browsers**: Chrome Mobile, Safari Mobile
- **Tablet browsers**: iPad Safari, Android Chrome
- **Desktop browsers**: All modern browsers

### Mobile Access
- Connect mobile device to same network
- Find your computer's IP address:
  ```bash
  # Windows
  ipconfig
  
  # macOS/Linux
  ifconfig
  ```
- Access via: `http://YOUR_IP:3000`

## 🆘 Getting Help

### Check Logs
```bash
# View application logs
npm start

# Check for errors in terminal output
```

### Common Commands
```bash
# Restart the application
Ctrl+C (stop)
npm start (restart)

# Clear cache
npm cache clean --force

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

### Support Resources
- Check the README.md for detailed documentation
- Review the API documentation in the code
- Test individual components using the test suite
- Use the built-in chatbot for guidance

## ✅ Verification Checklist

After setup, verify these features work:

- [ ] Application starts without errors
- [ ] Dashboard loads with demo data
- [ ] Phishing detection analyzes sample emails
- [ ] Training modules can be started
- [ ] Chatbot responds to questions
- [ ] All navigation tabs work
- [ ] Mobile responsive design works
- [ ] No console errors in browser

## 🎉 Success!

If all items in the checklist are working, you've successfully set up the Cybersecurity SME Protection Platform! 

You can now:
- Explore all features
- Test with sample data
- Customize for your needs
- Deploy to production (with proper security measures)

---

**Need more help?** Check the main README.md or create an issue in the repository.
