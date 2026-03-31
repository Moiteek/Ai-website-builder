class SubdomainService {
    constructor() {
        this.baseDomain = process.env.BASE_DOMAIN || 'moiteekdigitaltech.com';
        this.reservedSubdomains = [
            'www', 'api', 'admin', 'mail', 'ftp', 'cdn', 'static', 'assets',
            'blog', 'shop', 'store', 'app', 'dev', 'test', 'staging', 'prod',
            'support', 'help', 'docs', 'wiki', 'forum', 'community', 'news',
            'dashboard', 'panel', 'control', 'manage', 'account', 'profile',
            'login', 'signup', 'register', 'auth', 'oauth', 'sso', 'portal',
            'status', 'health', 'monitor', 'analytics', 'metrics', 'logs',
            'backup', 'restore', 'migrate', 'import', 'export', 'sync',
            'ns1', 'ns2', 'ns3', 'ns4', 'mx', 'txt', 'cname', 'srv',
            'localhost', '127', '192', '10', '172', '169', 'ipv4', 'ipv6',
            'root', 'administrator', 'guest', 'demo', 'sample', 'example'
        ];
    }

    // Generate unique subdomain for a website
    generateSubdomain(businessName, userId) {
        // Clean and normalize business name
        let subdomain = businessName
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');

        // Limit length
        if (subdomain.length > 50) {
            subdomain = subdomain.substring(0, 50);
        }

        // Add user ID suffix to ensure uniqueness
        const userSuffix = userId.toString().slice(-4);
        const uniqueSubdomain = `${subdomain}-${userSuffix}`;

        return uniqueSubdomain;
    }

    // Validate subdomain format
    validateSubdomain(subdomain) {
        if (!subdomain || typeof subdomain !== 'string') {
            return { valid: false, error: 'Subdomain is required' };
        }

        // Length validation
        if (subdomain.length < 3 || subdomain.length > 63) {
            return { valid: false, error: 'Subdomain must be between 3 and 63 characters' };
        }

        // Format validation
        const subdomainRegex = /^[a-z0-9][a-z0-9-]*[a-z0-9]$/;
        if (!subdomainRegex.test(subdomain)) {
            return { valid: false, error: 'Subdomain can only contain lowercase letters, numbers, and hyphens. Must start and end with letter or number.' };
        }

        // Reserved subdomains check
        if (this.reservedSubdomains.includes(subdomain.toLowerCase())) {
            return { valid: false, error: 'This subdomain is reserved and cannot be used' };
        }

        return { valid: true };
    }

    // Check if subdomain is available
    async checkAvailability(subdomain, excludeWebsiteId = null) {
        const Website = require('../models/Website');
        
        const query = { subdomain: subdomain.toLowerCase() };
        if (excludeWebsiteId) {
            query._id = { $ne: excludeWebsiteId };
        }

        const existingWebsite = await Website.findOne(query);
        return !existingWebsite;
    }

    // Get full domain URL
    getFullUrl(subdomain) {
        return `https://${subdomain}.${this.baseDomain}`;
    }

    // Extract subdomain from request
    extractSubdomain(req) {
        const host = req.get('host');
        if (!host) return null;

        // Remove port if present
        const hostWithoutPort = host.split(':')[0];
        
        // Extract subdomain
        const parts = hostWithoutPort.split('.');
        
        // If we have more than 2 parts, the first part is the subdomain
        if (parts.length > 2) {
            const potentialSubdomain = parts[0];
            
            // Check if it's our base domain
            const domain = parts.slice(1).join('.');
            if (domain === this.baseDomain) {
                return potentialSubdomain;
            }
        }

        return null;
    }

    // Check if request is for a subdomain website
    isSubdomainRequest(req) {
        const subdomain = this.extractSubdomain(req);
        return subdomain && !this.reservedSubdomains.includes(subdomain.toLowerCase());
    }

    // Get website by subdomain
    async getWebsiteBySubdomain(subdomain) {
        const Website = require('../models/Website');
        
        try {
            const website = await Website.findOne({ 
                subdomain: subdomain.toLowerCase(),
                status: { $in: ['ready', 'published'] }
            }).populate('userId', 'name email');

            return website;
        } catch (error) {
            console.error('Error fetching website by subdomain:', error);
            return null;
        }
    }

    // Update website subdomain
    async updateWebsiteSubdomain(websiteId, newSubdomain) {
        const Website = require('../models/Website');
        
        // Validate new subdomain
        const validation = this.validateSubdomain(newSubdomain);
        if (!validation.valid) {
            throw new Error(validation.error);
        }

        // Check availability
        const isAvailable = await this.checkAvailability(newSubdomain, websiteId);
        if (!isAvailable) {
            throw new Error('This subdomain is already taken');
        }

        // Update website
        const website = await Website.findByIdAndUpdate(
            websiteId,
            { 
                subdomain: newSubdomain.toLowerCase(),
                websiteUrl: this.getFullUrl(newSubdomain),
                lastModified: new Date()
            },
            { new: true }
        );

        if (!website) {
            throw new Error('Website not found');
        }

        return website;
    }

    // Generate available subdomain suggestions
    async generateSuggestions(businessName, userId) {
        const suggestions = [];
        const baseName = businessName
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .substring(0, 20);

        // Generate different variations
        const variations = [
            baseName,
            `${baseName}-site`,
            `${baseName}-web`,
            `${baseName}-online`,
            `${baseName}-digital`,
            `${baseName}-${userId.toString().slice(-4)}`
        ];

        for (const variation of variations) {
            if (suggestions.length >= 5) break;
            
            const validation = this.validateSubdomain(variation);
            if (validation.valid) {
                const isAvailable = await this.checkAvailability(variation);
                if (isAvailable) {
                    suggestions.push({
                        subdomain: variation,
                        fullUrl: this.getFullUrl(variation)
                    });
                }
            }
        }

        // If no suggestions available, add user ID based one
        if (suggestions.length === 0) {
            const fallback = `site-${userId.toString().slice(-4)}`;
            suggestions.push({
                subdomain: fallback,
                fullUrl: this.getFullUrl(fallback)
            });
        }

        return suggestions;
    }

    // Get all subdomains for a user
    async getUserSubdomains(userId) {
        const Website = require('../models/Website');
        
        try {
            const websites = await Website.find(
                { userId: userId, subdomain: { $exists: true, $ne: null } },
                'businessName subdomain websiteUrl status createdAt'
            ).sort({ createdAt: -1 });

            return websites.map(website => ({
                id: website._id,
                businessName: website.businessName,
                subdomain: website.subdomain,
                fullUrl: website.websiteUrl,
                status: website.status,
                createdAt: website.createdAt
            }));
        } catch (error) {
            console.error('Error fetching user subdomains:', error);
            return [];
        }
    }

    // Delete website subdomain
    async removeSubdomain(websiteId) {
        const Website = require('../models/Website');
        
        try {
            const website = await Website.findByIdAndUpdate(
                websiteId,
                { 
                    $unset: { subdomain: 1, websiteUrl: 1 },
                    lastModified: new Date()
                },
                { new: true }
            );

            return website;
        } catch (error) {
            console.error('Error removing subdomain:', error);
            throw new Error('Failed to remove subdomain');
        }
    }

    // Middleware to handle subdomain routing
    subdomainMiddleware() {
        return async (req, res, next) => {
            try {
                const subdomain = this.extractSubdomain(req);
                
                if (subdomain && this.isSubdomainRequest(req)) {
                    const website = await this.getWebsiteBySubdomain(subdomain);
                    
                    if (website) {
                        req.website = website;
                        req.isSubdomainRequest = true;
                    } else {
                        // Website not found or not ready
                        return res.status(404).send(`
                            <!DOCTYPE html>
                            <html lang="en">
                            <head>
                                <meta charset="UTF-8">
                                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                <title>Website Not Found</title>
                                <style>
                                    body {
                                        font-family: Arial, sans-serif;
                                        display: flex;
                                        justify-content: center;
                                        align-items: center;
                                        min-height: 100vh;
                                        margin: 0;
                                        background: #f5f5f5;
                                    }
                                    .container {
                                        text-align: center;
                                        padding: 2rem;
                                        background: white;
                                        border-radius: 8px;
                                        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                                    }
                                    h1 { color: #333; }
                                    p { color: #666; }
                                    a { color: #007bff; text-decoration: none; }
                                </style>
                            </head>
                            <body>
                                <div class="container">
                                    <h1>Website Not Found</h1>
                                    <p>The website at <strong>${subdomain}.${this.baseDomain}</strong> is not available or has been removed.</p>
                                    <p><a href="https://${this.baseDomain}">Go to AI Website Builder</a></p>
                                </div>
                            </body>
                            </html>
                        `);
                    }
                }
                
                next();
            } catch (error) {
                console.error('Subdomain middleware error:', error);
                next();
            }
        };
    }
}

module.exports = SubdomainService;
