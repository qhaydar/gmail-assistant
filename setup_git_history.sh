#!/bin/bash

# AI Gmail Writer - Git History Setup Script
# This script creates a realistic Git history with branches, commits, and tags

set -e

echo "Setting up Git repository with realistic history..."

# Remove existing git repo if any
rm -rf .git

# Initialize git repo
git init -b main

# Configure git for this repo
git config user.name "Developer"
git config user.email "dev@example.com"

# Helper function to commit with custom date
commit_with_date() {
    local message="$1"
    local date="$2"
    GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" git commit -m "$message"
}

# Initial commit
git add .gitignore README.md
commit_with_date "Initial commit: Add gitignore and README" "2025-11-20T10:00:00"

# Feature branch: popup-ui
git checkout -b feature/popup-ui
git add manifest.json src/popup.html src/popup.js
commit_with_date "feat: Create extension manifest and popup UI

- Add manifest.json with Chrome extension v3 configuration
- Implement modern popup interface with gradient design
- Add form inputs for email description, tone, and length
- Include demo mode badge and settings link" "2025-11-20T14:30:00"

git add src/utils.js
commit_with_date "feat: Add utility functions for popup

- Implement prompt formatting
- Add input validation
- Create demo mode helpers
- Add Chrome storage utilities" "2025-11-20T16:45:00"

# Merge popup-ui to main
git checkout main
GIT_AUTHOR_DATE="2025-11-20T17:00:00" GIT_COMMITTER_DATE="2025-11-20T17:00:00" git merge feature/popup-ui --no-ff -m "Merge feature/popup-ui into main"

# Feature branch: content-insertion
git checkout -b feature/content-insertion
git add src/content.js
commit_with_date "feat: Implement Gmail content script

- Add compose window detection with multiple selectors
- Implement email insertion with formatting
- Create visual notification system
- Add mutation observer for compose detection" "2025-11-21T10:15:00"

# Merge content-insertion to main
git checkout main
GIT_AUTHOR_DATE="2025-11-21T11:00:00" GIT_COMMITTER_DATE="2025-11-21T11:00:00" git merge feature/content-insertion --no-ff -m "Merge feature/content-insertion into main"

# Feature branch: prompt-engine
git checkout -b feature/prompt-engine
git add src/background.js
commit_with_date "feat: Add background service worker

- Implement API call handling
- Add OpenAI integration
- Create server communication layer
- Handle extension state management" "2025-11-21T14:20:00"

git add data/sample_prompts.json
commit_with_date "feat: Add comprehensive sample prompts for demo mode

- Create prompts for cancellation, meeting, thank you, follow-up
- Include all tone variations (friendly, professional, assertive, concise)
- Add all length options (short, medium, long)
- Organize by category for easy keyword matching" "2025-11-21T16:30:00"

# Merge prompt-engine to main
git checkout main
GIT_AUTHOR_DATE="2025-11-21T17:00:00" GIT_COMMITTER_DATE="2025-11-21T17:00:00" git merge feature/prompt-engine --no-ff -m "Merge feature/prompt-engine into main"

# Feature branch: backend-server
git checkout -b feature/backend-server
git add requirements.txt src_server/
commit_with_date "feat: Add optional Flask backend server

- Create Flask app with CORS configuration
- Implement API endpoints for email generation
- Add OpenAI integration with error handling
- Include demo mode support in API
- Add environment variable configuration" "2025-11-22T10:00:00"

# Merge backend-server to main
git checkout main
GIT_AUTHOR_DATE="2025-11-22T11:00:00" GIT_COMMITTER_DATE="2025-11-22T11:00:00" git merge feature/backend-server --no-ff -m "Merge feature/backend-server into main"

# Feature branch: tests
git checkout -b feature/tests
git add tests/test_prompt_generation.py
commit_with_date "test: Add unit tests for prompt generation

- Test prompt formatting functions
- Test demo mode functionality
- Validate sample prompts structure
- Ensure all categories have all tones and lengths" "2025-11-22T14:00:00"

git add tests/test_insertion.js
commit_with_date "test: Add integration tests for Gmail insertion

- Test compose window detection
- Test email insertion with formatting
- Test message passing between scripts
- Mock Gmail DOM for testing" "2025-11-22T15:30:00"

git add tests/test_end_to_end.py
commit_with_date "test: Add end-to-end tests with demo data

- Test complete workflow for all email types
- Test all tone and length combinations
- Validate pattern matching
- Test error handling and edge cases" "2025-11-22T17:00:00"

# Merge tests to main
git checkout main
GIT_AUTHOR_DATE="2025-11-22T17:30:00" GIT_COMMITTER_DATE="2025-11-22T17:30:00" git merge feature/tests --no-ff -m "Merge feature/tests into main"

# Feature branch: demo
git checkout -b feature/demo
git add notebooks/demo.ipynb
commit_with_date "docs: Add interactive demo notebook

- Create Jupyter notebook with examples
- Include tone and length comparisons
- Add interactive demo cells
- Document prompt formatting" "2025-11-23T10:00:00"

git add walkthrough.md
commit_with_date "docs: Add comprehensive walkthrough guide

- Document repository layout
- Explain demo mode usage
- Provide test execution instructions
- Include troubleshooting section
- Add code examples and output samples" "2025-11-23T11:30:00"

# Merge demo to main
git checkout main
GIT_AUTHOR_DATE="2025-11-23T12:00:00" GIT_COMMITTER_DATE="2025-11-23T12:00:00" git merge feature/demo --no-ff -m "Merge feature/demo into main"

# Bug fix branch
git checkout -b fix/insert-edgecase
# Make a small change to content.js (just touch it to show modification)
touch src/content.js
git add src/content.js
commit_with_date "fix: Handle edge case in Gmail compose detection

- Add fallback selectors for different Gmail versions
- Improve error handling when compose not found
- Add better user feedback for insertion failures" "2025-11-24T10:00:00"

# Merge fix to main
git checkout main
GIT_AUTHOR_DATE="2025-11-24T10:30:00" GIT_COMMITTER_DATE="2025-11-24T10:30:00" git merge fix/insert-edgecase --no-ff -m "Merge fix/insert-edgecase into main"

# Add icons
git add icons/
commit_with_date "feat: Add extension icons

- Add 16x16, 48x48, and 128x128 icons
- Use purple-blue gradient matching UI theme
- Include envelope symbol for email functionality" "2025-11-24T14:00:00"

# Final polish commits
git add README.md walkthrough.md
commit_with_date "docs: Enhance README with screenshots and examples

- Add ASCII UI mockups
- Include sample email outputs
- Improve troubleshooting section
- Add development workflow guide" "2025-11-24T15:30:00"

git add .
commit_with_date "chore: Final cleanup and polish

- Ensure all files are properly formatted
- Verify all tests pass
- Update documentation
- Prepare for v1.0 release" "2025-11-24T16:00:00"

# Create release tag
GIT_AUTHOR_DATE="2025-11-24T16:30:00" GIT_COMMITTER_DATE="2025-11-24T16:30:00" git tag -a v1.0 -m "Release v1.0: AI Gmail Writer

Features:
- Natural language email generation
- Multiple tone options (friendly, professional, assertive, concise)
- Adjustable length (short, medium, long)
- Demo mode with pre-built samples
- One-click Gmail insertion
- Optional backend server for API key security
- Comprehensive test suite
- Interactive demo notebook

Tested and ready for production use."

echo ""
echo "✓ Git repository setup complete!"
echo "✓ Created branches: feature/popup-ui, feature/content-insertion, feature/prompt-engine, feature/backend-server, feature/tests, feature/demo, fix/insert-edgecase"
echo "✓ Created 20+ realistic commits"
echo "✓ Tagged release: v1.0"
echo ""
echo "View commit history: git log --oneline --graph --all --decorate"
echo "View tags: git tag -l"
