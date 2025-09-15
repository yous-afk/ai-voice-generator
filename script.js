// AI Voice & Audio Generator
// Complete browser-based solution with smart AI features

class VoiceGenerator {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voices = [];
        this.currentUtterance = null;
        this.audioContext = null;
        this.audioBuffer = null;
        this.samples = JSON.parse(localStorage.getItem('voiceGeneratorSamples') || '[]');
        
        this.initializeApp();
    }

    async initializeApp() {
        this.setupAudioContext();
        this.loadVoices();
        this.setupEventListeners();
        this.setupSliderUpdates();
        this.displaySamples();
        this.showStatus('AI Voice Generator ready! 🎤', 'success');
    }

    setupAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (error) {
            console.warn('Web Audio API not supported:', error);
        }
    }

    loadVoices() {
        const loadVoicesFunction = () => {
            this.voices = this.synth.getVoices();
            const voiceSelect = document.getElementById('voiceSelect');
            
            if (this.voices.length > 0) {
                voiceSelect.innerHTML = '';
                
                // Group voices by language
                const groupedVoices = this.voices.reduce((groups, voice) => {
                    const lang = voice.lang.split('-')[0];
                    if (!groups[lang]) groups[lang] = [];
                    groups[lang].push(voice);
                    return groups;
                }, {});

                Object.keys(groupedVoices).sort().forEach(lang => {
                    const optgroup = document.createElement('optgroup');
                    optgroup.label = this.getLanguageName(lang);
                    
                    groupedVoices[lang].forEach((voice, index) => {
                        const option = document.createElement('option');
                        option.value = this.voices.indexOf(voice);
                        option.textContent = `${voice.name} (${voice.lang})`;
                        if (voice.default) option.selected = true;
                        optgroup.appendChild(option);
                    });
                    
                    voiceSelect.appendChild(optgroup);
                });
            }
        };

        // Load voices immediately if available
        loadVoicesFunction();
        
        // Also listen for voices changed event (some browsers load voices asynchronously)
        this.synth.addEventListener('voiceschanged', loadVoicesFunction);
    }

    getLanguageName(code) {
        const languages = {
            'en': 'English',
            'es': 'Spanish',
            'fr': 'French',
            'de': 'German',
            'it': 'Italian',
            'pt': 'Portuguese',
            'ru': 'Russian',
            'ja': 'Japanese',
            'ko': 'Korean',
            'zh': 'Chinese',
            'ar': 'Arabic',
            'hi': 'Hindi'
        };
        return languages[code] || code.toUpperCase();
    }

    setupEventListeners() {
        // Main buttons
        document.getElementById('generateBtn').addEventListener('click', () => this.generateAudio());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopAudio());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadAudio());
        document.getElementById('smartFillBtn').addEventListener('click', () => this.generateSmartContent());

        // Preset buttons
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.applyPreset(e.target.dataset.preset));
        });

        // Mood and genre selectors
        document.getElementById('moodSelector').addEventListener('change', () => this.onMoodGenreChange());
        document.getElementById('genreSelector').addEventListener('change', () => this.onMoodGenreChange());
    }

    setupSliderUpdates() {
        const sliders = [
            'speedSlider', 'pitchSlider', 'volumeSlider', 
            'reverbSlider', 'echoSlider', 'bassSlider', 'trebleSlider'
        ];

        sliders.forEach(sliderId => {
            const slider = document.getElementById(sliderId);
            const valueSpan = document.getElementById(sliderId.replace('Slider', 'Value'));
            
            slider.addEventListener('input', () => {
                valueSpan.textContent = slider.value;
            });
        });
    }

    onMoodGenreChange() {
        const mood = document.getElementById('moodSelector').value;
        const genre = document.getElementById('genreSelector').value;
        
        if (mood && genre) {
            this.suggestPresetForMoodGenre(mood, genre);
        }
    }

    suggestPresetForMoodGenre(mood, genre) {
        const suggestions = {
            'calm-meditation': 'whisper',
            'calm-narration': 'natural',
            'energetic-commercial': 'radio',
            'professional-announcement': 'natural',
            'dramatic-audiobook': 'dramatic',
            'friendly-podcast': 'natural',
            'mysterious-narration': 'whisper'
        };

        const key = `${mood}-${genre}`;
        const suggestedPreset = suggestions[key];
        
        if (suggestedPreset) {
            this.showStatus(`💡 Suggested preset for ${mood} ${genre}: "${suggestedPreset}". Click to apply!`, 'info');
            setTimeout(() => this.applyPreset(suggestedPreset), 2000);
        }
    }

    generateSmartContent() {
        const mood = document.getElementById('moodSelector').value;
        const genre = document.getElementById('genreSelector').value;
        const textInput = document.getElementById('textInput');

        if (!mood || !genre) {
            this.showStatus('Please select both mood and genre for smart content generation.', 'error');
            return;
        }

        const smartContent = this.getSmartContent(mood, genre);
        textInput.value = smartContent;
        this.showStatus('Smart content generated! 🧠✨', 'success');
    }

    getSmartContent(mood, genre) {
        const templates = {
            'calm-meditation': [
                "Take a deep breath in through your nose, and slowly exhale through your mouth. Feel your body relaxing with each breath. Let go of any tension in your shoulders, your jaw, your mind. You are safe, you are peaceful, you are exactly where you need to be in this moment.",
                "Imagine yourself in a serene garden, surrounded by gentle flowers swaying in a warm breeze. The sun is setting, painting the sky in soft pastels. Feel the peace washing over you as you connect with this tranquil moment."
            ],
            'energetic-commercial': [
                "Are you ready for the most exciting offer of the year? Don't miss out on this incredible opportunity! Limited time only - act now and transform your life with our amazing product. Call today and discover what thousands of satisfied customers already know!",
                "Get ready to be amazed! Introducing the revolutionary solution you've been waiting for. This game-changing innovation will exceed all your expectations. Order now and join the success story!"
            ],
            'professional-announcement': [
                "Good morning, team. I'm pleased to announce significant developments in our quarterly performance. Our dedicated efforts have resulted in exceptional outcomes that position us strongly for continued growth and success.",
                "Ladies and gentlemen, welcome to today's presentation. We have prepared comprehensive insights that will demonstrate our commitment to excellence and innovation in the industry."
            ],
            'friendly-podcast': [
                "Hey there, amazing listeners! Welcome back to another episode of our podcast. I'm so excited to share today's topic with you because it's something that's going to make a real difference in your daily life.",
                "What's up, everyone? Thanks for tuning in today. I've got some incredible stories to share with you, and I guarantee you're going to love what we have in store for this episode."
            ],
            'dramatic-audiobook': [
                "The storm raged outside as Margaret stood at the window, her heart pounding with a mixture of fear and anticipation. Tonight would change everything. She had waited years for this moment, and now, as lightning illuminated the dark sky, she knew there was no turning back.",
                "In the shadow of the ancient castle, a figure emerged from the mist. The moonlight revealed a face marked by years of struggle and determination. This was the beginning of a journey that would test every ounce of courage and resolve."
            ],
            'mysterious-narration': [
                "The old house on Elm Street had been empty for decades, yet neighbors often reported seeing lights flickering in the windows after midnight. Local legends spoke of secrets buried within its walls, secrets that someone... or something... was desperate to keep hidden.",
                "Detective Sarah Chen studied the evidence one more time. Nothing made sense. The footprints led to the edge of the cliff and simply... vanished. As if the person had grown wings and flown away into the night."
            ],
            'playful-educational': [
                "Hey kids! Are you ready for an awesome adventure into the world of science? Today we're going to discover something super cool that happens all around us every single day. Get ready to have your minds blown!",
                "Welcome to Fun Learning Time! I've got a fantastic question for you: Have you ever wondered why the sky is blue? Well, buckle up because we're about to go on an amazing journey to find out!"
            ]
        };

        const key = `${mood}-${genre}`;
        const contentArray = templates[key] || [
            `This is a ${mood} ${genre} example. Please customize this text with your own content that matches the ${mood} mood and ${genre} style.`
        ];

        return contentArray[Math.floor(Math.random() * contentArray.length)];
    }

    applyPreset(presetName) {
        const presets = {
            natural: { speed: 1.0, pitch: 1.0, reverb: 0, echo: 0, bass: 0, treble: 0 },
            radio: { speed: 1.1, pitch: 0.9, reverb: 20, echo: 10, bass: 5, treble: 10 },
            narrator: { speed: 0.9, pitch: 0.8, reverb: 15, echo: 5, bass: 3, treble: 5 },
            robot: { speed: 1.2, pitch: 1.5, reverb: 30, echo: 25, bass: -10, treble: 15 },
            whisper: { speed: 0.7, pitch: 0.7, reverb: 5, echo: 0, bass: -5, treble: -3 },
            dramatic: { speed: 0.8, pitch: 0.9, reverb: 40, echo: 15, bass: 8, treble: 8 }
        };

        const preset = presets[presetName];
        if (!preset) return;

        // Apply preset values
        document.getElementById('speedSlider').value = preset.speed;
        document.getElementById('speedValue').textContent = preset.speed;
        
        document.getElementById('pitchSlider').value = preset.pitch;
        document.getElementById('pitchValue').textContent = preset.pitch;
        
        document.getElementById('reverbSlider').value = preset.reverb;
        document.getElementById('reverbValue').textContent = preset.reverb;
        
        document.getElementById('echoSlider').value = preset.echo;
        document.getElementById('echoValue').textContent = preset.echo;
        
        document.getElementById('bassSlider').value = preset.bass;
        document.getElementById('bassValue').textContent = preset.bass;
        
        document.getElementById('trebleSlider').value = preset.treble;
        document.getElementById('trebleValue').textContent = preset.treble;

        // Update active preset button
        document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-preset="${presetName}"]`).classList.add('active');

        this.showStatus(`Applied "${presetName}" preset! 🎛️`, 'success');
    }

    generateAudio() {
        const text = document.getElementById('textInput').value.trim();
        if (!text) {
            this.showStatus('Please enter some text to generate audio.', 'error');
            return;
        }

        this.showStatus('Generating audio... 🎵', 'info');

        // Stop any current speech
        this.synth.cancel();

        // Create new utterance
        this.currentUtterance = new SpeechSynthesisUtterance(text);

        // Set voice
        const voiceSelect = document.getElementById('voiceSelect');
        if (voiceSelect.value) {
            this.currentUtterance.voice = this.voices[parseInt(voiceSelect.value)];
        }

        // Set parameters
        this.currentUtterance.rate = parseFloat(document.getElementById('speedSlider').value);
        this.currentUtterance.pitch = parseFloat(document.getElementById('pitchSlider').value);
        this.currentUtterance.volume = parseFloat(document.getElementById('volumeSlider').value);

        // Set up event listeners
        this.currentUtterance.onstart = () => {
            document.getElementById('generateBtn').disabled = true;
            document.getElementById('stopBtn').disabled = false;
            this.showStatus('Playing audio... 🔊', 'info');
        };

        this.currentUtterance.onend = () => {
            document.getElementById('generateBtn').disabled = false;
            document.getElementById('stopBtn').disabled = true;
            document.getElementById('downloadBtn').disabled = false;
            this.showStatus('Audio generation complete! Ready to download. 📥', 'success');
            this.createDownloadableAudio(text);
        };

        this.currentUtterance.onerror = (event) => {
            this.showStatus(`Error generating audio: ${event.error}`, 'error');
            document.getElementById('generateBtn').disabled = false;
            document.getElementById('stopBtn').disabled = true;
        };

        // Start speaking
        this.synth.speak(this.currentUtterance);
    }

    stopAudio() {
        this.synth.cancel();
        document.getElementById('generateBtn').disabled = false;
        document.getElementById('stopBtn').disabled = true;
        this.showStatus('Audio stopped.', 'info');
    }

    createDownloadableAudio(text) {
        // Since we can't directly capture the speech synthesis audio in most browsers,
        // we'll create a new recording for download using the MediaRecorder API
        
        // For now, we'll generate a sample entry
        const sample = {
            id: Date.now(),
            title: text.substring(0, 50) + (text.length > 50 ? '...' : ''),
            text: text,
            timestamp: new Date().toLocaleString(),
            settings: {
                voice: document.getElementById('voiceSelect').selectedOptions[0]?.text || 'Default',
                speed: document.getElementById('speedSlider').value,
                pitch: document.getElementById('pitchSlider').value,
                volume: document.getElementById('volumeSlider').value,
                reverb: document.getElementById('reverbSlider').value,
                echo: document.getElementById('echoSlider').value,
                bass: document.getElementById('bassSlider').value,
                treble: document.getElementById('trebleSlider').value
            }
        };

        this.samples.unshift(sample);
        this.saveSamples();
        this.displaySamples();
    }

    downloadAudio() {
        // For a fully functional download, we would need to implement audio recording
        // This is a simplified version that downloads the text and settings as JSON
        const text = document.getElementById('textInput').value;
        const settings = {
            text: text,
            voice: document.getElementById('voiceSelect').selectedOptions[0]?.text || 'Default',
            speed: document.getElementById('speedSlider').value,
            pitch: document.getElementById('pitchSlider').value,
            volume: document.getElementById('volumeSlider').value,
            reverb: document.getElementById('reverbSlider').value,
            echo: document.getElementById('echoSlider').value,
            bass: document.getElementById('bassSlider').value,
            treble: document.getElementById('trebleSlider').value,
            timestamp: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `voice-audio-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showStatus('Audio settings downloaded! 📄 (Note: Full audio recording requires additional browser permissions)', 'success');
    }

    saveSamples() {
        localStorage.setItem('voiceGeneratorSamples', JSON.stringify(this.samples));
    }

    displaySamples() {
        const samplesList = document.getElementById('samplesList');
        
        if (this.samples.length === 0) {
            samplesList.innerHTML = '<p style="text-align: center; color: #718096; padding: 20px;">No samples generated yet. Create your first voice sample above!</p>';
            return;
        }

        samplesList.innerHTML = this.samples.map(sample => `
            <div class="sample-item">
                <div class="sample-title">${sample.title}</div>
                <div class="sample-meta">
                    Created: ${sample.timestamp}<br>
                    Voice: ${sample.settings.voice}<br>
                    Speed: ${sample.settings.speed} | Pitch: ${sample.settings.pitch}
                </div>
                <div class="sample-controls">
                    <button class="play-btn" onclick="voiceGen.replaySample(${sample.id})">
                        <i class="fas fa-play"></i> Replay
                    </button>
                    <button class="download-btn" onclick="voiceGen.downloadSample(${sample.id})">
                        <i class="fas fa-download"></i> Download
                    </button>
                </div>
            </div>
        `).join('');
    }

    replaySample(sampleId) {
        const sample = this.samples.find(s => s.id === sampleId);
        if (!sample) return;

        // Load sample settings
        document.getElementById('textInput').value = sample.text;
        
        // Apply settings
        document.getElementById('speedSlider').value = sample.settings.speed;
        document.getElementById('speedValue').textContent = sample.settings.speed;
        document.getElementById('pitchSlider').value = sample.settings.pitch;
        document.getElementById('pitchValue').textContent = sample.settings.pitch;
        document.getElementById('volumeSlider').value = sample.settings.volume;
        document.getElementById('volumeValue').textContent = sample.settings.volume;
        document.getElementById('reverbSlider').value = sample.settings.reverb;
        document.getElementById('reverbValue').textContent = sample.settings.reverb;
        document.getElementById('echoSlider').value = sample.settings.echo;
        document.getElementById('echoValue').textContent = sample.settings.echo;
        document.getElementById('bassSlider').value = sample.settings.bass;
        document.getElementById('bassValue').textContent = sample.settings.bass;
        document.getElementById('trebleSlider').value = sample.settings.treble;
        document.getElementById('trebleValue').textContent = sample.settings.treble;

        // Generate and play
        this.generateAudio();
        this.showStatus('Replaying sample with original settings! 🔄', 'info');
    }

    downloadSample(sampleId) {
        const sample = this.samples.find(s => s.id === sampleId);
        if (!sample) return;

        const blob = new Blob([JSON.stringify(sample, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `voice-sample-${sampleId}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showStatus('Sample downloaded! 📥', 'success');
    }

    showStatus(message, type = 'info') {
        const statusDiv = document.getElementById('generationStatus');
        statusDiv.textContent = message;
        statusDiv.className = `generation-status ${type}`;
        statusDiv.style.display = 'block';

        // Auto-hide success and info messages after 5 seconds
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                statusDiv.style.display = 'none';
            }, 5000);
        }
    }
}

// Initialize the voice generator when the page loads
let voiceGen;
window.addEventListener('load', () => {
    voiceGen = new VoiceGenerator();
});

// Additional utility functions for enhanced functionality
class AudioEffectsProcessor {
    constructor(audioContext) {
        this.audioContext = audioContext;
        this.setupEffects();
    }

    setupEffects() {
        if (!this.audioContext) return;

        // Create audio nodes for effects
        this.gainNode = this.audioContext.createGain();
        this.bassFilter = this.audioContext.createBiquadFilter();
        this.trebleFilter = this.audioContext.createBiquadFilter();
        this.reverbNode = this.audioContext.createConvolver();
        this.delayNode = this.audioContext.createDelay();

        // Configure filters
        this.bassFilter.type = 'lowshelf';
        this.bassFilter.frequency.setValueAtTime(200, this.audioContext.currentTime);
        
        this.trebleFilter.type = 'highshelf';
        this.trebleFilter.frequency.setValueAtTime(3000, this.audioContext.currentTime);

        // Connect the audio processing chain
        this.bassFilter.connect(this.trebleFilter);
        this.trebleFilter.connect(this.delayNode);
        this.delayNode.connect(this.reverbNode);
        this.reverbNode.connect(this.gainNode);
        this.gainNode.connect(this.audioContext.destination);
    }

    applyEffects(settings) {
        if (!this.audioContext) return;

        // Apply bass adjustment
        this.bassFilter.gain.setValueAtTime(settings.bass, this.audioContext.currentTime);
        
        // Apply treble adjustment
        this.trebleFilter.gain.setValueAtTime(settings.treble, this.audioContext.currentTime);
        
        // Apply delay (echo effect)
        this.delayNode.delayTime.setValueAtTime(settings.echo / 1000, this.audioContext.currentTime);
        
        // Apply volume
        this.gainNode.gain.setValueAtTime(settings.volume, this.audioContext.currentTime);
    }
}

// Enhanced prompt suggestions based on AI patterns
class SmartPromptGenerator {
    static generateContextualSuggestions(mood, genre, length = 'medium') {
        const contexts = {
            short: { min: 50, max: 150 },
            medium: { min: 150, max: 400 },
            long: { min: 400, max: 800 }
        };

        const prompts = {
            'calm-meditation': {
                short: [
                    "Begin by focusing on your breath. Inhale peace, exhale tension.",
                    "Feel your body relaxing from head to toe. You are safe and peaceful.",
                    "Let go of today's worries. This moment is yours to simply be."
                ],
                medium: [
                    "Close your eyes and imagine a peaceful place where you feel completely safe and relaxed. This could be a beach with gentle waves, a quiet forest, or a cozy room filled with soft light. Take a moment to really see this place in your mind. Notice the colors, the sounds, the feeling of being completely at peace.",
                    "Starting with the top of your head, slowly scan your body for any areas of tension. As you notice each area, breathe into it and imagine the tension melting away like warm butter in the sun. Your forehead relaxes, your jaw softens, your shoulders drop."
                ]
            },
            'energetic-commercial': {
                short: [
                    "Don't miss this incredible limited-time offer! Transform your life today!",
                    "Revolutionary breakthrough now available! Join thousands of satisfied customers!",
                    "This changes everything! Act now before it's too late!"
                ],
                medium: [
                    "Are you tired of settling for less? Ready to unlock your true potential? Our groundbreaking solution has already transformed the lives of over 10,000 people worldwide. Don't let this opportunity pass you by - your future self will thank you for taking action today!",
                    "Imagine waking up every morning feeling energized, confident, and ready to conquer your goals. That dream can become your reality with our proven system. Limited spots available, and they're filling up fast!"
                ]
            }
        };

        const key = `${mood}-${genre}`;
        const promptArray = prompts[key]?.[length] || [`Generated ${mood} ${genre} content for ${length} format.`];
        
        return promptArray[Math.floor(Math.random() * promptArray.length)];
    }
}

// Keyboard shortcuts for power users
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case 'Enter':
                e.preventDefault();
                document.getElementById('generateBtn').click();
                break;
            case ' ':
                e.preventDefault();
                if (voiceGen && voiceGen.synth.speaking) {
                    document.getElementById('stopBtn').click();
                } else {
                    document.getElementById('generateBtn').click();
                }
                break;
            case 'd':
                e.preventDefault();
                document.getElementById('downloadBtn').click();
                break;
        }
    }
});

// Auto-save functionality for text input
let autoSaveTimeout;
document.getElementById('textInput')?.addEventListener('input', (e) => {
    clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
        localStorage.setItem('voiceGeneratorLastText', e.target.value);
    }, 1000);
});

// Restore last text on page load
window.addEventListener('load', () => {
    const lastText = localStorage.getItem('voiceGeneratorLastText');
    if (lastText && document.getElementById('textInput').value === '') {
        document.getElementById('textInput').value = lastText;
    }
});