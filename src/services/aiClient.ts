/**
 * AI Service Client
 * Communicates with backend AI enhancement endpoints
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class AIClient {
  /**
   * Enhance bio/about text
   */
  async enhanceBio(text: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/enhance-bio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error('Failed to enhance bio');
      }

      const data = await response.json();
      return data.enhanced || text;
    } catch (error) {
      console.error('AI Enhancement Error:', error);
      // Return original text on error
      return text;
    }
  }

  /**
   * Enhance project description
   */
  async enhanceProject(title: string, description: string, techStack: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/enhance-project`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, techStack })
      });

      if (!response.ok) {
        throw new Error('Failed to enhance project');
      }

      const data = await response.json();
      return data.enhanced || description;
    } catch (error) {
      console.error('AI Enhancement Error:', error);
      return description;
    }
  }

  /**
   * Enhance experience description
   */
  async enhanceExperience(role: string, company: string, description: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/enhance-experience`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, company, description })
      });

      if (!response.ok) {
        throw new Error('Failed to enhance experience');
      }

      const data = await response.json();
      return data.enhanced || description;
    } catch (error) {
      console.error('AI Enhancement Error:', error);
      return description;
    }
  }

  /**
   * Generate professional summary
   */
  async generateSummary(userData: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/generate-summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        throw new Error('Failed to generate summary');
      }

      const data = await response.json();
      return data.summary;
    } catch (error) {
      console.error('AI Summary Error:', error);
      return `Experienced ${userData.title} with a passion for innovation and excellence.`;
    }
  }

  /**
   * Check AI service health
   */
  async checkHealth() {
    try {
      const response = await fetch(`${API_BASE_URL.replace('/api', '')}/health`);
      return await response.json();
    } catch (error) {
      return { status: 'unavailable', aiEnabled: false };
    }
  }
}

export default new AIClient();
