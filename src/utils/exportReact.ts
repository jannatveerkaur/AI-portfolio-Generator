import type { PortfolioData } from '../types/portfolio';

/**
 * Export portfolio as React component code
 * Generates a complete React component with TypeScript
 */
export function exportAsReact(data: PortfolioData): string {
  return generateReactComponent(data);
}

function generateReactComponent(data: PortfolioData): string {
  return `import React from 'react';

// Portfolio Data
const portfolioData = ${JSON.stringify(data, null, 2)};

// Component
const Portfolio: React.FC = () => {
  return (
    <div className="portfolio">
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1 className="name">{portfolioData.name}</h1>
          <p className="title">{portfolioData.title}</p>
          
          <div className="contact-links">
            {portfolioData.socialLinks.email && (
              <a href={\`mailto:\${portfolioData.socialLinks.email}\`}>
                {portfolioData.socialLinks.email}
              </a>
            )}
            {portfolioData.socialLinks.phone && (
              <a href={\`tel:\${portfolioData.socialLinks.phone}\`}>
                {portfolioData.socialLinks.phone}
              </a>
            )}
            {portfolioData.socialLinks.github && (
              <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
            {portfolioData.socialLinks.linkedin && (
              <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {portfolioData.socialLinks.twitter && (
              <a href={portfolioData.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            )}
            {portfolioData.socialLinks.website && (
              <a href={portfolioData.socialLinks.website} target="_blank" rel="noopener noreferrer">
                Website
              </a>
            )}
          </div>
        </div>
      </header>

      {/* About Section */}
      {portfolioData.about && (
        <section id="about" className="section">
          <div className="container">
            <h2>About Me</h2>
            <p className="about-text">{portfolioData.about}</p>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {portfolioData.skills.length > 0 && (
        <section id="skills" className="section">
          <div className="container">
            <h2>Skills</h2>
            <div className="skills-grid">
              {portfolioData.skills.map((skill, index) => (
                <div key={index} className="skill">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education Section */}
      {portfolioData.education && portfolioData.education.length > 0 && (
        <section id="education" className="section">
          <div className="container">
            <h2>Education</h2>
            <div className="timeline">
              {portfolioData.education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <h3>{edu.degree} in {edu.field}</h3>
                  <p className="meta">
                    {edu.institution} | {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                  </p>
                  {edu.description && <p>{edu.description}</p>}
                  {edu.grade && <p><strong>Grade:</strong> {edu.grade}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {portfolioData.experience && portfolioData.experience.length > 0 && (
        <section id="experience" className="section">
          <div className="container">
            <h2>Experience</h2>
            <div className="timeline">
              {portfolioData.experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <h3>{exp.role}</h3>
                  <p className="meta">
                    {exp.company} | {exp.location} | {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </p>
                  <p>{exp.description}</p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="achievements">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {portfolioData.projects.length > 0 && (
        <section id="projects" className="section">
          <div className="container">
            <h2>Projects</h2>
            <div className="projects-grid">
              {portfolioData.projects.map((project, index) => (
                <div key={index} className="project">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  
                  {project.technologies && (
                    <div className="tech-stack">
                      {project.technologies.split(',').map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {(project.link || project.githubLink) && (
                    <div className="project-links">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                          View Project →
                        </a>
                      )}
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                          GitHub →
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Certifications Section */}
      {portfolioData.certifications && portfolioData.certifications.length > 0 && (
        <section id="certifications" className="section">
          <div className="container">
            <h2>Certifications</h2>
            <div className="timeline">
              {portfolioData.certifications.map((cert, index) => (
                <div key={index} className="timeline-item">
                  <h3>{cert.name}</h3>
                  <p className="meta">{cert.issuer} | {cert.date}</p>
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                      View Credential →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          <p className="credit">Built with AI Portfolio Generator</p>
        </div>
      </footer>

      {/* Styles */}
      <style jsx>{\`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .portfolio {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.7;
          color: #1a1a1a;
          background: #ffffff;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        .header {
          padding: 4rem 0 3rem;
          border-bottom: 2px solid #f0f0f0;
        }
        
        .name {
          font-size: 3.5rem;
          font-weight: 700;
          color: #2563eb;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }
        
        .title {
          font-size: 1.5rem;
          color: #64748b;
          font-weight: 500;
          margin-bottom: 1.5rem;
        }
        
        .contact-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-top: 1.5rem;
        }
        
        .contact-links a {
          color: #0ea5e9;
          text-decoration: none;
          font-weight: 500;
          border-bottom: 2px solid transparent;
          transition: border-color 0.3s;
        }
        
        .contact-links a:hover {
          border-bottom-color: #0ea5e9;
        }
        
        .section {
          padding: 3rem 0;
          border-bottom: 1px solid #f0f0f0;
        }
        
        .section:last-of-type {
          border-bottom: none;
        }
        
        h2 {
          font-size: 2.5rem;
          color: #2563eb;
          margin-bottom: 2rem;
          font-weight: 600;
        }
        
        .about-text {
          font-size: 1.125rem;
          line-height: 1.8;
          max-width: 800px;
          color: #475569;
        }
        
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 1rem;
        }
        
        .skill {
          padding: 1rem 1.5rem;
          background: #eff6ff;
          border: 2px solid #bfdbfe;
          border-radius: 8px;
          text-align: center;
          font-weight: 600;
          color: #2563eb;
          transition: all 0.3s;
        }
        
        .skill:hover {
          background: #2563eb;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }
        
        .timeline {
          display: grid;
          gap: 2rem;
        }
        
        .timeline-item {
          padding: 1.5rem;
          border-left: 3px solid #2563eb;
          padding-left: 2rem;
        }
        
        .timeline-item h3 {
          font-size: 1.5rem;
          color: #2563eb;
          margin-bottom: 0.5rem;
        }
        
        .meta {
          color: #64748b;
          font-weight: 500;
          margin-bottom: 1rem;
        }
        
        .achievements {
          margin-top: 1rem;
          padding-left: 1.5rem;
        }
        
        .projects-grid {
          display: grid;
          gap: 2rem;
        }
        
        .project {
          padding: 2rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          transition: all 0.3s;
        }
        
        .project:hover {
          border-color: #0ea5e9;
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.15);
        }
        
        .project h3 {
          font-size: 1.75rem;
          color: #2563eb;
          margin-bottom: 1rem;
        }
        
        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 1.5rem 0;
        }
        
        .tech-tag {
          padding: 0.4rem 1rem;
          background: rgba(14, 165, 233, 0.2);
          color: #0ea5e9;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
        }
        
        .project-links {
          margin-top: 1rem;
        }
        
        .project-link {
          display: inline-block;
          color: #0ea5e9;
          text-decoration: none;
          font-weight: 600;
          margin-right: 1rem;
          transition: transform 0.3s;
        }
        
        .project-link:hover {
          transform: translateX(4px);
        }
        
        .footer {
          padding: 3rem 0;
          text-align: center;
          color: #64748b;
          font-size: 0.875rem;
        }
        
        .credit {
          margin-top: 0.5rem;
          opacity: 0.7;
        }
        
        @media (max-width: 768px) {
          .name {
            font-size: 2.5rem;
          }
          
          h2 {
            font-size: 2rem;
          }
          
          .container {
            padding: 0 1rem;
          }
          
          .skills-grid {
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          }
        }
      \`}</style>
    </div>
  );
};

export default Portfolio;
`;
}

/**
 * Download React component file
 */
export function downloadReact(reactCode: string, filename: string = 'Portfolio.tsx') {
  const blob = new Blob([reactCode], { type: 'text/typescript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Generate package.json for the React component
 */
export function generatePackageJson(data: PortfolioData): string {
  return JSON.stringify({
    name: `${data.name.toLowerCase().replace(/\s+/g, '-')}-portfolio`,
    version: '1.0.0',
    private: true,
    dependencies: {
      react: '^18.2.0',
      'react-dom': '^18.2.0'
    },
    devDependencies: {
      '@types/react': '^18.2.0',
      '@types/react-dom': '^18.2.0',
      '@vitejs/plugin-react': '^4.2.1',
      typescript: '^5.0.2',
      vite: '^5.0.0'
    },
    scripts: {
      dev: 'vite',
      build: 'tsc && vite build',
      preview: 'vite preview'
    }
  }, null, 2);
}

export default { exportAsReact, downloadReact, generatePackageJson };
