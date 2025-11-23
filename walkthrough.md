# AI Gmail Writer - Walkthrough

This document provides a detailed walkthrough of the AI Gmail Writer Chrome extension, including repository layout, how to run demos, execute tests, and understand the codebase.

## Table of Contents

1. [Repository Layout](#repository-layout)
2. [Quick Start](#quick-start)
3. [Running Demo Mode](#running-demo-mode)
4. [Running Tests](#running-tests)
5. [Understanding the Code](#understanding-the-code)
6. [Development Workflow](#development-workflow)
7. [Troubleshooting](#troubleshooting)

## Repository Layout

### Core Extension Files (`src/`)

- **`popup.html`** - Extension popup interface with modern gradient design
- **`popup.js`** - Handles user interactions, form validation, and communication with background script
- **`content.js`** - Injected into Gmail pages to detect compose windows and insert emails
- **`background.js`** - Service worker that handles API calls and extension state
- **`utils.js`** - Shared utility functions for prompt formatting, validation, and demo mode

### Backend Server (`src_server/`)

Optional Flask server for API key security:

- **`app.py`** - Flask application entry point with CORS configuration
- **`api.py`** - API endpoints for email generation with OpenAI integration

### Data Files (`data/`)

- **`sample_prompts.json`** - Pre-built email samples for demo mode, organized by category, tone, and length

### Tests (`tests/`)

- **`test_prompt_generation.py`** - Unit tests for prompt formatting and demo mode
- **`test_insertion.js`** - Integration tests for Gmail compose window detection
- **`test_end_to_end.py`** - End-to-end tests covering complete workflows

### Documentation

- **`README.md`** - Main documentation with installation and usage
- **`walkthrough.md`** - This file - detailed walkthrough
- **`notebooks/demo.ipynb`** - Interactive Jupyter notebook for exploration

## Quick Start

### 1. Load Extension in Chrome

```bash
# Navigate to the project directory
cd gmail-assistant

# Open Chrome and go to chrome://extensions/
# Enable Developer mode
# Click "Load unpacked" and select this directory
```

### 2. Test Demo Mode

1. Click the extension icon in Chrome toolbar
2. You'll see "DEMO MODE" badge
3. Enter: "Write a polite cancellation email to a vendor about late delivery"
4. Select tone: "Friendly"
5. Select length: "Medium"
6. Click "Generate Email"
7. Open Gmail and create a new compose window
8. Click "Insert to Gmail" in the extension popup

### 3. Verify Installation

```bash
# Run tests to verify everything works
python -m pytest tests/ -v
```

## Running Demo Mode

Demo mode allows you to test the extension without an API key using pre-built sample emails.

### Using the Extension

1. **Open the extension** - Click the icon in Chrome toolbar
2. **Check for demo badge** - You should see "DEMO MODE" badge
3. **Enter description** - Type what email you want to write
4. **Select options** - Choose tone and length
5. **Generate** - Click "Generate Email"
6. **Insert** - Open Gmail compose and click "Insert to Gmail"

### Sample Descriptions for Demo Mode

The demo mode recognizes these keywords:

- **Cancellation**: "cancel", "cancellation"
  - Example: "Cancel order due to late delivery"
  
- **Meeting**: "meeting", "schedule"
  - Example: "Schedule a meeting to discuss project"
  
- **Thank You**: "thank"
  - Example: "Thank colleague for their help"
  
- **Follow Up**: "follow up"
  - Example: "Follow up on previous email"
  
- **Default**: Any other description
  - Example: "General business inquiry"

### Available Tones

- **Friendly** - Warm and approachable language
- **Professional** - Formal and business-like
- **Assertive** - Confident and direct
- **Concise** - Brief and to the point

### Available Lengths

- **Short** - 2-3 sentences
- **Medium** - 1-2 paragraphs
- **Long** - 3-4 paragraphs

## Running Tests

### Python Unit Tests

Test prompt generation and utility functions:

```bash
# Run all unit tests
python -m pytest tests/test_prompt_generation.py -v

# Expected output:
# test_format_prompt_professional_medium PASSED
# test_format_prompt_friendly_short PASSED
# test_demo_response_cancellation PASSED
# ... (all tests should pass)
```

### Python End-to-End Tests

Test complete workflows with demo data:

```bash
# Run E2E tests
python -m pytest tests/test_end_to_end.py -v

# Or run the test file directly for detailed output
python tests/test_end_to_end.py

# Expected output:
# ======================================================================
# AI Gmail Writer - End-to-End Test Suite
# ======================================================================
# Running tests with demo mode (no API key required)...
# 
# test_complete_workflow_cancellation_email PASSED
# test_complete_workflow_meeting_request PASSED
# ... (all tests should pass)
```

### JavaScript Integration Tests

Test Gmail compose window detection and insertion:

```bash
# Install Jest if not already installed
npm install --save-dev jest

# Run integration tests
npx jest tests/test_insertion.js

# Expected output:
# PASS tests/test_insertion.js
#   Gmail Compose Window Insertion
#     ✓ Should find compose window with standard selector
#     ✓ Should insert plain text into compose window
#     ... (all tests should pass)
```

### Running All Tests

```bash
# Run all Python tests
python -m pytest tests/ -v

# Run JavaScript tests
npx jest tests/

# Both should complete without errors
```

## Understanding the Code

### Email Generation Flow

1. **User Input** (`popup.js`)
   - User enters description, selects tone and length
   - Input is validated using `validateDescription()`
   - Preferences are saved to Chrome storage

2. **Generation Request** (`popup.js` → `background.js`)
   - Popup sends message to background script
   - Background checks if demo mode or API mode
   - Demo mode: Uses `getDemoResponse()` from `utils.js`
   - API mode: Calls OpenAI API with formatted prompt

3. **Email Insertion** (`popup.js` → `content.js`)
   - User clicks "Insert to Gmail"
   - Popup sends message to content script
   - Content script finds Gmail compose window
   - Email is inserted with proper formatting

### Key Functions

#### `utils.js`

```javascript
// Format prompt for LLM API
formatPrompt(description, tone, length)

// Validate user input
validateDescription(description)

// Get demo response based on keywords
getDemoResponse(description, tone, length)

// Check if demo mode is enabled
isDemoMode()
```

#### `api.py`

```python
# Format prompt for OpenAI
format_prompt(description, tone, length)

# Get demo response from samples
get_demo_response(description, tone, length)

# Load sample prompts from JSON
load_sample_prompts()
```

### Sample Prompts Structure

The `data/sample_prompts.json` file is organized as:

```json
{
  "category": {
    "tone": {
      "length": "email content"
    }
  }
}
```

Example:
```json
{
  "cancellation": {
    "friendly": {
      "short": "Hi [Vendor]...",
      "medium": "Hi [Vendor]...",
      "long": "Hi [Vendor]..."
    },
    "professional": { ... }
  }
}
```

## Development Workflow

### Making Changes to the Extension

1. **Edit source files** in `src/` directory
2. **Reload extension**:
   - Go to `chrome://extensions/`
   - Click refresh icon on extension card
3. **Test changes** in Gmail
4. **Run tests** to verify functionality

### Adding New Features

1. **Update code** in appropriate files
2. **Add tests** for new functionality
3. **Update documentation** (README, walkthrough)
4. **Test thoroughly** in demo and API modes

### Adding New Sample Prompts

1. Open `data/sample_prompts.json`
2. Add new category or update existing:

```json
{
  "new_category": {
    "friendly": {
      "short": "...",
      "medium": "...",
      "long": "..."
    },
    "professional": { ... },
    "assertive": { ... },
    "concise": { ... }
  }
}
```

3. Update keyword matching in `utils.js` `getDemoResponse()`
4. Add tests in `test_end_to_end.py`

### Testing Your Changes

```bash
# Run unit tests
python -m pytest tests/test_prompt_generation.py -v

# Run E2E tests
python -m pytest tests/test_end_to_end.py -v

# Test in browser
# 1. Load extension in Chrome
# 2. Open Gmail
# 3. Test all features manually
```

## Troubleshooting

### Extension Issues

**Problem**: Extension icon not showing
- **Solution**: Check `chrome://extensions/` for errors, reload extension

**Problem**: Popup not opening
- **Solution**: Check manifest.json is valid, verify file paths

**Problem**: Demo mode not working
- **Solution**: Verify `data/sample_prompts.json` exists and is valid JSON

### Gmail Insertion Issues

**Problem**: "Could not find Gmail compose window"
- **Solution**: Make sure you have a compose window open
- **Solution**: Try refreshing Gmail page
- **Solution**: Check content script is injected (view page source)

**Problem**: Email not inserting
- **Solution**: Check browser console for errors (F12)
- **Solution**: Verify content script selectors match Gmail's DOM
- **Solution**: Try different compose window (new tab vs popup)

### Test Issues

**Problem**: Tests failing
- **Solution**: Install dependencies: `pip install -r requirements.txt`
- **Solution**: Ensure you're in project root directory
- **Solution**: Check Python version (3.10+ recommended)

**Problem**: Import errors in tests
- **Solution**: Verify directory structure matches expected layout
- **Solution**: Check `sys.path` modifications in test files

### API Mode Issues

**Problem**: API key not working
- **Solution**: Verify key is valid and has credits
- **Solution**: Check key is saved correctly in extension storage
- **Solution**: Look for API errors in background script console

**Problem**: Server not starting
- **Solution**: Check port 5000 is available
- **Solution**: Verify `.env` file exists in `src_server/`
- **Solution**: Install dependencies: `pip install -r requirements.txt`

## Generated Output Examples

### Example 1: Cancellation Email (Friendly, Medium)

**Input**: "Cancel order due to late delivery"

**Output**:
```
Hi [Vendor Name],

I hope this message finds you well. I wanted to reach out regarding 
our recent order. Unfortunately, due to the delivery delays we've 
experienced, we need to cancel this order.

I appreciate your understanding and hope we can work together again 
in the future under better circumstances.

Best regards
```

### Example 2: Meeting Request (Professional, Short)

**Input**: "Schedule a meeting to discuss project"

**Output**:
```
Dear Colleague,

I would like to schedule a meeting to discuss our upcoming project. 
Please advise your availability.

Best regards
```

### Example 3: Thank You (Friendly, Short)

**Input**: "Thank colleague for help"

**Output**:
```
Hi [Name],

Thank you so much for your help! I really appreciate it.

Best
```

## Next Steps

1. **Explore the demo notebook**: `jupyter notebook notebooks/demo.ipynb`
2. **Run all tests**: `python -m pytest tests/ -v`
3. **Try different prompts**: Experiment with various descriptions, tones, and lengths
4. **Configure API key**: Set up OpenAI API for custom generation
5. **Customize samples**: Add your own email templates to `sample_prompts.json`

## Additional Resources

- **Chrome Extension Docs**: https://developer.chrome.com/docs/extensions/
- **OpenAI API Docs**: https://platform.openai.com/docs/
- **Flask Documentation**: https://flask.palletsprojects.com/
- **Pytest Documentation**: https://docs.pytest.org/

---

**Happy email writing! 📧**
