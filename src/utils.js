/**
 * Utility functions for AI Gmail Writer extension
 */

/**
 * Format a prompt for email generation
 * @param {string} description - User's email description
 * @param {string} tone - Email tone (friendly, professional, assertive, concise)
 * @param {string} length - Email length (short, medium, long)
 * @returns {string} Formatted prompt
 */
function formatPrompt(description, tone, length) {
    const lengthGuide = {
        short: '2-3 sentences',
        medium: '1-2 paragraphs',
        long: '3-4 paragraphs'
    };

    const toneGuide = {
        friendly: 'warm and approachable',
        professional: 'formal and business-like',
        assertive: 'confident and direct',
        concise: 'brief and to the point'
    };

    return `Write a ${toneGuide[tone]} email that is ${lengthGuide[length]} long.

Task: ${description}

Please write only the email body without a subject line. Use appropriate greetings and sign-offs.`;
}

/**
 * Validate email description input
 * @param {string} description - User's input
 * @returns {Object} Validation result with isValid and error message
 */
function validateDescription(description) {
    if (!description || description.trim().length === 0) {
        return { isValid: false, error: 'Please enter an email description' };
    }

    if (description.trim().length < 10) {
        return { isValid: false, error: 'Description is too short. Please provide more details.' };
    }

    if (description.length > 500) {
        return { isValid: false, error: 'Description is too long. Please keep it under 500 characters.' };
    }

    return { isValid: true, error: null };
}

/**
 * Get demo response for a given prompt
 * @param {string} description - User's email description
 * @param {string} tone - Email tone
 * @param {string} length - Email length
 * @returns {Promise<string>} Demo email content
 */
async function getDemoResponse(description, tone, length) {
    // Load sample prompts from storage or use defaults
    const samplePrompts = {
        'cancellation': {
            friendly: 'Hi [Vendor Name],\n\nI hope this message finds you well. I wanted to reach out regarding our recent order. Unfortunately, due to the delivery delays we\'ve experienced, we need to cancel this order.\n\nI appreciate your understanding and hope we can work together again in the future under better circumstances.\n\nBest regards',
            professional: 'Dear [Vendor Name],\n\nI am writing to formally request the cancellation of our order placed on [Date]. Due to the significant delays in delivery, this order no longer meets our business requirements.\n\nWe would appreciate confirmation of this cancellation and information regarding any refund processing.\n\nSincerely',
            assertive: 'Dear [Vendor Name],\n\nI am cancelling our order effective immediately due to unacceptable delivery delays. Please process this cancellation and issue a full refund within 5 business days.\n\nI expect written confirmation of this cancellation by end of day.\n\nRegards',
            concise: 'Hi [Vendor Name],\n\nI need to cancel our order due to late delivery. Please confirm cancellation and refund details.\n\nThanks'
        },
        'meeting': {
            friendly: 'Hi there!\n\nI\'d love to schedule a meeting with you to discuss our upcoming project. Would you be available sometime next week? I\'m flexible with timing and happy to work around your schedule.\n\nLooking forward to connecting!\n\nBest',
            professional: 'Dear Colleague,\n\nI would like to schedule a meeting to discuss our upcoming project in detail. Please let me know your availability for next week, and I will send a calendar invitation.\n\nI look forward to our discussion.\n\nBest regards',
            assertive: 'Hello,\n\nWe need to meet next week to discuss the project timeline and deliverables. Please send me your available time slots by Friday.\n\nRegards',
            concise: 'Hi,\n\nLet\'s meet next week about the project. What times work for you?\n\nThanks'
        },
        'default': {
            friendly: 'Hi there,\n\nThank you for reaching out! I wanted to follow up on your request and provide you with the information you need.\n\nPlease let me know if you have any questions or if there\'s anything else I can help with.\n\nBest regards',
            professional: 'Dear Recipient,\n\nThank you for your inquiry. I am writing to provide you with the requested information and address your concerns.\n\nPlease do not hesitate to contact me if you require any additional clarification.\n\nSincerely',
            assertive: 'Hello,\n\nI am responding to your request with the information you need. Please review and let me know if you have questions.\n\nRegards',
            concise: 'Hi,\n\nHere\'s the information you requested. Let me know if you need anything else.\n\nThanks'
        }
    };

    // Simple keyword matching for demo
    const lowerDesc = description.toLowerCase();
    let category = 'default';

    if (lowerDesc.includes('cancel') || lowerDesc.includes('cancellation')) {
        category = 'cancellation';
    } else if (lowerDesc.includes('meeting') || lowerDesc.includes('schedule')) {
        category = 'meeting';
    }

    return samplePrompts[category][tone] || samplePrompts['default'][tone];
}

/**
 * Check if demo mode is enabled
 * @returns {Promise<boolean>} True if demo mode is enabled
 */
async function isDemoMode() {
    try {
        const result = await chrome.storage.local.get(['demoMode', 'apiKey']);
        return result.demoMode === true || !result.apiKey;
    } catch (error) {
        console.error('Error checking demo mode:', error);
        return true; // Default to demo mode if error
    }
}

/**
 * Save settings to chrome storage
 * @param {Object} settings - Settings object
 */
async function saveSettings(settings) {
    try {
        await chrome.storage.local.set(settings);
    } catch (error) {
        console.error('Error saving settings:', error);
        throw error;
    }
}

/**
 * Get settings from chrome storage
 * @param {Array<string>} keys - Setting keys to retrieve
 * @returns {Promise<Object>} Settings object
 */
async function getSettings(keys) {
    try {
        return await chrome.storage.local.get(keys);
    } catch (error) {
        console.error('Error getting settings:', error);
        return {};
    }
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatPrompt,
        validateDescription,
        getDemoResponse,
        isDemoMode,
        saveSettings,
        getSettings
    };
}
