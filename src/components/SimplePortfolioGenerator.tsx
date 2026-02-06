                                                                      import React, { useState } from 'react';
import { Download, User, Briefcase, Award, Plus, Trash2, Eye } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  technologies: string;
  link: string;
}

interface PortfolioData {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  about: string;
  skills: string[];
  projects: Project[];
}

type Theme = 'dark' | 'light' | 'colorful';

export const SimplePortfolioGenerator: React.FC = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    name: '',
    title: '',
    email: '',
    phone: '',
    github: '',
    linkedin: '',
    about: '',
    skills: [],
    projects: [],
  });

  const [currentSkill, setCurrentSkill] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<Theme>('light');
  const [activeStep, setActiveStep] = useState(0);

  const addSkill = () => {
    if (currentSkill.trim()) {
      setPortfolioData({
        ...portfolioData,
        skills: [...portfolioData.skills, currentSkill.trim()],
      });
      setCurrentSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setPortfolioData({
      ...portfolioData,
      skills: portfolioData.skills.filter((_, i) => i !== index),
    });
  };

  const addProject = () => {
    setPortfolioData({
      ...portfolioData,
      projects: [
        ...portfolioData.projects,
        { name: '', description: '', technologies: '', link: '' },
      ],
    });
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    const updatedProjects = [...portfolioData.projects];
    updatedProjects[index][field] = value;
    setPortfolioData({ ...portfolioData, projects: updatedProjects });
  };

  const removeProject = (index: number) => {
    setPortfolioData({
      ...portfolioData,
      projects: portfolioData.projects.filter((_, i) => i !== index),
    });
  };

  const generateHTML = () => {
    const themeStyles = {
      dark: {
        bodyBg: '#0f172a',
        textColor: '#e2e8f0',
        headingColor: '#f8fafc',
        accentColor: '#10b981',
        sectionBg: '#1e293b',
        borderColor: '#334155',
      },
      light: {
        bodyBg: '#f8fafc',
        textColor: '#0f172a',
        headingColor: '#0f172a',
        accentColor: '#059669',
        sectionBg: '#ffffff',
        borderColor: '#e2e8f0',
      },
      colorful: {
        bodyBg: '#fef3c7',
        textColor: '#78350f',
        headingColor: '#78350f',
        accentColor: '#92400e',
        sectionBg: '#fffbeb',
        borderColor: '#fde68a',
      },
    };

    const theme = themeStyles[selectedTheme];

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${portfolioData.name || 'Portfolio'}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            line-height: 1.8;
            color: ${theme.textColor};
            background: ${theme.bodyBg};
            font-weight: 300;
            letter-spacing: 0.01em;
        }
        
        /* Scroll Progress Bar */
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 1px;
            background: ${theme.accentColor};
            z-index: 1000;
            transition: width 0.1s ease;
        }
        
        /* Navigation */
        nav {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: ${theme.sectionBg};
            border-bottom: 0.5px solid ${theme.borderColor};
            padding: 1.5rem 0;
            z-index: 999;
            transform: translateY(0);
            transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        nav.hidden {
            transform: translateY(-100%);
        }
        
        nav .container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 3rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        nav .logo {
            font-family: 'Cormorant Garamond', serif;
            font-size: 1.5rem;
            font-weight: 600;
            color: ${theme.headingColor};
            letter-spacing: -0.02em;
        }
        
        nav .nav-links {
            display: flex;
            gap: 2.5rem;
            list-style: none;
        }
        
        nav .nav-links a {
            color: ${theme.textColor};
            text-decoration: none;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 400;
            transition: color 0.3s ease;
        }
        
        nav .nav-links a:hover {
            color: ${theme.accentColor};
        }
        
        /* Container */
        .container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 3rem;
        }
        
        /* Hero Section */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 6rem 0;
        }
        
        .hero-grid {
            display: grid;
            grid-template-columns: 7fr 5fr;
            gap: 6rem;
            align-items: center;
        }
        
        .hero h1 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 5rem;
            font-weight: 300;
            line-height: 1.1;
            color: ${theme.headingColor};
            letter-spacing: -0.03em;
            margin-bottom: 1.5rem;
        }
        
        .hero .subtitle {
            font-family: 'Cormorant Garamond', serif;
            font-style: italic;
            font-size: 1.75rem;
            color: ${theme.textColor};
            opacity: 0.8;
            margin-bottom: 2rem;
        }
        
        .hero .contact-info {
            display: flex;
            gap: 2rem;
            margin-top: 2rem;
        }
        
        .hero .contact-info a {
            color: ${theme.accentColor};
            text-decoration: none;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            border-bottom: 1px solid transparent;
            transition: border-color 0.3s ease;
        }
        
        .hero .contact-info a:hover {
            border-bottom-color: ${theme.accentColor};
        }
        
        /* Section */
        section {
            padding: 6rem 0;
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        section:nth-child(2) { animation-delay: 0.1s; }
        section:nth-child(3) { animation-delay: 0.2s; }
        section:nth-child(4) { animation-delay: 0.3s; }
        
        .section-header {
            display: grid;
            grid-template-columns: 4fr 8fr;
            gap: 4rem;
            margin-bottom: 4rem;
            padding-bottom: 2rem;
            border-bottom: 0.5px solid ${theme.borderColor};
        }
        
        .section-header h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 3rem;
            font-weight: 400;
            color: ${theme.headingColor};
            letter-spacing: -0.02em;
            line-height: 1.2;
        }
        
        .section-header .subtitle {
            font-size: 1rem;
            opacity: 0.7;
            padding-top: 0.5rem;
        }
        
        /* About */
        .about-text {
            max-width: 48rem;
            font-size: 1.125rem;
            line-height: 1.9;
            color: ${theme.textColor};
            opacity: 0.9;
        }
        
        /* Skills */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 1rem;
        }
        
        .skill {
            padding: 1.25rem 1.5rem;
            background: ${theme.sectionBg};
            border: 0.5px solid ${theme.borderColor};
            text-align: center;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 400;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }
        
        .skill::before {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 0;
            background: ${theme.accentColor};
            transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: -1;
        }
        
        .skill:hover {
            color: ${theme.bodyBg};
            border-color: ${theme.accentColor};
        }
        
        .skill:hover::before {
            height: 100%;
        }
        
        /* Projects */
        .projects {
            display: grid;
            gap: 4rem;
        }
        
        .project {
            padding: 3rem 0;
            border-top: 0.5px solid ${theme.borderColor};
            position: relative;
        }
        
        .project:first-child {
            border-top: none;
        }
        
        .project-info h3 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 2rem;
            font-weight: 600;
            color: ${theme.headingColor};
            margin-bottom: 1rem;
            letter-spacing: -0.01em;
        }
        
        .project-info p {
            font-size: 1rem;
            line-height: 1.8;
            margin-bottom: 2rem;
            opacity: 0.8;
        }
        
        .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 2rem;
        }
        
        .tech-tag {
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            padding: 0.5rem 1rem;
            border: 0.5px solid ${theme.borderColor};
            color: ${theme.textColor};
            opacity: 0.7;
        }
        
        .project-link {
            display: inline-block;
            color: ${theme.accentColor};
            text-decoration: none;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            border-bottom: 1px solid ${theme.accentColor};
            transition: opacity 0.3s ease;
        }
        
        .project-link:hover {
            opacity: 0.7;
        }
        
        /* Footer */
        footer {
            padding: 4rem 0;
            border-top: 0.5px solid ${theme.borderColor};
            margin-top: 6rem;
        }
        
        footer .container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        footer p {
            font-size: 0.875rem;
            opacity: 0.6;
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }
        
        /* Responsive */
        @media (max-width: 1024px) {
            .hero-grid,
            .section-header,
            .project {
                grid-template-columns: 1fr;
                gap: 2rem;
            }
            
            .hero h1 {
                font-size: 3.5rem;
            }
            
            nav .nav-links {
                gap: 1.5rem;
            }
        }
        
        @media (max-width: 768px) {
            .container {
                padding: 0 1.5rem;
            }
            
            nav .container {
                padding: 0 1.5rem;
            }
            
            .hero h1 {
                font-size: 2.5rem;
            }
            
            .section-header h2 {
                font-size: 2rem;
            }
            
            section {
                padding: 4rem 0;
            }
            
            nav .nav-links {
                display: none;
            }
        }
    </style>
    <script>
        // Scroll Progress
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercentage = (scrollTop / scrollHeight) * 100;
            document.querySelector('.scroll-progress').style.width = scrollPercentage + '%';
        });
        
        // Hide/Show Nav on Scroll
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                nav.classList.add('hidden');
            } else {
                nav.classList.remove('hidden');
            }
            lastScrollTop = scrollTop;
        });
        
        // Smooth Scroll for Navigation Links
        document.addEventListener('DOMContentLoaded', () => {
            const navLinks = document.querySelectorAll('nav .nav-links a');
            
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href').substring(1);
                    const targetSection = document.getElementById(targetId);
                    
                    if (targetSection) {
                        const navHeight = document.querySelector('nav').offsetHeight;
                        const targetPosition = targetSection.offsetTop - navHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });
    </script>
</head>
<body>
    <div class="scroll-progress"></div>
    
    <nav>
        <div class="container">
            <div class="logo">${portfolioData.name || 'Portfolio'}</div>
            <ul class="nav-links">
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Expertise</a></li>
                <li><a href="#projects">Work</a></li>
            </ul>
        </div>
    </nav>
    
    <div class="container">
        <section class="hero">
            <div class="hero-grid">
                <div>
                    <h1>${portfolioData.name || 'Your Name'}</h1>
                    <p class="subtitle">${portfolioData.title || 'Your Professional Title'}</p>
                    <div class="contact-info">
                        ${portfolioData.email ? `<a href="mailto:${portfolioData.email}">${portfolioData.email}</a>` : ''}
                        ${portfolioData.phone ? `<a href="tel:${portfolioData.phone}">${portfolioData.phone}</a>` : ''}
                        ${portfolioData.github ? `<a href="${portfolioData.github}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
                        ${portfolioData.linkedin ? `<a href="${portfolioData.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>` : ''}
                    </div>
                </div>
            </div>
        </section>
        
        ${portfolioData.about ? `
        <section id="about">
            <div class="section-header">
                <h2>About</h2>
                <div class="subtitle">A Brief Introduction</div>
            </div>
            <p class="about-text">${portfolioData.about}</p>
        </section>
        ` : ''}
        
        ${portfolioData.skills.length > 0 ? `
        <section id="skills">
            <div class="section-header">
                <h2>Expertise</h2>
                <div class="subtitle">Core Competencies</div>
            </div>
            <div class="skills-grid">
                ${portfolioData.skills.map(skill => `<div class="skill">${skill}</div>`).join('')}
            </div>
        </section>
        ` : ''}
        
        ${portfolioData.projects.length > 0 ? `
        <section id="projects">
            <div class="section-header">
                <h2>Selected<br>Works</h2>
                <div class="subtitle">Featured Projects</div>
            </div>
            <div class="projects">
                ${portfolioData.projects.map((project, _index) => `
                    <div class="project">
                        <div class="project-info">
                            <h3>${project.name || 'Untitled Project'}</h3>
                            <p>${project.description || 'No description provided.'}</p>
                            ${project.technologies ? `
                                <div class="tech-stack">
                                    ${project.technologies.split(',').map(tech => 
                                        `<span class="tech-tag">${tech.trim()}</span>`
                                    ).join('')}
                                </div>
                            ` : ''}
                            ${project.link ? `<a href="${project.link}" target="_blank" class="project-link">View Project →</a>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
    </div>
    
    <footer>
        <div class="container">
            <p>© ${new Date().getFullYear()} ${portfolioData.name || 'Your Name'}</p>
            <p>Designed with Care</p>
        </div>
    </footer>
</body>
</html>`;
  };

  const downloadPortfolio = () => {
    const html = generateHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${portfolioData.name.replace(/\s+/g, '_') || 'portfolio'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-screen w-80 bg-gradient-to-b from-slate-900/95 via-slate-900/98 to-black backdrop-blur-xl border-r border-slate-800/50 p-8 flex flex-col z-50 shadow-2xl">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">✨</span>
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Portfolio</h1>
            </div>
          </div>
          <p className="text-gray-500 text-sm font-medium ml-1">Professional Generator Studio</p>
        </div>
        
        {/* Step Navigation */}
        <nav className="flex-1 space-y-3">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Progress</span>
              <span className="text-xs font-bold text-purple-400">{activeStep + 1}/4</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out"
                style={{ width: `${((activeStep + 1) / 4) * 100}%` }}
              />
            </div>
          </div>
          {['Basic Info', 'Skills', 'Projects', 'Preview'].map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`group w-full text-left px-5 py-4 rounded-xl transition-all duration-300 relative overflow-hidden ${
                activeStep === idx
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-slate-800/70 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-4 relative z-10">
                <span className={`text-sm font-black w-7 h-7 rounded-lg flex items-center justify-center ${
                  activeStep === idx 
                    ? 'bg-white/20 text-white' 
                    : idx < activeStep 
                      ? 'bg-purple-500/20 text-purple-400' 
                      : 'bg-slate-800 text-gray-500'
                }`}>
                  {idx < activeStep && activeStep !== idx ? '✓' : idx + 1}
                </span>
                <span className="font-semibold">{step}</span>
              </div>
              {activeStep === idx && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-xl" />
              )}
            </button>
          ))}
        </nav>

        {/* Theme Selector */}
        <div className="mt-8 pt-8 border-t border-slate-800/50">
          <p className="text-xs text-gray-500 uppercase mb-4 tracking-wider font-bold flex items-center gap-2">
            <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
            Portfolio Theme
          </p>
          <div className="space-y-2">
            {[
              { value: 'dark', label: 'Dark', icon: '🌙', gradient: 'from-slate-800 to-slate-900' },
              { value: 'light', label: 'Light', icon: '☀️', gradient: 'from-blue-50 to-indigo-100' },
              { value: 'colorful', label: 'Colorful', icon: '🎨', gradient: 'from-amber-200 to-yellow-300' }
            ].map((theme) => (
              <button
                key={theme.value}
                onClick={() => setSelectedTheme(theme.value as Theme)}
                className={`group w-full px-4 py-3 rounded-lg text-left transition-all flex items-center gap-3 ${
                  selectedTheme === theme.value
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg shadow-purple-500/20'
                    : 'bg-slate-800/50 text-gray-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="text-xl group-hover:scale-110 transition-transform">{theme.icon}</span>
                <span className="font-semibold">{theme.label}</span>
                {selectedTheme === theme.value && <span className="ml-auto text-sm">✓</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Download Button */}
        <button
          onClick={downloadPortfolio}
          disabled={!portfolioData.name || !portfolioData.title}
          className="mt-6 w-full px-6 py-4 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none flex items-center justify-center gap-2 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Download className="w-5 h-5 relative z-10 group-hover:animate-bounce" />
          <span className="relative z-10">Download Portfolio</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="ml-80 min-h-screen relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
        <div className="max-w-6xl mx-auto px-16 py-16 relative z-10">
          {/* Step 0: Basic Info */}
          {activeStep === 0 && (
            <div className="animate-fade-in">
              <div className="mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
                  <User className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Step 1 of 4</span>
                </div>
                <h2 className="text-6xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">Basic Information</h2>
                <p className="text-gray-500 text-xl font-medium">Let's start with your personal details</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 max-w-5xl">
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={portfolioData.name}
                    onChange={(e) => setPortfolioData({ ...portfolioData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    Professional Title *
                  </label>
                  <input
                    type="text"
                    value={portfolioData.title}
                    onChange={(e) => setPortfolioData({ ...portfolioData, title: e.target.value })}
                    placeholder="Full Stack Developer"
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                    Email
                  </label>
                  <input
                    type="email"
                    value={portfolioData.email}
                    onChange={(e) => setPortfolioData({ ...portfolioData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={portfolioData.phone}
                    onChange={(e) => setPortfolioData({ ...portfolioData, phone: e.target.value })}
                    placeholder="+1 234 567 890"
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    GitHub
                  </label>
                  <input
                    type="url"
                    value={portfolioData.github}
                    onChange={(e) => setPortfolioData({ ...portfolioData, github: e.target.value })}
                    placeholder="https://github.com/username"
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    LinkedIn
                  </label>
                  <input
                    type="url"
                    value={portfolioData.linkedin}
                    onChange={(e) => setPortfolioData({ ...portfolioData, linkedin: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    About Me
                  </label>
                  <textarea
                    value={portfolioData.about}
                    onChange={(e) => setPortfolioData({ ...portfolioData, about: e.target.value })}
                    placeholder="Tell us about yourself, your experience, and what makes you unique..."
                    rows={6}
                    className="w-full px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg resize-none font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                </div>
              </div>
              
              <button
                onClick={() => setActiveStep(1)}
                className="mt-16 px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group"
              >
                <span>Continue to Skills</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          )}

          {/* Step 1: Skills */}
          {activeStep === 1 && (
            <div className="animate-fade-in">
              <div className="mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
                  <Award className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Step 2 of 4</span>
                </div>
                <h2 className="text-6xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">Skills & Expertise</h2>
                <p className="text-gray-500 text-xl font-medium">Add the skills that make you stand out</p>
              </div>
              
              <div className="max-w-5xl">
                <div className="flex gap-4 mb-10">
                  <input
                    type="text"
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    placeholder="Add a skill (e.g., React, Python, UI/UX Design)"
                    className="flex-1 px-6 py-5 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-900 transition-all text-white placeholder-gray-500 text-lg font-medium backdrop-blur-sm hover:border-slate-600"
                  />
                  <button
                    onClick={addSkill}
                    className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add Skill
                  </button>
                </div>
                
                {portfolioData.skills.length > 0 ? (
                  <div className="mb-16">
                    <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-6 flex items-center gap-2">
                      <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
                      Your Skills ({portfolioData.skills.length})
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      {portfolioData.skills.map((skill, index) => (
                        <div
                          key={index}
                          className="group relative px-6 py-4 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-xl flex items-center justify-between hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
                        >
                          <span className="text-white font-semibold">{skill}</span>
                          <button
                            onClick={() => removeSkill(index)}
                            className="opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all ml-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mb-16 p-12 border-2 border-dashed border-slate-800 rounded-xl text-center">
                    <Award className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">No skills added yet. Add your first skill above!</p>
                  </div>
                )}
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveStep(0)}
                  className="px-10 py-5 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="group-hover:-translate-x-1 transition-transform">←</span>
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setActiveStep(2)}
                  className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group"
                >
                  <span>Continue to Projects</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Projects */}
          {activeStep === 2 && (
            <div className="animate-fade-in">
              <div className="mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Step 3 of 4</span>
                </div>
                <h2 className="text-6xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">Your Projects</h2>
                <p className="text-gray-500 text-xl font-medium">Showcase the work you're proud of</p>
              </div>
              
              <div className="max-w-6xl">
                <button
                  onClick={addProject}
                  className="w-full px-8 py-8 bg-gradient-to-br from-slate-900/50 to-slate-800/50 border-2 border-dashed border-slate-700/50 rounded-xl hover:border-purple-500/50 hover:bg-slate-900/70 transition-all duration-300 flex items-center justify-center gap-3 text-gray-400 hover:text-white font-bold mb-10 group"
                >
                  <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                  <span className="text-lg">Add New Project</span>
                </button>

                <div className="space-y-6 mb-16">
                  {portfolioData.projects.map((project, index) => (
                    <div key={index} className="group p-8 bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300">
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-black text-white">
                            {index + 1}
                          </div>
                          <h3 className="text-xl font-bold text-white">Project {index + 1}</h3>
                        </div>
                        <button
                          onClick={() => removeProject(index)}
                          className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Project Name</label>
                          <input
                            type="text"
                            value={project.name}
                            onChange={(e) => updateProject(index, 'name', e.target.value)}
                            placeholder="E-commerce Platform"
                            className="w-full px-5 py-4 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-950 transition-all text-white placeholder-gray-500 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</label>
                          <textarea
                            value={project.description}
                            onChange={(e) => updateProject(index, 'description', e.target.value)}
                            placeholder="Describe what makes this project special..."
                            rows={3}
                            className="w-full px-5 py-4 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-950 transition-all text-white placeholder-gray-500 resize-none font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Technologies</label>
                          <input
                            type="text"
                            value={project.technologies}
                            onChange={(e) => updateProject(index, 'technologies', e.target.value)}
                            placeholder="React, Node.js, MongoDB (comma separated)"
                            className="w-full px-5 py-4 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-950 transition-all text-white placeholder-gray-500 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Project Link (Optional)</label>
                          <input
                            type="url"
                            value={project.link}
                            onChange={(e) => updateProject(index, 'link', e.target.value)}
                            placeholder="https://project-demo.com"
                            className="w-full px-5 py-4 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-slate-950 transition-all text-white placeholder-gray-500 font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={() => setActiveStep(1)}
                    className="px-10 py-5 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    <span>Back to Skills</span>
                  </button>
                  <button
                    onClick={() => setActiveStep(3)}
                    className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group"
                  >
                    <span>Preview Portfolio</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {activeStep === 3 && (
            <div className="animate-fade-in">
              <div className="mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Step 4 of 4</span>
                </div>
                <h2 className="text-6xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">Preview & Download</h2>
                <p className="text-gray-500 text-xl font-medium">Your professional portfolio is ready!</p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-900/30 to-slate-800/30 rounded-2xl p-6 border border-slate-700/50 mb-10 backdrop-blur-sm">
                <iframe
                  srcDoc={generateHTML()}
                  className="w-full h-[calc(100vh-320px)] bg-white rounded-xl shadow-2xl"
                  title="Portfolio Preview"
                />
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveStep(2)}
                  className="px-10 py-5 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="group-hover:-translate-x-1 transition-transform">←</span>
                  <span>Back to Projects</span>
                </button>
                <button
                  onClick={downloadPortfolio}
                  disabled={!portfolioData.name || !portfolioData.title}
                  className="flex-1 px-10 py-5 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Download className="w-6 h-6 relative z-10 group-hover:animate-bounce" />
                  <span className="relative z-10 text-lg">Download Portfolio</span>
                </button>
              </div>
              
              {(!portfolioData.name || !portfolioData.title) && (
                <div className="mt-6 p-5 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-red-400 font-semibold text-center flex items-center justify-center gap-2">
                    <span>⚠️</span>
                    <span>Please add your name and professional title to download your portfolio</span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
