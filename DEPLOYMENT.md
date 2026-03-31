# 🚀 AI Website Builder Deployment Guide

This guide will help you deploy your AI Website Builder on Vercel, Render, or DigitalOcean.

## 📋 Prerequisites

Before deploying, make sure you have:

- ✅ GitHub repository with your code
- ✅ MongoDB Atlas database (for production)
- ✅ OpenAI API key (for AI features)
- ✅ Domain name (optional, for custom subdomains)

## 🌐 Option 1: Vercel Deployment (Recommended)

### Step 1: Prepare for Vercel

1. **Create vercel.json file** in your root directory:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/server.js",
      "use": "@vercel/node"
    },
    {
      "src": "frontend/**/*",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/backend/server.js"
    },
    {
      "src": "/(.*)",
      "dest": "/frontend/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production",
    "MONGODB_URI": "@mongodb_uri",
    "JWT_SECRET": "@jwt_secret",
    "OPENAI_API_KEY": "@openai_api_key",
    "BASE_DOMAIN": "@base_domain"
  },
  "functions": {
    "backend/server.js": {
      "maxDuration": 30
    }
  }
}
```

2. **Update package.json** for Vercel:

```json
{
  "name": "ai-website-builder",
  "version": "1.0.0",
  "engines": {
    "node": "18.x"
  },
  "scripts": {
    "start": "node backend/server.js",
    "build": "echo 'No build step required'"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3",
    "express": "^4.18.2",
    "express-validator": "^6.15.0",
    "jsonwebtoken": "^9.0.0",
    "mongoose": "^7.0.3",
    "multer": "^1.4.5-lts.1"
  }
}
```

### Step 2: Deploy to Vercel

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect it's a Node.js project
   - Configure environment variables:
     ```
     MONGODB_URI = your_mongodb_atlas_connection_string
     JWT_SECRET = your_super_secret_jwt_key
     OPENAI_API_KEY = your_openai_api_key
     BASE_DOMAIN = your_domain.com
     ```
   - Click "Deploy"

### Step 3: Configure Domain

1. **Go to Vercel Dashboard** → Your Project → Settings → Domains
2. **Add your domain** (e.g., yourdomain.com)
3. **Configure DNS** as instructed by Vercel
4. **Update BASE_DOMAIN** in environment variables

---

## 🎨 Option 2: Render Deployment

### Step 1: Prepare for Render

1. **Create render.yaml** file in your root directory:

```yaml
services:
  # Web Service
  - type: web
    name: ai-website-builder
    env: node
    buildCommand: "npm install"
    startCommand: "npm start"
    healthCheckPath: /api/health
    envVars:
      - key: NODE_ENV
        value: production
      - key: MONGODB_URI
        sync: false
      - key: JWT_SECRET
        sync: false
      - key: OPENAI_API_KEY
        sync: false
      - key: BASE_DOMAIN
        sync: false

  # MongoDB (if using Render's managed database)
  - type: pserv
    name: mongodb
    image: mongo:5.0
    envVars:
      - key: MONGO_INITDB_ROOT_USERNAME
        sync: false
      - key: MONGO_INITDB_ROOT_PASSWORD
        sync: false
    disks:
      - name: data
        mountPath: /data/db
```

2. **Add health check endpoint** to backend/server.js:

```javascript
// Add this before your routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
```

### Step 2: Deploy to Render

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for Render deployment"
   git push origin main
   ```

2. **Deploy on Render**:
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - Name: `ai-website-builder`
     - Runtime: `Node`
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Add Environment Variables from render.yaml
   - Click "Create Web Service"

### Step 3: Configure Database

1. **Go to Render Dashboard** → Your Service → Environment
2. **Add MongoDB URI**:
   ```
   MONGODB_URI = mongodb://username:password@your-mongodb-render-url/mongodb
   ```

---

## ☁️ Option 3: DigitalOcean App Platform

### Step 1: Prepare for DigitalOcean

1. **Create .do/app.yaml** file:

```yaml
name: ai-website-builder
services:
- name: web
  source_dir: /
  github:
    repo: your-username/ai-website-builder
    branch: main
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  env:
  - key: NODE_ENV
    value: production
  - key: MONGODB_URI
    value: ${mongodb.DATABASE_URL}
  - key: JWT_SECRET
    value: ${jwt.JWT_SECRET}
  - key: OPENAI_API_KEY
    value: ${openai.OPENAI_API_KEY}
  - key: BASE_DOMAIN
    value: ${domain.BASE_DOMAIN}

databases:
- name: mongodb
  engine: MONGODB
  version: "5"
  size: db-s-1vcpu-1gb
  num_nodes: 1

domains:
- domain: yourdomain.com
  type: PRIMARY
```

### Step 2: Deploy to DigitalOcean

1. **Install doctl**:
   ```bash
   # Mac
   brew install doctl
   
   # Linux
   curl -L https://github.com/digitalocean/doctl/releases/latest/download/doctl-linux-amd64.tar.gz | tar xz
   sudo mv doctl /usr/local/bin
   ```

2. **Authenticate**:
   ```bash
   doctl auth init
   ```

3. **Deploy**:
   ```bash
   doctl apps create --spec .do/app.yaml
   ```

### Step 3: Configure Domain

1. **Go to DigitalOcean Control Panel** → Networking → Domains
2. **Add your domain**
3. **Configure DNS records** as provided by DigitalOcean

---

## 🗄️ Database Setup (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project
4. Build a free cluster (M0)

### Step 2: Configure Database

1. **Create Database User**:
   - Go to Database Access → Add New Database User
   - Username: `aiwebsitebuilder`
   - Password: Generate a strong password

2. **Whitelist IP Address**:
   - Go to Network Access → Add IP Address
   - Add `0.0.0.0/0` (for all cloud platforms)
   - Add your local IP for development

3. **Get Connection String**:
   - Go to Database → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your database user password

### Step 3: Update Environment Variables

For all platforms, set these environment variables:

```bash
MONGODB_URI=mongodb+srv://aiwebsitebuilder:YOUR_PASSWORD@cluster.mongodb.net/ai-website-builder?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENAI_API_KEY=your-openai-api-key
BASE_DOMAIN=yourdomain.com
NODE_ENV=production
```

---

## 🔧 Production Optimizations

### 1. Update Backend for Production

**backend/server.js**:
```javascript
// Add these production optimizations
const compression = require('compression');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

app.use(helmet());
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);
```

### 2. Add Production Dependencies

```bash
npm install compression helmet express-rate-limit
```

### 3. Update package.json

```json
{
  "engines": {
    "node": "18.x",
    "npm": "8.x"
  }
}
```

---

## 📱 Testing Your Deployment

### 1. Basic Functionality Test

```bash
# Test API endpoints
curl https://yourdomain.com/api/health

# Test website creation
curl -X POST https://yourdomain.com/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### 2. Frontend Test

- Visit `https://yourdomain.com`
- Test user registration and login
- Create a test website
- Verify all features work

### 3. Subdomain Test

- Create a website with a subdomain
- Visit `https://test-subdomain.yourdomain.com`
- Verify the website loads correctly

---

## 🚨 Common Issues & Solutions

### Issue 1: Database Connection Failed

**Solution**: Check MongoDB URI and IP whitelist
```bash
# Test connection locally
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/db"
```

### Issue 2: CORS Errors

**Solution**: Update CORS origin in backend/server.js
```javascript
app.use(cors({
  origin: ['https://yourdomain.com', 'https://www.yourdomain.com'],
  credentials: true
}));
```

### Issue 3: File Upload Issues

**Solution**: Configure static file serving
```javascript
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
```

### Issue 4: Subdomain Not Working

**Solution**: Configure DNS wildcard record
```
*.yourdomain.com -> A -> your-server-ip
```

---

## 📊 Platform Comparison

| Feature | Vercel | Render | DigitalOcean |
|---------|--------|--------|---------------|
| **Ease of Use** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Free Tier** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ |
| **Custom Domain** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Database** | External | Built-in | Built-in |
| **File Storage** | External | External | Built-in |
| **Control** | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🎯 Recommendation

**For Beginners**: Use **Vercel** - Easiest setup with great free tier
**For Developers**: Use **Render** - Good balance of control and ease
**For Production**: Use **DigitalOcean** - Full control and scalability

---

## 🔄 Post-Deployment Checklist

- [ ] Database is connected and working
- [ ] All API endpoints are responding
- [ ] User registration and login works
- [ ] Website creation works
- [ ] AI content generation works
- [ ] Subdomain routing works
- [ ] File uploads work
- [ ] SSL certificate is active
- [ ] Custom domain is configured
- [ ] Monitoring is set up

---

## 📞 Support

If you encounter issues:

1. **Check logs** in your deployment platform
2. **Verify environment variables** are set correctly
3. **Test locally** with production environment variables
4. **Check MongoDB Atlas** connection status
5. **Review deployment logs** for specific error messages

Happy deploying! 🚀
