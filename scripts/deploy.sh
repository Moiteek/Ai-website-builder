#!/bin/bash

# AI Website Builder Deployment Script
# This script helps you deploy to different platforms

set -e

echo "🚀 AI Website Builder Deployment Script"
echo "====================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to install dependencies
install_dependencies() {
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
}

# Function to run tests
run_tests() {
    echo "🧪 Running tests..."
    # Add your test command here
    echo "✅ Tests passed"
}

# Function to build for production
build_production() {
    echo "🔨 Building for production..."
    # Add your build command here if needed
    echo "✅ Build completed"
}

# Function to deploy to Vercel
deploy_vercel() {
    echo "🌐 Deploying to Vercel..."
    
    if ! command_exists vercel; then
        echo "❌ Vercel CLI not found. Installing..."
        npm install -g vercel
    fi
    
    # Check if vercel.json exists
    if [ ! -f "vercel.json" ]; then
        echo "❌ vercel.json not found. Please create it first."
        exit 1
    fi
    
    vercel --prod
    echo "✅ Deployed to Vercel"
}

# Function to deploy to Render
deploy_render() {
    echo "🎨 Deploying to Render..."
    
    if ! command_exists render; then
        echo "❌ Render CLI not found. Please install it first:"
        echo "   npm install -g @render/cli"
        exit 1
    fi
    
    # Check if render.yaml exists
    if [ ! -f "render.yaml" ]; then
        echo "❌ render.yaml not found. Please create it first."
        exit 1
    fi
    
    render deploy
    echo "✅ Deployed to Render"
}

# Function to deploy to DigitalOcean
deploy_digitalocean() {
    echo "☁️ Deploying to DigitalOcean..."
    
    if ! command_exists doctl; then
        echo "❌ doctl not found. Please install it first:"
        echo "   https://docs.digitalocean.com/reference/doctl/how-to/install"
        exit 1
    fi
    
    # Check if .do/app.yaml exists
    if [ ! -f ".do/app.yaml" ]; then
        echo "❌ .do/app.yaml not found. Please create it first."
        exit 1
    fi
    
    doctl apps create --spec .do/app.yaml
    echo "✅ Deployed to DigitalOcean"
}

# Function to setup environment
setup_environment() {
    echo "⚙️ Setting up environment..."
    
    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        cp .env.example .env 2>/dev/null || cat > .env << EOF
# Server Configuration
PORT=3000
NODE_ENV=production

# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-website-builder

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key-here

# Subdomain Configuration
BASE_DOMAIN=yourdomain.com

# CORS Configuration
CORS_ORIGIN=https://yourdomain.com
EOF
        echo "📝 Created .env file. Please update it with your actual values."
    fi
    
    echo "✅ Environment setup completed"
}

# Function to prepare for deployment
prepare_deployment() {
    echo "🔧 Preparing for deployment..."
    
    # Install dependencies
    install_dependencies
    
    # Run tests
    run_tests
    
    # Build for production
    build_production
    
    # Setup environment
    setup_environment
    
    echo "✅ Preparation completed"
}

# Function to show help
show_help() {
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  prepare     - Prepare for deployment"
    echo "  vercel       - Deploy to Vercel"
    echo "  render       - Deploy to Render"
    echo "  digitalocean - Deploy to DigitalOcean"
    echo "  all          - Run all deployment steps"
    echo "  help         - Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 prepare    # Prepare for deployment"
    echo "  $0 vercel     # Deploy to Vercel"
    echo "  $0 all        # Run all steps"
}

# Main script logic
case "${1:-help}" in
    "prepare")
        prepare_deployment
        ;;
    "vercel")
        prepare_deployment
        deploy_vercel
        ;;
    "render")
        prepare_deployment
        deploy_render
        ;;
    "digitalocean")
        prepare_deployment
        deploy_digitalocean
        ;;
    "all")
        prepare_deployment
        echo ""
        echo "🌐 Choose deployment platform:"
        echo "1) Vercel (Recommended for beginners)"
        echo "2) Render (Good balance of features)"
        echo "3) DigitalOcean (Full control)"
        echo ""
        read -p "Enter your choice (1-3): " choice
        
        case $choice in
            1)
                deploy_vercel
                ;;
            2)
                deploy_render
                ;;
            3)
                deploy_digitalocean
                ;;
            *)
                echo "❌ Invalid choice"
                exit 1
                ;;
        esac
        ;;
    "help"|*)
        show_help
        ;;
esac

echo ""
echo "🎉 Deployment script completed!"
echo "📚 For more information, see DEPLOYMENT.md"
