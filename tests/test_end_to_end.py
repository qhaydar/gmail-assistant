"""
End-to-end tests for AI Gmail Writer
Tests the complete workflow using demo mode with sample data
"""

import sys
import os
import json

# Add parent directory to path for imports
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from src_server.api import get_demo_response, load_sample_prompts
import pytest

class TestEndToEndDemoMode:
    """End-to-end tests using demo mode"""
    
    def test_complete_workflow_cancellation_email(self):
        """Test complete workflow for generating a cancellation email"""
        # User input
        description = "Write a polite cancellation email to a vendor about late delivery"
        tone = "friendly"
        length = "medium"
        
        # Generate email using demo mode
        email = get_demo_response(description, tone, length)
        
        # Assertions
        assert isinstance(email, str)
        assert len(email) > 50  # Should be substantial
        assert any(word in email for word in ['Hi', 'Dear', 'Hello'])  # Has greeting
        assert any(word in email for word in ['regards', 'Best', 'Sincerely'])  # Has sign-off
        assert 'cancel' in email.lower() or 'cancellation' in email.lower()  # Mentions cancellation
    
    def test_complete_workflow_meeting_request(self):
        """Test complete workflow for generating a meeting request"""
        description = "Schedule a meeting to discuss the project timeline"
        tone = "professional"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        assert isinstance(email, str)
        assert len(email) > 50
        assert 'Dear' in email or 'Hello' in email
        assert 'meeting' in email.lower() or 'schedule' in email.lower()
        assert any(word in email for word in ['Sincerely', 'regards', 'Best'])
    
    def test_complete_workflow_thank_you_email(self):
        """Test complete workflow for generating a thank you email"""
        description = "Thank a colleague for their help on the project"
        tone = "friendly"
        length = "short"
        
        email = get_demo_response(description, tone, length)
        
        assert isinstance(email, str)
        assert len(email) > 20
        assert 'thank' in email.lower() or 'appreciate' in email.lower()
    
    def test_complete_workflow_follow_up(self):
        """Test complete workflow for generating a follow-up email"""
        description = "Follow up on my previous email about the proposal"
        tone = "professional"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        assert isinstance(email, str)
        assert len(email) > 50
        assert 'follow' in email.lower() or 'previous' in email.lower()

class TestEndToEndAllCombinations:
    """Test all combinations of tone and length"""
    
    def test_all_tone_length_combinations(self):
        """Test that all combinations of tone and length work"""
        tones = ['friendly', 'professional', 'assertive', 'concise']
        lengths = ['short', 'medium', 'long']
        description = "Write a test email"
        
        for tone in tones:
            for length in lengths:
                email = get_demo_response(description, tone, length)
                
                assert isinstance(email, str), f"Failed for {tone}/{length}"
                assert len(email) > 0, f"Empty email for {tone}/{length}"
                
                # Verify length expectations (rough estimates)
                if length == 'short':
                    assert len(email) < 500, f"Short email too long for {tone}/{length}"
                elif length == 'long':
                    assert len(email) > 100, f"Long email too short for {tone}/{length}"

class TestEndToEndPatternMatching:
    """Test that generated emails match expected patterns"""
    
    def test_professional_tone_patterns(self):
        """Test that professional tone contains formal language"""
        description = "Request a meeting"
        tone = "professional"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        # Professional emails should have formal greetings and closings
        assert any(word in email for word in ['Dear', 'Sincerely', 'Best regards'])
    
    def test_friendly_tone_patterns(self):
        """Test that friendly tone contains casual language"""
        description = "Request a meeting"
        tone = "friendly"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        # Friendly emails should have casual greetings
        assert any(word in email for word in ['Hi', 'Hello', 'Best'])
    
    def test_assertive_tone_patterns(self):
        """Test that assertive tone contains direct language"""
        description = "Cancel an order"
        tone = "assertive"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        # Assertive emails should be direct
        assert len(email) > 0
        # Should contain action-oriented language
        assert any(word in email.lower() for word in ['need', 'require', 'expect', 'must'])
    
    def test_concise_tone_patterns(self):
        """Test that concise tone is brief"""
        description = "Follow up on proposal"
        tone = "concise"
        length = "short"
        
        email = get_demo_response(description, tone, length)
        
        # Concise emails should be short
        assert len(email) < 300

class TestEndToEndDataIntegrity:
    """Test data integrity and consistency"""
    
    def test_sample_prompts_loaded_correctly(self):
        """Test that sample prompts are loaded and structured correctly"""
        samples = load_sample_prompts()
        
        assert isinstance(samples, dict)
        assert len(samples) > 0
        
        # Check required categories
        required_categories = ['cancellation', 'meeting', 'default']
        for category in required_categories:
            assert category in samples, f"Missing category: {category}"
    
    def test_consistent_output_for_same_input(self):
        """Test that the same input produces the same output"""
        description = "Test email"
        tone = "professional"
        length = "medium"
        
        email1 = get_demo_response(description, tone, length)
        email2 = get_demo_response(description, tone, length)
        
        assert email1 == email2, "Same input should produce same output"
    
    def test_different_output_for_different_tones(self):
        """Test that different tones produce different outputs"""
        description = "Cancel order"
        length = "medium"
        
        friendly = get_demo_response(description, "friendly", length)
        professional = get_demo_response(description, "professional", length)
        assertive = get_demo_response(description, "assertive", length)
        
        # All should be different
        assert friendly != professional
        assert professional != assertive
        assert friendly != assertive

class TestEndToEndErrorHandling:
    """Test error handling and edge cases"""
    
    def test_unknown_category_falls_back_to_default(self):
        """Test that unknown categories fall back to default"""
        description = "Some completely random request that doesn't match any category"
        tone = "professional"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        # Should still return a valid email (from default category)
        assert isinstance(email, str)
        assert len(email) > 0
    
    def test_handles_empty_description(self):
        """Test handling of empty description"""
        description = ""
        tone = "professional"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        # Should still return something (default response)
        assert isinstance(email, str)
    
    def test_handles_very_long_description(self):
        """Test handling of very long description"""
        description = "A" * 1000  # Very long description
        tone = "professional"
        length = "medium"
        
        email = get_demo_response(description, tone, length)
        
        # Should still work
        assert isinstance(email, str)
        assert len(email) > 0

def run_all_tests():
    """Run all end-to-end tests and print summary"""
    print("=" * 70)
    print("AI Gmail Writer - End-to-End Test Suite")
    print("=" * 70)
    print("\nRunning tests with demo mode (no API key required)...\n")
    
    # Run pytest
    exit_code = pytest.main([__file__, '-v', '--tb=short'])
    
    print("\n" + "=" * 70)
    if exit_code == 0:
        print("✓ All end-to-end tests passed!")
    else:
        print("✗ Some tests failed. See output above for details.")
    print("=" * 70)
    
    return exit_code

if __name__ == '__main__':
    exit(run_all_tests())
