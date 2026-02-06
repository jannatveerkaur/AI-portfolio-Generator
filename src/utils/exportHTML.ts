import type { PortfolioData, ThemeConfig } from '../types/portfolio';
import { getTheme } from '../themes/themes';

/**
 * Export portfolio as static HTML file
 * Generates a complete, self-contained HTML file with inline CSS
 */
export function exportAsHTML(
  data: PortfolioData,
  themeId: string = 'minimal',
  isDark: boolean = false
): string {
  const theme = getTheme(themeId, isDark);
  
  return generateHTMLTemplate(data, theme);
}

function generateHTMLTemplate(data: PortfolioData, theme: ThemeConfig): string {
  const { colors, fonts } = theme;
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${data.about.substring(0, 155)}">
    <meta name="author" content="${data.name}">
    <title>${data.name} - ${data.title}</title>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=${fonts.heading.replace(/['"]/g, '').replace(/ /g, '+')}:wght@300;400;600;700&family=${fonts.body.replace(/['"]/g, '').replace(/ /g, '+')}:wght@300;400;500;600&display=swap" rel="stylesheet">
    
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: ${fonts.body};
            line-height: 1.7;
            color: ${colors.text};
            background: ${colors.background};
            font-size: 16px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
        }
        
        /* Header */
        header {
            padding: 4rem 0 3rem;
            border-bottom: 2px solid ${colors.primary}20;
        }
        
        h1 {
            font-family: ${fonts.heading};
            font-size: 3.5rem;
            font-weight: 700;
            color: ${colors.primary};
            margin-bottom: 0.5rem;
            letter-spacing: -0.02em;
        }
        
        .subtitle {
            font-size: 1.5rem;
            color: ${colors.secondary};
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
            color: ${colors.accent};
            text-decoration: none;
            font-weight: 500;
            border-bottom: 2px solid transparent;
            transition: border-color 0.3s;
        }
        
        .contact-links a:hover {
            border-bottom-color: ${colors.accent};
        }
        
        /* Sections */
        section {
            padding: 3rem 0;
            border-bottom: 1px solid ${colors.primary}10;
        }
        
        section:last-child {
            border-bottom: none;
        }
        
        h2 {
            font-family: ${fonts.heading};
            font-size: 2.5rem;
            color: ${colors.primary};
            margin-bottom: 2rem;
            font-weight: 600;
        }
        
        /* About */
        .about-text {
            font-size: 1.125rem;
            line-height: 1.8;
            max-width: 800px;
            color: ${colors.secondary};
        }
        
        /* Skills */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
        }
        
        .skill {
            padding: 1rem 1.5rem;
            background: ${colors.primary}10;
            border: 2px solid ${colors.primary}20;
            border-radius: 8px;
            text-align: center;
            font-weight: 600;
            color: ${colors.primary};
            transition: all 0.3s;
        }
        
        .skill:hover {
            background: ${colors.primary};
            color: ${colors.background};
            transform: translateY(-2px);
            box-shadow: 0 4px 12px ${colors.primary}30;
        }
        
        /* Projects */
        .projects-grid {
            display: grid;
            gap: 2rem;
        }
        
        .project {
            padding: 2rem;
            background: ${colors.background};
            border: 2px solid ${colors.primary}15;
            border-radius: 12px;
            transition: all 0.3s;
        }
        
        .project:hover {
            border-color: ${colors.accent};
            box-shadow: 0 8px 24px ${colors.primary}15;
        }
        
        .project h3 {
            font-family: ${fonts.heading};
            font-size: 1.75rem;
            color: ${colors.primary};
            margin-bottom: 1rem;
        }
        
        .project p {
            color: ${colors.secondary};
            margin-bottom: 1.5rem;
            line-height: 1.7;
        }
        
        .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }
        
        .tech-tag {
            padding: 0.4rem 1rem;
            background: ${colors.accent}20;
            color: ${colors.accent};
            border-radius: 20px;
            font-size: 0.875rem;
            font-weight: 600;
        }
        
        .project-link {
            display: inline-block;
            color: ${colors.accent};
            text-decoration: none;
            font-weight: 600;
            margin-top: 0.5rem;
            transition: transform 0.3s;
        }
        
        .project-link:hover {
            transform: translateX(4px);
        }
        
        /* Education & Experience */
        .timeline {
            display: grid;
            gap: 2rem;
        }
        
        .timeline-item {
            padding: 1.5rem;
            border-left: 3px solid ${colors.primary};
            padding-left: 2rem;
        }
        
        .timeline-item h3 {
            font-family: ${fonts.heading};
            font-size: 1.5rem;
            color: ${colors.primary};
            margin-bottom: 0.5rem;
        }
        
        .timeline-item .meta {
            color: ${colors.secondary};
            font-weight: 500;
            margin-bottom: 1rem;
        }
        
        .timeline-item p {
            color: ${colors.text};
            line-height: 1.7;
        }
        
        /* Footer */
        footer {
            padding: 3rem 0;
            text-align: center;
            color: ${colors.secondary};
            font-size: 0.875rem;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            h1 {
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
    </style>
</head>
<body>
    <header>
        <div class="container">
            <h1>${data.name}</h1>
            <p class="subtitle">${data.title}</p>
            <div class="contact-links">
                ${data.socialLinks.email ? `<a href="mailto:${data.socialLinks.email}">${data.socialLinks.email}</a>` : ''}
                ${data.socialLinks.phone ? `<a href="tel:${data.socialLinks.phone}">${data.socialLinks.phone}</a>` : ''}
                ${data.socialLinks.github ? `<a href="${data.socialLinks.github}" target="_blank" rel="noopener">GitHub</a>` : ''}
                ${data.socialLinks.linkedin ? `<a href="${data.socialLinks.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ''}
                ${data.socialLinks.twitter ? `<a href="${data.socialLinks.twitter}" target="_blank" rel="noopener">Twitter</a>` : ''}
                ${data.socialLinks.website ? `<a href="${data.socialLinks.website}" target="_blank" rel="noopener">Website</a>` : ''}
            </div>
        </div>
    </header>
    
    ${data.about ? `
    <section id="about">
        <div class="container">
            <h2>About Me</h2>
            <p class="about-text">${data.about}</p>
        </div>
    </section>
    ` : ''}
    
    ${data.skills.length > 0 ? `
    <section id="skills">
        <div class="container">
            <h2>Skills</h2>
            <div class="skills-grid">
                ${data.skills.map(skill => `<div class="skill">${skill}</div>`).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    ${data.education && data.education.length > 0 ? `
    <section id="education">
        <div class="container">
            <h2>Education</h2>
            <div class="timeline">
                ${data.education.map(edu => `
                    <div class="timeline-item">
                        <h3>${edu.degree} in ${edu.field}</h3>
                        <p class="meta">${edu.institution} | ${edu.startDate} - ${edu.current ? 'Present' : edu.endDate}</p>
                        ${edu.description ? `<p>${edu.description}</p>` : ''}
                        ${edu.grade ? `<p><strong>Grade:</strong> ${edu.grade}</p>` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    ${data.experience && data.experience.length > 0 ? `
    <section id="experience">
        <div class="container">
            <h2>Experience</h2>
            <div class="timeline">
                ${data.experience.map(exp => `
                    <div class="timeline-item">
                        <h3>${exp.role}</h3>
                        <p class="meta">${exp.company} | ${exp.location} | ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}</p>
                        <p>${exp.description}</p>
                        ${exp.achievements && exp.achievements.length > 0 ? `
                            <ul style="margin-top: 1rem; padding-left: 1.5rem; color: ${colors.text};">
                                ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                            </ul>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    ${data.projects.length > 0 ? `
    <section id="projects">
        <div class="container">
            <h2>Projects</h2>
            <div class="projects-grid">
                ${data.projects.map(project => `
                    <div class="project">
                        <h3>${project.name}</h3>
                        <p>${project.description}</p>
                        ${project.technologies ? `
                            <div class="tech-stack">
                                ${project.technologies.split(',').map(tech => 
                                    `<span class="tech-tag">${tech.trim()}</span>`
                                ).join('')}
                            </div>
                        ` : ''}
                        ${project.link || project.githubLink ? `
                            <div>
                                ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener" class="project-link">View Project →</a>` : ''}
                                ${project.githubLink ? `<a href="${project.githubLink}" target="_blank" rel="noopener" class="project-link" style="margin-left: 1rem;">GitHub →</a>` : ''}
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    ${data.certifications && data.certifications.length > 0 ? `
    <section id="certifications">
        <div class="container">
            <h2>Certifications</h2>
            <div class="timeline">
                ${data.certifications.map(cert => `
                    <div class="timeline-item">
                        <h3>${cert.name}</h3>
                        <p class="meta">${cert.issuer} | ${cert.date}</p>
                        ${cert.credentialUrl ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener" class="project-link">View Credential →</a>` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    <footer>
        <div class="container">
            <p>© ${new Date().getFullYear()} ${data.name}. All rights reserved.</p>
            <p style="margin-top: 0.5rem; opacity: 0.7;">Built with AI Portfolio Generator</p>
        </div>
    </footer>
</body>
</html>`;
}

/**
 * Download HTML file
 */
export function downloadHTML(html: string, filename: string = 'portfolio.html') {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default { exportAsHTML, downloadHTML };
