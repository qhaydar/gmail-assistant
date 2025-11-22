"""
API endpoints for AI Gmail Writer
Handles email generation requests with OpenAI integration
"""

from flask import Blueprint, request, jsonify
import os
from openai import OpenAI
import json

api_bp = Blueprint('api', __name__)

# Initialize OpenAI client
client = None
if os.getenv('OPENAI_API_KEY'):
    client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

# Load sample prompts for demo mode
SAMPLE_PROMPTS_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'sample_prompts.json')

def load_sample_prompts():
    """Load sample prompts from JSON file"""
    try:
        with open(SAMPLE_PROMPTS_PATH, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return {}

def get_demo_response(description, tone, length):
    """Generate demo response based on keywords"""
    samples = load_sample_prompts()
    
    # Simple keyword matching
    desc_lower = description.lower()
    category = 'default'
    
    if 'cancel' in desc_lower or 'cancellation' in desc_lower:
        category = 'cancellation'
    elif 'meeting' in desc_lower or 'schedule' in desc_lower:
        category = 'meeting'
    elif 'thank' in desc_lower:
        category = 'thank_you'
    elif 'follow' in desc_lower and 'up' in desc_lower:
        category = 'follow_up'
    
    # Get response from samples
    if category in samples and tone in samples[category]:
        return samples[category][tone].get(length, samples[category][tone].get('medium', ''))
    
    # Fallback to default
    return samples.get('default', {}).get(tone, {}).get(length, 'Email content not available in demo mode.')

def format_prompt(description, tone, length):
    """Format prompt for OpenAI API"""
    length_guide = {
        'short': '2-3 sentences',
        'medium': '1-2 paragraphs',
        'long': '3-4 paragraphs'
    }
    
    tone_guide = {
        'friendly': 'warm and approachable',
        'professional': 'formal and business-like',
        'assertive': 'confident and direct',
        'concise': 'brief and to the point'
    }
    
    return f"""Write a {tone_guide.get(tone, 'professional')} email that is {length_guide.get(length, '1-2 paragraphs')} long.

Task: {description}

Please write only the email body without a subject line. Use appropriate greetings and sign-offs."""

@api_bp.route('/generate', methods=['POST'])
def generate_email():
    """Generate email from description"""
    try:
        data = request.get_json()
        
        # Validate input
        if not data or 'description' not in data:
            return jsonify({'error': 'Missing description'}), 400
        
        description = data['description']
        tone = data.get('tone', 'professional')
        length = data.get('length', 'medium')
        
        # Check if demo mode
        if not client:
            # Use demo mode
            email = get_demo_response(description, tone, length)
            return jsonify({
                'email': email,
                'demo_mode': True
            })
        
        # Generate using OpenAI
        prompt = format_prompt(description, tone, length)
        
        response = client.chat.completions.create(
            model='gpt-3.5-turbo',
            messages=[
                {
                    'role': 'system',
                    'content': 'You are a helpful assistant that writes professional emails. Write clear, well-structured emails based on the user\'s requirements.'
                },
                {
                    'role': 'user',
                    'content': prompt
                }
            ],
            temperature=0.7,
            max_tokens=500
        )
        
        email = response.choices[0].message.content.strip()
        
        return jsonify({
            'email': email,
            'demo_mode': False
        })
        
    except Exception as e:
        print(f"Error generating email: {str(e)}")
        return jsonify({'error': str(e)}), 500

@api_bp.route('/demo-prompts', methods=['GET'])
def get_demo_prompts():
    """Get available demo prompts"""
    try:
        samples = load_sample_prompts()
        # Return list of available categories
        categories = list(samples.keys())
        return jsonify({
            'categories': categories,
            'prompts': samples
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500
