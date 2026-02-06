# Export System Usage Guide

## Overview

The AI Portfolio Generator now includes three comprehensive export options:
1. **HTML Export** - Standalone website with inline CSS
2. **React Export** - React component with TypeScript
3. **PDF Export** - Professional resume/CV format

## 1. HTML Export

### Features
- ✅ Complete standalone HTML file
- ✅ All CSS inlined (no external dependencies)
- ✅ Theme-aware styling
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Dark/light mode support
- ✅ Google Fonts integration
- ✅ Ready to deploy anywhere (GitHub Pages, Netlify, Vercel)

### Usage

```typescript
import { exportAsHTML, downloadHTML } from './utils/exportHTML';
import type { PortfolioData } from './types/portfolio';

// Generate HTML
const portfolioData: PortfolioData = {
  name: 'John Doe',
  title: 'Full Stack Developer',
  // ... rest of your data
};

const html = exportAsHTML(portfolioData, 'minimal', false);

// Download the file
downloadHTML(html, 'john-doe-portfolio.html');
```

### Parameters
- `data`: PortfolioData object with all portfolio information
- `themeId`: Theme identifier ('minimal', 'creative', 'corporate', 'modern')
- `isDark`: Boolean for dark mode (default: false)

### Output
A single `.html` file that can be:
- Opened directly in any browser
- Hosted on any static hosting service
- Shared via email or cloud storage
- Used as-is without any build process

---

## 2. React Export

### Features
- ✅ Complete React component with TypeScript
- ✅ Styled-JSX for scoped CSS
- ✅ Data embedded in component
- ✅ Ready to copy into any React project
- ✅ All sections conditionally rendered
- ✅ Responsive and accessible

### Usage

```typescript
import { exportAsReact, downloadReact, generatePackageJson } from './utils/exportReact';

// Generate React component code
const reactCode = exportAsReact(portfolioData);

// Download as .tsx file
downloadReact(reactCode, 'Portfolio.tsx');

// Optional: Generate package.json for standalone project
const packageJson = generatePackageJson(portfolioData);
```

### Output
A `.tsx` file containing:
- Full React component with TypeScript
- Embedded portfolio data as JSON
- Complete styling with styled-jsx
- Responsive CSS within component
- All sections (About, Skills, Experience, Projects, etc.)

### Integration Steps
1. Download the `Portfolio.tsx` file
2. Copy it into your React project's `src/components` folder
3. Import and use:
   ```tsx
   import Portfolio from './components/Portfolio';
   
   function App() {
     return <Portfolio />;
   }
   ```

### For Standalone Project
1. Create new directory
2. Add the Portfolio.tsx file
3. Add package.json (use `generatePackageJson()`)
4. Run `npm install`
5. Add a basic `index.tsx` entry point
6. Configure Vite/CRA and run

---

## 3. PDF Export

### Features
- ✅ Professional resume/CV format
- ✅ Print-optimized styling
- ✅ A4 page format with proper margins
- ✅ Clean typography for readability
- ✅ Optimized for black & white printing
- ✅ Uses browser's native print-to-PDF

### Usage

```typescript
import { exportAsPDF } from './utils/exportPDF';

// Trigger PDF generation
exportAsPDF(portfolioData, 'minimal', false);
```

### Parameters
- `data`: PortfolioData object
- `themeId`: Theme for styling (optional, default: 'minimal')
- `isDark`: Dark mode (optional, generally false for PDFs)

### How It Works
1. Creates a temporary hidden iframe
2. Renders print-optimized HTML in the iframe
3. Opens browser's print dialog
4. User can save as PDF or print directly
5. Automatically cleans up after printing

### Customization
To customize PDF output, edit `/src/utils/exportPDF.ts`:
- Adjust `@page` margins in CSS
- Modify font sizes for readability
- Change colors (recommend dark text on white for printing)
- Update spacing and layout

---

## Integration with Portfolio Generator

### Example: Export Buttons Component

```tsx
import React from 'react';
import { Download, FileCode, FileText } from 'lucide-react';
import { exportAsHTML, downloadHTML } from '../utils/exportHTML';
import { exportAsReact, downloadReact } from '../utils/exportReact';
import { exportAsPDF } from '../utils/exportPDF';
import type { PortfolioData } from '../types/portfolio';

interface ExportButtonsProps {
  data: PortfolioData;
  currentTheme: string;
  isDark: boolean;
}

const ExportButtons: React.FC<ExportButtonsProps> = ({ data, currentTheme, isDark }) => {
  const handleExportHTML = () => {
    const html = exportAsHTML(data, currentTheme, isDark);
    downloadHTML(html, `${data.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.html`);
  };

  const handleExportReact = () => {
    const reactCode = exportAsReact(data);
    downloadReact(reactCode, 'Portfolio.tsx');
  };

  const handleExportPDF = () => {
    exportAsPDF(data, currentTheme, false); // Always use light mode for PDFs
  };

  return (
    <div className="export-buttons flex gap-4">
      <button onClick={handleExportHTML} className="export-btn">
        <FileText size={20} />
        Export HTML
      </button>
      
      <button onClick={handleExportReact} className="export-btn">
        <FileCode size={20} />
        Export React
      </button>
      
      <button onClick={handleExportPDF} className="export-btn">
        <Download size={20} />
        Export PDF
      </button>
    </div>
  );
};

export default ExportButtons;
```

---

## Theme Support

All export formats support the same 4 themes:

### Minimal
- Clean black & white design
- Inter font family
- Focus on content over decoration
- Best for: Professional resumes, corporate profiles

### Creative
- Colorful with purple & pink accents
- Playfair Display headings
- Bold and eye-catching
- Best for: Creative professionals, designers, artists

### Corporate  
- Professional blue color scheme
- Montserrat headings
- Structured and formal
- Best for: Business professionals, consultants

### Modern
- Dark theme with gradients
- Space Grotesk typography
- Contemporary feel
- Best for: Tech professionals, developers

---

## Testing the Export System

### Test HTML Export
```typescript
const testData: PortfolioData = {
  name: 'Test User',
  title: 'Software Engineer',
  about: 'This is a test bio',
  skills: ['JavaScript', 'React', 'Node.js'],
  projects: [{
    id: '1',
    name: 'Test Project',
    description: 'A test project',
    technologies: 'React, TypeScript',
    link: 'https://example.com'
  }],
  socialLinks: {
    email: 'test@example.com',
    github: 'https://github.com/test'
  },
  education: [],
  experience: [],
  certifications: []
};

// Test all exports
exportAsHTML(testData, 'minimal', false);
exportAsReact(testData);
exportAsPDF(testData);
```

---

## Browser Compatibility

### HTML Export
- ✅ Works in all modern browsers
- ✅ No JavaScript required to view
- ✅ Graceful fallback for older browsers

### React Export
- ✅ Requires React 18+
- ✅ TypeScript recommended but not required
- ✅ Works with all modern bundlers (Vite, Webpack, etc.)

### PDF Export
- ✅ Chrome/Edge: Full support
- ✅ Firefox: Full support
- ✅ Safari: Full support
- ⚠️ Mobile browsers: Limited (uses native print)

---

## Troubleshooting

### HTML Export Issues
**Problem**: Fonts not loading
- **Solution**: Ensure internet connection (uses Google Fonts CDN)

**Problem**: Styling looks broken
- **Solution**: Check if browser supports CSS Grid and Flexbox

### React Export Issues
**Problem**: TypeScript errors
- **Solution**: Install `@types/react` and `@types/react-dom`

**Problem**: Styled-JSX not working
- **Solution**: Install `styled-jsx` or replace with regular CSS modules

### PDF Export Issues
**Problem**: Print dialog doesn't open
- **Solution**: Check browser's popup blocker settings

**Problem**: Colors look washed out
- **Solution**: Enable "Background graphics" in print settings

**Problem**: Content cut off
- **Solution**: Adjust margins in exportPDF.ts `@page` rule

---

## Next Steps

1. **Integrate export buttons** into the main portfolio generator UI
2. **Add export preview** before downloading
3. **Add customization options** (choose what sections to include)
4. **Add zip export** (HTML + assets in a single download)
5. **Add template selection** in export dialog

---

## File Structure

```
src/
  utils/
    exportHTML.ts      # HTML export with inline CSS
    exportReact.ts     # React component generator
    exportPDF.ts       # PDF generation via print API
  types/
    portfolio.ts       # TypeScript interfaces
  themes/
    themes.ts          # Theme configurations
```

---

## API Reference

### exportHTML.ts

#### `exportAsHTML(data, themeId?, isDark?): string`
Generates standalone HTML with inline CSS.

#### `downloadHTML(html, filename?): void`
Triggers browser download of HTML file.

### exportReact.ts

#### `exportAsReact(data): string`
Generates React component code as string.

#### `downloadReact(reactCode, filename?): void`
Downloads React component as .tsx file.

#### `generatePackageJson(data): string`
Creates package.json for standalone React project.

### exportPDF.ts

#### `exportAsPDF(data, themeId?, isDark?): void`
Opens print dialog for PDF export.

---

**Pro Tip**: Combine with the AI enhancement features for best results! Use AI to improve your bio, project descriptions, and experience before exporting.
