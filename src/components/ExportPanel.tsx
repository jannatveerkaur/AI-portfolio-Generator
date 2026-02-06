import React, { useState } from 'react';
import { Download, FileCode, FileText, Sparkles } from 'lucide-react';
import { exportAsHTML, downloadHTML } from '../utils/exportHTML';
import { exportAsReact, downloadReact } from '../utils/exportReact';
import { exportAsPDF } from '../utils/exportPDF';
import type { PortfolioData } from '../types/portfolio';

interface ExportPanelProps {
  portfolioData: PortfolioData;
  currentTheme: string;
  isDarkMode: boolean;
}

const ExportPanel: React.FC<ExportPanelProps> = ({ 
  portfolioData, 
  currentTheme, 
  isDarkMode 
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [lastExport, setLastExport] = useState<string | null>(null);

  const handleExportHTML = async () => {
    setIsExporting(true);
    try {
      const html = exportAsHTML(portfolioData, currentTheme, isDarkMode);
      const filename = `${portfolioData.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.html`;
      downloadHTML(html, filename);
      setLastExport('HTML');
      
      setTimeout(() => setLastExport(null), 3000);
    } catch (error) {
      console.error('HTML export failed:', error);
      alert('Failed to export HTML. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportReact = async () => {
    setIsExporting(true);
    try {
      const reactCode = exportAsReact(portfolioData);
      downloadReact(reactCode, 'Portfolio.tsx');
      setLastExport('React');
      
      setTimeout(() => setLastExport(null), 3000);
    } catch (error) {
      console.error('React export failed:', error);
      alert('Failed to export React component. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Use light mode for PDF exports for better print quality
      exportAsPDF(portfolioData, currentTheme, false);
      setLastExport('PDF');
      
      setTimeout(() => setLastExport(null), 3000);
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="export-panel bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <Sparkles className="text-purple-600" size={24} />
          Export Your Portfolio
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Download your portfolio in multiple formats
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* HTML Export */}
        <button
          onClick={handleExportHTML}
          disabled={isExporting}
          className="group relative bg-white dark:bg-gray-800 p-6 rounded-lg border-2 border-purple-200 dark:border-purple-900 hover:border-purple-500 transition-all duration-300 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full group-hover:scale-110 transition-transform">
              <FileText className="text-purple-600 dark:text-purple-400" size={32} />
            </div>
            
            <div className="text-center">
              <h3 className="font-bold text-gray-800 dark:text-white mb-1">
                HTML Website
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Standalone website ready to deploy
              </p>
            </div>

            <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1 mt-2">
              <li>✓ No dependencies</li>
              <li>✓ Works anywhere</li>
              <li>✓ Mobile responsive</li>
            </ul>
          </div>

          {lastExport === 'HTML' && (
            <div className="absolute top-2 right-2">
              <span className="inline-block bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
                Downloaded!
              </span>
            </div>
          )}
        </button>

        {/* React Export */}
        <button
          onClick={handleExportReact}
          disabled={isExporting}
          className="group relative bg-white dark:bg-gray-800 p-6 rounded-lg border-2 border-blue-200 dark:border-blue-900 hover:border-blue-500 transition-all duration-300 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full group-hover:scale-110 transition-transform">
              <FileCode className="text-blue-600 dark:text-blue-400" size={32} />
            </div>
            
            <div className="text-center">
              <h3 className="font-bold text-gray-800 dark:text-white mb-1">
                React Component
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                TypeScript component for React apps
              </p>
            </div>

            <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1 mt-2">
              <li>✓ TypeScript ready</li>
              <li>✓ Copy & paste</li>
              <li>✓ Fully customizable</li>
            </ul>
          </div>

          {lastExport === 'React' && (
            <div className="absolute top-2 right-2">
              <span className="inline-block bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
                Downloaded!
              </span>
            </div>
          )}
        </button>

        {/* PDF Export */}
        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="group relative bg-white dark:bg-gray-800 p-6 rounded-lg border-2 border-pink-200 dark:border-pink-900 hover:border-pink-500 transition-all duration-300 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-pink-100 dark:bg-pink-900 rounded-full group-hover:scale-110 transition-transform">
              <Download className="text-pink-600 dark:text-pink-400" size={32} />
            </div>
            
            <div className="text-center">
              <h3 className="font-bold text-gray-800 dark:text-white mb-1">
                PDF Portfolio
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Print-friendly professional portfolio
              </p>
            </div>

            <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1 mt-2">
              <li>✓ Print optimized</li>
              <li>✓ ATS friendly</li>
              <li>✓ A4 format</li>
            </ul>
          </div>

          {lastExport === 'PDF' && (
            <div className="absolute top-2 right-2">
              <span className="inline-block bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
                Opening...
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Export Tips */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2 flex items-center gap-2">
          💡 Export Tips
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
          <li><strong>HTML:</strong> Best for hosting on GitHub Pages, Netlify, or Vercel</li>
          <li><strong>React:</strong> Perfect for integrating into existing React projects</li>
          <li><strong>PDF:</strong> Ideal for job applications and traditional resumes</li>
        </ul>
      </div>

      {/* Loading State */}
      {isExporting && (
        <div className="mt-4 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Preparing your export...</p>
        </div>
      )}
    </div>
  );
};

export default ExportPanel;
