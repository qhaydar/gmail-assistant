"""
Unit tests for prompt generation and utility functions
Tests the core logic without requiring API access
"""

import sys
import os

# Add parent directory to path for imports
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from src_server.api import format_prompt, get_demo_response, load_sample_prompts
import pytest

class TestPromptFormatting:
    """Test prompt formatting functions"""
    
    def test_format_prompt_professional_medium(self):
        """Test formatting a professional, medium-length prompt"""
        description = "Write a cancellation email to a vendor"
        tone = "professional"
        length = "medium"
        
        prompt = format_prompt(description, tone, length)
        
        assert "formal and business-like" in prompt
        assert "1-2 paragraphs" in prompt
        assert description in prompt
        assert "without a subject line" in prompt
    
    def test_format_prompt_friendly_short(self):
        """Test formatting a friendly, short prompt"""
        description = "Schedule a meeting"
        tone = "friendly"
        length = "short"
        
        prompt = format_prompt(description, tone, length)
        
        assert "warm and approachable" in prompt
        assert "2-3 sentences" in prompt
        assert description in prompt
    
    def test_format_prompt_assertive_long(self):
        """Test formatting an assertive, long prompt"""
        description = "Demand a refund"
        tone = "assertive"
        length = "long"
        
        prompt = format_prompt(description, tone, length)
        
        assert "confident and direct" in prompt
        assert "3-4 paragraphs" in prompt
        assert description in prompt
    
    def test_format_prompt_concise(self):
        """Test formatting a concise prompt"""
        description = "Follow up on proposal"
        tone = "concise"
        length = "short"
        
        prompt = format_prompt(description, tone, length)
        
        assert "brief and to the point" in prompt
        assert description in prompt

class TestDemoMode:
    """Test demo mode functionality"""
    
    def test_load_sample_prompts(self):
        """Test loading sample prompts from JSON"""
        samples = load_sample_prompts()
        
        assert isinstance(samples, dict)
        assert 'cancellation' in samples
        assert 'meeting' in samples
        assert 'default' in samples
    
    def test_demo_response_cancellation(self):
        """Test demo response for cancellation email"""
        description = "Cancel order due to late delivery"
        tone = "professional"
        length = "medium"
        
        response = get_demo_response(description, tone, length)
        
        assert isinstance(response, str)
        assert len(response) > 0
        # Should contain professional language
        assert any(word in response.lower() for word in ['dear', 'sincerely', 'regards'])
    
    def test_demo_response_meeting(self):
        """Test demo response for meeting request"""
        description = "Schedule a meeting to discuss project"
        tone = "friendly"
        length = "short"
        
        response = get_demo_response(description, tone, length)
        
        assert isinstance(response, str)
        assert len(response) > 0
        # Should contain friendly language
        assert any(word in response.lower() for word in ['hi', 'best', 'thanks'])
    
    def test_demo_response_default_fallback(self):
        """Test demo response falls back to default for unknown categories"""
        description = "Some random email request"
        tone = "professional"
        length = "medium"
        
        response = get_demo_response(description, tone, length)
        
        assert isinstance(response, str)
        assert len(response) > 0
    
    def test_demo_response_all_tones(self):
        """Test demo response works for all tone options"""
        description = "Test email"
        tones = ['friendly', 'professional', 'assertive', 'concise']
        
        for tone in tones:
            response = get_demo_response(description, tone, 'medium')
            assert isinstance(response, str)
            assert len(response) > 0
    
    def test_demo_response_all_lengths(self):
        """Test demo response works for all length options"""
        description = "Test email"
        lengths = ['short', 'medium', 'long']
        
        for length in lengths:
            response = get_demo_response(description, 'professional', length)
            assert isinstance(response, str)
            assert len(response) > 0

class TestSamplePromptsStructure:
    """Test the structure and completeness of sample prompts"""
    
    def test_all_categories_have_all_tones(self):
        """Ensure all categories have all tone options"""
        samples = load_sample_prompts()
        required_tones = ['friendly', 'professional', 'assertive', 'concise']
        
        for category, tones in samples.items():
            for tone in required_tones:
                assert tone in tones, f"Category '{category}' missing tone '{tone}'"
    
    def test_all_tones_have_all_lengths(self):
        """Ensure all tones have all length options"""
        samples = load_sample_prompts()
        required_lengths = ['short', 'medium', 'long']
        
        for category, tones in samples.items():
            for tone, lengths in tones.items():
                for length in required_lengths:
                    assert length in lengths, f"Category '{category}', tone '{tone}' missing length '{length}'"
    
    def test_all_responses_are_non_empty(self):
        """Ensure all sample responses have content"""
        samples = load_sample_prompts()
        
        for category, tones in samples.items():
            for tone, lengths in tones.items():
                for length, response in lengths.items():
                    assert isinstance(response, str), f"Invalid response type in {category}/{tone}/{length}"
                    assert len(response) > 0, f"Empty response in {category}/{tone}/{length}"

if __name__ == '__main__':
    # Run tests with verbose output
    pytest.main([__file__, '-v'])
