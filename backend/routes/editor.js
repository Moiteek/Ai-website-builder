const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const { body, validationResult } = require('express-validator');
const Website = require('../models/Website');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: async (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads', req.userId.toString());
        try {
            await fs.mkdir(uploadDir, { recursive: true });
            cb(null, uploadDir);
        } catch (error) {
            cb(error);
        }
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    }
});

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

// @route   GET /api/editor/:websiteId
// @desc    Get website data for editing
// @access  Private
router.get('/:websiteId', authenticateToken, async (req, res) => {
    try {
        const { websiteId } = req.params;
        
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        res.json({
            success: true,
            website
        });
    } catch (error) {
        console.error('Get website for editing error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching website data'
        });
    }
});

// @route   PUT /api/editor/:websiteId
// @desc    Update website content
// @access  Private
router.put('/:websiteId', [
    body('aiContent').optional().isObject(),
    body('colors').optional().isObject(),
    body('fonts').optional().isObject(),
    body('seo').optional().isObject(),
    body('customizations').optional().isObject()
], authenticateToken, handleValidationErrors, async (req, res) => {
    try {
        const { websiteId } = req.params;
        const updates = req.body;
        
        // Check if website belongs to user
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        // Update website fields
        if (updates.aiContent) {
            website.aiContent = { ...website.aiContent, ...updates.aiContent };
        }
        
        if (updates.colors) {
            website.colors = { ...website.colors, ...updates.colors };
        }
        
        if (updates.fonts) {
            website.fonts = { ...website.fonts, ...updates.fonts };
        }
        
        if (updates.seo) {
            website.seo = { ...website.seo, ...updates.seo };
        }
        
        if (updates.customizations) {
            website.customizations = { ...website.customizations, ...updates.customizations };
        }
        
        website.lastModified = new Date();
        
        await website.save();
        
        // Regenerate website with new content
        const WebsiteGenerator = require('../services/websiteGenerator');
        const generator = new WebsiteGenerator();
        
        const businessData = {
            businessName: website.businessName,
            businessType: website.businessType,
            location: website.location,
            phoneNumber: website.phoneNumber,
            services: website.services,
            description: website.description
        };
        
        try {
            const generatedContent = generator.generateWebsite(businessData, website.template);
            
            // Apply customizations to generated content
            if (updates.colors || updates.fonts) {
                generatedContent.html = applyCustomizations(generatedContent.html, updates);
            }
            
            website.generatedCode = generatedContent;
            await website.save();
        } catch (generationError) {
            console.error('Website regeneration error:', generationError);
        }
        
        res.json({
            success: true,
            message: 'Website updated successfully',
            website
        });
    } catch (error) {
        console.error('Update website error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating website'
        });
    }
});

// @route   POST /api/editor/:websiteId/upload/logo
// @desc    Upload logo
// @access  Private
router.post('/:websiteId/upload/logo', authenticateToken, upload.single('logo'), async (req, res) => {
    try {
        const { websiteId } = req.params;
        
        // Check if website belongs to user
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }
        
        // Save logo info
        const logoInfo = {
            filename: req.file.filename,
            originalName: req.file.originalname,
            path: req.file.path,
            size: req.file.size,
            mimetype: req.file.mimetype,
            url: `/uploads/${req.userId}/${req.file.filename}`
        };
        
        if (!website.customizations) {
            website.customizations = {};
        }
        
        website.customizations.logo = logoInfo;
        website.lastModified = new Date();
        await website.save();
        
        res.json({
            success: true,
            message: 'Logo uploaded successfully',
            logo: logoInfo
        });
    } catch (error) {
        console.error('Logo upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Error uploading logo'
        });
    }
});

// @route   POST /api/editor/:websiteId/upload/hero-image
// @desc    Upload hero image
// @access  Private
router.post('/:websiteId/upload/hero-image', authenticateToken, upload.single('heroImage'), async (req, res) => {
    try {
        const { websiteId } = req.params;
        
        // Check if website belongs to user
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }
        
        // Save hero image info
        const imageInfo = {
            filename: req.file.filename,
            originalName: req.file.originalname,
            path: req.file.path,
            size: req.file.size,
            mimetype: req.file.mimetype,
            url: `/uploads/${req.userId}/${req.file.filename}`
        };
        
        if (!website.customizations) {
            website.customizations = {};
        }
        
        website.customizations.heroImage = imageInfo;
        website.lastModified = new Date();
        await website.save();
        
        res.json({
            success: true,
            message: 'Hero image uploaded successfully',
            image: imageInfo
        });
    } catch (error) {
        console.error('Hero image upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Error uploading hero image'
        });
    }
});

// @route   POST /api/editor/:websiteId/upload/gallery
// @desc    Upload gallery images
// @access  Private
router.post('/:websiteId/upload/gallery', authenticateToken, upload.array('images', 10), async (req, res) => {
    try {
        const { websiteId } = req.params;
        
        // Check if website belongs to user
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No files uploaded'
            });
        }
        
        // Save gallery images info
        const images = req.files.map(file => ({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            size: file.size,
            mimetype: file.mimetype,
            url: `/uploads/${req.userId}/${file.filename}`
        }));
        
        if (!website.customizations) {
            website.customizations = {};
        }
        
        if (!website.customizations.gallery) {
            website.customizations.gallery = [];
        }
        
        website.customizations.gallery.push(...images);
        website.lastModified = new Date();
        await website.save();
        
        res.json({
            success: true,
            message: 'Gallery images uploaded successfully',
            images
        });
    } catch (error) {
        console.error('Gallery upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Error uploading gallery images'
        });
    }
});

// @route   DELETE /api/editor/:websiteId/gallery/:imageId
// @desc    Delete gallery image
// @access  Private
router.delete('/:websiteId/gallery/:imageId', authenticateToken, async (req, res) => {
    try {
        const { websiteId, imageId } = req.params;
        
        // Check if website belongs to user
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        if (!website.customizations || !website.customizations.gallery) {
            return res.status(404).json({
                success: false,
                message: 'Gallery not found'
            });
        }
        
        // Find and remove image
        const imageIndex = website.customizations.gallery.findIndex(
            img => img._id.toString() === imageId
        );
        
        if (imageIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Image not found'
            });
        }
        
        const removedImage = website.customizations.gallery.splice(imageIndex, 1)[0];
        
        // Delete file from filesystem
        try {
            await fs.unlink(removedImage.path);
        } catch (error) {
            console.error('Error deleting file:', error);
        }
        
        website.lastModified = new Date();
        await website.save();
        
        res.json({
            success: true,
            message: 'Image deleted successfully'
        });
    } catch (error) {
        console.error('Delete gallery image error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting image'
        });
    }
});

// @route   GET /api/editor/:websiteId/assets
// @desc    Get website assets (images, etc.)
// @access  Private
router.get('/:websiteId/assets', authenticateToken, async (req, res) => {
    try {
        const { websiteId } = req.params;
        
        const website = await Website.findOne({ 
            _id: websiteId, 
            userId: req.userId 
        });
        
        if (!website) {
            return res.status(404).json({
                success: false,
                message: 'Website not found'
            });
        }
        
        const assets = {
            logo: website.customizations?.logo || null,
            heroImage: website.customizations?.heroImage || null,
            gallery: website.customizations?.gallery || []
        };
        
        res.json({
            success: true,
            assets
        });
    } catch (error) {
        console.error('Get assets error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching assets'
        });
    }
});

// Apply customizations to generated HTML
function applyCustomizations(html, customizations) {
    let customizedHtml = html;
    
    // Apply color customizations
    if (customizations.colors) {
        const colors = customizations.colors;
        
        // Create CSS overrides
        const cssOverrides = `
            <style id="custom-colors">
                :root {
                    --primary-color: ${colors.primary};
                    --secondary-color: ${colors.secondary};
                    --accent-color: ${colors.accent};
                    --text-color: ${colors.text};
                }
                .btn-primary { background-color: ${colors.primary} !important; }
                .btn-outline { border-color: ${colors.primary} !important; color: ${colors.primary} !important; }
                .hero { background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%) !important; }
            </style>
        `;
        
        // Insert CSS overrides
        customizedHtml = customizedHtml.replace('</head>', cssOverrides + '</head>');
    }
    
    // Apply font customizations
    if (customizations.fonts) {
        const fonts = customizations.fonts;
        
        const fontOverrides = `
            <style id="custom-fonts">
                body { font-family: ${fonts.body} !important; }
                h1, h2, h3, h4, h5, h6 { font-family: ${fonts.heading} !important; }
            </style>
        `;
        
        customizedHtml = customizedHtml.replace('</head>', fontOverrides + '</head>');
    }
    
    return customizedHtml;
}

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
