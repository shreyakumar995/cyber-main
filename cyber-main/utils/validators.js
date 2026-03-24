// Email validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// URL validation
function validateUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
}

// Phone number validation
function validatePhoneNumber(phone) {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Password strength validation
function validatePassword(password) {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return {
    isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
    length: password.length >= minLength,
    hasUpperCase,
    hasLowerCase,
    hasNumbers,
    hasSpecialChar,
    strength: calculatePasswordStrength(password, hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar)
  };
}

function calculatePasswordStrength(password, hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar) {
  let score = 0;
  
  // Length scoring
  if (password.length >= 12) score += 2;
  else if (password.length >= 8) score += 1;
  
  // Character type scoring
  if (hasUpperCase) score += 1;
  if (hasLowerCase) score += 1;
  if (hasNumbers) score += 1;
  if (hasSpecialChar) score += 1;
  
  // Complexity scoring
  if (password.length >= 16) score += 1;
  if (hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar) score += 1;
  
  if (score >= 6) return 'strong';
  if (score >= 4) return 'medium';
  if (score >= 2) return 'weak';
  return 'very-weak';
}

// Company ID validation
function validateCompanyId(companyId) {
  const companyIdRegex = /^[a-zA-Z0-9\-_]{3,50}$/;
  return companyIdRegex.test(companyId);
}

// User ID validation
function validateUserId(userId) {
  const userIdRegex = /^[a-zA-Z0-9\-_]{3,30}$/;
  return userIdRegex.test(userId);
}

// Input sanitization
function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, ''); // Remove event handlers
}

// Validate security settings
function validateSecuritySettings(settings) {
  const validSettings = {};
  const errors = [];
  
  // Email security settings
  if (settings.emailSecurity !== undefined) {
    if (typeof settings.emailSecurity === 'boolean') {
      validSettings.emailSecurity = settings.emailSecurity;
    } else {
      errors.push('emailSecurity must be a boolean');
    }
  }
  
  // Training requirements
  if (settings.trainingRequired !== undefined) {
    if (typeof settings.trainingRequired === 'boolean') {
      validSettings.trainingRequired = settings.trainingRequired;
    } else {
      errors.push('trainingRequired must be a boolean');
    }
  }
  
  // Alert thresholds
  if (settings.alertThreshold !== undefined) {
    if (typeof settings.alertThreshold === 'number' && settings.alertThreshold >= 0 && settings.alertThreshold <= 100) {
      validSettings.alertThreshold = settings.alertThreshold;
    } else {
      errors.push('alertThreshold must be a number between 0 and 100');
    }
  }
  
  return {
    valid: errors.length === 0,
    settings: validSettings,
    errors
  };
}

// Validate incident report
function validateIncidentReport(report) {
  const errors = [];
  
  if (!report.userId || !validateUserId(report.userId)) {
    errors.push('Valid userId is required');
  }
  
  if (!report.companyId || !validateCompanyId(report.companyId)) {
    errors.push('Valid companyId is required');
  }
  
  if (!report.incidentType || typeof report.incidentType !== 'string') {
    errors.push('Valid incidentType is required');
  }
  
  if (!report.description || typeof report.description !== 'string' || report.description.length < 10) {
    errors.push('Description must be at least 10 characters long');
  }
  
  if (report.severity && !['low', 'medium', 'high', 'critical'].includes(report.severity)) {
    errors.push('Severity must be one of: low, medium, high, critical');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

module.exports = {
  validateEmail,
  validateUrl,
  validatePhoneNumber,
  validatePassword,
  validateCompanyId,
  validateUserId,
  sanitizeInput,
  validateSecuritySettings,
  validateIncidentReport
};
