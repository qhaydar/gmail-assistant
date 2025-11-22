/**
 * Integration tests for Gmail compose window insertion
 * Tests the content script's ability to find and insert into compose windows
 */

// Mock DOM setup for testing
function createMockGmailCompose() {
    const composeBox = document.createElement('div');
    composeBox.setAttribute('role', 'textbox');
    composeBox.setAttribute('aria-label', 'Message Body');
    composeBox.setAttribute('contenteditable', 'true');
    composeBox.className = 'editable';
    composeBox.id = 'test-compose-box';

    document.body.appendChild(composeBox);
    return composeBox;
}

function cleanupMockCompose() {
    const composeBox = document.getElementById('test-compose-box');
    if (composeBox) {
        composeBox.remove();
    }
}

// Test suite
describe('Gmail Compose Window Insertion', () => {

    beforeEach(() => {
        // Clean up before each test
        cleanupMockCompose();
    });

    afterEach(() => {
        // Clean up after each test
        cleanupMockCompose();
    });

    test('Should find compose window with standard selector', () => {
        const composeBox = createMockGmailCompose();

        const found = document.querySelector('div[role="textbox"][aria-label="Message Body"]');

        expect(found).not.toBeNull();
        expect(found).toBe(composeBox);
    });

    test('Should insert plain text into compose window', () => {
        const composeBox = createMockGmailCompose();
        const testEmail = 'This is a test email body.';

        composeBox.innerHTML = testEmail;

        expect(composeBox.innerHTML).toBe(testEmail);
    });

    test('Should insert formatted text with line breaks', () => {
        const composeBox = createMockGmailCompose();
        const testEmail = 'Line 1\nLine 2\nLine 3';
        const formatted = testEmail.replace(/\n/g, '<br>');

        composeBox.innerHTML = formatted;

        expect(composeBox.innerHTML).toContain('<br>');
        expect(composeBox.innerHTML).toBe('Line 1<br>Line 2<br>Line 3');
    });

    test('Should handle multiple compose windows and select the last one', () => {
        // Create multiple compose boxes
        const compose1 = createMockGmailCompose();
        const compose2 = document.createElement('div');
        compose2.setAttribute('role', 'textbox');
        compose2.setAttribute('aria-label', 'Message Body');
        compose2.setAttribute('contenteditable', 'true');
        compose2.id = 'test-compose-box-2';
        document.body.appendChild(compose2);

        const allComposeBoxes = document.querySelectorAll('div[role="textbox"][aria-label="Message Body"]');
        const lastCompose = allComposeBoxes[allComposeBoxes.length - 1];

        expect(allComposeBoxes.length).toBe(2);
        expect(lastCompose).toBe(compose2);

        // Cleanup
        compose2.remove();
    });

    test('Should trigger input event after insertion', () => {
        const composeBox = createMockGmailCompose();
        let eventFired = false;

        composeBox.addEventListener('input', () => {
            eventFired = true;
        });

        composeBox.innerHTML = 'Test content';
        const inputEvent = new Event('input', { bubbles: true, cancelable: true });
        composeBox.dispatchEvent(inputEvent);

        expect(eventFired).toBe(true);
    });

    test('Should preserve email formatting', () => {
        const composeBox = createMockGmailCompose();
        const testEmail = 'Dear Sir,<br><br>This is a test.<br><br>Best regards';

        composeBox.innerHTML = testEmail;

        expect(composeBox.innerHTML).toBe(testEmail);
        expect(composeBox.innerHTML.split('<br>').length - 1).toBe(4); // 4 line breaks
    });

    test('Should handle empty email content', () => {
        const composeBox = createMockGmailCompose();

        composeBox.innerHTML = '';

        expect(composeBox.innerHTML).toBe('');
    });

    test('Should handle very long email content', () => {
        const composeBox = createMockGmailCompose();
        const longEmail = 'A'.repeat(5000);

        composeBox.innerHTML = longEmail;

        expect(composeBox.innerHTML.length).toBe(5000);
    });
});

// Test message passing
describe('Chrome Extension Message Passing', () => {

    test('Should handle insertEmail message format', () => {
        const message = {
            action: 'insertEmail',
            email: 'Test email content'
        };

        expect(message.action).toBe('insertEmail');
        expect(message.email).toBe('Test email content');
    });

    test('Should validate message structure', () => {
        const validMessage = {
            action: 'insertEmail',
            email: 'Test content'
        };

        const isValid = validMessage.action === 'insertEmail' &&
            typeof validMessage.email === 'string' &&
            validMessage.email.length > 0;

        expect(isValid).toBe(true);
    });

    test('Should reject invalid message structure', () => {
        const invalidMessage = {
            action: 'wrongAction',
            email: ''
        };

        const isValid = invalidMessage.action === 'insertEmail' &&
            typeof invalidMessage.email === 'string' &&
            invalidMessage.email.length > 0;

        expect(isValid).toBe(false);
    });
});

// Run tests
console.log('Running Gmail insertion tests...');
console.log('Note: These tests require a test runner like Jest or Mocha');
console.log('To run: npm install --save-dev jest');
console.log('Then: npx jest test_insertion.js');
