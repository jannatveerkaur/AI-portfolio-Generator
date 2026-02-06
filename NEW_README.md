# 🚀 AI-Powered Portfolio Generator

An intelligent, full-stack portfolio website builder that helps students and professionals create stunning, customizable portfolios without writing any code. Powered by AI content enhancement and featuring multiple export formats.

## ✨ Features

### 🤖 AI Content Enhancement
- **Bio Enhancement**: Transform casual descriptions into professional content
- **Project Descriptions**: Get polished, compelling project narratives
- **Experience Optimization**: Create achievement-focused work history
- **Smart Summaries**: Generate professional summaries from your data
- **Mock Mode**: Works without OpenAI API key for development

### 🎨 Multi-Theme System
- **4 Professional Themes**: Minimal, Creative, Corporate, Modern
- **Dark/Light Mode**: Full support for both color schemes
- **Live Preview**: See changes in real-time
- **Responsive Design**: Perfect on mobile, tablet, and desktop

### 📤 Export Options
- **HTML Export**: Standalone website with inline CSS (deploy anywhere!)
- **React Export**: TypeScript component for React projects
- **PDF Export**: Professional resume for job applications
- **Theme Preservation**: Exports maintain your chosen styling

### 📝 Comprehensive Data Collection
- Personal Information (name, title, contact)
- Professional Bio
- Skills & Technologies
- Education History
- Work Experience
- Projects (with links & tech stack)
- Certifications
- Social Media Links

### 🛠️ Tech Stack

**Frontend:**
- React 18.2 + TypeScript
- Vite 5.4 (Lightning-fast dev server)
- Tailwind CSS 3.4 (Utility-first styling)
- Framer Motion 11.0 (Smooth animations)
- Lucide React (Beautiful icons)

**Backend:**
- Node.js + Express 4.18
- OpenAI API 4.20 (GPT-3.5 Turbo)
- CORS enabled
- Environment-based configuration

## 🚦 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd AI-Based\ Portfolio\ Generator
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd server
npm install
cd ..
```

4. **Configure environment variables**

Create `/server/.env`:
```env
PORT=3001
OPENAI_API_KEY=sk-your-api-key-here  # Optional - uses mock if not provided
NODE_ENV=development
```

Create `/.env` (optional):
```env
VITE_API_URL=http://localhost:3001/api
```

### Running the Application

**Terminal 1 - Backend Server:**
```bash
cd server
npm start
```
Server runs on `http://localhost:3001`

**Terminal 2 - Frontend Dev Server:**
```bash
npm run dev
```
Frontend runs on `http://localhost:5001`

**Open Browser:**
Navigate to `http://localhost:5001`

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard
│   │   ├── EditorPanel.tsx        # Portfolio editor
│   │   ├── PreviewPanel.tsx       # Live preview
│   │   ├── ExportPanel.tsx        # Export options UI
│   │   └── templates/             # Portfolio templates
│   ├── services/
│   │   └── aiClient.ts            # Backend API client
│   ├── utils/
│   │   ├── exportHTML.ts          # HTML export logic
│   │   ├── exportReact.ts         # React export logic
│   │   └── exportPDF.ts           # PDF export logic
│   ├── types/
│   │   └── portfolio.ts           # TypeScript interfaces
│   ├── themes/
│   │   └── themes.ts              # Theme configurations
│   └── App.tsx                    # Main app component
│
├── server/
│   ├── services/
│   │   └── aiService.js           # OpenAI integration
│   ├── routes/
│   │   └── ai.js                  # AI API endpoints
│   ├── server.js                  # Express server
│   └── package.json               # Backend dependencies
│
├── IMPLEMENTATION.md              # Implementation details
├── EXPORT_GUIDE.md               # Export system documentation
└── README.md                     # This file
```

## 🎯 Usage Guide

### 1. Create Your Portfolio
1. Fill in your personal information
2. Add your skills, projects, education, and experience
3. Use AI enhancement buttons to improve your content
4. Choose a theme that matches your style
5. Preview your portfolio in real-time

### 2. Enhance with AI
- Click "Enhance with AI" buttons next to any text field
- AI will transform your content into professional copy
- Works with or without OpenAI API key (mock mode available)

### 3. Export Your Portfolio

**HTML Export:**
- Perfect for deploying to GitHub Pages, Netlify, or Vercel
- Single file with all styles inline
- No build process required

**React Export:**
- Get a complete TypeScript component
- Copy into any React project
- Fully customizable code

**PDF Export:**
- Professional resume format
- ATS-friendly for job applications
- Print-optimized layout

## 🎨 Available Themes

### Minimal
Clean black & white with Inter font. Focus on content.

### Creative  
Bold purple & pink with Playfair Display. Eye-catching design.

### Corporate
Professional blue with Montserrat. Business-ready.

### Modern
Dark theme with Space Grotesk. Contemporary tech aesthetic.

## 🔧 API Endpoints

### Backend API (http://localhost:3001/api)

**Health Check:**
```
GET /health
```

**AI Enhancement:**
```
POST /api/ai/enhance-bio
Body: { "text": "your bio text" }

POST /api/ai/enhance-project
Body: { "title": "...", "description": "...", "technologies": "..." }

POST /api/ai/enhance-experience
Body: { "role": "...", "company": "...", "description": "..." }

POST /api/ai/generate-summary
Body: { "name": "...", "title": "...", "skills": [...], ... }
```

## 🧪 Testing

### Test Backend Health
```bash
curl http://localhost:3001/health
```

### Test AI Enhancement
```bash
curl -X POST http://localhost:3001/api/ai/enhance-bio \
  -H "Content-Type: application/json" \
  -d '{"text": "I like to code and build things"}'
```

## 📚 Documentation

- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Detailed implementation notes
- **[EXPORT_GUIDE.md](./EXPORT_GUIDE.md)** - Complete export system documentation

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Additional themes
- More AI enhancement features
- Database integration
- User authentication
- Portfolio templates
- Social sharing features

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- OpenAI for GPT-3.5 Turbo API
- Tailwind CSS for amazing utility classes
- Vite for blazing-fast dev experience
- React community for excellent tools

## 📞 Support

For issues or questions:
1. Check [IMPLEMENTATION.md](./IMPLEMENTATION.md) for technical details
2. Review [EXPORT_GUIDE.md](./EXPORT_GUIDE.md) for export help
3. Open an issue on GitHub

---

**Built with ❤️ for students and professionals who want stunning portfolios without the hassle of coding from scratch.**

---

## 🎯 Progress Status: ~60% Complete

### ✅ Completed
- Backend infrastructure (Express, AI service, API endpoints)
- Complete data models with TypeScript
- 4-theme system with dark/light modes
- Export system (HTML, React, PDF)
- Frontend-backend communication layer
- Mock AI mode for development

### ⏳ In Progress  
- AI enhancement UI integration
- Theme selector component
- Education/Experience/Certification forms
- Live theme preview switching
- User notifications and loading states

### 📋 Planned
- Portfolio template library
- User authentication
- Database integration
- Cloud deployment guides
- Social sharing features
- Analytics integration
