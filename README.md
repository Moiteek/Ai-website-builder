# AI Website Builder

A modern, AI-powered website builder application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- **User Authentication**: Secure signup, login, and logout functionality
- **Modern UI**: Responsive design with beautiful animations and interactions
- **Dashboard**: User dashboard for managing projects
- **AI-Powered**: Foundation for AI website generation capabilities
- **RESTful API**: Well-structured backend API

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Responsive design with CSS Grid and Flexbox
- Modern animations and transitions
- Font Awesome icons

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT authentication
- bcryptjs for password hashing
- Express-validator for input validation

### Database
- MongoDB (NoSQL)
- User schema with email, password, and profile information

## Project Structure

```
ai-website-builder/
├── frontend/
│   ├── css/
│   │   └── style.css          # Main stylesheet
│   ├── js/
│   │   ├── auth.js            # Authentication logic
│   │   └── main.js            # Main application logic
│   └── index.html             # Main HTML file
├── backend/
│   ├── models/
│   │   └── User.js            # User database model
│   ├── routes/
│   │   └── auth.js            # Authentication routes
│   ├── middleware/            # Custom middleware (future)
│   ├── server.js              # Main server file
│   └── .env                   # Environment variables
├── database/
│   └── setup.js               # Database setup script
├── config/                    # Configuration files (future)
├── package.json               # Node.js dependencies
└── README.md                  # This file
```

## Installation and Setup

### Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB** (installed and running)
3. **Git** (for version control)

### Step 1: Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd ai-website-builder

# Install dependencies
npm install
```

### Step 2: Database Setup

Make sure MongoDB is running on your system, then run the database setup script:

```bash
# Run database setup
node database/setup.js
```

This will:
- Connect to MongoDB
- Create necessary indexes
- Create an admin user (email: admin@aiwebsitebuilder.com, password: admin123456)

### Step 3: Environment Configuration

Copy and configure the environment variables:

```bash
# The .env file is already created, but you can modify it:
# backend/.env
```

Key environment variables:
- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `NODE_ENV`: Environment (development/production)

### Step 4: Start the Application

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3000/api

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - Logout user

### Request/Response Examples

#### Signup
```javascript
POST /api/auth/signup
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```javascript
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Usage

1. **Sign Up**: Create a new account using the signup form
2. **Login**: Access your account with email and password
3. **Dashboard**: View your personalized dashboard after login
4. **Logout**: Securely logout when done

## Development

### Running in Development Mode

```bash
# Install nodemon for auto-restart
npm install -g nodemon

# Run development server
npm run dev
```

### Frontend Development

For frontend-only development (without backend):

```bash
# Serve frontend separately
npm run frontend
```

This will start a Python HTTP server on port 8080.

### Database Management

```bash
# Reset database (optional)
mongo ai-website-builder --eval "db.dropDatabase()"

# Re-run setup
node database/setup.js
```

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- CORS protection
- Environment variable configuration

## Future Enhancements

- [ ] AI-powered website generation
- [ ] Project management system
- [ ] Template library
- [ ] Real-time collaboration
- [ ] Payment integration
- [ ] Advanced user roles
- [ ] Analytics dashboard
- [ ] SEO optimization tools

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Email: support@aiwebsitebuilder.com

## Admin Access

Default admin credentials:
- Email: admin@aiwebsitebuilder.com
- Password: admin123456

**Important**: Change the default admin password in production!
