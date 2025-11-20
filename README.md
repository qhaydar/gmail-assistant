# ✉️ AI Gmail Writer

A Chrome extension that helps you draft Gmail messages from natural language descriptions using AI.

## Overview

AI Gmail Writer is a powerful Chrome extension that streamlines email composition by generating professional email drafts from simple descriptions. Just describe what you want to say, choose your tone and length, and let AI do the writing!

## Features

- 🎯 **Natural Language Input**: Describe your email in plain English
- 🎨 **Multiple Tones**: Choose from friendly, professional, assertive, or concise
- 📏 **Adjustable Length**: Generate short, medium, or long emails
- 🔒 **Demo Mode**: Test without an API key using pre-built samples
- ⚡ **One-Click Insertion**: Insert generated emails directly into Gmail compose windows
- 🎨 **Modern UI**: Beautiful gradient interface with smooth animations

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/qhaydar/gmail-assistant.git
cd gmail-assistant
```

### 2. Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the `gmail-assistant` directory
5. The extension icon should appear in your toolbar

### 3. Optional: Set Up Backend Server

If you want to use the optional backend server (for API key security):

```bash
# Install Python dependencies
pip install -r requirements.txt

# Create .env file
echo "OPENAI_API_KEY=your_api_key_here" > src_server/.env
echo "PORT=5000" >> src_server/.env

# Run the server
python src_server/app.py
```

## Usage

### Demo Mode (No API Key Required)

1. Click the extension icon in your Chrome toolbar
2. You'll see a "DEMO MODE" badge
3. Enter an email description (e.g., "Write a polite cancellation email to a vendor about late delivery")
4. Select tone and length
5. Click **Generate Email**
6. Click **Insert to Gmail** to add it to your compose window

### Production Mode (With API Key)

1. Click the extension icon
2. Click **⚙️ Configure API Key**
3. Enter your OpenAI API key
4. Use the extension as described above

The extension will now generate custom emails using GPT-3.5-turbo instead of pre-built samples.

## Environment Variables

Create a `.env` file in the `src_server` directory:

```env
# Required for production mode
OPENAI_API_KEY=sk-your-openai-api-key-here

# Optional server configuration
PORT=5000
DEBUG=False
```

## Demo Mode Examples

Try these sample descriptions in demo mode:

- "Write a polite cancellation email to a vendor about late delivery"
- "Schedule a meeting to discuss the project timeline"
- "Thank a colleague for their help on the project"
- "Follow up on my previous email about the proposal"

## Running Tests

### Python Tests (Unit + End-to-End)

```bash
# Install test dependencies
pip install pytest

# Run all tests
python -m pytest tests/ -v

# Run specific test file
python -m pytest tests/test_prompt_generation.py -v
python -m pytest tests/test_end_to_end.py -v
```

### JavaScript Tests (Integration)

```bash
# Install Jest (if not already installed)
npm install --save-dev jest

# Run integration tests
npx jest tests/test_insertion.js
```

### Expected Test Output

All tests use demo mode with sample data, so **no API key is required**:

```
tests/test_prompt_generation.py ............ PASSED
tests/test_end_to_end.py ................... PASSED

✓ All tests passed!
```

## Demo Notebook

Explore the email generation functionality interactively:

```bash
# Install Jupyter
pip install jupyter

# Run the demo notebook
jupyter notebook notebooks/demo.ipynb
```

The notebook includes:
- Sample email generation examples
- Tone and length comparisons
- Interactive demos
- Prompt formatting examples

## Project Structure

```
ai-gmail-writer/
├── README.md                    # This file
├── manifest.json                # Chrome extension manifest
├── requirements.txt             # Python dependencies
├── .gitignore                   # Git ignore rules
├── src/                         # Extension source files
│   ├── popup.html              # Extension popup UI
│   ├── popup.js                # Popup logic
│   ├── content.js              # Gmail integration script
│   ├── background.js           # Service worker
│   └── utils.js                # Utility functions
├── src_server/                  # Optional backend server
│   ├── app.py                  # Flask application
│   └── api.py                  # API endpoints
├── data/
│   └── sample_prompts.json     # Demo mode samples
├── tests/
│   ├── test_prompt_generation.py  # Unit tests
│   ├── test_insertion.js          # Integration tests
│   └── test_end_to_end.py         # E2E tests
├── notebooks/
│   └── demo.ipynb              # Demo notebook
└── walkthrough.md              # Detailed walkthrough
```

## Screenshots

### Extension Popup
```
┌─────────────────────────────────────┐
│  ✉️ AI Gmail Writer                │
│  Draft emails from natural language │
├─────────────────────────────────────┤
│                                     │
│  What email do you want to write?  │
│  ┌─────────────────────────────┐   │
│  │ Write a polite cancellation │   │
│  │ email to a vendor about     │   │
│  │ late delivery               │   │
│  └─────────────────────────────┘   │
│                                     │
│  Tone: [Professional ▼]            │
│  Length: [Medium ▼]                │
│                                     │
│  [Generate Email] [Insert to Gmail]│
│                                     │
│  ⚙️ Configure API Key               │
└─────────────────────────────────────┘
```

### Generated Email Example
```
Dear [Vendor Name],

I am writing to formally request the cancellation of our 
order placed on [Date]. Due to the significant delays in 
delivery, this order no longer meets our business requirements.

We would appreciate confirmation of this cancellation and 
information regarding any refund processing.

Sincerely
```

## Troubleshooting

### Extension Not Working
- Make sure you're on `mail.google.com`
- Ensure you have a compose window open
- Check the Chrome console for errors (F12)

### Insertion Not Working
- Verify you have a Gmail compose window open
- Try refreshing the Gmail page
- Check that the extension has permissions for Gmail

### Demo Mode Not Working
- Ensure `data/sample_prompts.json` exists
- Check browser console for errors
- Try reloading the extension

### API Key Issues
- Verify your OpenAI API key is valid
- Check you have sufficient API credits
- Ensure the key is properly saved in settings

## Development

### Making Changes

1. Edit source files in `src/` directory
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Adding New Sample Prompts

Edit `data/sample_prompts.json` and add new categories or variations:

```json
{
  "your_category": {
    "friendly": {
      "short": "Your short friendly email...",
      "medium": "Your medium friendly email...",
      "long": "Your long friendly email..."
    },
    "professional": { ... },
    "assertive": { ... },
    "concise": { ... }
  }
}
```

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - feel free to use this project for any purpose.

## Acknowledgments

- Built with Chrome Extension Manifest V3
- Uses OpenAI GPT-3.5-turbo for email generation
- Flask backend for API key security
- Demo mode powered by curated sample prompts

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check the walkthrough.md for detailed documentation
- Review the demo notebook for usage examples

---

**Made with ❤️ for better email writing**
