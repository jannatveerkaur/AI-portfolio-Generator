import express from 'express';
import aiService from '../services/aiService.js';

const router = express.Router();

/**
 * POST /api/ai/enhance-bio
 * Enhance user bio/about text
 */
router.post('/enhance-bio', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const result = await aiService.enhanceBio(text);
    res.json(result);
  } catch (error) {
    console.error('Enhance bio error:', error);
    res.status(500).json({ error: 'Failed to enhance bio' });
  }
});

/**
 * POST /api/ai/enhance-project
 * Enhance project description
 */
router.post('/enhance-project', async (req, res) => {
  try {
    const { title, description, techStack } = req.body;
    
    if (!description) {
      return res.status(400).json({ error: 'Description is required' });
    }

    const result = await aiService.enhanceProjectDescription(title, description, techStack);
    res.json(result);
  } catch (error) {
    console.error('Enhance project error:', error);
    res.status(500).json({ error: 'Failed to enhance project description' });
  }
});

/**
 * POST /api/ai/enhance-experience
 * Enhance work experience description
 */
router.post('/enhance-experience', async (req, res) => {
  try {
    const { role, company, description } = req.body;
    
    if (!description) {
      return res.status(400).json({ error: 'Description is required' });
    }

    const result = await aiService.enhanceExperience(role, company, description);
    res.json(result);
  } catch (error) {
    console.error('Enhance experience error:', error);
    res.status(500).json({ error: 'Failed to enhance experience description' });
  }
});

/**
 * POST /api/ai/generate-summary
 * Generate professional summary from user data
 */
router.post('/generate-summary', async (req, res) => {
  try {
    const userData = req.body;
    
    if (!userData.name || !userData.title) {
      return res.status(400).json({ error: 'Name and title are required' });
    }

    const summary = await aiService.generateSummary(userData);
    res.json({ summary });
  } catch (error) {
    console.error('Generate summary error:', error);
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

export default router;
