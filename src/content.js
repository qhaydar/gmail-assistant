/**
 * Content script for AI Gmail Writer
 * Detects Gmail compose windows and inserts generated email content
 */

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'insertEmail') {
        insertEmailToCompose(request.email);
        sendResponse({ success: true });
    }
    return true;
});

/**
 * Insert email content into Gmail compose window
 * @param {string} emailContent - The email content to insert
 */
function insertEmailToCompose(emailContent) {
    // Gmail compose window selectors (multiple selectors for compatibility)
    const composeSelectors = [
        'div[aria-label="Message Body"]',
        'div[role="textbox"][aria-label="Message Body"]',
        'div.Am.Al.editable.LW-avf',
        'div[g_editable="true"][role="textbox"]',
        'div.editable[contenteditable="true"]'
    ];

    let composeBox = null;

    // Try each selector until we find the compose box
    for (const selector of composeSelectors) {
        const elements = document.querySelectorAll(selector);
        if (elements.length > 0) {
            // Get the last compose box (most recently opened)
            composeBox = elements[elements.length - 1];
            break;
        }
    }

    if (!composeBox) {
        console.error('Could not find Gmail compose window');
        alert('Could not find Gmail compose window. Please make sure you have a compose window open.');
        return;
    }

    // Insert the email content
    try {
        // Method 1: Set innerHTML (works for most cases)
        const formattedContent = emailContent.replace(/\n/g, '<br>');
        composeBox.innerHTML = formattedContent;

        // Method 2: Trigger input event to ensure Gmail detects the change
        const inputEvent = new Event('input', { bubbles: true, cancelable: true });
        composeBox.dispatchEvent(inputEvent);

        // Method 3: Focus the compose box
        composeBox.focus();

        // Show success notification
        showNotification('✓ Email inserted successfully!', 'success');

    } catch (error) {
        console.error('Error inserting email:', error);
        alert('Error inserting email. Please try again.');
    }
}

/**
 * Show temporary notification in Gmail
 * @param {string} message - Notification message
 * @param {string} type - Notification type (success, error, info)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        animation: 'slideIn 0.3s ease-out',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    });

    // Set colors based on type
    if (type === 'success') {
        notification.style.background = '#d4edda';
        notification.style.color = '#155724';
        notification.style.border = '1px solid #c3e6cb';
    } else if (type === 'error') {
        notification.style.background = '#f8d7da';
        notification.style.color = '#721c24';
        notification.style.border = '1px solid #f5c6cb';
    } else {
        notification.style.background = '#d1ecf1';
        notification.style.color = '#0c5460';
        notification.style.border = '1px solid #bee5eb';
    }

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
    document.head.appendChild(style);

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

/**
 * Detect when a new compose window is opened
 * This can be used for future enhancements
 */
function detectComposeWindow() {
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                // Check if a compose window was added
                const composeWindow = document.querySelector('div[role="dialog"][aria-label*="compose"]');
                if (composeWindow) {
                    console.log('New compose window detected');
                    // Future: Could show a subtle hint about the extension
                }
            }
        }
    });

    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Initialize
console.log('AI Gmail Writer content script loaded');
detectComposeWindow();
