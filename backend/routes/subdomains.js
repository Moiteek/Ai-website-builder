const express = require('express');
const { body, validationResult } = require('express-validator');
const SubdomainService = require('../services/subdomainService');
const Website = require('../models/Website');

const router = express.Router();

// Initialize subdomain service
const subdomainService = new SubdomainService();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access token required'
        });
    }
    
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
        req.userId = user.userId;
        next();
    });
};

// @route   GET /api/subdomains/check/:subdomain
// @desc    Check if subdomain is available
// @access  Private
router.get('/check/:subdomain', authenticateToken, async (req, res) => {
    try {
        const { subdomain } = req.params;
        
        // Validate subdomain format
        const validation = subdomainService.validateSubdomain(subdomain);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: validation.error
            });
        }
        
        // Check availability
        const isAvailable = await subdomainService.checkAvailability(subdomain);
        
        res.json({
            success: true,
            available: isAvailable,
            subdomain: subdomain,
            fullUrl: isAvailable ? subdomainService.getFullUrl(subdomain) : null
        });
    } catch (error) {
        console.error('Check subdomain error:', error);
        res.status(500).json({
            success: false,
            message: 'Error checking subdomain availability'
        });
    }
});

// @route   POST /api/subdomains/suggestions
// @desc    Get subdomain suggestions for a business
// @access  Private
router.post('/suggestions', [
    body('businessName')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Business name must be between 2 and 100 characters')
], authenticateToken, handleValidationErrors, async (req, res) => {
    try {
        const { businessName } = req.body;
        const suggestions = await subdomainService.generateSuggestions(businessName, req.userId);
        
        res.json({
            success: true,
            suggestions
        });
    } catch (error) {
        console.error('Generate suggestions error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating subdomain suggestions'
        });
    }
});

// @route   POST /api/subdomains/assign/:websiteId
// @desc    Assign subdomain to website
// @access  Private
router.post('/assign/:websiteId', [
    body('subdomain')
        .trim()
        .isLength({ min: 3, max: 63 })
        .withMessage('Subdomain must be between 3 and 63 characters')
        .matches(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
        .withMessage('Invalid subdomain format')
], authenticateToken, handleValidationErrors, async (req, res) => {
    try {
        const { websiteId } = req.params;
        const { subdomain } = req.body;
        
        // Check if website belongs to user
        const website = await Website.findOne({ _id: websiteId, userId: req.userId });
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        // Update website with subdomain
        const updatedWebsite = await subdomainService.updateWebsiteSubdomain(websiteId, subdomain);
        
        res.json({
            success: true,
            message: 'Subdomain assigned successfully',
            website: {
                id: updatedWebsite._id,
                businessName: updatedWebsite.businessName,
                subdomain: updatedWebsite.subdomain,
                fullUrl: updatedWebsite.websiteUrl
            }
        });
    } catch (error) {
        console.error('Assign subdomain error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error assigning subdomain'
        });
    }
});

// @route   PUT /api/subdomains/update/:websiteId
// @desc    Update website subdomain
// @access  Private
router.put('/update/:websiteId', [
    body('subdomain')
        .trim()
        .isLength({ min: 3, max: 63 })
        .withMessage('Subdomain must be between 3 and 63 characters')
        .matches(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
        .withMessage('Invalid subdomain format')
], authenticateToken, handleValidationErrors, async (req, res) => {
    try {
        const { websiteId } = req.params;
        const { subdomain } = req.body;
        
        // Check if website belongs to user
        const website = await Website.findOne({ _id: websiteId, userId: req.userId });
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        // Update website subdomain
        const updatedWebsite = await subdomainService.updateWebsiteSubdomain(websiteId, subdomain);
        
        res.json({
            success: true,
            message: 'Subdomain updated successfully',
            website: {
                id: updatedWebsite._id,
                businessName: updatedWebsite.businessName,
                subdomain: updatedWebsite.subdomain,
                fullUrl: updatedWebsite.websiteUrl
            }
        });
    } catch (error) {
        console.error('Update subdomain error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error updating subdomain'
        });
    }
});

// @route   DELETE /api/subdomains/remove/:websiteId
// @desc    Remove subdomain from website
// @access  Private
router.delete('/remove/:websiteId', authenticateToken, async (req, res) => {
    try {
        const { websiteId } = req.params;
        
        // Check if website belongs to user
        const website = await Website.findOne({ _id: websiteId, userId: req.userId });
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        // Remove subdomain
        await subdomainService.removeSubdomain(websiteId);
        
        res.json({
            success: true,
            message: 'Subdomain removed successfully'
        });
    } catch (error) {
        console.error('Remove subdomain error:', error);
        res.status(500).json({
            success: false,
            message: 'Error removing subdomain'
        });
    }
});

// @route   GET /api/subdomains/my
// @desc    Get all subdomains for the authenticated user
// @access  Private
router.get('/my', authenticateToken, async (req, res) => {
    try {
        const subdomains = await subdomainService.getUserSubdomains(req.userId);
        
        res.json({
            success: true,
            subdomains
        });
    } catch (error) {
        console.error('Get user subdomains error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching subdomains'
        });
    }
});

// @route   GET /api/subdomains/config
// @desc    Get subdomain configuration
// @access  Private
router.get('/config', authenticateToken, (req, res) => {
    try {
        res.json({
            success: true,
            config: {
                baseDomain: subdomainService.baseDomain,
                minLength: 3,
                maxLength: 63,
                allowedChars: 'lowercase letters, numbers, and hyphens',
                reservedSubdomains: subdomainService.reservedSubdomains.slice(0, 10) // Show first 10 as examples
            }
        });
    } catch (error) {
        console.error('Get config error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching configuration'
        });
    }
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
