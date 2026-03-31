const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const websiteRoutes = require('./routes/websites');
const templateRoutes = require('./routes/templates');
const aiContentRoutes = require('./routes/aiContent');
const subdomainRoutes = require('./routes/subdomains');
const editorRoutes = require('./routes/editor');

// Import services
const SubdomainService = require('./services/subdomainService');

// Initialize Express app
const app = express();

// Initialize subdomain service
const subdomainService = new SubdomainService();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Subdomain middleware (must be before routes)
app.use(subdomainService.subdomainMiddleware());

// Serve static files from frontend and uploads
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-website-builder', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB database');
})
.catch((error) => {
    console.error('Database connection error:', error);
    process.exit(1);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/websites', websiteRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api/ai-content', aiContentRoutes);
app.use('/api/subdomains', subdomainRoutes);
app.use('/api/editor', editorRoutes);

// Subdomain website serving route
app.get('*', (req, res) => {
    // If this is a subdomain request with a valid website, serve it
    if (req.isSubdomainRequest && req.website) {
        if (req.website.generatedCode && req.website.generatedCode.html) {
            res.setHeader('Content-Type', 'text/html');
            res.send(req.website.generatedCode.html);
        } else {
            res.status(404).send('Website content not found');
        }
        return;
    }
    
    // Serve frontend for all other routes
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error(error.stack);
    res.status(500).json({ 
        message: 'Something went wrong!', 
        error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error' 
    });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Frontend available at: http://localhost:${PORT}`);
    console.log(`Backend API available at: http://localhost:${PORT}/api`);
});

module.exports = app;
