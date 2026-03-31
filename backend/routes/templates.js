const express = require('express');
const TemplateEngine = require('../services/templateEngine');

const router = express.Router();

// Initialize template engine
const templateEngine = new TemplateEngine();

// @route   GET /api/templates
// @desc    Get all templates
// @access  Public
router.get('/', (req, res) => {
    try {
        const { category, popular, new: isNew } = req.query;
        let templates;

        if (category) {
            templates = templateEngine.getTemplatesByCategory(category);
        } else if (popular) {
            templates = templateEngine.getPopularTemplates();
        } else if (isNew) {
            templates = templateEngine.getNewTemplates();
        } else {
            templates = templateEngine.getAllTemplates();
        }

        res.json({
            templates,
            categories: templateEngine.getCategories()
        });
    } catch (error) {
        console.error('Get templates error:', error);
        res.status(500).json({
            message: 'Server error while fetching templates',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   GET /api/templates/:id
// @desc    Get specific template
// @access  Public
router.get('/:id', (req, res) => {
    try {
        const template = templateEngine.getTemplate(req.params.id);
        
        if (!template) {
            return res.status(404).json({
                message: 'Template not found'
            });
        }

        res.json({ template });
    } catch (error) {
        console.error('Get template error:', error);
        res.status(500).json({
            message: 'Server error while fetching template',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   GET /api/templates/categories
// @desc    Get template categories
// @access  Public
router.get('/categories', (req, res) => {
    try {
        const categories = templateEngine.getCategories();
        res.json({ categories });
    } catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({
            message: 'Server error while fetching categories',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

module.exports = router;
