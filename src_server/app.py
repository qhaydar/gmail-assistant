"""
Flask application for AI Gmail Writer backend server
Provides API endpoints for email generation with API key security
"""

from flask import Flask
from flask_cors import CORS
from api import api_bp
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Create Flask app
app = Flask(__name__)

# Enable CORS for Chrome extension
CORS(app, resources={
    r"/api/*": {
        "origins": ["chrome-extension://*"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# Register API blueprint
app.register_blueprint(api_bp, url_prefix='/api')

# Health check endpoint
@app.route('/health')
def health():
    return {'status': 'healthy', 'service': 'AI Gmail Writer API'}, 200

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('DEBUG', 'False').lower() == 'true'
    
    print(f"Starting AI Gmail Writer server on port {port}")
    print(f"Demo mode: {'enabled' if not os.getenv('OPENAI_API_KEY') else 'disabled'}")
    
    app.run(host='0.0.0.0', port=port, debug=debug)
