# 🎨 AI-Driven Portfolio Generator

A modern, AI-powered portfolio builder with real-time preview and beautiful templates.

## ✨ Features

- **Split-Screen Dashboard**: Intuitive editor on the left, live preview on the right
- **Glassmorphism UI**: Modern, professional aesthetic with blur effects
- **AI Enhancement**: AI-powered content enhancement buttons for bio, experience, and projects
- **Dynamic Theming**: Switch between Bento Grid and Typography-focused layouts
- **Real-time Preview**: See changes instantly in a browser mockup
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Type-Safe**: Built with TypeScript for robust development

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide React** - Icon library
- **Vite** - Build tool

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Visit `http://localhost:3000` to see your portfolio generator in action.

### Build

```bash
# Build for production
npm run build
```

### Preview Production Build

```bash
# Preview the production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx          # Main dashboard component
│   ├── EditorPanel.tsx        # Left panel with form inputs
│   ├── PreviewPanel.tsx       # Right panel with browser mockup
│   └── templates/
│       ├── BentoTemplate.tsx  # Bento Grid layout
│       └── TypographyTemplate.tsx  # Typography-focused layout
├── types/
│   └── portfolio.ts           # TypeScript interfaces
├── App.tsx                    # Root component
├── main.tsx                   # Entry point
└── index.css                  # Global styles
```

## 🎨 Customization

### Color Palette

The app uses a professional SaaS color scheme:
- **Primary**: Indigo (600) - `#4f46e5`
- **Accent**: Purple (600) - `#9333ea`
- **Dark Mode**: Slate (900) - `#0f172a`
- **Light Background**: Slate (100) - `#f1f5f9`

### Adding AI Enhancement

The `✨ AI Enhance` buttons are placeholders. Integrate your AI API:

```typescript
const handleAIEnhance = async (text: string) => {
  const response = await fetch('YOUR_AI_API_ENDPOINT', {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
  const enhanced = await response.json();
  return enhanced.text;
};
```

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
