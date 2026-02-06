import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

/**
 * AI Content Enhancement Service
 * Provides intelligent content refinement for portfolio sections
 */
class AIService {
  /**
   * Enhance user bio/about text
   */
  async enhanceBio(text) {
    if (!text || text.trim().length === 0) {
      return { original: text, enhanced: text, suggestions: [] };
    }

    // Mock AI enhancement if no API key
    if (!openai) {
      return this.mockEnhanceBio(text);
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a professional portfolio writer. Transform casual text into polished, professional portfolio content. 
            Make it engaging, concise, and highlight key strengths. Keep it under 150 words. 
            Return ONLY the enhanced text without any preamble or explanation.`
          },
          {
            role: "user",
            content: text
          }
        ],
        temperature: 0.7,
        max_tokens: 200
      });

      const enhanced = completion.choices[0].message.content.trim();
      
      return {
        original: text,
        enhanced: enhanced,
        suggestions: this.generateSuggestions(text, enhanced)
      };
    } catch (error) {
      console.error('AI Enhancement Error:', error);
      return this.mockEnhanceBio(text);
    }
  }

  /**
   * Enhance project description
   */
  async enhanceProjectDescription(title, description, techStack) {
    if (!description || description.trim().length === 0) {
      return { original: description, enhanced: description, suggestions: [] };
    }

    // Mock AI enhancement if no API key
    if (!openai) {
      return this.mockEnhanceProject(description, techStack);
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a technical writer. Transform project descriptions into compelling portfolio content.
            Highlight technical achievements, impact, and technologies used. Keep it professional and concise (80-100 words).
            Return ONLY the enhanced description without any preamble.`
          },
          {
            role: "user",
            content: `Project: ${title}\nDescription: ${description}\nTech: ${techStack || 'N/A'}`
          }
        ],
        temperature: 0.7,
        max_tokens: 150
      });

      const enhanced = completion.choices[0].message.content.trim();
      
      return {
        original: description,
        enhanced: enhanced,
        suggestions: []
      };
    } catch (error) {
      console.error('AI Enhancement Error:', error);
      return this.mockEnhanceProject(description, techStack);
    }
  }

  /**
   * Enhance job experience description
   */
  async enhanceExperience(role, company, description) {
    if (!description || description.trim().length === 0) {
      return { original: description, enhanced: description, suggestions: [] };
    }

    // Mock AI enhancement if no API key
    if (!openai) {
      return this.mockEnhanceExperience(description);
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a career coach. Transform work experience descriptions into achievement-focused content.
            Use action verbs, quantify impact where possible, and highlight key responsibilities. Keep it professional (60-80 words).
            Return ONLY the enhanced description without any preamble.`
          },
          {
            role: "user",
            content: `Role: ${role} at ${company}\nDescription: ${description}`
          }
        ],
        temperature: 0.7,
        max_tokens: 120
      });

      const enhanced = completion.choices[0].message.content.trim();
      
      return {
        original: description,
        enhanced: enhanced,
        suggestions: []
      };
    } catch (error) {
      console.error('AI Enhancement Error:', error);
      return this.mockEnhanceExperience(description);
    }
  }

  /**
   * Generate professional summary from user data
   */
  async generateSummary(userData) {
    const { name, title, skills, experience, projects } = userData;
    
    if (!openai) {
      return this.mockGenerateSummary(userData);
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a professional resume writer. Create a compelling 2-3 sentence professional summary.
            Return ONLY the summary without any preamble or explanation.`
          },
          {
            role: "user",
            content: `Name: ${name}\nTitle: ${title}\nSkills: ${skills?.join(', ') || 'N/A'}\n` +
                    `Experience: ${experience?.length || 0} positions\nProjects: ${projects?.length || 0} projects`
          }
        ],
        temperature: 0.8,
        max_tokens: 100
      });

      return completion.choices[0].message.content.trim();
    } catch (error) {
      console.error('AI Summary Error:', error);
      return this.mockGenerateSummary(userData);
    }
  }

  // Mock AI responses for demo/testing without API key
  mockEnhanceBio(text) {
    const enhanced = text.charAt(0).toUpperCase() + text.slice(1);
    return {
      original: text,
      enhanced: `${enhanced} I am passionate about creating innovative solutions and continuously learning new technologies. With a strong foundation in software development, I strive to deliver high-quality work that makes a meaningful impact.`,
      suggestions: ['Add specific achievements', 'Mention years of experience', 'Include technical specializations']
    };
  }

  mockEnhanceProject(description, techStack) {
    return {
      original: description,
      enhanced: `Developed a comprehensive solution that ${description.toLowerCase()}. Leveraged modern technologies including ${techStack || 'cutting-edge frameworks'} to deliver a robust, scalable application. Successfully implemented key features that enhanced user experience and improved performance metrics.`,
      suggestions: []
    };
  }

  mockEnhanceExperience(description) {
    return {
      original: description,
      enhanced: `Led development initiatives where ${description.toLowerCase()}. Collaborated with cross-functional teams to deliver high-impact solutions. Implemented best practices and modern development workflows, resulting in improved code quality and team productivity.`,
      suggestions: []
    };
  }

  mockGenerateSummary(userData) {
    const { title, skills } = userData;
    return `Experienced ${title || 'Professional'} with expertise in ${skills?.slice(0, 3).join(', ') || 'modern technologies'}. Passionate about creating innovative solutions and delivering exceptional results through clean, efficient code and collaborative teamwork.`;
  }

  generateSuggestions(original, enhanced) {
    const suggestions = [];
    if (original.length < 50) suggestions.push('Consider adding more detail about your experience');
    if (!original.match(/\d+/)) suggestions.push('Quantify achievements with numbers when possible');
    if (original.split('.').length < 3) suggestions.push('Add more specific examples');
    return suggestions;
  }
}

export default new AIService();
