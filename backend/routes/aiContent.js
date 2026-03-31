const express = require('express');
const { body, validationResult } = require('express-validator');
const AIContentGenerator = require('../services/aiContentGenerator');

const router = express.Router();

// Initialize AI content generator
const aiGenerator = new AIContentGenerator();

// @route   POST /api/ai-content/generate
// @desc    Generate AI content for website
// @access  Private
router.post('/generate', [
    body('businessName')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Business name must be between 2 and 100 characters'),
    body('businessType')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Business type must be between 2 and 50 characters'),
    body('location')
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Location must be between 2 and 200 characters'),
    body('services')
        .isArray({ min: 1 })
        .withMessage('At least one service is required'),
    body('contentType')
        .optional()
        .isIn(['homepage', 'about', 'services', 'contact', 'complete'])
        .withMessage('Invalid content type')
], handleValidationErrors, async (req, res) => {
    try {
        const { businessName, businessType, location, services, contentType = 'complete' } = req.body;

        const businessData = {
            businessName,
            businessType,
            location,
            services
        };

        const content = await aiGenerator.generateTemplateContent(businessData, contentType);

        res.json({
            success: true,
            message: 'Content generated successfully',
            content
        });
    } catch (error) {
        console.error('AI content generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating content',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   POST /api/ai-content/homepage
// @desc    Generate homepage content
// @access  Private
router.post('/homepage', [
    body('businessName').trim().isLength({ min: 2 }),
    body('businessType').trim().isLength({ min: 2 }),
    body('location').trim().isLength({ min: 2 }),
    body('services').isArray({ min: 1 })
], handleValidationErrors, async (req, res) => {
    try {
        const content = await aiGenerator.generateHomepageContent(req.body);
        res.json({
            success: true,
            content
        });
    } catch (error) {
        console.error('Homepage content generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating homepage content'
        });
    }
});

// @route   POST /api/ai-content/about
// @desc    Generate about section content
// @access  Private
router.post('/about', [
    body('businessName').trim().isLength({ min: 2 }),
    body('businessType').trim().isLength({ min: 2 }),
    body('location').trim().isLength({ min: 2 }),
    body('services').isArray({ min: 1 })
], handleValidationErrors, async (req, res) => {
    try {
        const content = await aiGenerator.generateAboutContent(req.body);
        res.json({
            success: true,
            content
        });
    } catch (error) {
        console.error('About content generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating about content'
        });
    }
});

// @route   POST /api/ai-content/services
// @desc    Generate service descriptions
// @access  Private
router.post('/services', [
    body('businessName').trim().isLength({ min: 2 }),
    body('businessType').trim().isLength({ min: 2 }),
    body('services').isArray({ min: 1 })
], handleValidationErrors, async (req, res) => {
    try {
        const content = await aiGenerator.generateServiceDescriptions(req.body);
        res.json({
            success: true,
            content
        });
    } catch (error) {
        console.error('Service descriptions generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating service descriptions'
        });
    }
});

// @route   POST /api/ai-content/contact
// @desc    Generate contact section content
// @access  Private
router.post('/contact', [
    body('businessName').trim().isLength({ min: 2 }),
    body('businessType').trim().isLength({ min: 2 })
], handleValidationErrors, async (req, res) => {
    try {
        const content = await aiGenerator.generateContactContent(req.body);
        res.json({
            success: true,
            content
        });
    } catch (error) {
        console.error('Contact content generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating contact content'
        });
    }
});

// @route   GET /api/ai-content/status
// @desc    Check AI service status
// @access  Private
router.get('/status', (req, res) => {
    const hasApiKey = !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your-openai-api-key-here';
    
    res.json({
        status: hasApiKey ? 'active' : 'inactive',
        message: hasApiKey ? 'AI content generation is available' : 'OpenAI API key not configured',
        hasApiKey
    });
});

// Validation error handler
function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array()
        });
    }
    next();
}

module.exports = router;
