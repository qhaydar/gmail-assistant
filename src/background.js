/**
 * Background service worker for AI Gmail Writer
 * Handles API calls and extension state management
 */

// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
    console.log('AI Gmail Writer installed');

    // Set default settings
    chrome.storage.local.set({
        demoMode: true,
        apiKey: null
    });
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'generateEmail') {
        handleEmailGeneration(request)
            .then(email => sendResponse({ email }))
            .catch(error => sendResponse({ error: error.message }));
        return true; // Keep message channel open for async response
    }
});

/**
 * Handle email generation request
 * @param {Object} request - Request object with description, tone, length
 * @returns {Promise<string>} Generated email content
 */
async function handleEmailGeneration(request) {
    const { description, tone, length } = request;

    // Get settings
    const settings = await chrome.storage.local.get(['apiKey', 'demoMode', 'serverUrl']);

    if (settings.demoMode || !settings.apiKey) {
        throw new Error('Demo mode is enabled. Please configure your API key in settings.');
    }

    // Check if using local server or direct API
    if (settings.serverUrl) {
        return await generateViaServer(description, tone, length, settings.serverUrl);
    } else {
        return await generateViaOpenAI(description, tone, length, settings.apiKey);
    }
}

/**
 * Generate email via local server
 * @param {string} description - Email description
 * @param {string} tone - Email tone
 * @param {string} length - Email length
 * @param {string} serverUrl - Server URL
 * @returns {Promise<string>} Generated email
 */
async function generateViaServer(description, tone, length, serverUrl) {
    const response = await fetch(`${serverUrl}/api/generate`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ description, tone, length })
    });

    if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.email;
}

/**
 * Generate email directly via OpenAI API
 * @param {string} description - Email description
 * @param {string} tone - Email tone
 * @param {string} length - Email length
 * @param {string} apiKey - OpenAI API key
 * @returns {Promise<string>} Generated email
 */
async function generateViaOpenAI(description, tone, length, apiKey) {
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

    const prompt = `Write a ${toneGuide[tone]} email that is ${lengthGuide[length]} long.

Task: ${description}

Please write only the email body without a subject line. Use appropriate greetings and sign-offs.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful assistant that writes professional emails. Write clear, well-structured emails based on the user\'s requirements.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 500
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API error');
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
}

// Log background script loaded
console.log('AI Gmail Writer background script loaded');
