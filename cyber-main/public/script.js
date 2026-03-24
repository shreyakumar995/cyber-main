// Global variables
let currentTrainingModule = null;
let currentTrainingStep = 0;
let trainingSessionId = null;
let isTyping = false;
let autoRefreshIntervalId = null;
const AUTO_REFRESH_MS = 60000; // 1 minute

// Translation system
let currentLanguage = localStorage.getItem('language') || 'en';
let translations = {};
const data = JSON.parse(document.getElementById('data').textContent);

// Load translations
async function loadTranslations(lang) {
    try {
        const translationSet = data[lang];
        if (!translationSet) throw new Error(`Missing translations for ${lang}`);
        translations = translationSet;
        currentLanguage = lang;
        localStorage.setItem('language', lang);
        applyTranslations();
        updateLanguageSwitcher();
        updateDocumentLanguage();
    } catch (error) {
        console.error('Error loading translations:', error);
        // Fallback to English if translation fails
        if (lang !== 'en') {
            loadTranslations('en');
        }
    }
}

// Apply translations to all elements with data-i18n attribute
function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(translations, key);
        if (translation) {
            if ((element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'email' || element.type === 'url'))) {
                element.placeholder = translation;
            } else if (element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // Handle data-i18n-placeholder attributes
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = getNestedTranslation(translations, key);
        if (translation && (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT')) {
            element.placeholder = translation;
        }
    });
    
    // Handle option elements with data-i18n
    const optionElements = document.querySelectorAll('option[data-i18n]');
    optionElements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(translations, key);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Update page title
    if (translations.meta && translations.meta.title) {
        document.title = translations.meta.title;
    }
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
}

// Get nested translation value
function getNestedTranslation(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
}

// Update language switcher UI
function updateLanguageSwitcher() {
    const currentLangSpan = document.getElementById('current-lang');
    if (currentLangSpan) {
        currentLangSpan.textContent = currentLanguage.toUpperCase();
    }
    
    // Update active state in dropdown
    const langOptions = document.querySelectorAll('.lang-option');
    langOptions.forEach(option => {
        if (option.dataset.lang === currentLanguage) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
}

// Update document language attribute
function updateDocumentLanguage() {
    document.documentElement.lang = currentLanguage;
    
    // Apply Odia font if needed
    if (currentLanguage === 'od') {
        document.body.classList.add('odia-font');
    } else {
        document.body.classList.remove('odia-font');
    }
}

// Initialize language switcher
function initializeLanguageSwitcher() {
    const langSwitcher = document.getElementById('lang-switcher');
    const langDropdown = document.getElementById('lang-dropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    
    if (langSwitcher && langDropdown) {
        // Toggle dropdown
        langSwitcher.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!langSwitcher.contains(e.target) && !langDropdown.contains(e.target)) {
                langDropdown.classList.remove('active');
            }
        });
        
        // Handle language selection
        langOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedLang = option.dataset.lang;
                if (selectedLang !== currentLanguage) {
                    loadTranslations(selectedLang);
                }
                langDropdown.classList.remove('active');
            });
        });
    }
}

// ============================================
// Awareness Campaign Integration Functions
// ============================================

// QR Code data URLs
const qrCodeData = {
    'share-website': window.location.origin + window.location.pathname,
    'join-campaign': window.location.origin + window.location.pathname + '#campaigns',
    'resources': window.location.origin + window.location.pathname + '#training'
};

// Track if QR codes have been generated
let qrCodesGenerated = {
    'share-website': false,
    'join-campaign': false,
    'resources': false
};

// Initialize QR Codes
function initializeQRCodes() {
    if (typeof QRCode === 'undefined') {
        console.warn('QRCode library not loaded yet, will retry...');
        return false;
    }

    let allGenerated = true;

    // Generate QR code for sharing website
    const shareCanvas = document.getElementById('qr-canvas-share');
    if (shareCanvas && !qrCodesGenerated['share-website']) {
        // Clear any existing content
        const ctx = shareCanvas.getContext('2d');
        if (ctx) {
            ctx.clearRect(0, 0, shareCanvas.width, shareCanvas.height);
        }
        
        try {
            QRCode.toCanvas(shareCanvas, qrCodeData['share-website'], {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'M'
            }, function (error) {
                if (error) {
                    console.error('Error generating share QR code:', error);
                    allGenerated = false;
                    // Show error message on canvas
                    if (shareCanvas.parentElement) {
                        shareCanvas.parentElement.innerHTML = '<p style="color: #ff4444; padding: 20px; text-align: center;">Failed to generate QR code. Please refresh the page.</p>';
                    }
                } else {
                    qrCodesGenerated['share-website'] = true;
                    console.log('Share website QR code generated successfully');
                    // Ensure canvas is visible
                    shareCanvas.style.display = 'block';
                }
            });
        } catch (error) {
            console.error('Exception generating share QR code:', error);
            allGenerated = false;
        }
    }

    // Generate QR code for joining campaign
    const joinCanvas = document.getElementById('qr-canvas-join');
    if (joinCanvas && !qrCodesGenerated['join-campaign']) {
        // Clear any existing content
        const ctx = joinCanvas.getContext('2d');
        if (ctx) {
            ctx.clearRect(0, 0, joinCanvas.width, joinCanvas.height);
        }
        
        try {
            QRCode.toCanvas(joinCanvas, qrCodeData['join-campaign'], {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'M'
            }, function (error) {
                if (error) {
                    console.error('Error generating join QR code:', error);
                    allGenerated = false;
                    if (joinCanvas.parentElement) {
                        joinCanvas.parentElement.innerHTML = '<p style="color: #ff4444; padding: 20px; text-align: center;">Failed to generate QR code. Please refresh the page.</p>';
                    }
                } else {
                    qrCodesGenerated['join-campaign'] = true;
                    console.log('Join campaign QR code generated successfully');
                    joinCanvas.style.display = 'block';
                }
            });
        } catch (error) {
            console.error('Exception generating join QR code:', error);
            allGenerated = false;
        }
    }

    // Generate QR code for resources
    const resourcesCanvas = document.getElementById('qr-canvas-resources');
    if (resourcesCanvas && !qrCodesGenerated['resources']) {
        // Clear any existing content
        const ctx = resourcesCanvas.getContext('2d');
        if (ctx) {
            ctx.clearRect(0, 0, resourcesCanvas.width, resourcesCanvas.height);
        }
        
        try {
            QRCode.toCanvas(resourcesCanvas, qrCodeData['resources'], {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'M'
            }, function (error) {
                if (error) {
                    console.error('Error generating resources QR code:', error);
                    allGenerated = false;
                    if (resourcesCanvas.parentElement) {
                        resourcesCanvas.parentElement.innerHTML = '<p style="color: #ff4444; padding: 20px; text-align: center;">Failed to generate QR code. Please refresh the page.</p>';
                    }
                } else {
                    qrCodesGenerated['resources'] = true;
                    console.log('Resources QR code generated successfully');
                    resourcesCanvas.style.display = 'block';
                }
            });
        } catch (error) {
            console.error('Exception generating resources QR code:', error);
            allGenerated = false;
        }
    }

    return allGenerated;
}

// Generate QR codes when campaigns section is shown
function generateQRCodesOnSectionShow() {
    const campaignsSection = document.getElementById('campaigns');
    if (!campaignsSection) return;

    // Check if section is visible
    const isVisible = campaignsSection.classList.contains('active') || 
                      campaignsSection.offsetParent !== null;

    if (isVisible) {
        // Wait a bit for the section to fully render
        setTimeout(() => {
            if (typeof QRCode !== 'undefined') {
                initializeQRCodes();
            } else {
                // Retry loading QRCode library
                waitForQRCodeLibrary().then(() => {
                    initializeQRCodes();
                });
            }
        }, 100);
    }
}

// Wait for QRCode library to load
function waitForQRCodeLibrary(maxAttempts = 10, attempt = 0) {
    return new Promise((resolve, reject) => {
        if (typeof QRCode !== 'undefined') {
            resolve();
            return;
        }

        if (attempt >= maxAttempts) {
            reject(new Error('QRCode library failed to load after multiple attempts'));
            return;
        }

        setTimeout(() => {
            waitForQRCodeLibrary(maxAttempts, attempt + 1)
                .then(resolve)
                .catch(reject);
        }, 300);
    });
}

// Download QR Code
function downloadQRCode(canvasId, filename) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    try {
        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = filename + '.png';
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error('Error downloading QR code:', error);
        alert('Failed to download QR code. Please try again.');
    }
}

// Copy QR Code Data
function copyQRData(type) {
    const url = qrCodeData[type] || window.location.href;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        }).catch(err => {
            console.error('Failed to copy:', err);
            fallbackCopyTextToClipboard(url);
        });
    } else {
        fallbackCopyTextToClipboard(url);
    }
}

// Fallback copy function
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('Link copied to clipboard!', 'success');
    } catch (err) {
        console.error('Fallback copy failed:', err);
        showNotification('Failed to copy link. Please copy manually.', 'error');
    }
    
    document.body.removeChild(textArea);
}

// Generate Referral Link
function generateReferralLink() {
    const nameInput = document.getElementById('referral-name');
    const name = nameInput ? nameInput.value.trim() : '';
    
    if (!name) {
        showNotification('Please enter your name or organization', 'error');
        return;
    }

    // Generate unique referral code
    const referralCode = generateReferralCode(name);
    const baseUrl = window.location.origin + window.location.pathname;
    const referralLink = `${baseUrl}?ref=${referralCode}`;

    // Store referral data
    const referralData = {
        code: referralCode,
        name: name,
        link: referralLink,
        createdAt: new Date().toISOString(),
        clicks: 0,
        referrals: 0
    };

    // Save to localStorage
    const existingReferrals = JSON.parse(localStorage.getItem('campaignReferrals') || '[]');
    const existingIndex = existingReferrals.findIndex(r => r.code === referralCode);
    
    if (existingIndex >= 0) {
        existingReferrals[existingIndex] = referralData;
    } else {
        existingReferrals.push(referralData);
    }
    
    localStorage.setItem('campaignReferrals', JSON.stringify(existingReferrals));
    localStorage.setItem('currentReferralCode', referralCode);

    // Display referral link
    const resultDiv = document.getElementById('referral-result');
    const linkInput = document.getElementById('generated-referral-link');
    
    if (linkInput) {
        linkInput.value = referralLink;
    }
    
    if (resultDiv) {
        resultDiv.style.display = 'block';
    }

    // Update stats
    updateReferralStats(referralCode);
    
    showNotification('Referral link generated successfully!', 'success');
}

// Generate unique referral code
function generateReferralCode(name) {
    const timestamp = Date.now().toString(36);
    const nameHash = name.toLowerCase().replace(/\s+/g, '').substring(0, 5);
    const random = Math.random().toString(36).substring(2, 6);
    return `${nameHash}-${timestamp}-${random}`;
}

// Copy Referral Link
function copyReferralLink() {
    const linkInput = document.getElementById('generated-referral-link');
    if (!linkInput) return;

    const link = linkInput.value;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => {
            showNotification('Referral link copied to clipboard!', 'success');
        }).catch(err => {
            console.error('Failed to copy:', err);
            fallbackCopyTextToClipboard(link);
        });
    } else {
        fallbackCopyTextToClipboard(link);
    }
}

// Update Referral Stats
function updateReferralStats(referralCode) {
    const referrals = JSON.parse(localStorage.getItem('campaignReferrals') || '[]');
    const referral = referrals.find(r => r.code === referralCode);
    
    if (referral) {
        const clicksElement = document.getElementById('referral-clicks');
        const countElement = document.getElementById('referral-count');
        
        if (clicksElement) clicksElement.textContent = referral.clicks || 0;
        if (countElement) countElement.textContent = referral.referrals || 0;
    }
}

// Load Campaign Stats
function loadCampaignStats() {
    // Load from localStorage
    const referrals = JSON.parse(localStorage.getItem('campaignReferrals') || '[]');
    const qrScans = parseInt(localStorage.getItem('totalQRScans') || '0');
    const totalShares = parseInt(localStorage.getItem('totalShares') || '0');
    
    const totalReferrals = referrals.length;
    const totalClicks = referrals.reduce((sum, r) => sum + (r.clicks || 0), 0);
    const activeParticipants = referrals.filter(r => {
        const created = new Date(r.createdAt);
        const daysSince = (Date.now() - created.getTime()) / (1000 * 60 * 60 * 24);
        return daysSince <= 30; // Active if created within last 30 days
    }).length;

    // Update UI
    const qrScansElement = document.getElementById('total-qr-scans');
    const referralsElement = document.getElementById('total-referrals');
    const sharesElement = document.getElementById('total-shares');
    const participantsElement = document.getElementById('active-participants');

    if (qrScansElement) qrScansElement.textContent = qrScans;
    if (referralsElement) referralsElement.textContent = totalReferrals;
    if (sharesElement) sharesElement.textContent = totalShares;
    if (participantsElement) participantsElement.textContent = activeParticipants;

    // Update current referral stats if exists
    const currentCode = localStorage.getItem('currentReferralCode');
    if (currentCode) {
        updateReferralStats(currentCode);
    }
}

// Check for referral parameter in URL
function checkReferralParameter() {
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('ref');
    
    if (refCode) {
        const referrals = JSON.parse(localStorage.getItem('campaignReferrals') || '[]');
        const referral = referrals.find(r => r.code === refCode);
        
        if (referral) {
            referral.clicks = (referral.clicks || 0) + 1;
            localStorage.setItem('campaignReferrals', JSON.stringify(referrals));
            
            // Show welcome message
            setTimeout(() => {
                showNotification(`Welcome! You were referred by ${referral.name}`, 'success');
            }, 1000);
        }
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(57, 255, 20, 0.9)' : 'rgba(255, 214, 0, 0.9)'};
        color: #000;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize Campaign Section
function initializeCampaigns() {
    loadCampaignStats();
    checkReferralParameter();
    
    // Wait for QRCode library to load and generate codes
    waitForQRCodeLibrary().then(() => {
        // Generate QR codes when campaigns section is visible
        generateQRCodesOnSectionShow();
        
        // Also try to generate immediately if section is already visible
        const campaignsSection = document.getElementById('campaigns');
        if (campaignsSection && campaignsSection.classList.contains('active')) {
            setTimeout(() => initializeQRCodes(), 200);
        }
        
        // Use Intersection Observer to detect when section becomes visible
        if (campaignsSection && 'IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                        // Section is visible, generate QR codes
                        setTimeout(() => initializeQRCodes(), 100);
                    }
                });
            }, {
                threshold: 0.5,
                rootMargin: '50px'
            });
            
            observer.observe(campaignsSection);
        }
    }).catch(error => {
        console.error('Failed to load QRCode library:', error);
        // Try one more time after a longer delay
        setTimeout(() => {
            if (typeof QRCode !== 'undefined') {
                generateQRCodesOnSectionShow();
            }
        }, 2000);
    });
    
    // Also check URL hash on page load
    if (window.location.hash === '#campaigns') {
        setTimeout(() => {
            waitForQRCodeLibrary().then(() => {
                setTimeout(() => initializeQRCodes(), 300);
            });
        }, 500);
    }
}

// ============================================
// Digital Detective Gameplay System
// ============================================

// Game State
let gameState = {
    rank: 'cadet',
    points: 0,
    badges: [],
    missionsCompleted: 0,
    dayStreak: 0,
    lastPlayDate: null,
    currentMission: null,
    missionProgress: {}
};

// Rank System
const ranks = {
    cadet: { name: 'Cadet', pointsRequired: 0, next: 'officer', icon: 'fa-user-graduate' },
    officer: { name: 'Officer', pointsRequired: 100, next: 'inspector', icon: 'fa-shield-alt' },
    inspector: { name: 'Inspector', pointsRequired: 300, next: 'commander', icon: 'fa-user-shield' },
    commander: { name: 'Cyber Commander', pointsRequired: 600, next: null, icon: 'fa-crown' }
};

// Badges System
const badges = [
    { id: 'first-mission', name: 'First Mission', icon: 'fa-star', description: 'Complete your first mission', earned: false },
    { id: 'phishing-expert', name: 'Phishing Expert', icon: 'fa-fish', description: 'Identify 10 phishing attempts', earned: false },
    { id: 'password-master', name: 'Password Master', icon: 'fa-key', description: 'Secure 5 passwords correctly', earned: false },
    { id: 'data-guardian', name: 'Data Guardian', icon: 'fa-database', description: 'Protect user data in 3 missions', earned: false },
    { id: 'code-breaker', name: 'Code Breaker', icon: 'fa-unlock-alt', description: 'Decode 5 suspicious messages', earned: false },
    { id: 'perfect-score', name: 'Perfect Score', icon: 'fa-trophy', description: 'Get 100% on any mission', earned: false },
    { id: 'streak-7', name: 'Week Warrior', icon: 'fa-fire', description: 'Play 7 days in a row', earned: false },
    { id: 'rank-officer', name: 'Officer Badge', icon: 'fa-shield-alt', description: 'Reach Officer rank', earned: false },
    { id: 'rank-inspector', name: 'Inspector Badge', icon: 'fa-user-shield', description: 'Reach Inspector rank', earned: false },
    { id: 'rank-commander', name: 'Commander Badge', icon: 'fa-crown', description: 'Reach Cyber Commander rank', earned: false }
];

// Mission Data
const missions = [
    {
        id: 'phishing-investigation-1',
        caseNumber: 'CASE-001',
        title: 'Suspicious Email Investigation',
        type: 'phishing',
        difficulty: 1,
        description: 'Analyze a suspicious email and identify if it\'s a phishing attempt. Gather evidence and make your verdict.',
        points: 50,
        badgeReward: 'phishing-expert',
        status: 'available',
        challenges: [
            {
                type: 'evidence',
                title: 'Email Header Analysis',
                evidence: [
                    { id: 'sender', label: 'Sender Address', content: 'noreply@bank-security-update.com', clue: 'Check the domain carefully' },
                    { id: 'subject', label: 'Subject Line', content: 'URGENT: Your account will be closed in 24 hours!', clue: 'Urgent language is a red flag' },
                    { id: 'body', label: 'Email Body', content: 'Click here immediately to verify your account: http://bank-secure-update.com/login', clue: 'Suspicious URL structure' }
                ]
            },
            {
                type: 'question',
                question: 'Is this email a phishing attempt?',
                options: [
                    { text: 'Yes, it\'s phishing', correct: true, explanation: 'Correct! Multiple red flags: suspicious domain, urgent language, and suspicious URL.' },
                    { text: 'No, it\'s legitimate', correct: false, explanation: 'Incorrect. This email shows classic phishing characteristics.' },
                    { text: 'Need more evidence', correct: false, explanation: 'The evidence is clear - this is a phishing attempt.' }
                ]
            }
        ]
    },
    {
        id: 'password-security-1',
        caseNumber: 'CASE-002',
        title: 'Password Security Audit',
        type: 'password',
        difficulty: 1,
        description: 'Help secure user accounts by identifying weak passwords and recommending improvements.',
        points: 50,
        badgeReward: 'password-master',
        status: 'available',
        challenges: [
            {
                type: 'question',
                question: 'Which password is the most secure?',
                options: [
                    { text: 'password123', correct: false, explanation: 'Too common and predictable.' },
                    { text: 'P@ssw0rd!', correct: false, explanation: 'Common substitutions are easily guessed.' },
                    { text: 'Tr0ub@dor&3', correct: true, explanation: 'Correct! This password uses complexity, length, and uniqueness.' },
                    { text: '12345678', correct: false, explanation: 'Sequential numbers are very weak.' }
                ]
            },
            {
                type: 'question',
                question: 'What makes a strong password?',
                options: [
                    { text: 'At least 12 characters, mix of letters, numbers, and symbols', correct: true, explanation: 'Correct! Length and complexity are key.' },
                    { text: 'Using your name and birthdate', correct: false, explanation: 'Personal information is easily guessable.' },
                    { text: 'Reusing passwords across accounts', correct: false, explanation: 'Never reuse passwords!' }
                ]
            }
        ]
    },
    {
        id: 'data-protection-1',
        caseNumber: 'CASE-003',
        title: 'Data Breach Prevention',
        type: 'data-protection',
        difficulty: 2,
        description: 'Investigate a potential data breach scenario and protect sensitive user information.',
        points: 75,
        badgeReward: 'data-guardian',
        status: 'available',
        challenges: [
            {
                type: 'evidence',
                title: 'Security Logs',
                evidence: [
                    { id: 'log1', label: 'Access Log', content: 'Multiple failed login attempts from IP: 192.168.1.100', clue: 'Repeated failures indicate attack' },
                    { id: 'log2', label: 'File Access', content: 'Unauthorized access to user_data.csv at 14:32', clue: 'Sensitive file accessed' },
                    { id: 'log3', label: 'Network Activity', content: 'Large data transfer detected: 2.5GB to external server', clue: 'Data exfiltration in progress' }
                ]
            },
            {
                type: 'question',
                question: 'What action should be taken immediately?',
                options: [
                    { text: 'Ignore and monitor', correct: false, explanation: 'This is an active breach - immediate action needed.' },
                    { text: 'Disconnect affected systems and notify security team', correct: true, explanation: 'Correct! Immediate containment is critical.' },
                    { text: 'Change all user passwords', correct: false, explanation: 'This should be done after containment.' }
                ]
            }
        ]
    },
    {
        id: 'message-decoding-1',
        caseNumber: 'CASE-004',
        title: 'Decode Suspicious Message',
        type: 'decoding',
        difficulty: 2,
        description: 'Decode a suspicious encrypted message and identify the threat.',
        points: 75,
        badgeReward: 'code-breaker',
        status: 'available',
        challenges: [
            {
                type: 'evidence',
                title: 'Encrypted Message',
                evidence: [
                    { id: 'msg1', label: 'Message 1', content: 'VGhpcyBpcyBhIHRlc3QgbWVzc2FnZQ==', clue: 'This looks like Base64 encoding' },
                    { id: 'msg2', label: 'Message 2', content: '48656c6c6f20576f726c64', clue: 'Hexadecimal encoding detected' },
                    { id: 'msg3', label: 'Message 3', content: 'U28gbG9uZyBhbmQgdGhhbmtzIGZvciBhbGwgdGhlIGZpc2g=', clue: 'Another Base64 message' }
                ]
            },
            {
                type: 'question',
                question: 'What does the first message decode to?',
                options: [
                    { text: 'This is a test message', correct: true, explanation: 'Correct! Base64 decoded successfully.' },
                    { text: 'Hello World', correct: false, explanation: 'That\'s the second message (hex).' },
                    { text: 'I cannot decode this', correct: false, explanation: 'Try using Base64 decoding tools.' }
                ]
            }
        ]
    }
];

// Load Game State
function loadGameState() {
    const saved = localStorage.getItem('detectiveGameState');
    if (saved) {
        try {
            gameState = { ...gameState, ...JSON.parse(saved) };
        } catch (e) {
            console.error('Error loading game state:', e);
        }
    }
    updateDayStreak();
    updateGameUI();
}

// Save Game State
function saveGameState() {
    localStorage.setItem('detectiveGameState', JSON.stringify(gameState));
}

// Update Day Streak
function updateDayStreak() {
    const today = new Date().toDateString();
    const lastPlay = gameState.lastPlayDate ? new Date(gameState.lastPlayDate).toDateString() : null;
    
    if (lastPlay === today) {
        // Already played today
        return;
    } else if (lastPlay && new Date(today) - new Date(lastPlay) === 86400000) {
        // Consecutive day
        gameState.dayStreak += 1;
    } else if (!lastPlay) {
        // First time playing
        gameState.dayStreak = 1;
    } else {
        // Streak broken
        gameState.dayStreak = 1;
    }
    
    gameState.lastPlayDate = today;
    saveGameState();
}

// Update Game UI
function updateGameUI() {
    // Update rank
    const rankElement = document.getElementById('current-rank');
    const rankInfo = ranks[gameState.rank];
    if (rankElement && rankInfo) {
        rankElement.textContent = rankInfo.name;
        rankElement.setAttribute('data-i18n', `gameplay.ranks.${gameState.rank}`);
    }
    
    // Update rank progress
    const nextRank = rankInfo?.next;
    if (nextRank) {
        const nextRankInfo = ranks[nextRank];
        const progress = Math.min(100, (gameState.points / nextRankInfo.pointsRequired) * 100);
        const progressFill = document.getElementById('rank-progress-fill');
        const nextRankSpan = document.querySelector('.rank-next');
        
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
        if (nextRankSpan) {
            nextRankSpan.textContent = `Next: ${nextRankInfo.name}`;
            nextRankSpan.setAttribute('data-i18n', `gameplay.nextRank`);
        }
    }
    
    // Update stats
    const badgesElement = document.getElementById('total-badges');
    const missionsElement = document.getElementById('missions-completed');
    const pointsElement = document.getElementById('total-points');
    const streakElement = document.getElementById('streak-days');
    
    if (badgesElement) badgesElement.textContent = gameState.badges.length;
    if (missionsElement) missionsElement.textContent = gameState.missionsCompleted;
    if (pointsElement) pointsElement.textContent = gameState.points;
    if (streakElement) streakElement.textContent = gameState.dayStreak;
    
    // Update badges display
    renderBadges();
    
    // Update missions display
    renderMissions();
}

// Render Badges
function renderBadges() {
    const badgesGrid = document.getElementById('badges-grid');
    if (!badgesGrid) return;
    
    badgesGrid.innerHTML = '';
    
    badges.forEach(badge => {
        const isEarned = gameState.badges.includes(badge.id);
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge-item ${isEarned ? 'earned' : 'locked'}`;
        badgeElement.title = badge.description;
        
        badgeElement.innerHTML = `
            <i class="fas ${badge.icon}"></i>
            <span class="badge-name">${badge.name}</span>
        `;
        
        badgesGrid.appendChild(badgeElement);
    });
}

// Render Missions
function renderMissions() {
    const missionsGrid = document.getElementById('missions-grid');
    if (!missionsGrid) return;
    
    missionsGrid.innerHTML = '';
    
    missions.forEach(mission => {
        const status = gameState.missionProgress[mission.id]?.status || mission.status;
        const missionCard = document.createElement('div');
        missionCard.className = 'mission-card';
        missionCard.onclick = () => openMission(mission.id);
        
        const difficultyDots = Array(3).fill(0).map((_, i) => 
            `<span class="difficulty-dot ${i < mission.difficulty ? 'active' : ''}"></span>`
        ).join('');
        
        missionCard.innerHTML = `
            <div class="mission-card-header">
                <span class="mission-type-badge">
                    <i class="fas fa-${getMissionIcon(mission.type)}"></i>
                    <span data-i18n="gameplay.missionTypes.${mission.type}">${mission.type}</span>
                </span>
                <div class="mission-difficulty">${difficultyDots}</div>
            </div>
            <h3>${mission.title}</h3>
            <p>${mission.description}</p>
            <div class="mission-meta">
                <div class="mission-rewards">
                    <div class="reward-item">
                        <i class="fas fa-star"></i>
                        <span>${mission.points} <span data-i18n="gameplay.points">Points</span></span>
                    </div>
                    ${mission.badgeReward ? `
                    <div class="reward-item">
                        <i class="fas fa-trophy"></i>
                        <span data-i18n="gameplay.badgeReward">Badge</span>
                    </div>
                    ` : ''}
                </div>
                <span class="mission-status ${status}">${status}</span>
            </div>
        `;
        
        missionsGrid.appendChild(missionCard);
    });
}

// Get Mission Icon
function getMissionIcon(type) {
    const icons = {
        'phishing': 'fish',
        'password': 'key',
        'data-protection': 'database',
        'decoding': 'unlock-alt'
    };
    return icons[type] || 'briefcase';
}

// Open Mission
function openMission(missionId) {
    const mission = missions.find(m => m.id === missionId);
    if (!mission) return;
    
    gameState.currentMission = mission;
    const modal = document.getElementById('mission-modal');
    const content = document.getElementById('mission-content');
    const caseNumber = document.getElementById('case-number');
    
    if (caseNumber) caseNumber.textContent = mission.caseNumber;
    
    if (content) {
        content.innerHTML = `
            <div class="mission-intro">
                <h3>${mission.title}</h3>
                <p>${mission.description}</p>
            </div>
            ${renderMissionChallenges(mission)}
            <div class="mission-actions">
                <button class="btn btn-secondary" onclick="closeMissionModal()" data-i18n="gameplay.close">Close</button>
                <button class="btn btn-primary" onclick="submitMission()" data-i18n="gameplay.submitMission">Submit Investigation</button>
            </div>
        `;
    }
    
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Render Mission Challenges
function renderMissionChallenges(mission) {
    let html = '';
    
    mission.challenges.forEach((challenge, index) => {
        if (challenge.type === 'evidence') {
            html += `
                <div class="challenge-section">
                    <h3><i class="fas fa-folder-open"></i> ${challenge.title}</h3>
                    <p data-i18n="gameplay.gatherEvidence">Gather and analyze the following evidence:</p>
                    <div class="evidence-grid">
                        ${challenge.evidence.map(ev => `
                            <div class="evidence-card hidden" onclick="revealEvidence(this)">
                                <div class="evidence-card-header">
                                    <i class="fas fa-file-alt"></i>
                                    <h4>${ev.label}</h4>
                                </div>
                                <div class="evidence-card-content">
                                    <p><strong>${ev.label}:</strong> ${ev.content}</p>
                                    <p class="evidence-clue"><em>${ev.clue}</em></p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (challenge.type === 'question') {
            const challengeId = `challenge-${mission.id}-${index}`;
            html += `
                <div class="challenge-section">
                    <h3><i class="fas fa-question-circle"></i> ${challenge.question}</h3>
                    <div class="challenge-options" id="${challengeId}">
                        ${challenge.options.map((option, optIndex) => `
                            <div class="challenge-option" onclick="selectOption(this, ${optIndex}, ${challenge.options.findIndex(o => o.correct)})">
                                <input type="radio" name="${challengeId}" id="${challengeId}-${optIndex}" value="${optIndex}">
                                <label for="${challengeId}-${optIndex}">${option.text}</label>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    });
    
    return html;
}

// Reveal Evidence
function revealEvidence(element) {
    element.classList.remove('hidden');
    element.classList.add('revealed');
}

// Select Option
function selectOption(element, index, correctIndex) {
    const options = element.parentElement.querySelectorAll('.challenge-option');
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    
    element.classList.add('selected');
    const radio = element.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
    
    // Show result after a delay
    setTimeout(() => {
        if (index === correctIndex) {
            element.classList.add('correct');
        } else {
            element.classList.add('incorrect');
            // Show correct answer
            options[correctIndex].classList.add('correct');
        }
    }, 500);
}

// Submit Mission
function submitMission() {
    if (!gameState.currentMission) return;
    
    const mission = gameState.currentMission;
    const selectedOptions = document.querySelectorAll('.challenge-option.selected');
    const totalQuestions = mission.challenges.filter(c => c.type === 'question').length;
    let correctAnswers = 0;
    
    selectedOptions.forEach(option => {
        if (option.classList.contains('correct')) {
            correctAnswers++;
        }
    });
    
    const score = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 100;
    const passed = score >= 70;
    
    if (passed) {
        // Award points
        gameState.points += mission.points;
        gameState.missionsCompleted += 1;
        
        // Check for rank up
        checkRankUp();
        
        // Award badge if applicable
        if (mission.badgeReward && !gameState.badges.includes(mission.badgeReward)) {
            gameState.badges.push(mission.badgeReward);
            showNotification(`Badge earned: ${badges.find(b => b.id === mission.badgeReward)?.name}!`, 'success');
        }
        
        // Mark mission as completed
        if (!gameState.missionProgress[mission.id]) {
            gameState.missionProgress[mission.id] = { status: 'completed', score: score };
        }
        
        // First mission badge
        if (gameState.missionsCompleted === 1 && !gameState.badges.includes('first-mission')) {
            gameState.badges.push('first-mission');
        }
        
        // Perfect score badge
        if (score === 100 && !gameState.badges.includes('perfect-score')) {
            gameState.badges.push('perfect-score');
            showNotification('Perfect Score Badge earned!', 'success');
        }
        
        saveGameState();
        updateGameUI();
        
        showNotification(`Mission completed! Score: ${Math.round(score)}%`, 'success');
    } else {
        showNotification(`Mission failed. Score: ${Math.round(score)}%. Need 70% to pass.`, 'error');
    }
    
    closeMissionModal();
}

// Check Rank Up
function checkRankUp() {
    const currentRankInfo = ranks[gameState.rank];
    if (!currentRankInfo || !currentRankInfo.next) return;
    
    const nextRankInfo = ranks[currentRankInfo.next];
    if (gameState.points >= nextRankInfo.pointsRequired) {
        gameState.rank = currentRankInfo.next;
        
        // Award rank badge
        const rankBadgeId = `rank-${currentRankInfo.next}`;
        if (!gameState.badges.includes(rankBadgeId)) {
            gameState.badges.push(rankBadgeId);
        }
        
        saveGameState();
        updateGameUI();
        showNotification(`Rank Up! You are now ${nextRankInfo.name}!`, 'success');
    }
}

// Close Mission Modal
function closeMissionModal() {
    const modal = document.getElementById('mission-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
    gameState.currentMission = null;
}

// Close Evidence Modal
function closeEvidenceModal() {
    const modal = document.getElementById('evidence-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Initialize Gameplay
function initializeGameplay() {
    loadGameState();
    updateGameUI();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load translations first
    loadTranslations(currentLanguage).then(() => {
        initializeLanguageSwitcher();
    });
    
    initializeNavigation();
    initializePhishingDetection();
    initializeChatbot();
    initializeFuturisticEffects();
    initializeInteractiveButtons();
    loadDashboardData();
    initializeCampaigns();
    initializeGameplay();

    // Mobile nav toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    renderSecurityGauge(87);
    renderNetworkActivityChart();
    initializeParticleEffects();

    // Initialize Cyber Tips on dashboard and chatbot
    initCyberTips('tips-dashboard');
    initCyberTips('tips-chatbot');

    setupAutoRefreshToggle();
    setupVisibilityHandling();
});

// Auto-refresh setup
function setupAutoRefreshToggle() {
    const toggle = document.getElementById('auto-refresh-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
        const isOn = toggle.getAttribute('aria-pressed') === 'true';
        if (isOn) {
            stopAutoRefresh();
        } else {
            startAutoRefresh();
        }
        // Always trigger an immediate refresh on click to show change
        refreshDashboardNow();
    });
}

function startAutoRefresh() {
    const toggle = document.getElementById('auto-refresh-toggle');
    if (autoRefreshIntervalId) return; // already running
    autoRefreshIntervalId = setInterval(() => {
        refreshDashboardNow();
    }, AUTO_REFRESH_MS);

    if (toggle) {
        toggle.setAttribute('aria-pressed', 'true');
        const label = toggle.querySelector('span');
        if (label) label.textContent = 'Auto Refresh: On';
    }
}

function stopAutoRefresh() {
    const toggle = document.getElementById('auto-refresh-toggle');
    if (autoRefreshIntervalId) {
        clearInterval(autoRefreshIntervalId);
        autoRefreshIntervalId = null;
    }
    if (toggle) {
        toggle.setAttribute('aria-pressed', 'false');
        const label = toggle.querySelector('span');
        if (label) label.textContent = 'Auto Refresh: Off';
    }
}

// Immediate refresh that also randomizes demo visuals so user sees change
function refreshDashboardNow() {
    // Fetch latest from API-backed endpoints
    loadDashboardData();

    // Randomize visuals for demo feel (non-destructive to fetched values)
    const randomScore = getRandomInt(68, 96);
    renderSecurityGauge(randomScore);

    // Randomize chart datasets
    const phishingData = Array.from({ length: 7 }, () => getRandomInt(1, 8));
    renderPhishingTrend(phishingData);

    const networkData = Array.from({ length: 6 }, () => getRandomInt(30, 80));
    renderNetworkActivityChart(networkData);

    // Randomize metric card numbers (visual only)
    const metricCards = document.querySelectorAll('.metric-card');
    if (metricCards && metricCards.length >= 4) {
        // Ensure logical progression: daily < weekly < monthly
        const dailyThreats = getRandomInt(15, 35);
        const weeklyThreats = getRandomInt(dailyThreats * 5, dailyThreats * 8); // 5-8x daily
        const randomMetrics = [
            { value: weeklyThreats, label: 'Threats Blocked' },
            { value: getRandomInt(10, 80), label: 'Phishing Attempts' },
            { value: getRandomInt(55, 98) + '%', label: 'Training Completed' },
            { value: getRandomInt(0, 5), label: 'Security Incidents' }
        ];
        metricCards.forEach((card, i) => {
            const valueEl = card.querySelector('h3');
            const labelEl = card.querySelector('p');
            if (randomMetrics[i]) {
                if (valueEl) valueEl.textContent = randomMetrics[i].value;
                if (labelEl) labelEl.textContent = randomMetrics[i].label;
            }
        });
        
        // Also update the status card daily threats to maintain logical progression
        const statusCard = document.querySelector('.status-card .value-number');
        if (statusCard) {
            statusCard.textContent = dailyThreats;
        }
    }
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setupVisibilityHandling() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (autoRefreshIntervalId) {
                clearInterval(autoRefreshIntervalId);
                autoRefreshIntervalId = null;
            }
        } else {
            const toggle = document.getElementById('auto-refresh-toggle');
            if (toggle && toggle.getAttribute('aria-pressed') === 'true' && !autoRefreshIntervalId) {
                startAutoRefresh();
            }
        }
    });
}

// Enhance all buttons with ripple, accessibility, and active states
function initializeInteractiveButtons() {
    const selector = 'button, .btn, .quick-action-btn, .suggestion-btn';
    const buttons = document.querySelectorAll(selector);

    buttons.forEach((btn) => {
        // Keyboard accessibility: space/enter triggers click
        btn.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                btn.click();
            }
        });

        // Pointer pressed visual
        btn.addEventListener('pointerdown', () => btn.classList.add('is-pressed'));
        ['pointerup', 'pointerleave', 'blur'].forEach((evt) =>
            btn.addEventListener(evt, () => btn.classList.remove('is-pressed'))
        );

        // Ripple effect (skips if prefers-reduced-motion)
        btn.addEventListener('click', createRipple, { passive: true });
    });
}

function createRipple(e) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    const radius = diameter / 2;

    ripple.className = 'btn-ripple';
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${e.clientX - rect.left - radius}px`;
    ripple.style.top = `${e.clientY - rect.top - radius}px`;

    // Remove existing ripples quickly to avoid buildup
    const previous = target.querySelectorAll('.btn-ripple');
    previous.forEach((r) => r.remove());

    target.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
}

// Utility to toggle loading state on a button
function setButtonLoading(button, isLoading, labelWhenLoading = 'Processing…') {
    if (!button) return;
    if (isLoading) {
        button.dataset.originalText = button.innerHTML;
        button.classList.add('btn--loading');
        button.setAttribute('aria-busy', 'true');
        button.disabled = true;
        button.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span class="btn-loading-text">${labelWhenLoading}</span>`;
    } else {
        button.classList.remove('btn--loading');
        button.removeAttribute('aria-busy');
        button.disabled = false;
        if (button.dataset.originalText) {
            button.innerHTML = button.dataset.originalText;
            delete button.dataset.originalText;
        }
    }
}

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    const navMenu = document.querySelector('.nav-menu');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Check if this is an external link
            if (this.hasAttribute('target') && this.getAttribute('target') === '_blank') {
                // Let the browser handle external links normally
                return;
            }
            
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetSection = this.getAttribute('data-section');
            const section = document.getElementById(targetSection);
            if (section) {
                section.classList.add('active');
                // Smoothly scroll the revealed section into view
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Update URL hash for deep-linking without full navigation
                history.replaceState(null, '', `#${targetSection}`);
                
                // Generate QR codes if campaigns section is shown
                if (targetSection === 'campaigns') {
                    generateQRCodesOnSectionShow();
                }
            }

            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
}

// Cyber Tips - reusable rotator
function initCyberTips(elementId) {
    const container = document.getElementById(elementId);
    if (!container) return;

    const tips = [
        "Always verify the sender’s address.",
        "Use unique passwords for every account.",
        "Update software regularly."
    ];

    let index = 0;

    function showTip(i) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(6px)';
        setTimeout(() => {
            container.textContent = tips[i];
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 200);
    }

    showTip(index);
    setInterval(() => {
        index = (index + 1) % tips.length;
        showTip(index);
    }, 5000);
}

// Phishing Detection functionality
function initializePhishingDetection() {
    const emailForm = document.getElementById('email-analysis-form');
    const urlForm = document.getElementById('url-analysis-form');

    if (emailForm) {
        emailForm.addEventListener('submit', function(e) {
            e.preventDefault();
            analyzeEmail();
        });
    }

    if (urlForm) {
        urlForm.addEventListener('submit', function(e) {
            e.preventDefault();
            analyzeUrl();
        });
    }
}

async function analyzeEmail() {
    const sender = document.getElementById('email-sender').value;
    const subject = document.getElementById('email-subject').value;
    const body = document.getElementById('email-body').value;

    if (!sender || !subject || !body) {
        alert('Please fill in all fields');
        return;
    }

    showLoading();

    try {
        const response = await fetch('/api/phishing/detect-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                sender,
                subject,
                body
            })
        });
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();
        displayAnalysisResults(result);
    } catch (error) {
        console.error('Error analyzing email:', error);
        
        // Fallback: Use client-side analysis when server is unavailable
        const fallbackResult = analyzeEmailFallback(sender, subject, body);
        displayAnalysisResults(fallbackResult);
    } finally {
        hideLoading();
    }
}

// Fallback email analysis when server is unavailable
function analyzeEmailFallback(sender, subject, body) {
    let riskScore = 0;
    const threats = [];
    const analysis = {};

    // Analyze sender
    const senderLower = sender.toLowerCase();
    if (senderLower.includes('noreply') || senderLower.includes('no-reply')) {
        riskScore += 0.2;
        threats.push('Email from no-reply address');
    }
    
    // Check for suspicious domains in sender
    const suspiciousDomains = ['gmail.com', 'yahoo.com', 'hotmail.com'];
    const senderDomain = sender.split('@')[1];
    if (suspiciousDomains.includes(senderDomain)) {
        riskScore += 0.1;
        threats.push('Email from personal email domain');
    }

    // Analyze subject for urgency
    const subjectLower = subject.toLowerCase();
    const urgencyWords = ['urgent', 'immediate', 'asap', 'expires', 'limited time', 'act now', 'verify account'];
    const urgencyCount = urgencyWords.filter(word => subjectLower.includes(word)).length;
    if (urgencyCount > 0) {
        riskScore += urgencyCount * 0.2;
        threats.push('Urgent language detected - common phishing tactic');
    }

    // Analyze body content
    const bodyLower = body.toLowerCase();
    const suspiciousWords = ['click here', 'verify now', 'update account', 'confirm identity', 'security alert'];
    const suspiciousCount = suspiciousWords.filter(word => bodyLower.includes(word)).length;
    if (suspiciousCount > 0) {
        riskScore += suspiciousCount * 0.15;
        threats.push('Suspicious language detected in email body');
    }

    // Check for grammar errors (basic check)
    const grammarErrors = (body.match(/[.!?]\s*[a-z]/g) || []).length;
    if (grammarErrors > 2) {
        riskScore += 0.1;
        threats.push('Multiple grammar errors detected');
    }

    const isPhishing = riskScore > 0.5;
    const confidence = Math.min(riskScore, 1.0);
    const riskLevel = getRiskLevel(riskScore);
    const recommendations = generateRecommendations(threats, riskLevel);

    return {
        isPhishing,
        confidence,
        riskLevel,
        threats: [...new Set(threats)],
        recommendations,
        analysis: {
            sender: { score: riskScore * 0.3, threats: threats.filter(t => t.includes('sender') || t.includes('address')) },
            subject: { score: riskScore * 0.3, threats: threats.filter(t => t.includes('urgent') || t.includes('language')) },
            body: { score: riskScore * 0.4, threats: threats.filter(t => t.includes('suspicious') || t.includes('grammar')) }
        }
    };
}

async function analyzeUrl() {
    const url = document.getElementById('url-input').value;

    if (!url) {
        alert('Please enter a URL');
        return;
    }

    showLoading();

    try {
        const response = await fetch('/api/phishing/detect-url', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();
        displayAnalysisResults(result);
    } catch (error) {
        console.error('Error analyzing URL:', error);
        
        // Fallback: Use client-side analysis when server is unavailable
        const fallbackResult = analyzeUrlFallback(url);
        displayAnalysisResults(fallbackResult);
    } finally {
        hideLoading();
    }
}

// Fallback URL analysis when server is unavailable
function analyzeUrlFallback(url) {
    let riskScore = 0;
    const threats = [];
    const analysis = {};

    try {
        const urlObj = new URL(url);
        
        // Basic domain analysis
        const domain = urlObj.hostname.toLowerCase();
        
        // Check for suspicious domains
        const suspiciousDomains = ['bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'ow.ly'];
        if (suspiciousDomains.includes(domain)) {
            riskScore += 0.3;
            threats.push('URL uses suspicious short URL service');
        }
        
        // Check for HTTPS
        if (urlObj.protocol !== 'https:') {
            riskScore += 0.2;
            threats.push('URL does not use HTTPS encryption');
        }
        
        // Check for suspicious patterns in domain
        if (domain.includes('typo') || domain.includes('misspell') || 
            domain.includes('security') || domain.includes('verify')) {
            riskScore += 0.4;
            threats.push('Domain contains suspicious keywords');
        }
        
        // Check for suspicious patterns in path
        const path = urlObj.pathname.toLowerCase();
        if (path.includes('login') || path.includes('verify') || 
            path.includes('confirm') || path.includes('update')) {
            riskScore += 0.3;
            threats.push('URL path contains suspicious keywords');
        }
        
    } catch (error) {
        riskScore += 0.5;
        threats.push('Invalid URL format');
    }

    const isPhishing = riskScore > 0.5;
    const confidence = Math.min(riskScore, 1.0);
    const riskLevel = getRiskLevel(riskScore);
    const recommendations = generateRecommendations(threats, riskLevel);

    return {
        isPhishing,
        confidence,
        riskLevel,
        threats: [...new Set(threats)],
        recommendations,
        analysis: {
            domain: { score: riskScore, threats: threats },
            path: { score: 0, threats: [] }
        }
    };
}

function getRiskLevel(score) {
    if (score >= 0.8) return 'CRITICAL';
    if (score >= 0.6) return 'HIGH';
    if (score >= 0.4) return 'MEDIUM';
    if (score >= 0.2) return 'LOW';
    return 'MINIMAL';
}

function generateRecommendations(threats, riskLevel) {
    const recommendations = [];
    
    if (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') {
        recommendations.push('DO NOT click any links or download attachments');
        recommendations.push('Report this as a potential phishing attempt');
        recommendations.push('Verify the sender through official channels');
    } else if (riskLevel === 'MEDIUM') {
        recommendations.push('Exercise caution when clicking links');
        recommendations.push('Verify the website through official sources');
        recommendations.push('Check for HTTPS encryption');
    } else {
        recommendations.push('Continue to exercise caution with all communications');
        recommendations.push('Keep your security software updated');
    }
    
    return recommendations;
}

function displayAnalysisResults(result) {
    const resultsDiv = document.getElementById('analysis-results');
    const riskLevel = document.getElementById('risk-level');
    const confidence = document.getElementById('confidence');
    const resultSummary = document.getElementById('result-summary');
    const threatsList = document.getElementById('threats-list');
    const recommendationsList = document.getElementById('recommendations-list');

    // Update risk level
    riskLevel.textContent = result.riskLevel;
    riskLevel.className = `risk-level ${result.riskLevel.toLowerCase()}`;

    // Update confidence
    confidence.textContent = `${Math.round(result.confidence * 100)}% Confidence`;

    // Update summary
    const isPhishing = result.isPhishing ? 'This appears to be a phishing attempt.' : 'This appears to be legitimate.';
    resultSummary.textContent = isPhishing;

    // Update threats
    threatsList.innerHTML = '';
    if (result.threats && result.threats.length > 0) {
        result.threats.forEach(threat => {
            const li = document.createElement('li');
            li.textContent = threat;
            threatsList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = 'No specific threats detected';
        threatsList.appendChild(li);
    }

    // Update recommendations
    recommendationsList.innerHTML = '';
    if (result.recommendations && result.recommendations.length > 0) {
        result.recommendations.forEach(recommendation => {
            const li = document.createElement('li');
            li.textContent = recommendation;
            recommendationsList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = 'Continue to exercise caution with all communications';
        recommendationsList.appendChild(li);
    }

    // Show results
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Training functionality
async function startTraining(moduleId) {
    try {
        const response = await fetch('/api/training/start', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: 'demo-user',
                moduleId: moduleId,
                companyId: 'demo-company'
            })
        });

        const session = await response.json();
        trainingSessionId = session.id;
        currentTrainingModule = moduleId;
        currentTrainingStep = 0;

        // Load training module with quiz
        const moduleResponse = await fetch(`/api/training/modules/${moduleId}`);
        const module = await moduleResponse.json();
        
        // Handle both API response (module.quiz.questions) and fallback (module.questions)
        const questions = module.quiz ? module.quiz.questions : module.questions;
        showTrainingModal(module, questions);
    } catch (error) {
        console.error('Error starting training:', error);
        // Fallback to demo quiz
        showDemoQuiz(moduleId);
    }
}

function retakeTraining(moduleId) {
    startTraining(moduleId);
}

function showDemoQuiz(moduleId) {
    const quizData = getDemoQuizData(moduleId);
    showTrainingModal(quizData, quizData.questions);
}

function getDemoQuizData(moduleId) {
    const quizzes = {
        'phishing-awareness': {
            title: 'Phishing Awareness Quiz',
            questions: [
                {
                    id: 1,
                    question: 'What is the most common indicator of a phishing email?',
                    options: ['Urgent language', 'Professional formatting', 'Company logo', 'Email signature'],
                    correct: 0,
                    explanation: 'Phishing emails often use urgent language to pressure recipients into quick action.'
                },
                {
                    id: 2,
                    question: 'What should you do if you receive a suspicious email?',
                    options: ['Click links to verify', 'Reply to confirm', 'Delete immediately', 'Forward to IT'],
                    correct: 3,
                    explanation: 'Forward suspicious emails to IT security for analysis and reporting.'
                },
                {
                    id: 3,
                    question: 'Which of these is NOT a red flag in emails?',
                    options: ['Misspelled sender address', 'Generic greeting', 'Professional tone', 'Suspicious attachments'],
                    correct: 2,
                    explanation: 'Professional tone alone is not suspicious - look for other red flags.'
                }
            ]
        },
        'password-security': {
            title: 'Password Security Quiz',
            questions: [
                {
                    id: 1,
                    question: 'What makes a strong password?',
                    options: ['Short and simple', 'Long with mixed characters', 'Your name + birth year', 'Common words'],
                    correct: 1,
                    explanation: 'Strong passwords are long and include uppercase, lowercase, numbers, and symbols.'
                },
                {
                    id: 2,
                    question: 'How often should you change passwords?',
                    options: ['Never', 'Every 6 months', 'Only when compromised', 'Every week'],
                    correct: 2,
                    explanation: 'Change passwords when compromised or when required by policy.'
                },
                {
                    id: 3,
                    question: 'What is the best way to manage multiple passwords?',
                    options: ['Write them down', 'Use a password manager', 'Use the same password', 'Memorize all'],
                    correct: 1,
                    explanation: 'Password managers securely store and generate unique passwords for each account.'
                }
            ]
        },
        'social-engineering': {
            title: 'Social Engineering Quiz',
            questions: [
                {
                    id: 1,
                    question: 'What is social engineering?',
                    options: ['Computer hacking', 'Manipulating people', 'Network attacks', 'Malware creation'],
                    correct: 1,
                    explanation: 'Social engineering manipulates human psychology to gain access to information.'
                },
                {
                    id: 2,
                    question: 'How can you protect against social engineering?',
                    options: ['Ignore all requests', 'Verify identities', 'Share information freely', 'Trust everyone'],
                    correct: 1,
                    explanation: 'Always verify the identity of people requesting sensitive information.'
                },
                {
                    id: 3,
                    question: 'What should you do if someone calls asking for passwords?',
                    options: ['Provide it', 'Hang up immediately', 'Ask for verification', 'Both B and C'],
                    correct: 3,
                    explanation: 'Never provide passwords over the phone and always verify caller identity.'
                }
            ]
        },
        'data-protection': {
            title: 'Data Protection Quiz',
            questions: [
                {
                    id: 1,
                    question: 'What is personally identifiable information (PII)?',
                    options: ['Public data', 'Data that identifies individuals', 'Company secrets', 'Technical data'],
                    correct: 1,
                    explanation: 'PII is any data that can identify a specific individual.'
                },
                {
                    id: 2,
                    question: 'When should you encrypt sensitive data?',
                    options: ['Never', 'Only in transit', 'Always', 'Only at rest'],
                    correct: 2,
                    explanation: 'Encrypt sensitive data both in transit and at rest for maximum protection.'
                },
                {
                    id: 3,
                    question: 'What is the principle of least privilege?',
                    options: ['Give everyone admin access', 'Limit access to minimum needed', 'Share all data', 'No access control'],
                    correct: 1,
                    explanation: 'Users should only have access to the minimum data and systems needed for their role.'
                }
            ]
        }
    };
    
    return quizzes[moduleId] || quizzes['phishing-awareness'];
}

function showTrainingModal(module, questions) {
    const modal = document.getElementById('training-modal');
    const title = document.getElementById('modal-title');
    const content = document.getElementById('training-content');
    const nextBtn = document.getElementById('next-btn');

    title.textContent = module.title;
    currentTrainingStep = 0;

    // Show quiz directly
    displayQuiz(questions || module.questions);
    modal.style.display = 'flex';
}

function displayQuiz(questions) {
    const content = document.getElementById('training-content');
    const nextBtn = document.getElementById('next-btn');

    let quizHtml = '<div class="quiz-container"><h3>Quiz</h3>';
    
    questions.forEach((question, index) => {
        quizHtml += `
            <div class="quiz-question" data-question-id="${question.id}">
                <h4>${index + 1}. ${question.question}</h4>
                <div class="quiz-options">
                    ${question.options.map((option, optionIndex) => `
                        <label class="quiz-option">
                            <input type="radio" name="question-${question.id}" value="${optionIndex}" data-correct="${optionIndex === question.correct}">
                            <span>${option}</span>
                        </label>
                    `).join('')}
                </div>
                <div class="quiz-feedback" style="display: none;"></div>
            </div>
        `;
    });
    
    quizHtml += '</div>';
    content.innerHTML = quizHtml;
    nextBtn.textContent = 'Submit Quiz';
    nextBtn.onclick = submitQuiz;

    // Add event listeners for immediate feedback
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            showQuestionFeedback(this);
        });
    });
}

function showQuestionFeedback(selectedRadio) {
    const questionDiv = selectedRadio.closest('.quiz-question');
    const feedbackDiv = questionDiv.querySelector('.quiz-feedback');
    const isCorrect = selectedRadio.dataset.correct === 'true';
    
    // Remove previous feedback classes
    questionDiv.classList.remove('correct', 'incorrect');
    
    if (isCorrect) {
        questionDiv.classList.add('correct');
        feedbackDiv.innerHTML = '<i class="fas fa-check-circle"></i> Correct!';
        feedbackDiv.className = 'quiz-feedback correct';
    } else {
        questionDiv.classList.add('incorrect');
        feedbackDiv.innerHTML = '<i class="fas fa-times-circle"></i> Incorrect. Try again.';
        feedbackDiv.className = 'quiz-feedback incorrect';
    }
    
    feedbackDiv.style.display = 'block';
}

async function submitQuiz() {
    const answers = [];
    const radioButtons = document.querySelectorAll('input[type="radio"]:checked');
    
    radioButtons.forEach(radio => {
        const questionId = parseInt(radio.name.split('-')[1]);
        const answer = parseInt(radio.value);
        const isCorrect = radio.dataset.correct === 'true';
        answers.push({ questionId, answer, isCorrect });
    });

    if (answers.length === 0) {
        alert('Please answer at least one question');
        return;
    }

    // Calculate score
    const correctAnswers = answers.filter(a => a.isCorrect).length;
    const totalQuestions = document.querySelectorAll('.quiz-question').length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    // Show results immediately
    displayQuizResults(answers, score, correctAnswers, totalQuestions);
}

function displayQuizResults(answers, score, correctAnswers, totalQuestions) {
    const content = document.getElementById('training-content');
    const nextBtn = document.getElementById('next-btn');

    content.innerHTML = `
        <div class="quiz-results">
            <h3>Quiz Results</h3>
            <div class="score-display">
                <div class="score-circle ${score >= 70 ? 'good' : score >= 50 ? 'moderate' : 'poor'}">
                    <span class="score-number">${score}%</span>
                    <span class="score-label">Score</span>
                </div>
            </div>
            <p>You answered ${correctAnswers} out of ${totalQuestions} questions correctly.</p>
            <div class="results-breakdown">
                ${answers.map(answer => {
                    const questionDiv = document.querySelector(`[data-question-id="${answer.questionId}"]`);
                    const questionText = questionDiv ? questionDiv.querySelector('h4').textContent : `Question ${answer.questionId}`;
                    return `
                        <div class="result-item ${answer.isCorrect ? 'correct' : 'incorrect'}">
                            <h4>${questionText}</h4>
                            <p class="result-status">${answer.isCorrect ? '✓ Correct' : '✗ Incorrect'}</p>
                    </div>
                    `;
                }).join('')}
            </div>
            ${score >= 70 ? '<p class="success-message">🎉 Great job! You passed the quiz!</p>' : '<p class="retry-message">💪 Keep learning! You can retake this quiz anytime.</p>'}
        </div>
    `;

    nextBtn.textContent = 'Complete Training';
    nextBtn.onclick = completeTraining;

    // Update progress if passed
    if (score >= 70) {
        updateModuleProgress(currentTrainingModule, 100);
    }
}

async function completeTraining() {
    try {
        // Update overall progress
        updateOverallProgress();
        
        alert(`Training completed! Your score: ${document.querySelector('.score-number').textContent}`);
        closeTrainingModal();
        loadDashboardData(); // Refresh dashboard
    } catch (error) {
        console.error('Error completing training:', error);
        alert('Error completing training. Please try again.');
    }
}

function updateModuleProgress(moduleId, progress) {
    const moduleCard = document.querySelector(`[data-module="${moduleId}"]`);
    if (!moduleCard) return;

    const progressFill = moduleCard.querySelector('.progress-fill');
    const progressText = moduleCard.querySelector('.progress-text');
    const actionButton = moduleCard.querySelector('.btn');

    // Animate progress bar
    if (progressFill) {
        // Remove any existing animation
        progressFill.style.animation = 'none';
        
        // Force reflow
        progressFill.offsetHeight;
        
        // Set new width with animation
        progressFill.style.width = `${progress}%`;
        progressFill.style.animation = 'progressFlow 2s ease-in-out infinite';
        
        // Add completion effect
        if (progress === 100) {
            setTimeout(() => {
                progressFill.style.animation = 'progressGlow 2s ease-in-out infinite';
                moduleCard.classList.add('completed');
                
                // Add completion celebration
                showCompletionEffect(moduleCard);
            }, 500);
        }
    }

    if (progressText) {
        if (progress === 0) {
            progressText.textContent = 'Not Started';
            progressText.style.color = '#666';
        } else if (progress === 100) {
            progressText.textContent = 'Completed ✓';
            progressText.style.color = '#4CAF50';
            progressText.style.fontWeight = '600';
            
            if (actionButton) {
                actionButton.textContent = 'Retake Training';
                actionButton.className = 'btn btn-secondary';
                actionButton.onclick = () => retakeTraining(moduleId);
            }
        } else {
            progressText.textContent = 'In Progress';
            progressText.style.color = '#f9a825';
            progressText.style.fontWeight = '500';
        }
    }
}

function showCompletionEffect(moduleCard) {
    // Create completion overlay
    const overlay = document.createElement('div');
    overlay.className = 'completion-overlay';
    overlay.innerHTML = `
        <div class="completion-content">
            <i class="fas fa-check-circle"></i>
            <span>Completed!</span>
        </div>
    `;
    
    // Add overlay styles
    overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(76, 175, 80, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 15px;
        color: white;
        font-weight: 600;
        font-size: 1.1rem;
        z-index: 10;
        animation: completionFade 3s ease-in-out forwards;
    `;
    
    moduleCard.style.position = 'relative';
    moduleCard.appendChild(overlay);
    
    // Remove overlay after animation
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
    }, 3000);
}

function updateOverallProgress() {
    const moduleCards = document.querySelectorAll('.module-card');
    let totalProgress = 0;
    let completedModules = 0;

    moduleCards.forEach(card => {
        const progressFill = card.querySelector('.progress-fill');
        if (progressFill) {
            const progress = parseInt(progressFill.style.width) || 0;
            totalProgress += progress;
            if (progress === 100) completedModules++;
        }
    });

    const overallProgress = Math.round(totalProgress / moduleCards.length);
    const overallFill = document.querySelector('.overall-progress-fill');
    const progressText = document.querySelector('.progress-text strong');
    const badgesText = document.querySelector('.badges-text strong');

    // Animate overall progress bar
    if (overallFill) {
        const currentWidth = parseInt(overallFill.style.width) || 0;
        if (currentWidth !== overallProgress) {
            // Animate the progress bar
            overallFill.style.transition = 'width 1s cubic-bezier(0.4, 0, 0.2, 1)';
            overallFill.style.width = `${overallProgress}%`;
            
            // Add celebration effect for milestones
            if (overallProgress === 100) {
                setTimeout(() => {
                    showOverallCompletionCelebration();
                }, 1000);
            } else if (overallProgress >= 75 && currentWidth < 75) {
                showMilestoneCelebration('75% Complete!');
            } else if (overallProgress >= 50 && currentWidth < 50) {
                showMilestoneCelebration('50% Complete!');
            }
        }
    }

    // Update progress text with animation
    if (progressText) {
        animateNumber(progressText, parseInt(progressText.textContent) || 0, overallProgress, 1000);
    }

    // Update badges with animation
    if (badgesText) {
        const currentBadges = parseInt(badgesText.textContent) || 0;
        if (currentBadges !== completedModules) {
            animateNumber(badgesText, currentBadges, completedModules, 500);
        }
    }

    // Update motivational message with better animations
    const motivationalMessage = document.querySelector('.motivational-message span');
    if (motivationalMessage) {
        let newMessage = '';
        let messageClass = '';
        
        if (overallProgress >= 100) {
            newMessage = '🎉 Congratulations! You\'ve completed Level 1!';
            messageClass = 'celebration';
        } else if (overallProgress >= 75) {
            newMessage = '🔥 Almost there! You\'re doing great!';
            messageClass = 'almost-there';
        } else if (overallProgress >= 50) {
            newMessage = '💪 Keep going! You\'re making excellent progress!';
            messageClass = 'good-progress';
        } else {
            newMessage = '🚀 You\'re 1 step away from completing Level 1!';
            messageClass = 'getting-started';
        }
        
        if (motivationalMessage.textContent !== newMessage) {
            motivationalMessage.style.opacity = '0';
            motivationalMessage.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                motivationalMessage.textContent = newMessage;
                motivationalMessage.className = messageClass;
                motivationalMessage.style.opacity = '1';
                motivationalMessage.style.transform = 'translateY(0)';
                motivationalMessage.style.transition = 'all 0.5s ease';
            }, 200);
        }
    }
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const difference = end - start;
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.round(start + (difference * progress));
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function showMilestoneCelebration(message) {
    const celebration = document.createElement('div');
    celebration.className = 'milestone-celebration';
    celebration.textContent = message;
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #4CAF50, #8BC34A);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        font-size: 1.1rem;
        z-index: 1000;
        box-shadow: 0 10px 30px rgba(76, 175, 80, 0.4);
        animation: milestonePop 2s ease-in-out forwards;
    `;
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
    }, 2000);
}

function showOverallCompletionCelebration() {
    const celebration = document.createElement('div');
    celebration.className = 'completion-celebration';
    celebration.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 3rem; margin-bottom: 10px;">🎉</div>
            <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 10px;">Level 1 Complete!</div>
            <div style="font-size: 1rem; opacity: 0.9;">Congratulations on completing all training modules!</div>
        </div>
    `;
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #4CAF50, #8BC34A);
        color: white;
        border-radius: 20px;
        z-index: 1000;
        box-shadow: 0 20px 40px rgba(76, 175, 80, 0.5);
        animation: completionPop 3s ease-in-out forwards;
        max-width: 300px;
    `;
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
    }, 3000);
}

function closeTrainingModal() {
    const modal = document.getElementById('training-modal');
    modal.style.display = 'none';
    currentTrainingModule = null;
    currentTrainingStep = 0;
    trainingSessionId = null;
}

// Chatbot functionality
function initializeChatbot() {
    const sendBtn = document.getElementById('send-btn');
    const chatInput = document.getElementById('chat-input');

    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    input.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Get predefined response or use API
    const response = getPredefinedResponse(message.toLowerCase());
    
    // Simulate typing delay
    setTimeout(() => {
        hideTypingIndicator();
        addMessageToChat(response, 'bot');
    }, 1000);
}

function getPredefinedResponse(message) {
    const responses = {
        'phishing': `Here's how to identify phishing emails:

🔍 **Red Flags to Look For:**
• Urgent language ("Act now!", "Immediate action required")
• Suspicious sender addresses (misspelled domains)
• Generic greetings ("Dear Customer" instead of your name)
• Suspicious links or attachments
• Requests for sensitive information

✅ **What to Do:**
• Don't click links or download attachments
• Verify the sender through official channels
• Report suspicious emails to IT security
• When in doubt, delete the email

Remember: Legitimate organizations won't ask for passwords or sensitive data via email!`,

        'passwords': `Here are tips for creating strong passwords:

🔐 **Password Best Practices:**
• Use at least 12 characters
• Mix uppercase, lowercase, numbers, and symbols
• Avoid personal information (name, birthdate, etc.)
• Don't reuse passwords across accounts
• Use unique passwords for each account

🛡️ **Password Management:**
• Use a password manager (1Password, LastPass, Bitwarden)
• Enable two-factor authentication (2FA) when available
• Change passwords if you suspect a breach
• Never share passwords via email or text

💡 **Pro Tip:** Use passphrases like "Coffee@Morning#2024!" instead of complex random strings - they're easier to remember but just as secure!`,

        'report': 'I\'ll help you report a security issue. Let me open the report form for you.',
        
        'malware': `Here's what to do if you suspect malware:

🚨 **Immediate Actions:**
• Disconnect from the internet
• Don't enter any passwords or sensitive data
• Don't click on any pop-ups or warnings
• Take photos of any error messages

📞 **Next Steps:**
• Contact IT security immediately
• Don't try to "fix" it yourself
• Preserve evidence (don't restart the computer)
• Report through our security incident form

🛡️ **Prevention:**
• Keep software updated
• Use reputable antivirus software
• Be cautious with downloads and email attachments
• Regular backups of important data`,

        'social engineering': `Protect yourself from social engineering attacks:

🎭 **Common Tactics:**
• Impersonation (fake IT support, vendors)
• Pretexting (creating false scenarios)
• Baiting (offering free software/gifts)
• Tailgating (following you into secure areas)

🛡️ **Defense Strategies:**
• Verify identities through official channels
• Never share passwords or sensitive info over phone/email
• Be suspicious of unsolicited requests
• Follow company security procedures
• Report suspicious behavior immediately

💡 **Remember:** When in doubt, verify! Legitimate requests can wait for proper verification.`,

        'data protection': `Here's how to protect sensitive data:

🔒 **Data Classification:**
• Public: Safe to share openly
• Internal: Company use only
• Confidential: Limited access
• Restricted: Highest security level

🛡️ **Protection Measures:**
• Encrypt sensitive data (in transit and at rest)
• Use strong access controls
• Regular backups with encryption
• Secure disposal of old devices/data
• Follow "need-to-know" principle

📋 **Best Practices:**
• Lock screens when away
• Use secure file sharing methods
• Be cautious with cloud storage
• Report data breaches immediately
• Regular security training`
    };

    // Check for exact matches first
    if (responses[message]) {
        return responses[message];
    }

    // Check for keyword matches
    const keywords = {
        'phishing': ['phish', 'email', 'suspicious', 'fake'],
        'passwords': ['password', 'login', 'credential', 'auth'],
        'malware': ['virus', 'malware', 'infected', 'trojan'],
        'social engineering': ['social', 'engineering', 'manipulation', 'trick'],
        'data protection': ['data', 'privacy', 'confidential', 'sensitive']
    };

    for (const [key, words] of Object.entries(keywords)) {
        if (words.some(word => message.includes(word))) {
            return responses[key];
        }
    }

    // Default response
    return `I understand you're asking about "${message}". Here are some general cybersecurity tips:

🛡️ **General Security Best Practices:**
• Keep software updated
• Use strong, unique passwords
• Enable two-factor authentication
• Be cautious with emails and links
• Regular security training
• Report suspicious activity

For specific topics, try asking about:
• Phishing detection
• Password security
• Malware protection
• Social engineering
• Data protection

Or use the quick action buttons below for instant help!`;
}

function askQuestion(type) {
    const phrases = {
        'phishing': 'Phishing detection: analyze recent suspicious emails',
        'passwords': 'Password security tips and best practices',
        'malware': 'Run malware protection check and recommendations',
        'report': 'Report security incident: guidance'
    };

    const input = document.getElementById('chat-input');
    if (!input) return;

    input.value = phrases[type] || type;
    input.focus();
}

function openReportModal() {
    const modal = document.getElementById('report-modal');
    modal.style.display = 'flex';
}

function closeReportModal() {
    const modal = document.getElementById('report-modal');
    modal.style.display = 'none';
    // Reset form
    document.getElementById('report-form').reset();
}

function submitReport() {
    const form = document.getElementById('report-form');
    const formData = new FormData(form);
    
    const reportData = {
        type: document.getElementById('issue-type').value,
        description: document.getElementById('issue-description').value,
        urgency: document.getElementById('urgency').value,
        timestamp: new Date().toISOString(),
        reporter: 'demo-user'
    };

    // Validate form
    if (!reportData.type || !reportData.description || !reportData.urgency) {
        alert('Please fill in all required fields');
        return;
    }

    // Simulate report submission
    console.log('Security Report Submitted:', reportData);
    
    // Show success message
    alert('Security report submitted successfully! Our team will review it shortly.');
    
    // Close modal and reset form
    closeReportModal();
    
    // Add confirmation message to chat
    addMessageToChat('Your security report has been submitted successfully. Our security team will review it and take appropriate action.', 'bot');
}

function addMessageToChat(message, sender, suggestions = null) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Format message with line breaks for better readability
    const formattedMessage = message.replace(/\n/g, '<br>');
    content.innerHTML = `<p>${formattedMessage}</p>`;

    if (suggestions && suggestions.length > 0) {
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.className = 'suggestions';
        suggestionsDiv.innerHTML = `
            <p><strong>You might also ask:</strong></p>
            <div class="suggestion-buttons">
                ${suggestions.map(suggestion => 
                    `<button class="suggestion-btn" onclick="askQuestion('${suggestion}')">${suggestion}</button>`
                ).join('')}
            </div>
        `;
        content.appendChild(suggestionsDiv);
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbot-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Dashboard functionality
async function loadDashboardData() {
    try {
        // Load health score
        const healthResponse = await fetch('/api/dashboard/health-score/demo-company');
        const healthData = await healthResponse.json();
        updateHealthScore(healthData);

        // Load metrics
        const metricsResponse = await fetch('/api/dashboard/metrics/demo-company');
        const metricsData = await metricsResponse.json();
        updateMetrics(metricsData);

        // Load alerts
        const alertsResponse = await fetch('/api/dashboard/alerts/demo-company');
        const alertsData = await alertsResponse.json();
        updateAlerts(alertsData);
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

function updateHealthScore(data) {
    const scoreElement = document.querySelector('.score-number');
    if (scoreElement) {
        scoreElement.textContent = data.score;
    }

    // Update breakdown bars
    const breakdownItems = document.querySelectorAll('.breakdown-item');
    const breakdowns = [
        { label: 'Email Security', score: data.breakdown.emailSecurity },
        { label: 'Training Compliance', score: data.breakdown.trainingCompliance },
        { label: 'Incident Response', score: data.breakdown.incidentResponse },
        { label: 'Access Control', score: data.breakdown.accessControl }
    ];

    breakdownItems.forEach((item, index) => {
        if (breakdowns[index]) {
            const fill = item.querySelector('.breakdown-fill');
            const score = item.querySelector('.breakdown-score');
            if (fill && score) {
                fill.style.width = `${breakdowns[index].score}%`;
                score.textContent = `${breakdowns[index].score}%`;
            }
        }
    });
}

function updateMetrics(data) {
    // Update metric cards with real data
    const metricCards = document.querySelectorAll('.metric-card');
    const metrics = [
        { value: data.metrics.totalThreats, label: 'Threats Blocked' },
        { value: data.metrics.phishingAttempts, label: 'Phishing Attempts' },
        { value: data.metrics.trainingCompletions, label: 'Training Completed' },
        { value: data.metrics.securityIncidents, label: 'Security Incidents' }
    ];

    metricCards.forEach((card, index) => {
        if (metrics[index]) {
            const valueElement = card.querySelector('h3');
            const labelElement = card.querySelector('p');
            if (valueElement) valueElement.textContent = metrics[index].value;
            if (labelElement) labelElement.textContent = metrics[index].label;
        }
    });
}

// Render a simple gauge using conic-gradient color-coded by score
function renderHealthGauge(score) {
    const gauge = document.getElementById('health-gauge');
    if (!gauge) return;
    const clamped = Math.max(0, Math.min(100, score));
    const angle = (clamped / 100) * 360;
    let color = '#4CAF50'; // green
    if (clamped < 50) color = '#f44336'; // red
    else if (clamped < 75) color = '#f9a825'; // yellow
    gauge.style.background = `conic-gradient(${color} 0deg ${angle}deg, #e0e0e0 ${angle}deg 360deg)`;
    const number = gauge.querySelector('.score-number');
    if (number) number.textContent = `${clamped}%`;
    const status = document.getElementById('health-status');
    if (status) {
        const label = clamped >= 75 ? 'Good' : clamped >= 50 ? 'Moderate' : 'At Risk';
        status.innerHTML = `Your organization's security posture is <strong>${label}</strong>`;
    }
}

// Chart.js line chart for phishing attempts
function renderPhishingTrend(series) {
    const canvas = document.getElementById('phishing-trend');
    if (!canvas || !window.Chart) return;
    const ctx = canvas.getContext('2d');
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = Array.isArray(series) && series.length === 7 ? series : [2, 5, 3, 4, 6, 1, 2];
    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Phishing Attempts',
                data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.15)',
                tension: 0.35,
                fill: true,
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true, ticks: { stepSize: 1 } }
            }
        }
    });
}

function updateAlerts(data) {
    const alertsList = document.querySelector('.alerts-list');
    if (alertsList && data.alerts) {
        alertsList.innerHTML = '';
        
        data.alerts.forEach(alert => {
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert-item ${alert.severity}`;
            
            alertDiv.innerHTML = `
                <div class="alert-icon">
                    <i class="fas fa-exclamation-${alert.severity === 'high' ? 'circle' : 'triangle'}"></i>
                </div>
                <div class="alert-content">
                    <h4>${alert.title}</h4>
                    <p>${alert.description}</p>
                    <span class="alert-time">${alert.timeAgo}</span>
                </div>
                <div class="alert-actions">
                    <button class="btn btn-sm btn-primary">View Details</button>
                </div>
            `;
            
            alertsList.appendChild(alertDiv);
        });
    }
}

// Utility functions
function showLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// Add some CSS for quiz and typing indicator
const additionalStyles = `
    .quiz-container {
        max-width: 100%;
    }
    
    .quiz-question {
        margin-bottom: 20px;
        padding: 15px;
        background: #f8f9fa;
        border-radius: 8px;
    }
    
    .quiz-options {
        margin-top: 10px;
    }
    
    .quiz-option {
        display: block;
        margin: 8px 0;
        padding: 10px;
        background: white;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }
    
    .quiz-option:hover {
        background: #e3f2fd;
    }
    
    .quiz-option input[type="radio"] {
        margin-right: 10px;
    }
    
    .quiz-results {
        text-align: center;
    }
    
    .score-display {
        margin: 20px 0;
    }
    
    .score-circle {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        background: linear-gradient(135deg, #4CAF50, #8BC34A);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
        color: white;
    }
    
    .score-number {
        font-size: 1.5rem;
        font-weight: bold;
    }
    
    .score-label {
        font-size: 0.8rem;
    }
    
    .result-item {
        margin: 15px 0;
        padding: 15px;
        border-radius: 8px;
        border-left: 4px solid;
    }
    
    .result-item.correct {
        background: #e8f5e8;
        border-left-color: #4CAF50;
    }
    
    .result-item.incorrect {
        background: #ffebee;
        border-left-color: #f44336;
    }
    
    .result-item h4 {
        margin-bottom: 10px;
    }
    
    .result-item p {
        margin: 5px 0;
    }
    
    .explanation {
        font-style: italic;
        color: #666;
    }
    
    .suggestions {
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #e0e0e0;
    }
    
    .suggestion-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 10px;
    }
    
    .suggestion-btn {
        padding: 5px 10px;
        background: #e3f2fd;
        border: 1px solid #2196F3;
        border-radius: 15px;
        font-size: 0.8rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .suggestion-btn:hover {
        background: #2196F3;
        color: white;
    }
    
    .typing-indicator .message-content {
        padding: 10px 15px;
    }
    
    .typing-dots {
        display: flex;
        gap: 4px;
    }
    
    .typing-dots span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #667eea;
        animation: typing 1.4s infinite ease-in-out;
    }
    
    .typing-dots span:nth-child(1) {
        animation-delay: -0.32s;
    }
    
    .typing-dots span:nth-child(2) {
        animation-delay: -0.16s;
    }
    
    @keyframes typing {
        0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
        }
        40% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;

// Add the additional styles to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Futuristic Effects Initialization
function initializeFuturisticEffects() {
    createNetworkLines();
    createDataParticles();
    initializeGlowEffects();
    startBackgroundAnimations();
}

// Create animated network lines
function createNetworkLines() {
    const networkContainer = document.querySelector('.network-lines');
    if (!networkContainer) return;

    for (let i = 0; i < 20; i++) {
        const line = document.createElement('div');
        line.className = 'network-line';
        line.style.cssText = `
            position: absolute;
            width: ${Math.random() * 200 + 50}px;
            height: 2px;
            background: linear-gradient(90deg, transparent, #00d4ff, transparent);
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            transform: rotate(${Math.random() * 360}deg);
            opacity: ${Math.random() * 0.3 + 0.1};
            animation: networkLinePulse ${Math.random() * 3 + 2}s ease-in-out infinite;
        `;
        networkContainer.appendChild(line);
    }
}

// Create floating data particles
function createDataParticles() {
    const particleContainer = document.querySelector('.data-particles');
    if (!particleContainer) return;

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'data-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: #00d4ff;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            box-shadow: 0 0 10px #00d4ff;
            animation: particleFloat ${Math.random() * 5 + 3}s ease-in-out infinite;
        `;
        particleContainer.appendChild(particle);
    }
}

// Initialize glow effects
function initializeGlowEffects() {
    const glowElements = document.querySelectorAll('.status-card, .analytics-card, .btn-primary');
    glowElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.6)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
}

// Start background animations
function startBackgroundAnimations() {
    // Add CSS animations for network lines and particles
    const animationStyles = `
        @keyframes networkLinePulse {
            0%, 100% { opacity: 0.1; transform: scaleX(1); }
            50% { opacity: 0.4; transform: scaleX(1.2); }
        }
        
        @keyframes particleFloat {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-20px) translateX(10px); }
            50% { transform: translateY(-40px) translateX(-5px); }
            75% { transform: translateY(-20px) translateX(-10px); }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = animationStyles;
    document.head.appendChild(styleSheet);
}

// Initialize particle effects
function initializeParticleEffects() {
    createFloatingParticles();
    createHolographicEffects();
}

// Create floating particles around the interface
function createFloatingParticles() {
    const body = document.body;
    
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: fixed;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: #00d4ff;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            top: ${Math.random() * 100}vh;
            left: ${Math.random() * 100}vw;
            box-shadow: 0 0 6px #00d4ff;
            animation: floatingParticle ${Math.random() * 10 + 5}s linear infinite;
        `;
        body.appendChild(particle);
    }
}

// Create holographic overlay effects
function createHolographicEffects() {
    const holographicOverlay = document.querySelector('.holographic-overlay');
    if (!holographicOverlay) return;

    // Add scanning line effect
    const scanningLine = document.createElement('div');
    scanningLine.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #00d4ff, transparent);
        animation: scanningLine 3s ease-in-out infinite;
    `;
    holographicOverlay.appendChild(scanningLine);
}

// Render security gauge with animation
function renderSecurityGauge(score) {
    const gaugeFill = document.querySelector('.gauge-fill');
    if (!gaugeFill) return;

    const angle = (score / 100) * 360;
    const gaugeCircle = document.querySelector('.gauge-circle');
    
    if (gaugeCircle) {
        gaugeCircle.style.background = `conic-gradient(#00d4ff 0deg ${angle}deg, rgba(255, 255, 255, 0.1) ${angle}deg 360deg)`;
    }

    // Animate the score
    const scoreElement = document.querySelector('.gauge-score');
    if (scoreElement) {
        animateNumber(scoreElement, 0, score, 2000);
    }
}

// Render network activity chart
function renderNetworkActivityChart(series) {
    const canvas = document.getElementById('network-activity-chart');
    if (!canvas || !window.Chart) return;

    const ctx = canvas.getContext('2d');
    const labels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'];
    const data = Array.isArray(series) && series.length === 6 ? series : [45, 52, 38, 65, 58, 42];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Network Activity',
                data,
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointBackgroundColor: '#00d4ff',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { 
                legend: { display: false } 
            },
            scales: {
                x: { 
                    grid: { 
                        display: false,
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                },
                y: { 
                    beginAtZero: true, 
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                }
            }
        }
    });
}

// Enhanced chatbot functionality
function setInput(text) {
    const input = document.getElementById('chat-input');
    if (input) {
        input.value = text;
        input.focus();
    }
}

// Enhanced message sending with typing indicator
async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (!message || isTyping) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    input.value = '';

    // Show typing indicator
    showTypingIndicator();
    isTyping = true;

    // Get AI response
    const response = await getAIResponse(message);
    
    // Simulate typing delay
    setTimeout(() => {
        hideTypingIndicator();
        addMessageToChat(response, 'bot');
        isTyping = false;
    }, 1500);
}

// Get AI response with enhanced capabilities
async function getAIResponse(message) {
    const responses = {
        'threat-analysis': `🔍 **Threat Analysis Complete**

**Current Security Status:**
• System Integrity: 98.7% ✅
• Network Security: Excellent ✅
• Endpoint Protection: Active ✅
• Data Encryption: Enabled ✅

**Recent Threat Activity:**
• 3 phishing attempts blocked in last 24h
• 1 suspicious login attempt investigated
• 0 malware detections

**Recommendations:**
• Continue current security protocols
• Monitor for unusual network activity
• Regular security training updates recommended`,

        'security-scan': `🛡️ **Security Scan Results**

**Scan Summary:**
• Vulnerabilities Found: 0 Critical, 2 Low
• System Health: Excellent
• Update Status: All systems current

**Detailed Findings:**
• All security patches applied
• Firewall rules optimized
• Antivirus definitions up to date
• Network segmentation active

**Next Steps:**
• Schedule next scan in 7 days
• Review low-priority findings
• Continue monitoring threat intelligence`,

        'phishing': `🎣 **Phishing Protection Status**

**Current Defenses:**
• Email filtering: 99.2% effective
• URL scanning: Active
• Attachment analysis: Enabled
• User training: 87% completion

**Recent Blocks:**
• 12 suspicious emails today
• 3 malicious URLs blocked
• 0 successful phishing attempts

**Training Recommendations:**
• Complete remaining security modules
• Practice with phishing simulator
• Report suspicious emails immediately`,

        'passwords': `🔐 **Password Security Analysis**

**Current Status:**
• Password strength: Good
• Multi-factor auth: Enabled
• Password manager: Recommended
• Regular updates: Scheduled

**Best Practices:**
• Use unique passwords for each account
• Enable 2FA wherever possible
• Use a password manager
• Regular password updates
• Avoid common patterns`,

        'malware': `🦠 **Malware Protection Status**

**Active Defenses:**
• Real-time scanning: Active
• Behavioral analysis: Enabled
• Sandboxing: Operational
• Network monitoring: 24/7

**Recent Activity:**
• 0 malware detections today
• All systems clean
• Regular scans completed
• Threat intelligence updated

**Protection Tips:**
• Keep software updated
• Avoid suspicious downloads
• Use reputable sources only
• Regular system scans`,

        'report': `🚨 **Incident Reporting**

I'll help you report a security incident. Please provide:
• Incident type and description
• Time and location of occurrence
• Any suspicious activities observed
• Affected systems or data

**Emergency Contacts:**
• IT Security: ext. 911
• Incident Response Team: 24/7 hotline
• Management: Immediate notification

**Next Steps:**
• Document all details
• Preserve evidence
• Follow incident response procedures
• Coordinate with security team`
    };

    // Check for exact matches first
    if (responses[message.toLowerCase()]) {
        return responses[message.toLowerCase()];
    }

    // Check for keyword matches
    const keywords = {
        'threat-analysis': ['threat', 'analysis', 'security', 'scan'],
        'security-scan': ['scan', 'vulnerability', 'check', 'audit'],
        'phishing': ['phish', 'email', 'suspicious', 'fake'],
        'passwords': ['password', 'login', 'credential', 'auth'],
        'malware': ['virus', 'malware', 'infected', 'trojan'],
        'report': ['report', 'incident', 'breach', 'emergency']
    };

    for (const [key, words] of Object.entries(keywords)) {
        if (words.some(word => message.toLowerCase().includes(word))) {
            return responses[key];
        }
    }

    // Default AI response
    return `🤖 **CyberAI Assistant Response**

I understand you're asking about "${message}". Here's what I can help you with:

**Available Services:**
• 🔍 Threat Analysis & Security Scanning
• 🛡️ Real-time Security Monitoring  
• 🎓 Security Training & Best Practices
• 🚨 Incident Reporting & Response
• 🔐 Password & Access Management
• 🦠 Malware Protection & Detection

**Quick Actions:**
• Request security scan
• Analyze current threats
• Get security recommendations
• Report security incidents
• Access training materials

How can I assist you with your cybersecurity needs today?`;
}

// Enhanced typing indicator
function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbot-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="sender">CyberAI</span>
                <span class="timestamp">typing...</span>
            </div>
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Enhanced message display
function addMessageToChat(message, sender, suggestions = null) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.style.animation = 'messageSlide 0.3s ease-out';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Add message header for bot messages
    if (sender === 'bot') {
        const header = document.createElement('div');
        header.className = 'message-header';
        header.innerHTML = `
            <span class="sender">CyberAI</span>
            <span class="timestamp">${new Date().toLocaleTimeString()}</span>
        `;
        content.appendChild(header);
    }
    
    // Format message with enhanced styling
    const formattedMessage = message.replace(/\n/g, '<br>');
    const messageText = document.createElement('div');
    messageText.innerHTML = formattedMessage;
    content.appendChild(messageText);

    if (suggestions && suggestions.length > 0) {
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.className = 'message-actions';
        suggestionsDiv.innerHTML = suggestions.map(suggestion => 
            `<button class="action-btn" onclick="askQuestion('${suggestion}')">${suggestion}</button>`
        ).join('');
        content.appendChild(suggestionsDiv);
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom with smooth animation
    messagesContainer.scrollTo({
        top: messagesContainer.scrollHeight,
        behavior: 'smooth'
    });
}

// Training Management System
let trainingProgress = {
    'phishing-awareness': 0,
    'password-security': 50,
    'social-engineering': 100,
    'data-protection': 100
};

let trainingData = {
    'phishing-awareness': {
        title: 'Phishing Awareness',
        duration: '15 min',
        description: 'Learn to identify and avoid phishing attacks through real-world examples',
        quiz: [
            {
                question: 'What is the most common indicator of a phishing email?',
                options: [
                    'Urgent language asking for immediate action',
                    'Professional formatting',
                    'Company logo',
                    'Contact information'
                ],
                correct: 0
            },
            {
                question: 'What should you do if you receive a suspicious email?',
                options: [
                    'Click on links to verify',
                    'Reply to ask for clarification',
                    'Delete it and report to IT',
                    'Forward it to colleagues'
                ],
                correct: 2
            },
            {
                question: 'Which of these is NOT a red flag in emails?',
                options: [
                    'Misspelled words',
                    'Professional signature',
                    'Urgent requests for personal information',
                    'Suspicious sender addresses'
                ],
                correct: 1
            },
            {
                question: 'What is the safest way to verify a suspicious message?',
                options: [
                    'Reply to the sender asking for details',
                    'Click the link to check the website',
                    'Contact the organization via official channels',
                    'Download attachment to inspect'
                ],
                correct: 2
            },
            {
                question: 'Which URL looks most suspicious?',
                options: [
                    'https://accounts.example.com/login',
                    'http://secure-example.com/verify',
                    'https://support.example.org/help',
                    'https://store.example.com'
                ],
                correct: 1
            },
            {
                question: 'A colleague messages you on chat asking for your password. What do you do?',
                options: [
                    'Share it because they are a colleague',
                    'Ask them to email you',
                    'Report and verify through IT/security policy',
                    'Ignore and delete the chat'
                ],
                correct: 2
            }
        ]
    },
    'password-security': {
        title: 'Password Security',
        duration: '10 min',
        description: 'Master password creation and management best practices',
        quiz: [
            {
                question: 'What makes a strong password?',
                options: [
                    'Using your name and birth year',
                    'A mix of letters, numbers, and symbols',
                    'Your pet\'s name',
                    '123456'
                ],
                correct: 1
            },
            {
                question: 'How often should you change your passwords?',
                options: [
                    'Every day',
                    'Every 3-6 months',
                    'Never',
                    'Only when compromised'
                ],
                correct: 1
            },
            {
                question: 'Which is the best way to store many unique passwords?',
                options: [
                    'Remember all of them',
                    'Write them on a notepad',
                    'Use a reputable password manager',
                    'Reuse a strong one everywhere'
                ],
                correct: 2
            },
            {
                question: 'Which is the strongest example password?',
                options: [
                    'Password2025',
                    'P@ssw0rd!',
                    'Coffee@Morning#2025!Blue',
                    'qwertyQWERTY'
                ],
                correct: 2
            },
            {
                question: 'What additional control best protects accounts beyond passwords?',
                options: [
                    'Security questions only',
                    'Two-Factor Authentication (2FA/MFA)',
                    'Longer usernames',
                    'Hidden login pages'
                ],
                correct: 1
            }
        ]
    },
    'social-engineering': {
        title: 'Social Engineering',
        duration: '20 min',
        description: 'Recognize and defend against social engineering attacks',
        quiz: [
            {
                question: 'What is social engineering?',
                options: [
                    'A type of software',
                    'Manipulating people to reveal information',
                    'A networking protocol',
                    'A security device'
                ],
                correct: 1
            },
            {
                question: 'Which is an example of pretexting?',
                options: [
                    'Sending malware via attachment',
                    'Creating a false scenario to obtain data',
                    'Scanning network ports',
                    'Encrypting files for ransom'
                ],
                correct: 1
            },
            {
                question: 'Tailgating refers to:',
                options: [
                    'Following someone into a secure area without access',
                    'Using someone else\'s computer',
                    'Reading emails over someone\'s shoulder',
                    'Plugging into a network port'
                ],
                correct: 0
            },
            {
                question: 'Best response to a suspicious phone call asking for credentials:',
                options: [
                    'Provide temporary access',
                    'Ask them to call later',
                    'Verify identity through official channels and report',
                    'Ignore and hang up without reporting'
                ],
                correct: 2
            }
        ]
    },
    'data-protection': {
        title: 'Data Protection',
        duration: '15 min',
        description: 'Understand how to protect sensitive data and maintain privacy',
        quiz: [
            {
                question: 'What is the first step in data protection?',
                options: [
                    'Install antivirus',
                    'Identify sensitive data',
                    'Change passwords',
                    'Update software'
                ],
                correct: 1
            },
            {
                question: 'Which data should be encrypted?',
                options: [
                    'Only public data',
                    'Only data in transit',
                    'Sensitive data at rest and in transit',
                    'No data unless breached'
                ],
                correct: 2
            },
            {
                question: 'Least privilege means:',
                options: [
                    'Everyone gets admin rights',
                    'Users get only the access they need',
                    'Guests have same access as employees',
                    'Access is shared across teams'
                ],
                correct: 1
            },
            {
                question: 'What is PII?',
                options: [
                    'Public information inventory',
                    'Personally identifiable information',
                    'Private internal infrastructure',
                    'Payment industry information'
                ],
                correct: 1
            }
        ]
    }
};

// End of redundant functions removed

// Add CSS animations for new effects
const futuristicStyles = `
    @keyframes floatingParticle {
        0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
        }
    }
    
    @keyframes scanningLine {
        0% {
            transform: translateY(0);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(100vh);
            opacity: 0;
        }
    }
    
    .typing-dots {
        display: flex;
        gap: 4px;
        padding: 10px 0;
    }
    
    .typing-dots span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #00d4ff;
        animation: typingPulse 1.4s infinite ease-in-out;
    }
    
    .typing-dots span:nth-child(1) {
        animation-delay: -0.32s;
    }
    
    .typing-dots span:nth-child(2) {
        animation-delay: -0.16s;
    }
    
    @keyframes typingPulse {
        0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
        }
        40% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;

// Add the futuristic styles to the page
const futuristicStyleSheet = document.createElement('style');
futuristicStyleSheet.textContent = futuristicStyles;
document.head.appendChild(futuristicStyleSheet);
