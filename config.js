// Configuration file for AI Voice & Audio Generator
// Customize content templates, voice presets, and system settings

const AIVoiceConfig = {
    // Smart Content Templates
    smartContentTemplates: {
        // Meditation & Relaxation Content
        'calm-meditation': {
            short: [
                "Begin by focusing on your breath. Inhale peace, exhale tension.",
                "Feel your body relaxing from head to toe. You are safe and peaceful.",
                "Let go of today's worries. This moment is yours to simply be.",
                "Notice the gentle rhythm of your breathing. With each breath, you become more relaxed."
            ],
            medium: [
                "Close your eyes and imagine a peaceful place where you feel completely safe and relaxed. This could be a beach with gentle waves, a quiet forest, or a cozy room filled with soft light. Take a moment to really see this place in your mind. Notice the colors, the sounds, the feeling of being completely at peace.",
                "Starting with the top of your head, slowly scan your body for any areas of tension. As you notice each area, breathe into it and imagine the tension melting away like warm butter in the sun. Your forehead relaxes, your jaw softens, your shoulders drop.",
                "Imagine roots growing from your body deep into the earth, grounding you in this moment. Feel the stability and support of the earth beneath you. You are connected, you are supported, you are exactly where you need to be."
            ],
            long: [
                "Welcome to this moment of peace and tranquility. As you settle into a comfortable position, allow your eyes to gently close or soften your gaze. Take three deep breaths with me. Inhale slowly through your nose, feeling your belly rise. Hold for a moment. Now exhale through your mouth, releasing any tension or stress from your day. Again, inhale peace and calm. Hold. And exhale, letting go of anything that no longer serves you. One more time, breathe in serenity and wisdom. Hold. And release, allowing yourself to sink deeper into this peaceful state. Your body knows how to relax. Trust in this process."
            ]
        },

        // Commercial & Marketing Content
        'energetic-commercial': {
            short: [
                "Don't miss this incredible limited-time offer! Transform your life today!",
                "Revolutionary breakthrough now available! Join thousands of satisfied customers!",
                "This changes everything! Act now before it's too late!",
                "The opportunity of a lifetime is here! Don't let it slip away!"
            ],
            medium: [
                "Are you tired of settling for less? Ready to unlock your true potential? Our groundbreaking solution has already transformed the lives of over 10,000 people worldwide. Don't let this opportunity pass you by - your future self will thank you for taking action today!",
                "Imagine waking up every morning feeling energized, confident, and ready to conquer your goals. That dream can become your reality with our proven system. Limited spots available, and they're filling up fast!",
                "What if I told you that in just 30 days, you could completely transform your life? Thousands of people just like you have already discovered the secret. Now it's your turn to join the success story!"
            ]
        },

        // Professional & Business Content
        'professional-announcement': {
            short: [
                "Good morning, team. I'm pleased to announce significant developments in our quarterly performance.",
                "Ladies and gentlemen, welcome to today's presentation on our strategic initiatives.",
                "We are excited to share our latest achievements and future roadmap with you today."
            ],
            medium: [
                "Good morning, colleagues and stakeholders. Thank you for joining us today for this important quarterly review. I'm pleased to report that our dedicated efforts have resulted in exceptional outcomes that position us strongly for continued growth and success in the coming quarter.",
                "Ladies and gentlemen, welcome to today's comprehensive presentation. We have prepared detailed insights that demonstrate our unwavering commitment to excellence, innovation, and delivering value to our clients and partners."
            ]
        },

        // Storytelling & Narration Content
        'dramatic-narration': {
            short: [
                "In a world where nothing was as it seemed, one person would change everything.",
                "The old house held secrets that had been buried for generations.",
                "It was the kind of night that made ordinary people do extraordinary things."
            ],
            medium: [
                "The storm raged outside as Margaret stood at the window, her heart pounding with a mixture of fear and anticipation. Tonight would change everything. She had waited years for this moment, and now, as lightning illuminated the dark sky, she knew there was no turning back.",
                "In the shadow of the ancient castle, a figure emerged from the mist. The moonlight revealed a face marked by years of struggle and determination. This was the beginning of a journey that would test every ounce of courage and resolve."
            ]
        },

        // Educational Content
        'friendly-educational': {
            short: [
                "Welcome to today's lesson! We're going to explore something fascinating together.",
                "Have you ever wondered how this amazing process works? Let's find out!",
                "Today we're diving into a topic that's both fun and incredibly useful."
            ],
            medium: [
                "Hello, learners! Welcome to another exciting educational journey. Today we're going to explore a concept that has puzzled humans for centuries but is actually quite simple once you understand the basic principles. By the end of this session, you'll have a clear understanding and practical knowledge you can apply immediately.",
                "Great to see you here for today's lesson! Learning should be an adventure, and that's exactly what we're going to have. We'll break down complex ideas into simple, digestible pieces that anyone can understand and remember."
            ]
        },

        // Podcast & Conversational Content
        'friendly-podcast': {
            short: [
                "Hey there, amazing listeners! Welcome back to another episode.",
                "What's up, everyone? Thanks for tuning in today - you're in for a treat!",
                "Hello, wonderful people! I'm so excited to share today's topic with you."
            ],
            medium: [
                "Hey there, amazing listeners! Welcome back to another episode of our podcast. I'm so excited to share today's topic with you because it's something that's going to make a real difference in your daily life. We've got some incredible insights to share, and I guarantee you're going to walk away with actionable tips you can use right away.",
                "What's up, everyone? Thanks for tuning in today. I've got some incredible stories to share with you, and I guarantee you're going to love what we have in store for this episode. So grab your favorite drink, get comfortable, and let's dive in!"
            ]
        },

        // News & Reporting Content
        'professional-news': {
            short: [
                "Good evening, I'm reporting with the latest developments on this breaking story.",
                "This is your news update with the most important stories of the day.",
                "We begin tonight with a developing story that continues to unfold."
            ],
            medium: [
                "Good evening, I'm coming to you live with breaking news on a story that continues to develop at this hour. We've been following these events closely throughout the day, and we now have confirmed reports from multiple sources that provide new insight into this significant development.",
                "This is your comprehensive news roundup for today, bringing you the most important stories that are shaping our world. From local developments to international affairs, we've got the coverage you need to stay informed."
            ]
        }
    },

    // Voice Preset Configurations
    voicePresets: {
        natural: {
            name: "Natural",
            description: "Clear, natural voice suitable for most content",
            settings: { speed: 1.0, pitch: 1.0, reverb: 0, echo: 0, bass: 0, treble: 0 }
        },
        radio: {
            name: "Radio Host",
            description: "Energetic voice with enhanced presence",
            settings: { speed: 1.1, pitch: 0.9, reverb: 20, echo: 10, bass: 5, treble: 10 }
        },
        narrator: {
            name: "Narrator",
            description: "Slower, deeper voice perfect for storytelling",
            settings: { speed: 0.9, pitch: 0.8, reverb: 15, echo: 5, bass: 3, treble: 5 }
        },
        robot: {
            name: "Robot",
            description: "Synthetic, robotic voice with digital effects",
            settings: { speed: 1.2, pitch: 1.5, reverb: 30, echo: 25, bass: -10, treble: 15 }
        },
        whisper: {
            name: "Whisper",
            description: "Soft, intimate voice for ASMR and meditation",
            settings: { speed: 0.7, pitch: 0.7, reverb: 5, echo: 0, bass: -5, treble: -3 }
        },
        dramatic: {
            name: "Dramatic",
            description: "Rich, powerful voice with enhanced effects",
            settings: { speed: 0.8, pitch: 0.9, reverb: 40, echo: 15, bass: 8, treble: 8 }
        },
        newsAnchor: {
            name: "News Anchor",
            description: "Professional, authoritative voice for news",
            settings: { speed: 1.0, pitch: 0.85, reverb: 10, echo: 0, bass: 4, treble: 6 }
        },
        sports: {
            name: "Sports Commentator",
            description: "Energetic, fast-paced voice for sports",
            settings: { speed: 1.3, pitch: 1.1, reverb: 25, echo: 5, bass: 6, treble: 12 }
        }
    },

    // Mood and Genre Combinations
    smartPresetSuggestions: {
        'calm-meditation': 'whisper',
        'calm-narration': 'narrator',
        'calm-educational': 'natural',
        'energetic-commercial': 'radio',
        'energetic-announcement': 'sports',
        'energetic-podcast': 'radio',
        'professional-announcement': 'newsAnchor',
        'professional-news': 'newsAnchor',
        'professional-educational': 'natural',
        'friendly-podcast': 'natural',
        'friendly-educational': 'natural',
        'dramatic-audiobook': 'dramatic',
        'dramatic-narration': 'dramatic',
        'mysterious-narration': 'whisper',
        'playful-educational': 'natural'
    },

    // Application Settings
    settings: {
        autoSaveInterval: 1000,
        maxSamples: 50,
        defaultVolume: 1.0,
        supportedLanguages: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh', 'ar', 'hi'],
        keyboardShortcuts: {
            generate: 'Ctrl+Enter',
            playPause: 'Ctrl+Space',
            download: 'Ctrl+D',
            stop: 'Escape'
        }
    },

    // UI Customization
    ui: {
        themes: {
            default: {
                primaryColor: '#667eea',
                secondaryColor: '#764ba2',
                successColor: '#48bb78',
                errorColor: '#f56565',
                warningColor: '#ed8936'
            },
            dark: {
                primaryColor: '#4299e1',
                secondaryColor: '#553c9a',
                successColor: '#38a169',
                errorColor: '#e53e3e',
                warningColor: '#dd6b20'
            }
        },
        animations: {
            enabled: true,
            duration: 300
        }
    },

    // Content length guidelines
    contentLengths: {
        short: { min: 10, max: 100, recommended: 50 },
        medium: { min: 100, max: 500, recommended: 250 },
        long: { min: 500, max: 2000, recommended: 1000 }
    }
};

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIVoiceConfig;
} else if (typeof window !== 'undefined') {
    window.AIVoiceConfig = AIVoiceConfig;
}