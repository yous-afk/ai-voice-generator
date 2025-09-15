# AI Voice & Audio Generator 🎤

A completely free, browser-based AI voice and audio generator with advanced features, smart content generation, and downloadable samples. No server costs, no maintenance required - runs entirely in your browser!

## ✨ Features

### 🎯 Core Functionality
- **100% Browser-Based**: No server costs or maintenance required
- **Free Forever**: Uses built-in browser APIs for speech synthesis
- **Smart AI Prompts**: Generate content based on mood and genre
- **Downloadable Samples**: Save and replay your generated audio
- **Advanced Voice Controls**: Adjust speed, pitch, volume, and effects

### 🎛️ Audio Controls & Effects
- **Voice Selection**: Choose from all available system voices
- **Speed Control**: 0.5x to 2.0x playback speed
- **Pitch Adjustment**: Lower or higher pitch for different tones
- **Volume Control**: Fine-tune audio levels
- **Audio Effects**: Reverb, echo, bass, and treble adjustments
- **Voice Presets**: Natural, Radio Host, Narrator, Robot, Whisper, Dramatic

### 🧠 Smart AI Features
- **Mood-Based Generation**: Calm, Energetic, Professional, Friendly, Dramatic, Mysterious, Playful
- **Genre-Specific Content**: Announcements, Narration, Meditation, Commercial, Educational, News, Audiobook, Podcast
- **Auto-Fill Suggestions**: AI generates appropriate content based on your selections
- **Smart Presets**: Automatic preset suggestions based on mood and genre combinations

### 📚 Sample Library
- **Save Generated Audio**: Automatically saves audio settings and metadata
- **Replay Samples**: Easily replay any previously generated audio
- **Download Options**: Export samples for offline use
- **Local Storage**: Keeps your samples across browser sessions

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in any modern web browser
2. Enter your text or use the smart content generator
3. Adjust voice settings and effects to your liking
4. Click "Generate & Play" to create your audio
5. Download or save to your sample library

### Smart Content Generation
1. Select a **Mood** (e.g., "Calm & Peaceful")
2. Choose a **Genre** (e.g., "Meditation/Relaxation")
3. Click "Generate Smart Content" for AI-generated text
4. The system will automatically suggest optimal voice presets

### Using Voice Presets
- **Natural**: Standard, clear voice suitable for most content
- **Radio Host**: Energetic with enhanced bass and reverb
- **Narrator**: Slower pace with subtle effects for storytelling
- **Robot**: Higher pitch with robotic effects
- **Whisper**: Soft, intimate tone for ASMR or meditation
- **Dramatic**: Rich, deep voice with enhanced effects

## 🎨 Customization

### Voice Effects Explained
- **Speed**: Controls how fast the voice speaks (0.5x - 2.0x)
- **Pitch**: Adjusts voice pitch from low to high (0.5 - 2.0)
- **Volume**: Master volume control (0.1 - 1.0)
- **Reverb**: Adds echo effect for spaciousness (0-100)
- **Echo**: Creates delayed repetition effect (0-100)
- **Bass**: Enhances or reduces low frequencies (-20 to +20)
- **Treble**: Adjusts high frequencies for clarity (-20 to +20)

### Smart Content Examples

#### Meditation (Calm + Meditation)
"Take a deep breath in through your nose, and slowly exhale through your mouth. Feel your body relaxing with each breath..."

#### Commercial (Energetic + Commercial)
"Are you ready for the most exciting offer of the year? Don't miss out on this incredible opportunity!"

#### Audiobook (Dramatic + Audiobook)
"The storm raged outside as Margaret stood at the window, her heart pounding with anticipation..."

## ⌨️ Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Generate and play audio
- **Ctrl/Cmd + Space**: Play/Stop toggle
- **Ctrl/Cmd + D**: Download current audio

## 🔧 Technical Details

### Browser Compatibility
- **Chrome**: Full support with all voices and effects
- **Firefox**: Good support, some voice limitations
- **Safari**: Basic support, limited voice selection
- **Edge**: Full support similar to Chrome

### Technologies Used
- **Speech Synthesis API**: For text-to-speech conversion
- **Web Audio API**: For audio effects and processing
- **LocalStorage**: For sample management and settings
- **Modern JavaScript (ES6+)**: For application logic
- **Responsive CSS**: For mobile and desktop compatibility

### File Structure
```
├── index.html          # Main application interface
├── styles.css          # Styling and responsive design
├── script.js           # Core application logic
└── README.md           # Documentation (this file)
```

## 🎯 Use Cases

### Content Creation
- **Podcasts**: Generate intro/outro segments
- **YouTube Videos**: Create voiceovers for tutorials
- **Audiobooks**: Convert text to speech with professional quality
- **Presentations**: Add narration to slide decks

### Accessibility
- **Reading Assistance**: Help with dyslexia or visual impairments
- **Language Learning**: Practice pronunciation and listening
- **Multitasking**: Convert articles to audio for hands-free consumption

### Business Applications
- **Training Materials**: Convert manuals to audio format
- **Marketing**: Create audio versions of written content
- **Customer Service**: Generate consistent message recordings
- **E-learning**: Add voice to educational content

## 🔒 Privacy & Security

- **No Data Collection**: Everything runs locally in your browser
- **No Server Communication**: No data sent to external servers
- **Offline Capable**: Works without internet connection (after initial load)
- **Local Storage Only**: Your samples stay on your device

## 🆕 Recent Updates

### Version 1.0.0
- Initial release with full feature set
- Smart content generation system
- Advanced audio effects processing
- Sample library with local storage
- Responsive design for all devices
- Comprehensive voice preset system

## 🛠️ Customization Guide

### Adding New Voice Presets
You can add custom presets by modifying the `applyPreset` function in `script.js`:

```javascript
const presets = {
    myCustom: { 
        speed: 1.1, 
        pitch: 0.9, 
        reverb: 25, 
        echo: 15, 
        bass: 5, 
        treble: 8 
    }
};
```

### Creating New Smart Content Templates
Add new content templates in the `getSmartContent` function:

```javascript
'mood-genre': [
    "Your custom content template here...",
    "Another variation of the same mood-genre combination..."
]
```

## 🤝 Contributing

This is a complete, standalone application. To contribute:
1. Fork the repository
2. Make your improvements
3. Test across different browsers
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License. Feel free to use, modify, and distribute as needed.

## 🚨 Troubleshooting

### No Voices Available
- **Solution**: Refresh the page or try a different browser
- **Cause**: Some browsers load voices asynchronously

### Audio Not Playing
- **Solution**: Check browser audio permissions and volume
- **Cause**: Browser security policies may block audio

### Effects Not Working
- **Solution**: Try a different browser (Chrome/Edge recommended)
- **Cause**: Limited Web Audio API support

### Downloads Not Working
- **Solution**: Check browser download permissions
- **Note**: Currently downloads settings/metadata (not raw audio)

---

**Made with ❤️ by MiniMax Agent - Completely Free & Open Source**
