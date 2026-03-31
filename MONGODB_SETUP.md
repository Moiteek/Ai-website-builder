# 🗄️ MongoDB Setup Guide

## Option 1: MongoDB Atlas (Recommended - Free & Easy)

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" → Create Account
3. Verify your email

### Step 2: Create Free Cluster
1. Click "Build a Database"
2. Choose **M0 Sandbox** (Free forever)
3. Select a cloud provider and region closest to you
4. Leave cluster name as default or change to "ai-website-builder"
5. Click "Create Cluster"

### Step 3: Create Database User
1. Go to **Database Access** → **Add New Database User**
2. Username: `aiwebsitebuilder`
3. Password: Create a strong password (save it!)
4. Click **Add User**

### Step 4: Configure Network Access
1. Go to **Network Access** → **Add IP Address**
2. Select **Allow Access from Anywhere** (0.0.0.0/0)
3. Click **Confirm**

### Step 5: Get Connection String
1. Go to **Database** → **Connect**
2. Choose **Connect your application**
3. Select **Node.js** and version **4.1 or later**
4. Copy the connection string

### Step 6: Update Your .env File
Replace the connection string in `backend/.env`:

```bash
# Replace with your actual connection string
MONGODB_URI=mongodb+srv://aiwebsitebuilder:YOUR_PASSWORD@cluster.mongodb.net/ai-website-builder?retryWrites=true&w=majority
```

## Option 2: Install MongoDB Locally

### For Windows:
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB Compass (optional GUI)
5. Add MongoDB to PATH during installation

### Start MongoDB Service:
```cmd
# Start MongoDB service
net start MongoDB

# Or run manually
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath "C:\data\db"
```

## Test Your Connection

After setting up MongoDB, test the connection:

```bash
# Navigate to project directory
cd "c:\Users\USER\Documents\P. project\Ai-website-builder"

# Start the backend server
cd backend
node server.js
```

You should see: "Connected to MongoDB database"

## Troubleshooting

### Common Issues:
1. **Connection Refused**: Check IP whitelist in Atlas
2. **Authentication Failed**: Verify username/password
3. **Network Timeout**: Check firewall settings
4. **Service Not Running**: Start MongoDB service locally

### MongoDB Atlas Tips:
- Free tier: 512MB storage
- M0 clusters are perfect for development
- Can upgrade anytime for more resources
- Automatic backups included

### Local MongoDB Tips:
- Default port: 27017
- Default data path: C:\data\db
- Create data directory if it doesn't exist
- Run as Administrator for service installation

## Next Steps

Once MongoDB is connected:
1. ✅ Start the backend server
2. ✅ Test user registration
3. ✅ Create your first website
4. ✅ Verify all features work

Choose Option 1 (MongoDB Atlas) for the easiest setup!
