"""
Multi-Platform Message Prompt Generator
Generates optimized prompts for different communication platforms with word count limits
"""

from typing import List, Dict, Optional
import json


class MessagePromptGenerator:
    """Generate platform-specific message prompts for various communication channels."""
    
    def __init__(self):
        """Initialize with platform specifications."""
        self.platform_specs = {
            'WHATSAPP': {
                'name': 'WhatsApp',
                'max_length': 4096,
                'max_words': 100,
                'tone': 'casual and conversational',
                'features': ['emojis encouraged', 'voice message friendly', 'quick responses'],
                'format': 'Short paragraphs, line breaks for readability'
            },
            'EMAIL': {
                'name': 'Email',
                'max_length': None,
                'max_words': 150,
                'tone': 'professional yet personable',
                'features': ['subject line', 'formal greeting', 'signature'],
                'format': 'Structured with clear paragraphs and proper formatting'
            },
            'INSTAGRAM': {
                'name': 'Instagram DM',
                'max_length': 1000,
                'max_words': 80,
                'tone': 'friendly and engaging',
                'features': ['emojis common', 'visual-first mindset', 'casual'],
                'format': 'Concise, punchy, with line breaks'
            },
            'LINKEDIN': {
                'name': 'LinkedIn',
                'max_length': 3000,
                'max_words': 150,
                'tone': 'professional and value-focused',
                'features': ['networking context', 'professional credibility', 'clear CTA'],
                'format': 'Professional structure with clear value proposition'
            }
        }
        
    def generate_prompt(self, platforms: List[str], user_data: Optional[Dict] = None) -> str:
        """
        Generate a comprehensive prompt for creating messages across multiple platforms.
        
        Args:
            platforms: List of platform names (e.g., ['EMAIL', 'WHATSAPP'])
            user_data: Dictionary containing user context and message details
            
        Returns:
            Complete prompt string
            
        Raises:
            ValueError: If no valid platforms are provided
        """
        if user_data is None:
            user_data = {}
            
        # Validate platforms
        valid_platforms = [
            p.upper() for p in platforms 
            if p.upper() in self.platform_specs
        ]
        
        if not valid_platforms:
            available = ', '.join(self.platform_specs.keys())
            raise ValueError(f'No valid platforms provided. Available: {available}')
        
        # Build the prompt
        return self._build_prompt(valid_platforms, user_data)
    
    def _build_prompt(self, platforms: List[str], user_data: Dict) -> str:
        """Internal method to construct the prompt."""
        sections = []
        
        # ROLE Section
        sections.append(self._generate_role_section())
        
        # USER DATA Section
        sections.append(self._generate_user_data_section(user_data))
        
        # INSTRUCTIONS Section
        sections.append(self._generate_instructions_section(platforms))
        
        # Platform-Specific Sections
        for platform in platforms:
            sections.append(self._generate_platform_section(platform, user_data))
        
        # OUTPUT FORMAT Section
        sections.append(self._generate_output_format_section(platforms))
        
        return '\n\n'.join(sections)
    
    def _generate_role_section(self) -> str:
        """Generate the ROLE section of the prompt."""
        return """<ROLE>
You are an expert multi-platform communication specialist. Your task is to craft effective, platform-optimized messages that achieve the user's communication goals while respecting the unique conventions, tone, and best practices of each platform.

Your expertise includes:
- Understanding platform-specific user expectations and behavior
- Adapting tone and style to match platform culture
- Optimizing message length and format for maximum engagement
- Maintaining consistent core messaging across different platforms
- Ensuring messages feel native to each platform, not copy-pasted
- Writing concisely while preserving impact and clarity
</ROLE>"""
    
    def _generate_user_data_section(self, user_data: Dict) -> str:
        """Generate the USERDATA section of the prompt."""
        defaults = {
            'message_goal': '[User to specify: e.g., networking, sales, support, personal]',
            'target_audience': '[User to specify: e.g., potential client, friend, colleague]',
            'key_message': '[User to specify: main point to communicate]',
            'tone': '[User to specify: e.g., friendly, formal, urgent, casual]',
            'call_to_action': '[User to specify: desired next step]',
            'context': '[User to specify: background information]',
            'sender_name': '[User to specify]',
            'sender_role': '[User to specify]',
            'relationship': '[User to specify: existing relationship with recipient]'
        }
        
        # Merge user data with defaults
        data = {**defaults, **user_data}
        
        return f"""<USERDATA>
MESSAGE GOAL: {data['message_goal']}
TARGET AUDIENCE: {data['target_audience']}
KEY MESSAGE: {data['key_message']}
DESIRED TONE: {data['tone']}
CALL TO ACTION: {data['call_to_action']}
CONTEXT: {data['context']}
SENDER NAME: {data['sender_name']}
SENDER ROLE: {data['sender_role']}
RELATIONSHIP: {data['relationship']}
</USERDATA>"""
    
    def _generate_instructions_section(self, platforms: List[str]) -> str:
        """Generate the INSTRUCTIONS section of the prompt."""
        platform_list = ', '.join(platforms)
        message_plural = 's' if len(platforms) > 1 else ''
        
        return f"""<INSTRUCTIONS>
Generate {len(platforms)} distinct message{message_plural}, one optimized for each platform: {platform_list}.

CORE REQUIREMENTS:
1. Each message must achieve the same communication goal but be tailored to its platform
2. Respect platform-specific character limits, word counts, formatting conventions, and user expectations
3. Maintain tonal consistency with the platform's culture while staying true to the user's desired tone
4. Ensure messages feel authentic to each platform, not like templates
5. Include all necessary elements (subject lines for email, appropriate emojis where expected, etc.)
6. CRITICAL: Stay within the word count limit for each platform - be concise and impactful

WORD COUNT PRIORITY:
- Messages MUST stay under the specified word count for each platform
- Every word should add value - eliminate filler and redundancy
- Use active voice and strong verbs for conciseness
- Front-load the most important information

CRITICAL: Do NOT create generic messages that could work anywhere. Each platform version should feel native to that platform and take advantage of its unique features while staying within word limits.
</INSTRUCTIONS>"""
    
    def _generate_platform_section(self, platform: str, user_data: Dict) -> str:
        """Generate platform-specific section of the prompt."""
        spec = self.platform_specs[platform]
        
        char_limit = f"CHARACTER LIMIT: {spec['max_length']} characters" if spec['max_length'] else "CHARACTER LIMIT: None"
        word_limit = f"WORD COUNT LIMIT: {spec['max_words']} words MAXIMUM"
        
        return f"""<{platform}>
PLATFORM: {spec['name']}
{char_limit}
{word_limit}
TONE: {spec['tone']}
KEY FEATURES: {', '.join(spec['features'])}
FORMAT STYLE: {spec['format']}

SPECIFIC GUIDELINES FOR {spec['name'].upper()}:
{self._get_platform_guidelines(platform, user_data)}

DELIVERABLE:
Create a {spec['name']} message that:
- STAYS UNDER {spec['max_words']} WORDS (this is critical - count your words!)
- Fits the {spec['tone']} tone expected on this platform
- {f"Stays within {spec['max_length']} characters" if spec['max_length'] else "Uses appropriate length"}
- Follows {spec['format'].lower()}
- Feels natural for {spec['name']} users
- Achieves the stated communication goal
- Is concise yet complete - no unnecessary words

WORD COUNT ENFORCEMENT:
After writing, verify your message is under {spec['max_words']} words. If not, edit ruthlessly to meet the limit.
</{platform}>"""
    
    def _get_platform_guidelines(self, platform: str, user_data: Dict) -> str:
        """Get platform-specific guidelines."""
        guidelines = {
            'WHATSAPP': """- Use natural conversational language like you're texting a friend/colleague
- Break up longer thoughts into multiple short messages if needed
- Emojis are welcome and expected when appropriate
- Be direct and get to the point quickly
- Consider the recipient might be reading on mobile
- Use casual greetings appropriate to the relationship
- STAY UNDER 100 WORDS - be concise and punchy""",

            'EMAIL': """- Include a clear, specific subject line that hooks attention (not counted in word limit)
- Start with an appropriate greeting (Hi/Hello/Dear based on formality)
- Use proper email structure: greeting → context → main message → call to action → sign-off
- Keep paragraphs short and scannable (2-3 sentences max)
- Include a professional signature (not counted in word limit)
- Front-load the most important information
- Make the call to action crystal clear
- STAY UNDER 150 WORDS in the body - every word should add value""",

            'INSTAGRAM': """- Keep it casual, friendly, and authentic
- Use emojis naturally to convey emotion and break up text
- Get to the point quickly - people scroll fast
- Reference visual content if relevant ("Loved your recent post about...")
- Keep paragraphs very short (1-2 lines max)
- Use line breaks for readability
- STAY UNDER 80 WORDS - ultra-concise is the Instagram way""",

            'LINKEDIN': """- Lead with value and professionalism
- Establish credibility early if you're reaching out cold
- Be clear about why you're connecting and what's in it for them
- Keep it concise despite longer limit - respect their time
- Include a specific, low-friction call to action
- Avoid being too salesy - focus on mutual value
- Reference shared connections or interests when relevant
- STAY UNDER 150 WORDS - professionals are busy, make every word count""",

        }
        
        return guidelines.get(platform, '- Follow best practices for professional communication on this platform')
    
    def _generate_output_format_section(self, platforms: List[str]) -> str:
        """Generate the OUTPUT FORMAT section."""
        platform_list = '\n'.join([
            f"    [{p}]: Your {self.platform_specs[p]['name']} message here (under {self.platform_specs[p]['max_words']} words)"
            for p in platforms
        ])
        
        return f"""<OUTPUT_FORMAT>
Please provide your response in the following format:

{platform_list}

For EMAIL, include:
- Subject: [subject line - not counted in word limit]
- Message: [email body with greeting, content, and sign-off - UNDER 150 WORDS]

For all platforms:
- Clearly label each platform's message
- Include all platform-specific elements (subject lines, signatures, etc.)
- Ensure each message is complete and ready to send
- VERIFY word count is under the limit for each platform
- Include word count in parentheses after each message: (X words)

CRITICAL REMINDER: Each message MUST be under its platform's word limit. Count carefully!
</OUTPUT_FORMAT>"""
    
    def get_available_platforms(self) -> List[str]:
        """Get list of available platforms."""
        return list(self.platform_specs.keys())
    
    def get_platform_details(self, platform: str) -> Optional[Dict]:
        """Get details about a specific platform."""
        return self.platform_specs.get(platform.upper())


def main():
    """Example usage of the MessagePromptGenerator."""
    generator = MessagePromptGenerator()
    
    print('=' * 70)
    print('EXAMPLE 1: Basic Usage (platforms only)')
    print('=' * 70)
    
    # Example 1: Simple usage with platforms only
    platforms = ['EMAIL', 'WHATSAPP', 'LINKEDIN']
    basic_prompt = generator.generate_prompt(platforms)
    print(basic_prompt)
    
    print('\n\n' + '=' * 70)
    print('EXAMPLE 2: With Complete User Data')
    print('=' * 70)
    
    # Example 2: With detailed user data
    user_data = {
        'message_goal': 'Follow up after networking event and schedule coffee meeting',
        'target_audience': 'Senior Product Manager at tech startup',
        'key_message': 'Want to continue our conversation about AI in product development',
        'tone': 'Professional but warm and genuine',
        'call_to_action': 'Schedule a 30-minute coffee chat next week',
        'context': 'Met at TechCrunch Disrupt, had great conversation about ML applications',
        'sender_name': 'Alex Chen',
        'sender_role': 'Product Designer',
        'relationship': 'New connection, met once at conference'
    }
    
    detailed_prompt = generator.generate_prompt(['EMAIL', 'LINKEDIN'], user_data)
    print(detailed_prompt)
    
    print('\n\n' + '=' * 70)
    print('UTILITY FUNCTIONS')
    print('=' * 70)
    
    # Show available platforms
    print('\nAvailable platforms:')
    for platform in generator.get_available_platforms():
        details = generator.get_platform_details(platform)
        print(f'  - {platform}: Max {details["max_words"]} words')
    
    # Get platform details
    print('\nLinkedIn platform details:')
    linkedin_details = generator.get_platform_details('LINKEDIN')
    print(json.dumps(linkedin_details, indent=2))


if __name__ == '__main__':
    main()