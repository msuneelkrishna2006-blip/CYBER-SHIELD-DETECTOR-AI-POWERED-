// Phishing detection keywords and their risk scores
const PHISHING_KEYWORDS = {
  // High risk keywords (weight: 20 points each)
  high_risk: [
    'verify', 'confirm', 'validate', 'update', 'urgent',
    'immediate', 'action required', 'act now', 'click here',
    'reset password', 'change password', 'login', 'sign in',
    'account', 'username', 'password', 'credit card', 'ssn',
    'social security', 'bank', 'banking', 'paypal', 'amazon',
    'apple', 'google', 'microsoft', 'urgent action'
  ],

  // Medium risk keywords (weight: 10 points each)
  medium_risk: [
    'claim', 'congratulations', 'winner', 'prize', 'gift',
    'free', 'limited time', 'expire', 'locked', 'suspended',
    'restricted', 'unusual activity', 'security alert',
    'confirm identity', 're-activate', 'restore', 'access',
    'restore account', 'activate account'
  ],

  // Suspicious patterns (weight: 15 points each)
  suspicious_patterns: [
    /http:\/\/[^h]/, // Non-HTTPS links
    /\d{3}-\d{3}-\d{4}/, // Phone numbers (often used to trick users)
  ]
}

// URL-specific checks
const URL_RISK_INDICATORS = [
  'bit.ly', 'tinyurl', 'shorturl', // URL shorteners
  'login.', 'signin.', 'verify.', // Suspicious subdomains
  'secure-', 'account-', 'update-' // Fake secure domains
]

/**
 * Main phishing detection function
 * @param {string} text - The text to analyze
 * @returns {object} - { score, verdict, reasons }
 */
export function detectPhishing(text) {
  let score = 0
  const reasons = []
  const textLower = text.toLowerCase()

  // Check high risk keywords
  for (const keyword of PHISHING_KEYWORDS.high_risk) {
    if (textLower.includes(keyword.toLowerCase())) {
      score += 20
      if (!reasons.includes(keyword)) {
        reasons.push(keyword)
      }
    }
  }

  // Check medium risk keywords
  for (const keyword of PHISHING_KEYWORDS.medium_risk) {
    if (textLower.includes(keyword.toLowerCase())) {
      score += 10
      if (!reasons.includes(keyword)) {
        reasons.push(keyword)
      }
    }
  }

  // Check suspicious URL patterns
  for (const pattern of PHISHING_KEYWORDS.suspicious_patterns) {
    if (pattern.test(text)) {
      score += 15
      reasons.push(pattern.source)
    }
  }

  // Check for URL shorteners and suspicious domains
  for (const indicator of URL_RISK_INDICATORS) {
    if (textLower.includes(indicator)) {
      score += 10
      if (!reasons.includes(indicator)) {
        reasons.push(indicator)
      }
    }
  }

  // Urgency analysis - multiple urgency keywords increase risk
  const urgencyKeywords = ['urgent', 'immediate', 'act now', 'click here', 'expire', 'limited time']
  let urgencyCount = 0
  for (const keyword of urgencyKeywords) {
    if (textLower.includes(keyword)) {
      urgencyCount++
    }
  }

  if (urgencyCount >= 2) {
    score += 15
    reasons.push('multiple urgency indicators')
  }

  // Email-like pattern analysis
  if (textLower.includes('@') && (textLower.includes('verify') || textLower.includes('confirm'))) {
    score += 10
    reasons.push('email verification request')
  }

  // Text length analysis - very long or very short suspicious text
  if (text.length < 50 && textLower.match(/urgent|verify|confirm|click/)) {
    score += 5
    reasons.push('short message with urgency')
  }

  // Grammatical error patterns (common in phishing)
  if (hasGrammaticalErrors(text)) {
    score += 5
    reasons.push('grammatical errors')
  }

  // Cap the score at 100
  score = Math.min(score, 100)

  // Determine verdict
  let verdict = 'Safe'
  if (score >= 70) {
    verdict = 'Likely Phishing'
  } else if (score >= 30) {
    verdict = 'Suspicious'
  }

  return {
    score,
    verdict,
    reasons: [...new Set(reasons)] // Remove duplicates
  }
}

/**
 * Helper function to detect common grammatical errors
 */
function hasGrammaticalErrors(text) {
  const errorPatterns = [
    /\b(a|an)\s+[aeiou]/i, // Common article errors
    /\s{2,}/, // Multiple spaces
    /[A-Z]{3,}/, // Multiple consecutive capitals
  ]

  // Check if text has unusual capitalization
  const words = text.split(/\s+/)
  let capsWords = 0
  for (const word of words) {
    if (word === word.toUpperCase() && word.length > 1) {
      capsWords++
    }
  }

  if (capsWords > words.length * 0.3) {
    return true
  }

  // Check error patterns
  for (const pattern of errorPatterns) {
    if (pattern.test(text)) {
      return true
    }
  }

  return false
}

/**
 * Batch analysis for multiple texts
 */
export function detectPhishingBatch(texts) {
  return texts.map(text => detectPhishing(text))
}
