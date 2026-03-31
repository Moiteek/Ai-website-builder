const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { body, validationResult } = require('express-validator');
const Website = require('../models/Website');
const WebsiteGenerator = require('../services/websiteGenerator');
const AIContentGenerator = require('../services/aiContentGenerator');
const SubdomainService = require('../services/subdomainService');

const router = express.Router();

// JWT Secret (should be in environment variables)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }
        req.userId = user.userId;
        next();
    });
};

// Validation middleware
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: errors.array()
        });
    }
    next();
};

// @route   POST /api/websites
// @desc    Create a new website
// @access  Private
router.post('/', [
    body('businessName')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Business name must be between 2 and 100 characters'),
    body('businessType')
        .isIn([
            'Restaurant', 'Retail', 'Healthcare', 'Technology', 'Education',
            'Finance', 'Real Estate', 'Consulting', 'Manufacturing',
            'Entertainment', 'Travel', 'Fashion', 'Sports', 'Media', 'Non-Profit', 'Other'
        ])
        .withMessage('Please select a valid business type'),
    body('location')
        .trim()
        .isLength({ min: 5, max: 200 })
        .withMessage('Location must be between 5 and 200 characters'),
    body('phoneNumber')
        .trim()
        .matches(/^[\d\s\-\+\(\)]+$/)
        .withMessage('Please enter a valid phone number'),
    body('services')
        .isArray({ min: 1 })
        .withMessage('At least one service is required'),
    body('industry')
        .isIn([
            'Technology', 'Healthcare', 'Finance', 'Education', 'Retail',
            'Restaurant', 'Real Estate', 'Entertainment', 'Travel', 'Fashion',
            'Sports', 'Media', 'Consulting', 'Manufacturing', 'Non-Profit', 'Other'
        ])
        .withMessage('Please select a valid industry'),
    body('description')
        .trim()
        .isLength({ min: 10, max: 500 })
        .withMessage('Description must be between 10 and 500 characters'),
    body('template')
        .optional()
        .isIn(['modern', 'classic', 'minimal', 'creative', 'corporate'])
        .withMessage('Please select a valid template'),
    body('features')
        .optional()
        .isArray()
        .withMessage('Features must be an array')
], authenticateToken, handleValidationErrors, async (req, res) => {
    try {
        const { 
            businessName, 
            businessType, 
            location, 
            phoneNumber, 
            services, 
            industry, 
            description, 
            template, 
            features, 
            colors 
        } = req.body;

        // Create new website
        const website = new Website({
            userId: req.userId,
            businessName,
            businessType,
            location,
            phoneNumber,
            services,
            industry,
            description,
            template: template || 'modern',
            features: features || [],
            colors: colors || {
                primary: '#4a90e2',
                secondary: '#f8f9fa',
                accent: '#28a745'
            },
            status: 'generating',
            pages: [
                {
                    name: 'Home',
                    path: '/',
                    content: {}
                }
            ]
        });

        await website.save();

        // Generate website content
        try {
            const generator = new WebsiteGenerator();
            const aiGenerator = new AIContentGenerator();
            const subdomainService = new SubdomainService();
            
            const businessData = {
                businessName,
                businessType,
                location,
                phoneNumber,
                services,
                description
            };
            
            // Generate subdomain for the website
            const subdomain = subdomainService.generateSubdomain(businessName, req.userId);
            const websiteUrl = subdomainService.getFullUrl(subdomain);
            
            // Generate AI content if available
            let aiContent = null;
            try {
                aiContent = await aiGenerator.generateCompleteContent(businessData);
            } catch (aiError) {
                console.log('AI content generation failed, using fallback:', aiError.message);
            }
            
            const generatedContent = generator.generateWebsite(businessData, template);
            
            // Add AI content to generated website if available
            if (aiContent) {
                generatedContent.aiContent = aiContent;
            }
            
            // Update website with generated content and subdomain
            website.generatedCode = generatedContent;
            website.status = 'ready';
            website.aiContent = aiContent;
            website.subdomain = subdomain;
            website.websiteUrl = websiteUrl;
            await website.save();
            
            res.status(201).json({
                message: 'Website created and generated successfully',
                website,
                hasAIContent: !!aiContent,
                subdomain: {
                    subdomain,
                    fullUrl: websiteUrl
                }
            });
        } catch (generationError) {
            console.error('Website generation error:', generationError);
            website.status = 'draft';
            await website.save();
            
            res.status(201).json({
                message: 'Website created but generation failed',
                website,
                warning: 'Website was created but content generation failed. Please try regenerating.'
            });
        }
    } catch (error) {
        console.error('Create website error:', error);
        res.status(500).json({
            message: 'Server error while creating website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   GET /api/websites
// @desc    Get all websites for the authenticated user
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
    try {
        const { status, limit = 10, page = 1 } = req.query;
        const skip = (page - 1) * limit;

        const options = {
            limit: parseInt(limit),
            skip: parseInt(skip)
        };

        if (status) {
            options.status = status;
        }

        const websites = await Website.findByUser(req.userId, options);
        const total = await Website.countDocuments({ userId: req.userId });

        res.json({
            websites,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Get websites error:', error);
        res.status(500).json({
            message: 'Server error while fetching websites',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   GET /api/websites/:id
// @desc    Get a specific website by ID
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const website = await Website.findOne({ 
            _id: req.params.id, 
            userId: req.userId 
        });

        if (!website) {
            return res.status(404).json({
                message: 'Website not found'
            });
        }

        res.json({
            website,
            stats: website.getStats()
        });
    } catch (error) {
        console.error('Get website error:', error);
        res.status(500).json({
            message: 'Server error while fetching website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   PUT /api/websites/:id
// @desc    Update a website
// @access  Private
router.put('/:id', [
    body('businessName')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Business name must be between 2 and 100 characters'),
    body('industry')
        .optional()
        .isIn([
            'Technology', 'Healthcare', 'Finance', 'Education', 'Retail',
            'Restaurant', 'Real Estate', 'Entertainment', 'Travel', 'Fashion',
            'Sports', 'Media', 'Consulting', 'Manufacturing', 'Non-Profit', 'Other'
        ])
        .withMessage('Please select a valid industry'),
    body('description')
        .optional()
        .trim()
        .isLength({ min: 10, max: 500 })
        .withMessage('Description must be between 10 and 500 characters')
], authenticateToken, handleValidationErrors, async (req, res) => {
    try {
        const updates = req.body;
        
        const website = await Website.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!website) {
            return res.status(404).json({
                message: 'Website not found'
            });
        }

        res.json({
            message: 'Website updated successfully',
            website
        });
    } catch (error) {
        console.error('Update website error:', error);
        res.status(500).json({
            message: 'Server error while updating website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   DELETE /api/websites/:id
// @desc    Delete a website
// @access  Private
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const website = await Website.findOneAndDelete({ 
            _id: req.params.id, 
            userId: req.userId 
        });

        if (!website) {
            return res.status(404).json({
                message: 'Website not found'
            });
        }

        res.json({
            message: 'Website deleted successfully'
        });
    } catch (error) {
        console.error('Delete website error:', error);
        res.status(500).json({
            message: 'Server error while deleting website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   POST /api/websites/:id/publish
// @desc    Publish a website
// @access  Private
router.post('/:id/publish', authenticateToken, async (req, res) => {
    try {
        const website = await Website.findOne({ 
            _id: req.params.id, 
            userId: req.userId 
        });

        if (!website) {
            return res.status(404).json({
                message: 'Website not found'
            });
        }

        website.status = 'published';
        website.publishedAt = new Date();
        await website.save();

        res.json({
            message: 'Website published successfully',
            website,
            publishedUrl: `${process.env.BASE_URL || 'http://localhost:3000'}/sites/${website.websiteUrl}`
        });
    } catch (error) {
        console.error('Publish website error:', error);
        res.status(500).json({
            message: 'Server error while publishing website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   GET /api/websites/stats/overview
// @desc    Get overview statistics for user's websites
// @access  Private
router.get('/stats/overview', authenticateToken, async (req, res) => {
    try {
        const stats = await Website.aggregate([
            { $match: { userId: mongoose.Types.ObjectId(req.userId) } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    totalViews: { $sum: '$analytics.views' },
                    totalVisitors: { $sum: '$analytics.visitors' }
                }
            }
        ]);

        const totalWebsites = await Website.countDocuments({ userId: req.userId });

        res.json({
            totalWebsites,
            stats,
            overview: {
                totalViews: stats.reduce((sum, stat) => sum + stat.totalViews, 0),
                totalVisitors: stats.reduce((sum, stat) => sum + stat.totalVisitors, 0)
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            message: 'Server error while fetching statistics',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   GET /api/websites/:id/view
// @desc    View generated website
// @access  Public
router.get('/:id/view', async (req, res) => {
    try {
        const website = await Website.findById(req.params.id);
        
        if (!website) {
            return res.status(404).json({
                message: 'Website not found'
            });
        }

        if (website.status !== 'ready' && website.status !== 'published') {
            return res.status(404).json({
                message: 'Website is not ready for viewing'
            });
        }

        if (website.generatedCode && website.generatedCode.html) {
            res.setHeader('Content-Type', 'text/html');
            res.send(website.generatedCode.html);
        } else {
            res.status(404).json({
                message: 'Website content not found'
            });
        }
    } catch (error) {
        console.error('View website error:', error);
        res.status(500).json({
            message: 'Server error while viewing website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// @route   POST /api/websites/:id/regenerate
// @desc    Regenerate website content
// @access  Private
router.post('/:id/regenerate', authenticateToken, async (req, res) => {
    try {
        const website = await Website.findOne({ 
            _id: req.params.id, 
            userId: req.userId 
        });

        if (!website) {
            return res.status(404).json({
                message: 'Website not found'
            });
        }

        // Update status to generating
        website.status = 'generating';
        await website.save();

        // Regenerate website content
        try {
            const generator = new WebsiteGenerator();
            const businessData = {
                businessName: website.businessName,
                businessType: website.businessType,
                location: website.location,
                phoneNumber: website.phoneNumber,
                services: website.services,
                description: website.description
            };
            
            const generatedContent = generator.generateWebsite(businessData, website.template);
            
            // Update website with generated content
            website.generatedCode = generatedContent;
            website.status = 'ready';
            website.lastModified = new Date();
            await website.save();
            
            res.json({
                message: 'Website regenerated successfully',
                website
            });
        } catch (generationError) {
            console.error('Website regeneration error:', generationError);
            website.status = 'draft';
            await website.save();
            
            res.status(500).json({
                message: 'Website regeneration failed',
                error: process.env.NODE_ENV === 'development' ? generationError.message : 'Internal server error'
            });
        }
    } catch (error) {
        console.error('Regenerate website error:', error);
        res.status(500).json({
            message: 'Server error while regenerating website',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

module.exports = router;
