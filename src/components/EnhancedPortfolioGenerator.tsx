import React, { useState } from 'react';
import { 
  Download, User, Briefcase, Award, Plus, Trash2, Eye, 
  Sparkles, Palette, FileCode, FileText, 
  Loader2, Check, X, Github, Linkedin, Mail, Phone, Globe
} from 'lucide-react';
import { exportAsHTML, downloadHTML } from '../utils/exportHTML';
import { exportAsReact, downloadReact } from '../utils/exportReact';
import { exportAsPDF } from '../utils/exportPDF';
import type { PortfolioData, Education, Experience, Certification } from '../types/portfolio';
import aiClient from '../services/aiClient';

type Step = 'personal' | 'about' | 'skills' | 'education' | 'experience' | 'projects' | 'certifications' | 'preview';

export const EnhancedPortfolioGenerator: React.FC = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    name: '',
    title: '',
    about: '',
    skills: [],
    projects: [],
    socialLinks: {
      email: '',
      phone: '',
      github: '',
      linkedin: '',
      twitter: '',
      website: ''
    },
    education: [],
    experience: [],
    certifications: []
  });

  const [currentStep, setCurrentStep] = useState<Step>('personal');
  const [currentSkill, setCurrentSkill] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('minimal');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const steps: { id: Step; label: string; icon: any }[] = [
    { id: 'personal', label: 'Basic Info', icon: User },
    { id: 'about', label: 'Introduction', icon: FileText },
    { id: 'skills', label: 'Skills & Tools', icon: Award },
    { id: 'projects', label: 'Projects', icon: FileCode },
    { id: 'experience', label: 'Work & Experience', icon: Briefcase },
    { id: 'education', label: 'Background', icon: Briefcase },
    { id: 'certifications', label: 'Achievements', icon: Award },
    { id: 'preview', label: 'Preview & Export', icon: Eye }
  ];

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEnhanceBio = async () => {
    if (!portfolioData.about.trim()) {
      showNotification('error', 'Please write something first!');
      return;
    }

    setIsEnhancing(true);
    try {
      const enhanced = await aiClient.enhanceBio(portfolioData.about);
      setPortfolioData({ ...portfolioData, about: enhanced });
      showNotification('success', 'Bio enhanced successfully!');
    } catch (error) {
      showNotification('error', 'Failed to enhance bio');
    } finally {
      setIsEnhancing(false);
    }
  };

  const addSkill = () => {
    if (currentSkill.trim()) {
      setPortfolioData({
        ...portfolioData,
        skills: [...portfolioData.skills, currentSkill.trim()]
      });
      setCurrentSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setPortfolioData({
      ...portfolioData,
      skills: portfolioData.skills.filter((_, i) => i !== index)
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    setPortfolioData({
      ...portfolioData,
      education: [...(portfolioData.education || []), newEdu]
    });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: []
    };
    setPortfolioData({
      ...portfolioData,
      experience: [...(portfolioData.experience || []), newExp]
    });
  };

  const addProject = () => {
    setPortfolioData({
      ...portfolioData,
      projects: [
        ...portfolioData.projects,
        { id: Date.now().toString(), name: '', description: '', technologies: '', featured: false }
      ]
    });
  };

  const addCertification = () => {
    const newCert: Certification = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      date: ''
    };
    setPortfolioData({
      ...portfolioData,
      certifications: [...(portfolioData.certifications || []), newCert]
    });
  };

  const handleExport = (format: 'html' | 'react' | 'pdf') => {
    try {
      const filename = `${portfolioData.name.toLowerCase().replace(/\s+/g, '-')}-portfolio`;
      
      switch (format) {
        case 'html':
          const html = exportAsHTML(portfolioData, selectedTheme, true);
          downloadHTML(html, `${filename}.html`);
          showNotification('success', 'HTML exported successfully!');
          break;
        case 'react':
          const reactCode = exportAsReact(portfolioData);
          downloadReact(reactCode, 'Portfolio.tsx');
          showNotification('success', 'React component exported!');
          break;
        case 'pdf':
          exportAsPDF(portfolioData, selectedTheme, false);
          showNotification('success', 'Opening PDF preview...');
          break;
      }
    } catch (error) {
      showNotification('error', `Failed to export ${format.toUpperCase()}`);
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border-2 border-purple-200 dark:border-purple-700">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <User className="text-purple-600" size={24} />
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={portfolioData.name}
              onChange={(e) => setPortfolioData({ ...portfolioData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Professional Title *
            </label>
            <input
              type="text"
              value={portfolioData.title}
              onChange={(e) => setPortfolioData({ ...portfolioData, title: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="e.g., Creative Designer | Full Stack Developer | Digital Artist"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Mail size={16} />
              Email
            </label>
            <input
              type="email"
              value={portfolioData.socialLinks.email}
              onChange={(e) => setPortfolioData({
                ...portfolioData,
                socialLinks: { ...portfolioData.socialLinks, email: e.target.value }
              })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Phone size={16} />
              Phone
            </label>
            <input
              type="tel"
              value={portfolioData.socialLinks.phone}
              onChange={(e) => setPortfolioData({
                ...portfolioData,
                socialLinks: { ...portfolioData.socialLinks, phone: e.target.value }
              })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="+1 234 567 8900"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Github size={16} />
              GitHub
            </label>
            <input
              type="url"
              value={portfolioData.socialLinks.github}
              onChange={(e) => setPortfolioData({
                ...portfolioData,
                socialLinks: { ...portfolioData.socialLinks, github: e.target.value }
              })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="https://github.com/username"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Linkedin size={16} />
              LinkedIn
            </label>
            <input
              type="url"
              value={portfolioData.socialLinks.linkedin}
              onChange={(e) => setPortfolioData({
                ...portfolioData,
                socialLinks: { ...portfolioData.socialLinks, linkedin: e.target.value }
              })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Globe size={16} />
              Website
            </label>
            <input
              type="url"
              value={portfolioData.socialLinks.website}
              onChange={(e) => setPortfolioData({
                ...portfolioData,
                socialLinks: { ...portfolioData.socialLinks, website: e.target.value }
              })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border-2 border-blue-200 dark:border-blue-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <FileText className="text-blue-600" size={24} />
            About Me
          </h3>
          <button
            onClick={handleEnhanceBio}
            disabled={isEnhancing || !portfolioData.about.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEnhancing ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Enhancing...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Enhance with AI
              </>
            )}
          </button>
        </div>

        <textarea
          value={portfolioData.about}
          onChange={(e) => setPortfolioData({ ...portfolioData, about: e.target.value })}
          rows={8}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
          placeholder="Introduce yourself! Share your passion, creative vision, expertise, and what makes your work unique. This is your story - make it compelling!"
        />
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          💡 Tip: Showcase your personality and unique value. Then use AI to polish it!
        </p>
      </div>
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border-2 border-green-200 dark:border-green-700">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <Award className="text-green-600" size={24} />
          Skills & Technologies
        </h3>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={currentSkill}
            onChange={(e) => setCurrentSkill(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
            placeholder="e.g., React, UI/UX Design, Python, Photography, 3D Modeling..."
          />
          <button
            onClick={addSkill}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {portfolioData.skills.map((skill, index) => (
            <div
              key={index}
              className="group px-4 py-2 bg-white dark:bg-gray-800 border-2 border-green-200 dark:border-green-700 rounded-full flex items-center gap-2 hover:border-green-500 transition-all"
            >
              <span className="text-gray-800 dark:text-white font-medium">{skill}</span>
              <button
                onClick={() => removeSkill(index)}
                className="text-red-500 hover:text-red-700 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>

        {portfolioData.skills.length === 0 && (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No skills added yet. Add your first skill above!
          </p>
        )}
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <FileCode className="text-orange-600" size={24} />
          Projects
        </h3>
        <button
          onClick={addProject}
          className="px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Add Project
        </button>
      </div>

      {portfolioData.projects.map((project, index) => (
        <div
          key={project.id}
          className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-6 rounded-xl border-2 border-orange-200 dark:border-orange-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800 dark:text-white">Project {index + 1}</h4>
            <button
              onClick={() => setPortfolioData({
                ...portfolioData,
                projects: portfolioData.projects.filter((_, i) => i !== index)
              })}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={project.name}
              onChange={(e) => {
                const updated = [...portfolioData.projects];
                updated[index].name = e.target.value;
                setPortfolioData({ ...portfolioData, projects: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Project Name"
            />

            <textarea
              value={project.description}
              onChange={(e) => {
                const updated = [...portfolioData.projects];
                updated[index].description = e.target.value;
                setPortfolioData({ ...portfolioData, projects: updated });
              }}
              rows={3}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all resize-none"
              placeholder="What did you build? What problem does it solve? What impact did it have?"
            />

            <input
              type="text"
              value={project.technologies}
              onChange={(e) => {
                const updated = [...portfolioData.projects];
                updated[index].technologies = e.target.value;
                setPortfolioData({ ...portfolioData, projects: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Technologies (comma-separated)"
            />

            <input
              type="url"
              value={project.link}
              onChange={(e) => {
                const updated = [...portfolioData.projects];
                updated[index].link = e.target.value;
                setPortfolioData({ ...portfolioData, projects: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Project URL"
            />
          </div>
        </div>
      ))}

      {portfolioData.projects.length === 0 && (
        <div className="bg-gray-50 dark:bg-gray-800 p-12 rounded-xl text-center">
          <FileCode className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No projects added yet. Showcase your best work!
          </p>
        </div>
      )}
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <Award className="text-indigo-600" size={24} />
          Education & Background
        </h3>
        <button
          onClick={addEducation}
          className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Add Education
        </button>
      </div>

      {(portfolioData.education || []).map((edu, index) => (
        <div
          key={edu.id}
          className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 p-6 rounded-xl border-2 border-indigo-200 dark:border-indigo-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800 dark:text-white">Education {index + 1}</h4>
            <button
              onClick={() => setPortfolioData({
                ...portfolioData,
                education: (portfolioData.education || []).filter((_, i) => i !== index)
              })}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={edu.institution}
              onChange={(e) => {
                const updated = [...(portfolioData.education || [])];
                updated[index].institution = e.target.value;
                setPortfolioData({ ...portfolioData, education: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              placeholder="Institution Name"
            />

            <input
              type="text"
              value={edu.degree}
              onChange={(e) => {
                const updated = [...(portfolioData.education || [])];
                updated[index].degree = e.target.value;
                setPortfolioData({ ...portfolioData, education: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              placeholder="Degree (e.g., Bachelor's, Master's)"
            />

            <input
              type="text"
              value={edu.field}
              onChange={(e) => {
                const updated = [...(portfolioData.education || [])];
                updated[index].field = e.target.value;
                setPortfolioData({ ...portfolioData, education: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              placeholder="Field of Study"
            />

            <input
              type="text"
              value={edu.grade || ''}
              onChange={(e) => {
                const updated = [...(portfolioData.education || [])];
                updated[index].grade = e.target.value;
                setPortfolioData({ ...portfolioData, education: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              placeholder="Grade/GPA (optional)"
            />

            <input
              type="text"
              value={edu.startDate}
              onChange={(e) => {
                const updated = [...(portfolioData.education || [])];
                updated[index].startDate = e.target.value;
                setPortfolioData({ ...portfolioData, education: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              placeholder="Start Date (e.g., Aug 2020)"
            />

            <input
              type="text"
              value={edu.endDate}
              onChange={(e) => {
                const updated = [...(portfolioData.education || [])];
                updated[index].endDate = e.target.value;
                setPortfolioData({ ...portfolioData, education: updated });
              }}
              disabled={edu.current}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all disabled:opacity-50"
              placeholder="End Date (e.g., May 2024)"
            />
          </div>

          <div className="mt-4">
            <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={edu.current}
                onChange={(e) => {
                  const updated = [...(portfolioData.education || [])];
                  updated[index].current = e.target.checked;
                  setPortfolioData({ ...portfolioData, education: updated });
                }}
                className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-sm font-medium">Currently studying here</span>
            </label>
          </div>

          <textarea
            value={edu.description}
            onChange={(e) => {
              const updated = [...(portfolioData.education || [])];
              updated[index].description = e.target.value;
              setPortfolioData({ ...portfolioData, education: updated });
            }}
            rows={3}
            className="w-full mt-4 px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none"
            placeholder="Description (optional)"
          />
        </div>
      ))}

      {(!portfolioData.education || portfolioData.education.length === 0) && (
        <div className="bg-gray-50 dark:bg-gray-800 p-12 rounded-xl text-center">
          <Award className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No education added yet. Add your academic background!
          </p>
        </div>
      )}
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <Briefcase className="text-teal-600" size={24} />
          Work Experience
        </h3>
        <button
          onClick={addExperience}
          className="px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Add Experience
        </button>
      </div>

      {(portfolioData.experience || []).map((exp, index) => (
        <div
          key={exp.id}
          className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 p-6 rounded-xl border-2 border-teal-200 dark:border-teal-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800 dark:text-white">Experience {index + 1}</h4>
            <button
              onClick={() => setPortfolioData({
                ...portfolioData,
                experience: (portfolioData.experience || []).filter((_, i) => i !== index)
              })}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={exp.role}
              onChange={(e) => {
                const updated = [...(portfolioData.experience || [])];
                updated[index].role = e.target.value;
                setPortfolioData({ ...portfolioData, experience: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
              placeholder="Job Title"
            />

            <input
              type="text"
              value={exp.company}
              onChange={(e) => {
                const updated = [...(portfolioData.experience || [])];
                updated[index].company = e.target.value;
                setPortfolioData({ ...portfolioData, experience: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
              placeholder="Company Name"
            />

            <input
              type="text"
              value={exp.location}
              onChange={(e) => {
                const updated = [...(portfolioData.experience || [])];
                updated[index].location = e.target.value;
                setPortfolioData({ ...portfolioData, experience: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
              placeholder="Location"
            />

            <input
              type="text"
              value={exp.startDate}
              onChange={(e) => {
                const updated = [...(portfolioData.experience || [])];
                updated[index].startDate = e.target.value;
                setPortfolioData({ ...portfolioData, experience: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
              placeholder="Start Date"
            />

            <input
              type="text"
              value={exp.endDate}
              onChange={(e) => {
                const updated = [...(portfolioData.experience || [])];
                updated[index].endDate = e.target.value;
                setPortfolioData({ ...portfolioData, experience: updated });
              }}
              disabled={exp.current}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all disabled:opacity-50"
              placeholder="End Date"
            />
          </div>

          <div className="mt-4">
            <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) => {
                  const updated = [...(portfolioData.experience || [])];
                  updated[index].current = e.target.checked;
                  setPortfolioData({ ...portfolioData, experience: updated });
                }}
                className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm font-medium">Currently working here</span>
            </label>
          </div>

          <textarea
            value={exp.description}
            onChange={(e) => {
              const updated = [...(portfolioData.experience || [])];
              updated[index].description = e.target.value;
              setPortfolioData({ ...portfolioData, experience: updated });
            }}
            rows={3}
            className="w-full mt-4 px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all resize-none"
            placeholder="Job Description"
          />
        </div>
      ))}

      {(!portfolioData.experience || portfolioData.experience.length === 0) && (
        <div className="bg-gray-50 dark:bg-gray-800 p-12 rounded-xl text-center">
          <Briefcase className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No work experience added yet. Add your professional history!
          </p>
        </div>
      )}
    </div>
  );

  const renderCertifications = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <Award className="text-yellow-600" size={24} />
          Certifications & Awards
        </h3>
        <button
          onClick={addCertification}
          className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-amber-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Add Achievement
        </button>
      </div>

      {(portfolioData.certifications || []).map((cert, index) => (
        <div
          key={cert.id}
          className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 p-6 rounded-xl border-2 border-yellow-200 dark:border-yellow-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800 dark:text-white">Certification {index + 1}</h4>
            <button
              onClick={() => setPortfolioData({
                ...portfolioData,
                certifications: (portfolioData.certifications || []).filter((_, i) => i !== index)
              })}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={cert.name}
              onChange={(e) => {
                const updated = [...(portfolioData.certifications || [])];
                updated[index].name = e.target.value;
                setPortfolioData({ ...portfolioData, certifications: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
              placeholder="Certification Name"
            />

            <input
              type="text"
              value={cert.issuer}
              onChange={(e) => {
                const updated = [...(portfolioData.certifications || [])];
                updated[index].issuer = e.target.value;
                setPortfolioData({ ...portfolioData, certifications: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
              placeholder="Issuing Organization"
            />

            <input
              type="text"
              value={cert.date}
              onChange={(e) => {
                const updated = [...(portfolioData.certifications || [])];
                updated[index].date = e.target.value;
                setPortfolioData({ ...portfolioData, certifications: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
              placeholder="Date Issued (e.g., Jan 2024)"
            />

            <input
              type="url"
              value={cert.credentialUrl || ''}
              onChange={(e) => {
                const updated = [...(portfolioData.certifications || [])];
                updated[index].credentialUrl = e.target.value;
                setPortfolioData({ ...portfolioData, certifications: updated });
              }}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
              placeholder="Credential URL (optional)"
            />
          </div>
        </div>
      ))}

      {(!portfolioData.certifications || portfolioData.certifications.length === 0) && (
        <div className="bg-gray-50 dark:bg-gray-800 p-12 rounded-xl text-center">
          <Award className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No certifications added yet. Showcase your achievements!
          </p>
        </div>
      )}
    </div>
  );

  const renderPreview = () => {
    const getThemeColors = (theme: string) => {
      switch (theme) {
        case 'minimal':
          return { primary: '#1F2937', secondary: '#6B7280', accent: '#374151', bg: '#FFFFFF', text: '#111827' };
        case 'professional':
          return { primary: '#1E3A8A', secondary: '#475569', accent: '#334155', bg: '#F8FAFC', text: '#0F172A' };
        case 'executive':
          return { primary: '#0F172A', secondary: '#334155', accent: '#64748B', bg: '#F1F5F9', text: '#1E293B' };
        case 'corporate':
          return { primary: '#1E40AF', secondary: '#64748B', accent: '#475569', bg: '#FAFAFA', text: '#0F172A' };
        default:
          return { primary: '#1F2937', secondary: '#6B7280', accent: '#374151', bg: '#FFFFFF', text: '#111827' };
      }
    };

    const colors = getThemeColors(selectedTheme);

    return (
      <div className="space-y-6 animate-fade-in">
        {/* Theme Selector */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border-2 border-purple-200 dark:border-purple-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Palette className="text-purple-600" size={24} />
            Choose Your Theme
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { id: 'minimal', name: 'Minimal', desc: 'Black & White', gradient: 'from-gray-800 to-gray-600' },
              { id: 'professional', name: 'Professional', desc: 'Navy & Gray', gradient: 'from-blue-900 to-slate-600' },
              { id: 'executive', name: 'Executive', desc: 'Charcoal & Slate', gradient: 'from-slate-900 to-slate-600' },
              { id: 'corporate', name: 'Corporate', desc: 'Dark Blue', gradient: 'from-blue-800 to-slate-600' }
            ].map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                className={`relative p-5 rounded-xl border-2 transition-all overflow-hidden group ${
                  selectedTheme === theme.id
                    ? 'border-purple-600 shadow-xl scale-105'
                    : 'border-gray-300 dark:border-gray-600 hover:border-purple-400 hover:scale-102'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                <div className="relative">
                  <div className={`h-8 w-full rounded-lg bg-gradient-to-r ${theme.gradient} mb-3`}></div>
                  <div className="font-bold text-gray-800 dark:text-white mb-1">{theme.name}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{theme.desc}</div>
                  {selectedTheme === theme.id && (
                    <div className="absolute top-2 right-2">
                      <Check className="text-purple-600 bg-white rounded-full p-1" size={20} />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Preview */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border-2 border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Eye className="text-indigo-600" size={24} />
            Live Preview
          </h3>

          <div 
            className="w-full rounded-lg shadow-2xl overflow-hidden border-4"
            style={{ 
              backgroundColor: colors.bg,
              borderColor: colors.primary,
              minHeight: '500px'
            }}
          >
            <div className="p-8" style={{ backgroundColor: colors.bg }}>
              {/* Header */}
              <div className="mb-8 pb-6 border-b-2" style={{ borderColor: `${colors.primary}20` }}>
                <h1 className="text-4xl font-bold mb-2" style={{ color: colors.primary }}>
                  {portfolioData.name || 'Your Name'}
                </h1>
                <p className="text-xl mb-4" style={{ color: colors.secondary }}>
                  {portfolioData.title || 'Your Professional Title'}
                </p>
                <div className="flex flex-wrap gap-4 text-sm" style={{ color: colors.accent }}>
                  {portfolioData.socialLinks.email && (
                    <span>✉️ {portfolioData.socialLinks.email}</span>
                  )}
                  {portfolioData.socialLinks.phone && (
                    <span>📱 {portfolioData.socialLinks.phone}</span>
                  )}
                  {portfolioData.socialLinks.github && (
                    <span>🔗 GitHub</span>
                  )}
                  {portfolioData.socialLinks.linkedin && (
                    <span>💼 LinkedIn</span>
                  )}
                </div>
              </div>

              {/* About */}
              {portfolioData.about && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                    About Me
                  </h2>
                  <p className="leading-relaxed" style={{ color: colors.text }}>
                    {portfolioData.about}
                  </p>
                </div>
              )}

              {/* Skills */}
              {portfolioData.skills.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                    Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.skills.slice(0, 10).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-sm font-medium"
                        style={{
                          backgroundColor: `${colors.accent}20`,
                          color: colors.accent,
                          border: `2px solid ${colors.accent}40`
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                    {portfolioData.skills.length > 10 && (
                      <span className="px-3 py-1 text-sm" style={{ color: colors.secondary }}>
                        +{portfolioData.skills.length - 10} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Projects */}
              {portfolioData.projects.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {portfolioData.projects.slice(0, 3).map((project, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg border-2"
                        style={{
                          backgroundColor: `${colors.primary}05`,
                          borderColor: `${colors.primary}20`
                        }}
                      >
                        <h3 className="font-bold text-lg mb-2" style={{ color: colors.primary }}>
                          {project.name || `Project ${idx + 1}`}
                        </h3>
                        {project.description && (
                          <p className="text-sm mb-2" style={{ color: colors.text }}>
                            {project.description.substring(0, 100)}
                            {project.description.length > 100 ? '...' : ''}
                          </p>
                        )}
                        {project.technologies && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {project.technologies.split(',').slice(0, 5).map((tech, i) => (
                              <span
                                key={i}
                                className="text-xs px-2 py-1 rounded"
                                style={{
                                  backgroundColor: `${colors.accent}15`,
                                  color: colors.accent
                                }}
                              >
                                {tech.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    {portfolioData.projects.length > 3 && (
                      <p className="text-sm" style={{ color: colors.secondary }}>
                        +{portfolioData.projects.length - 3} more projects
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Education */}
              {(portfolioData.education || []).length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                    Education
                  </h2>
                  {(portfolioData.education || []).slice(0, 2).map((edu, idx) => (
                    <div key={idx} className="mb-3 border-l-4 pl-4" style={{ borderColor: colors.primary }}>
                      <h3 className="font-bold" style={{ color: colors.primary }}>
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </h3>
                      <p style={{ color: colors.secondary }}>{edu.institution}</p>
                      <p className="text-sm" style={{ color: colors.text }}>
                        {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Experience */}
              {(portfolioData.experience || []).length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                    Experience
                  </h2>
                  {(portfolioData.experience || []).slice(0, 2).map((exp, idx) => (
                    <div key={idx} className="mb-3 border-l-4 pl-4" style={{ borderColor: colors.primary }}>
                      <h3 className="font-bold" style={{ color: colors.primary }}>{exp.role}</h3>
                      <p style={{ color: colors.secondary }}>{exp.company} • {exp.location}</p>
                      <p className="text-sm mb-2" style={{ color: colors.text }}>
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
            ✨ This is a preview of your portfolio with the <strong className="capitalize">{selectedTheme}</strong> theme
          </p>
        </div>

        {/* Export Options */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border-2 border-blue-200 dark:border-blue-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Download className="text-blue-600" size={24} />
            Export Your Portfolio
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => handleExport('html')}
              className="group p-6 bg-white dark:bg-gray-800 rounded-lg border-2 border-purple-200 dark:border-purple-700 hover:border-purple-500 transition-all hover:shadow-xl"
            >
              <FileText className="text-purple-600 mb-3" size={32} />
              <h4 className="font-bold text-gray-800 dark:text-white mb-2">HTML Website</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Standalone website</p>
            </button>

            <button
              onClick={() => handleExport('react')}
              className="group p-6 bg-white dark:bg-gray-800 rounded-lg border-2 border-blue-200 dark:border-blue-700 hover:border-blue-500 transition-all hover:shadow-xl"
            >
              <FileCode className="text-blue-600 mb-3" size={32} />
              <h4 className="font-bold text-gray-800 dark:text-white mb-2">React Component</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">TypeScript code</p>
            </button>

            <button
              onClick={() => handleExport('pdf')}
              className="group p-6 bg-white dark:bg-gray-800 rounded-lg border-2 border-pink-200 dark:border-pink-700 hover:border-pink-500 transition-all hover:shadow-xl"
            >
            <Download className="text-pink-600 mb-3" size={32} />
            <Download className="text-pink-600 mb-3" size={32} />
            <h4 className="font-bold text-gray-800 dark:text-white mb-2">PDF Portfolio</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Print-ready format</p>
          </button>
        </div>
      </div>
    </div>
  );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'personal': return renderPersonalInfo();
      case 'about': return renderAbout();
      case 'skills': return renderSkills();
      case 'education': return renderEducation();
      case 'experience': return renderExperience();
      case 'projects': return renderProjects();
      case 'certifications': return renderCertifications();
      case 'preview': return renderPreview();
      default: return null;
    }
  };

  return (
    <div className="dark min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in ${
          notification.type === 'success' 
            ? 'bg-green-500 text-white' 
            : 'bg-red-500 text-white'
        }`}>
          {notification.type === 'success' ? <Check size={20} /> : <X size={20} />}
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Sparkles className="text-purple-400" size={36} />
                AI Portfolio Builder
              </h1>
              <p className="text-purple-200">Showcase your work, skills, and creativity to the world</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Sidebar - Steps */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 sticky top-4">
              <h3 className="text-white font-bold mb-4">Steps</h3>
              <div className="space-y-2">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = step.id === currentStep;
                  const stepIndex = steps.findIndex(s => s.id === currentStep);
                  const isCompleted = index < stepIndex;

                  return (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(step.id)}
                      className={`w-full p-3 rounded-lg flex items-center gap-3 transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                          : isCompleted
                          ? 'bg-green-500/20 text-green-300 hover:bg-green-500/30'
                          : 'bg-white/5 text-purple-200 hover:bg-white/10'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="text-sm font-medium">{step.label}</span>
                      {isCompleted && <Check size={16} className="ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-white/20">
              {renderStepContent()}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-white/20">
                <button
                  onClick={() => {
                    const currentIndex = steps.findIndex(s => s.id === currentStep);
                    if (currentIndex > 0) setCurrentStep(steps[currentIndex - 1].id);
                  }}
                  disabled={currentStep === 'personal'}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                <button
                  onClick={() => {
                    const currentIndex = steps.findIndex(s => s.id === currentStep);
                    if (currentIndex < steps.length - 1) setCurrentStep(steps[currentIndex + 1].id);
                  }}
                  disabled={currentStep === 'preview'}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedPortfolioGenerator;
