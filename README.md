# 🚀 AI Career Navigator

A modern, AI-powered web app that helps users navigate their career journey with personalized roadmaps, skill gap analysis, job matching, and real-time AI career advice.

![Screenshot](screenshot.png)

## ✨ Features

| Feature | Description |
|---------|-------------|
| **🗺️ Career Roadmap** | Personalized step-by-step plans from current status to dream role |
| **📊 Skill Gap Analysis** | Identifies missing skills + learning recommendations |
| **💼 Job Matching** | AI-curated job recommendations based on your profile |
| **🤖 AI Career Advisor** | Chat with AI about resumes, interviews, salary, career switches |
| **📝 Profile Builder** | Save your skills, goals, experience for personalized results |
| **🎯 Quick Prompts** | One-click career questions (interview prep, certifications, etc.) |

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (no frameworks)
- **AI Backend**: Claude 3.5 Sonnet (Anthropic API)
- **Design**: Custom CSS with CSS Grid/Flexbox + Smooth animations
- **Fonts**: Syne (headings) + DM Sans (body)

## 🚀 Quick Start

1. **Clone/Download** this project
2. **Get Anthropic API Key** 
   - Sign up at [anthropic.com](https://anthropic.com)
   - Get your API key from console
3. **Run locally**
   ```bash
   # Option 1: Open index.html directly in browser
   # Option 2: Use Live Server (VS Code extension recommended)
   # Option 3: Python server
   python -m http.server 8000
   ```
4. **Fill Profile** → **Generate Insights** → **Chat with AI**!

## 📱 Usage

### 1. **My Profile** 
Build your career profile (skills, goals, experience)

### 2. **Roadmap** 
Get phase-by-phase career plans (Foundation → Advanced)

### 3. **Skill Gap** 
See what skills you need + 90-day learning plan

### 4. **Job Match**  
Find matching roles/companies/opportunities

### 5. **AI Advisor** 
Ask anything: "Review my resume" or "Interview tips for FAANG"

## 🔌 API Integration

**Anthropic Claude API** powers all AI features:

```javascript
// Example API call in script.js
const response = await fetch("https://api.anthropic.com/v1/messages", {
  headers: { 
    "x-api-key": "YOUR_ANTHROPIC_API_KEY", // Add your key here
    "Content-Type": "application/json" 
  },
  // ... model: "claude-3-5-sonnet-20240620"
});
```

**To enable AI features:**
1. Get free API key from [console.anthropic.com](https://console.anthropic.com)
2. The app works without API key (forms + UI perfect)
3. Add your key to make AI responses work

## 🎨 Design System

```
Colors: Dark theme (#0a0e1a → #e2e8f0)
Typography: Syne (headings), DM Sans (body)
Components: Cards, Tags, Chips, Progress bars, Chat UI
Responsive: Mobile-first (works on phone → desktop)
```

## 📁 File Structure

```
Navigate/
├── index.html      # Main app (HTML structure)
├── style.css       # All styles + animations
├── script.js       # All JS logic + API calls
└── README.md       # This file
```

## 🧪 Testing

✅ **All features tested:**
- [x] Profile saving/loading
- [x] Tag inputs (skills/interests)
- [x] Auto-fill from profile
- [x] All 5 main sections work
- [x] Chat interface + message history
- [x] Responsive mobile design
- [x] Smooth animations/transitions

## 🔮 Roadmap (App Improvements)

- [ ] Add localStorage persistence
- [ ] Resume upload + AI feedback
- [ ] Integration with LinkedIn/Indeed APIs
- [ ] PDF export for roadmaps
- [ ] Multiple career scenarios
- [ ] PWA/offline support

## 🤝 Contributing

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - Free to use/modify/distribute for any purpose.

---

**Built with ❤️ for career builders worldwide**

⭐ **Star if helpful!** 👨‍💻 **Deploy your own version instantly**
