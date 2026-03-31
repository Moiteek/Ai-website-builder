const mongoose = require('mongoose');

const websiteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    businessName: {
        type: String,
        required: [true, 'Business name is required'],
        trim: true,
        maxlength: [100, 'Business name cannot exceed 100 characters']
    },
    businessType: {
        type: String,
        required: [true, 'Business type is required'],
        trim: true,
        enum: [
            'Restaurant', 'Retail', 'Healthcare', 'Technology', 'Education',
            'Finance', 'Real Estate', 'Consulting', 'Manufacturing',
            'Entertainment', 'Travel', 'Fashion', 'Sports', 'Media', 'Non-Profit', 'Other'
        ]
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true,
        maxlength: [200, 'Location cannot exceed 200 characters']
    },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        validate: {
            validator: function(v) {
                return /^[\d\s\-\+\(\)]+$/.test(v);
            },
            message: 'Phone number must contain only digits, spaces, and valid phone characters'
        }
    },
    services: [{
        type: String,
        trim: true
    }],
    industry: {
        type: String,
        required: [true, 'Industry is required'],
        trim: true,
        enum: [
            'Technology', 'Healthcare', 'Finance', 'Education', 'Retail',
            'Restaurant', 'Real Estate', 'Entertainment', 'Travel', 'Fashion',
            'Sports', 'Media', 'Consulting', 'Manufacturing', 'Non-Profit', 'Other'
        ]
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [10, 'Description must be at least 10 characters'],
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    subdomain: {
        type: String,
        trim: true,
        lowercase: true,
        unique: true,
        sparse: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Allow null/undefined
                const subdomainRegex = /^[a-z0-9][a-z0-9-]*[a-z0-9]$/;
                return subdomainRegex.test(v) && v.length >= 3 && v.length <= 63;
            },
            message: 'Invalid subdomain format'
        }
    },
    websiteUrl: {
        type: String,
        trim: true,
        unique: true,
        sparse: true
    },
    status: {
        type: String,
        enum: ['draft', 'generating', 'ready', 'published', 'archived'],
        default: 'draft'
    },
    template: {
        type: String,
        enum: ['modern', 'classic', 'minimal', 'creative', 'corporate'],
        default: 'modern'
    },
    colors: {
        primary: {
            type: String,
            default: '#4a90e2'
        },
        secondary: {
            type: String,
            default: '#f8f9fa'
        },
        accent: {
            type: String,
            default: '#28a745'
        }
    },
    features: [{
        type: String,
        enum: [
            'contact-form',
            'gallery',
            'blog',
            'ecommerce',
            'booking',
            'social-media',
            'analytics',
            'seo-optimization',
            'mobile-responsive'
        ]
    }],
    pages: [{
        name: {
            type: String,
            required: true
        },
        path: {
            type: String,
            required: true
        },
        content: {
            type: mongoose.Schema.Types.Mixed
        }
    }],
    generatedCode: {
        html: String,
        css: String,
        js: String
    },
    publishedAt: {
        type: Date
    },
    lastModified: {
        type: Date,
        default: Date.now
    },
    analytics: {
        views: {
            type: Number,
            default: 0
        },
        visitors: {
            type: Number,
            default: 0
        },
        lastViewed: {
            type: Date
        }
    }
}, {
    timestamps: true
});

// Generate unique website URL
websiteSchema.pre('save', async function(next) {
    if (this.isNew && !this.websiteUrl) {
        const baseName = this.businessName
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
        
        let url = baseName;
        let counter = 1;
        
        while (await this.constructor.findOne({ websiteUrl: url })) {
            url = `${baseName}-${counter}`;
            counter++;
        }
        
        this.websiteUrl = url;
    }
    
    // Update lastModified
    this.lastModified = new Date();
    next();
});

// Index for faster queries
websiteSchema.index({ userId: 1 });
websiteSchema.index({ websiteUrl: 1 });
websiteSchema.index({ status: 1 });
websiteSchema.index({ createdAt: -1 });

// Method to get user's websites
websiteSchema.statics.findByUser = function(userId, options = {}) {
    const query = { userId };
    
    if (options.status) {
        query.status = options.status;
    }
    
    return this.find(query)
        .sort({ createdAt: -1 })
        .limit(options.limit || 10);
};

// Method to update analytics
websiteSchema.methods.updateAnalytics = function(type = 'view') {
    if (type === 'view') {
        this.analytics.views += 1;
        this.analytics.lastViewed = new Date();
    } else if (type === 'visitor') {
        this.analytics.visitors += 1;
    }
    
    return this.save();
};

// Method to get website statistics
websiteSchema.methods.getStats = function() {
    return {
        totalViews: this.analytics.views,
        totalVisitors: this.analytics.visitors,
        lastViewed: this.analytics.lastViewed,
        pagesCount: this.pages.length,
        featuresCount: this.features.length,
        status: this.status,
        publishedAt: this.publishedAt
    };
};

const Website = mongoose.model('Website', websiteSchema);

module.exports = Website;
