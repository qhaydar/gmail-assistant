# Claude Prompt: AI Gmail Email Writer

You are generating a complete GitHub repository.

Project name: ai-gmail-writer
Goal: Build a Chrome extension that helps users draft full Gmail messages from a short natural language description and insert the draft directly into the Gmail compose window.

Must include end to end tests with dummy data, a walkthrough file, and clear install instructions in the README.

Repository requirements
1. Repo layout
ai-gmail-writer/
├─ README.md
├─ requirements.txt
├─ manifest.json
├─ src/
│ ├─ background.js
│ ├─ content.js
│ ├─ popup.html
│ ├─ popup.js
│ └─ utils.js
├─ src_server/ # optional small backend if needed
│ ├─ app.py
│ └─ api.py
├─ data/
│ └─ sample_prompts.json
├─ tests/
│ ├─ test_insertion.js
│ ├─ test_prompt_generation.py
│ └─ test_end_to_end.py
├─ notebooks/demo.ipynb
├─ walkthrough.md
└─ .gitignore


2. README must include
- One sentence summary
- Installation and Chrome load unpacked extension steps
- How to set up environment variables including LLM API key
- How to run demo mode with sample prompts
- How to run tests with dummy/sample data
- Example screenshot ASCII or small images and expected outputs

3. Features and behavior
- Popup UI where user types a short description like
  "Write a polite cancellation email to a vendor about late delivery"
- Tone options: friendly, professional, assertive, concise
- Optional length setting: short, medium, long
- Content script finds the Gmail compose window and inserts the generated draft into the body
- Safe default: require user click to insert rather than automatic insertion
- Local sample prompts file so tool runs offline in demo mode
- Clear separation of UI code, content script, and API wrapper

4. LLM integration
- Use an environment variable for API key
- Provide a minimal server wrapper option if necessary to avoid exposing keys in client
- Provide example prompts and few shot examples in the generator code for consistent outputs

5. Tests and demo
- Include unit tests for prompt generation and utility functions
- Include integration tests that simulate compose window insertion using HTML fixture or headless browser dummy
- Provide end to end test that runs demo mode with sample_prompts.json and asserts the generated text matches a pattern
- Provide instructions for running tests locally

6. Walkthrough
- Add walkthrough.md that explains repo layout, how to run the demo, how to run tests, and where to look for generated outputs

7. Branching, commits, and tags
- Create main branch
- Feature branches: feature/popup-ui, feature/prompt-engine, feature/content-insertion, feature/tests, feature/demo
- Bug fix branches: fix/insert-edgecase
- Merge each feature branch into main using merge commits
- Include 15 to 30 realistic commits with human style messages and realistic timestamps
- Add a release tag v1.0 on the final merge

8. Code quality
- Clear docstrings and inline comments
- Minimal dependencies for client side
- requirements.txt for server side if used with pinned versions
- Linting or simple precommit check script optional

9. Output
- Generate the full repository content and a simulated git history including branches, merge commits, and tags
- Provide the actual files and content for all items above
- Ensure the README, walkthrough.md, and tests demonstrate how to run an end to end demo with dummy data without requiring a paid API key

End of prompt.