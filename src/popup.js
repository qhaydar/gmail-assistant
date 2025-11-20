/**
 * Popup script for AI Gmail Writer extension
 * Handles user interactions and email generation
 */

let generatedEmail = null;

// DOM elements
const descriptionInput = document.getElementById('description');
const toneSelect = document.getElementById('tone');
const lengthSelect = document.getElementById('length');
const generateBtn = document.getElementById('generate-btn');
const insertBtn = document.getElementById('insert-btn');
const statusDiv = document.getElementById('status');
const loadingDiv = document.getElementById('loading');
const demoBadge = document.getElementById('demo-badge');
const settingsLink = document.getElementById('settings-link');

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
    // Check if in demo mode
    const demoMode = await isDemoMode();
    if (demoMode) {
        demoBadge.style.display = 'inline-block';
    }

    // Load saved preferences
    const settings = await getSettings(['lastTone', 'lastLength']);
    if (settings.lastTone) toneSelect.value = settings.lastTone;
    if (settings.lastLength) lengthSelect.value = settings.lastLength;
});

// Generate button click handler
generateBtn.addEventListener('click', async () => {
    const description = descriptionInput.value.trim();
    const tone = toneSelect.value;
    const length = lengthSelect.value;

    // Validate input
    const validation = validateDescription(description);
    if (!validation.isValid) {
        showStatus(validation.error, 'error');
        return;
    }

    // Save preferences
    await saveSettings({ lastTone: tone, lastLength: length });

    // Show loading state
    generateBtn.disabled = true;
    loadingDiv.style.display = 'block';
    statusDiv.style.display = 'none';
    insertBtn.style.display = 'none';

    try {
        // Generate email
        const email = await generateEmail(description, tone, length);
        generatedEmail = email;

        // Show success and insert button
        showStatus('✓ Email generated successfully! Click "Insert to Gmail" to add it to your compose window.', 'success');
        insertBtn.style.display = 'block';

    } catch (error) {
        console.error('Generation error:', error);
        showStatus(`Error: ${error.message}`, 'error');
    } finally {
        generateBtn.disabled = false;
        loadingDiv.style.display = 'none';
    }
});

// Insert button click handler
insertBtn.addEventListener('click', async () => {
    if (!generatedEmail) {
        showStatus('No email to insert. Please generate an email first.', 'error');
        return;
    }

    try {
        // Get active tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // Check if we're on Gmail
        if (!tab.url.includes('mail.google.com')) {
            showStatus('Please open Gmail in the active tab to insert the email.', 'error');
            return;
        }

        // Send message to content script
        await chrome.tabs.sendMessage(tab.id, {
            action: 'insertEmail',
            email: generatedEmail
        });

        showStatus('✓ Email inserted into Gmail compose window!', 'success');

        // Close popup after short delay
        setTimeout(() => {
            window.close();
        }, 1500);

    } catch (error) {
        console.error('Insertion error:', error);
        showStatus(`Error inserting email: ${error.message}. Make sure you have a compose window open.`, 'error');
    }
});

// Settings link click handler
settingsLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSettingsDialog();
});

/**
 * Generate email using API or demo mode
 */
async function generateEmail(description, tone, length) {
    const demoMode = await isDemoMode();

    if (demoMode) {
        // Use demo mode
        showStatus('ℹ️ Using demo mode. Configure API key for real generation.', 'info');
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
        return await getDemoResponse(description, tone, length);
    } else {
        // Use real API through background script
        return new Promise((resolve, reject) => {
            chrome.runtime.sendMessage({
                action: 'generateEmail',
                description,
                tone,
                length
            }, (response) => {
                if (response.error) {
                    reject(new Error(response.error));
                } else {
                    resolve(response.email);
                }
            });
        });
    }
}

/**
 * Show status message
 */
function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    statusDiv.style.display = 'block';
}

/**
 * Show settings dialog for API key configuration
 */
function showSettingsDialog() {
    const apiKey = prompt('Enter your OpenAI API key (or leave empty for demo mode):');

    if (apiKey !== null) {
        if (apiKey.trim() === '') {
            // Enable demo mode
            saveSettings({ apiKey: null, demoMode: true }).then(() => {
                showStatus('✓ Demo mode enabled', 'success');
                demoBadge.style.display = 'inline-block';
            });
        } else {
            // Save API key
            saveSettings({ apiKey: apiKey.trim(), demoMode: false }).then(() => {
                showStatus('✓ API key saved successfully', 'success');
                demoBadge.style.display = 'none';
            });
        }
    }
}
