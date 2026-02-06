import type { PortfolioData } from '../types/portfolio';

/**
 * Export portfolio as PDF
 * Uses browser's print API to generate PDF
 */
export function exportAsPDF(data: PortfolioData, themeId: string = 'minimal', isDark: boolean = false) {
  // Create a temporary iframe for printing
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.left = '-9999px';
  iframe.style.top = '-9999px';
  iframe.style.width = '210mm'; // A4 width
  iframe.style.height = '297mm'; // A4 height
  document.body.appendChild(iframe);
  
  const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!iframeDoc) {
    console.error('Could not access iframe document');
    document.body.removeChild(iframe);
    return;
  }
  
  // Generate print-friendly HTML
  const html = generatePDFHTML(data, themeId, isDark);
  iframeDoc.open();
  iframeDoc.write(html);
  iframeDoc.close();
  
  // Trigger print dialog
  setTimeout(() => {
    iframe.contentWindow?.print();
    
    // Clean up after printing
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  }, 500);
}

function generatePDFHTML(data: PortfolioData, _themeId: string, _isDark: boolean): string {
  // For PDF, we use a clean, print-friendly layout
  const primaryColor = '#2563eb';
  const textColor = '#1a1a1a';
  const secondaryColor = '#64748b';
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${data.name} - Portfolio</title>
    <style>
        @page {
            size: A4;
            margin: 20mm;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: ${textColor};
            font-size: 11pt;
        }
        
        .header {
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid ${primaryColor};
        }
        
        h1 {
            font-size: 28pt;
            color: ${primaryColor};
            margin-bottom: 0.3rem;
        }
        
        .subtitle {
            font-size: 14pt;
            color: ${secondaryColor};
            margin-bottom: 0.8rem;
        }
        
        .contact {
            font-size: 9pt;
            color: ${secondaryColor};
            line-height: 1.8;
        }
        
        .contact a {
            color: ${primaryColor};
            text-decoration: none;
        }
        
        .section {
            margin-bottom: 1.5rem;
            page-break-inside: avoid;
        }
        
        h2 {
            font-size: 16pt;
            color: ${primaryColor};
            margin-bottom: 0.8rem;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 0.3rem;
        }
        
        .about-text {
            font-size: 10pt;
            line-height: 1.7;
            color: ${textColor};
            margin-bottom: 1rem;
        }
        
        .skills-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1rem;
        }
        
        .skill {
            padding: 0.3rem 0.8rem;
            background: #f0f0f0;
            border-radius: 4px;
            font-size: 9pt;
            font-weight: 600;
            color: ${primaryColor};
        }
        
        .timeline-item {
            margin-bottom: 1.2rem;
            page-break-inside: avoid;
        }
        
        .timeline-item h3 {
            font-size: 12pt;
            color: ${textColor};
            margin-bottom: 0.3rem;
        }
        
        .meta {
            font-size: 9pt;
            color: ${secondaryColor};
            margin-bottom: 0.5rem;
        }
        
        .timeline-item p {
            font-size: 10pt;
            line-height: 1.6;
            margin-bottom: 0.5rem;
        }
        
        .timeline-item ul {
            padding-left: 1.5rem;
            font-size: 10pt;
            margin-top: 0.5rem;
        }
        
        .timeline-item li {
            margin-bottom: 0.3rem;
        }
        
        .project {
            margin-bottom: 1.2rem;
            padding: 0.8rem;
            border: 1px solid #e5e7eb;
            border-radius: 6px;
            page-break-inside: avoid;
        }
        
        .project h3 {
            font-size: 12pt;
            color: ${primaryColor};
            margin-bottom: 0.5rem;
        }
        
        .project p {
            font-size: 10pt;
            line-height: 1.6;
            margin-bottom: 0.5rem;
        }
        
        .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 0.3rem;
            margin-top: 0.5rem;
        }
        
        .tech-tag {
            padding: 0.2rem 0.6rem;
            background: #f0f9ff;
            color: ${primaryColor};
            border-radius: 12px;
            font-size: 8pt;
            font-weight: 600;
        }
        
        .footer {
            margin-top: 2rem;
            padding-top: 1rem;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            font-size: 8pt;
            color: ${secondaryColor};
        }
        
        /* Print-specific styles */
        @media print {
            body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
            }
            
            .no-print {
                display: none !important;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>${data.name}</h1>
        <p class="subtitle">${data.title}</p>
        <div class="contact">
            ${data.socialLinks.email ? `Email: <a href="mailto:${data.socialLinks.email}">${data.socialLinks.email}</a><br>` : ''}
            ${data.socialLinks.phone ? `Phone: ${data.socialLinks.phone}<br>` : ''}
            ${data.socialLinks.linkedin ? `LinkedIn: ${data.socialLinks.linkedin}<br>` : ''}
            ${data.socialLinks.github ? `GitHub: ${data.socialLinks.github}<br>` : ''}
            ${data.socialLinks.website ? `Website: ${data.socialLinks.website}` : ''}
        </div>
    </div>
    
    ${data.about ? `
    <div class="section">
        <h2>About</h2>
        <p class="about-text">${data.about}</p>
    </div>
    ` : ''}
    
    ${data.skills.length > 0 ? `
    <div class="section">
        <h2>Skills</h2>
        <div class="skills-list">
            ${data.skills.map(skill => `<span class="skill">${skill}</span>`).join('')}
        </div>
    </div>
    ` : ''}
    
    ${data.education && data.education.length > 0 ? `
    <div class="section">
        <h2>Education</h2>
        ${data.education.map(edu => `
            <div class="timeline-item">
                <h3>${edu.degree} in ${edu.field}</h3>
                <p class="meta">${edu.institution} | ${edu.startDate} - ${edu.current ? 'Present' : edu.endDate}</p>
                ${edu.description ? `<p>${edu.description}</p>` : ''}
                ${edu.grade ? `<p><strong>Grade:</strong> ${edu.grade}</p>` : ''}
            </div>
        `).join('')}
    </div>
    ` : ''}
    
    ${data.experience && data.experience.length > 0 ? `
    <div class="section">
        <h2>Experience</h2>
        ${data.experience.map(exp => `
            <div class="timeline-item">
                <h3>${exp.role}</h3>
                <p class="meta">${exp.company} | ${exp.location} | ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}</p>
                <p>${exp.description}</p>
                ${exp.achievements && exp.achievements.length > 0 ? `
                    <ul>
                        ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
        `).join('')}
    </div>
    ` : ''}
    
    ${data.projects.length > 0 ? `
    <div class="section">
        <h2>Projects</h2>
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
                ${project.link ? `<p style="font-size: 9pt; margin-top: 0.5rem; color: ${secondaryColor};">Link: ${project.link}</p>` : ''}
            </div>
        `).join('')}
    </div>
    ` : ''}
    
    ${data.certifications && data.certifications.length > 0 ? `
    <div class="section">
        <h2>Certifications</h2>
        ${data.certifications.map(cert => `
            <div class="timeline-item">
                <h3>${cert.name}</h3>
                <p class="meta">${cert.issuer} | ${cert.date}</p>
                ${cert.credentialUrl ? `<p style="font-size: 9pt; color: ${secondaryColor};">Credential: ${cert.credentialUrl}</p>` : ''}
            </div>
        `).join('')}
    </div>
    ` : ''}
    
    <div class="footer">
        <p>© ${new Date().getFullYear()} ${data.name} | Generated with AI Portfolio Generator</p>
    </div>
</body>
</html>`;
}

export default { exportAsPDF };
