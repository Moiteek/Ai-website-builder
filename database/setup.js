const mongoose = require('mongoose');
require('dotenv').config();

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-website-builder', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB database');
    setupDatabase();
})
.catch((error) => {
    console.error('Database connection error:', error);
    process.exit(1);
});

async function setupDatabase() {
    try {
        console.log('Setting up database collections and indexes...');
        
        // Import models
        const User = require('../backend/models/User');
        const Website = require('../backend/models/Website');
        
        // Create indexes for better performance
        await User.createIndexes();
        await Website.createIndexes();
        console.log('Database indexes created successfully');
        
        // Check if admin user exists, create if not
        const adminUser = await User.findOne({ email: 'admin@aiwebsitebuilder.com' });
        if (!adminUser) {
            const admin = new User({
                name: 'Admin User',
                email: 'admin@aiwebsitebuilder.com',
                password: 'admin123456'
            });
            
            await admin.save();
            console.log('Admin user created successfully');
            console.log('Email: admin@aiwebsitebuilder.com');
            console.log('Password: admin123456');
        } else {
            console.log('Admin user already exists');
        }
        
        console.log('Database setup completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Database setup error:', error);
        process.exit(1);
    }
}
