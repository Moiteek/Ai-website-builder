class TemplateEngine {
    constructor() {
        this.templates = {
            // 1. Modern Business Template
            modern: {
                id: 'modern',
                name: 'Modern Business',
                category: 'Business',
                description: 'Clean and professional design for modern businesses',
                preview: '/templates/previews/modern.jpg',
                colors: {
                    primary: '#2563eb',
                    secondary: '#f8fafc',
                    accent: '#10b981',
                    text: '#1e293b'
                },
                fonts: {
                    heading: 'Inter, sans-serif',
                    body: 'Inter, sans-serif'
                },
                features: ['responsive', 'animations', 'modern-layout'],
                popular: true,
                new: false
            },

            // 2. Creative Portfolio Template
            creative: {
                id: 'creative',
                name: 'Creative Portfolio',
                category: 'Portfolio',
                description: 'Bold and artistic design for creative professionals',
                preview: '/templates/previews/creative.jpg',
                colors: {
                    primary: '#ec4899',
                    secondary: '#fdf2f8',
                    accent: '#8b5cf6',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Montserrat, sans-serif',
                    body: 'Poppins, sans-serif'
                },
                features: ['creative-layout', 'animations', 'gallery'],
                popular: true,
                new: false
            },

            // 3. Minimal Template
            minimal: {
                id: 'minimal',
                name: 'Minimal Clean',
                category: 'Minimal',
                description: 'Simple and elegant design with focus on content',
                preview: '/templates/previews/minimal.jpg',
                colors: {
                    primary: '#000000',
                    secondary: '#ffffff',
                    accent: '#6b7280',
                    text: '#111827'
                },
                fonts: {
                    heading: 'Helvetica, Arial, sans-serif',
                    body: 'Helvetica, Arial, sans-serif'
                },
                features: ['minimal-design', 'typography', 'clean-layout'],
                popular: false,
                new: false
            },

            // 4. Corporate Template
            corporate: {
                id: 'corporate',
                name: 'Corporate Professional',
                category: 'Business',
                description: 'Formal and trustworthy design for corporations',
                preview: '/templates/previews/corporate.jpg',
                colors: {
                    primary: '#1e40af',
                    secondary: '#f0f9ff',
                    accent: '#3b82f6',
                    text: '#1e293b'
                },
                fonts: {
                    heading: 'Roboto, sans-serif',
                    body: 'Roboto, sans-serif'
                },
                features: ['professional', 'formal', 'trustworthy'],
                popular: true,
                new: false
            },

            // 5. Restaurant Template
            restaurant: {
                id: 'restaurant',
                name: 'Restaurant & Food',
                category: 'Restaurant',
                description: 'Appetizing design for restaurants and food businesses',
                preview: '/templates/previews/restaurant.jpg',
                colors: {
                    primary: '#dc2626',
                    secondary: '#fef2f2',
                    accent: '#f59e0b',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Playfair Display, serif',
                    body: 'Lato, sans-serif'
                },
                features: ['menu-display', 'reservations', 'gallery'],
                popular: true,
                new: false
            },

            // 6. E-commerce Template
            ecommerce: {
                id: 'ecommerce',
                name: 'E-commerce Store',
                category: 'E-commerce',
                description: 'Complete online store design with product showcase',
                preview: '/templates/previews/ecommerce.jpg',
                colors: {
                    primary: '#059669',
                    secondary: '#ecfdf5',
                    accent: '#10b981',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Poppins, sans-serif',
                    body: 'Inter, sans-serif'
                },
                features: ['product-grid', 'shopping-cart', 'checkout'],
                popular: true,
                new: false
            },

            // 7. Healthcare Template
            healthcare: {
                id: 'healthcare',
                name: 'Healthcare Medical',
                category: 'Healthcare',
                description: 'Clean and caring design for medical practices',
                preview: '/templates/previews/healthcare.jpg',
                colors: {
                    primary: '#0891b2',
                    secondary: '#f0fdfa',
                    accent: '#06b6d4',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Nunito Sans, sans-serif',
                    body: 'Nunito Sans, sans-serif'
                },
                features: ['appointment-booking', 'services', 'testimonials'],
                popular: false,
                new: false
            },

            // 8. Technology Template
            technology: {
                id: 'technology',
                name: 'Tech Startup',
                category: 'Technology',
                description: 'Cutting-edge design for tech companies',
                preview: '/templates/previews/technology.jpg',
                colors: {
                    primary: '#7c3aed',
                    secondary: '#faf5ff',
                    accent: '#a855f7',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Space Grotesk, sans-serif',
                    body: 'Inter, sans-serif'
                },
                features: ['modern-tech', 'animations', 'innovative'],
                popular: true,
                new: true
            },

            // 9. Education Template
            education: {
                id: 'education',
                name: 'Education Learning',
                category: 'Education',
                description: 'Engaging design for educational institutions',
                preview: '/templates/previews/education.jpg',
                colors: {
                    primary: '#0d9488',
                    secondary: '#f0fdfa',
                    accent: '#14b8a6',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Merriweather, serif',
                    body: 'Open Sans, sans-serif'
                },
                features: ['course-display', 'learning-tools', 'engaging'],
                popular: false,
                new: false
            },

            // 10. Real Estate Template
            realestate: {
                id: 'realestate',
                name: 'Real Estate',
                category: 'Real Estate',
                description: 'Professional design for property listings',
                preview: '/templates/previews/realestate.jpg',
                colors: {
                    primary: '#1e3a8a',
                    secondary: '#eff6ff',
                    accent: '#3b82f6',
                    text: '#1f2937'
                },
                fonts: {
                    heading: 'Roboto Slab, serif',
                    body: 'Roboto, sans-serif'
                },
                features: ['property-listings', 'search', 'gallery'],
                popular: true,
                new: false
            },

            // 11. Photography Template
            photography: {
                id: 'photography',
                name: 'Photography Portfolio',
                category: 'Portfolio',
                description: 'Stunning design for photographers and visual artists',
                preview: '/templates/previews/photography.jpg',
                colors: {
                    primary: '#1f2937',
                    secondary: '#ffffff',
                    accent: '#6b7280',
                    text: '#111827'
                },
                fonts: {
                    heading: 'Playfair Display, serif',
                    body: 'Lora, serif'
                },
                features: ['image-gallery', 'portfolio', 'full-width'],
                popular: false,
                new: true
            },

            // 12. Consulting Template
            consulting: {
                id: 'consulting',
                name: 'Consulting Firm',
                category: 'Business',
                description: 'Professional design for consulting businesses',
                preview: '/templates/previews/consulting.jpg',
                colors: {
                    primary: '#475569',
                    secondary: '#f8fafc',
                    accent: '#64748b',
                    text: '#1e293b'
                },
                fonts: {
                    heading: 'Georgia, serif',
                    body: 'system-ui, sans-serif'
                },
                features: ['professional', 'trustworthy', 'formal'],
                popular: false,
                new: false
            }
        };

        this.categories = {
            'All': { icon: 'fas fa-th', count: 12 },
            'Business': { icon: 'fas fa-briefcase', count: 4 },
            'Portfolio': { icon: 'fas fa-camera', count: 2 },
            'Minimal': { icon: 'fas fa-minus', count: 1 },
            'Restaurant': { icon: 'fas fa-utensils', count: 1 },
            'E-commerce': { icon: 'fas fa-shopping-cart', count: 1 },
            'Healthcare': { icon: 'fas fa-heartbeat', count: 1 },
            'Technology': { icon: 'fas fa-laptop-code', count: 1 },
            'Education': { icon: 'fas fa-graduation-cap', count: 1 },
            'Real Estate': { icon: 'fas fa-home', count: 1 }
        };
    }

    // Get all templates
    getAllTemplates() {
        return Object.values(this.templates);
    }

    // Get template by ID
    getTemplate(templateId) {
        return this.templates[templateId];
    }

    // Get templates by category
    getTemplatesByCategory(category) {
        if (category === 'All') {
            return this.getAllTemplates();
        }
        return this.getAllTemplates().filter(template => template.category === category);
    }

    // Get popular templates
    getPopularTemplates() {
        return this.getAllTemplates().filter(template => template.popular);
    }

    // Get new templates
    getNewTemplates() {
        return this.getAllTemplates().filter(template => template.new);
    }

    // Get categories
    getCategories() {
        return this.categories;
    }

    // Generate website HTML based on template
    generateWebsite(businessData, templateId) {
        const template = this.getTemplate(templateId);
        if (!template) {
            throw new Error(`Template ${templateId} not found`);
        }

        switch (templateId) {
            case 'modern':
                return this.generateModernTemplate(businessData, template);
            case 'creative':
                return this.generateCreativeTemplate(businessData, template);
            case 'minimal':
                return this.generateMinimalTemplate(businessData, template);
            case 'corporate':
                return this.generateCorporateTemplate(businessData, template);
            case 'restaurant':
                return this.generateRestaurantTemplate(businessData, template);
            case 'ecommerce':
                return this.generateEcommerceTemplate(businessData, template);
            case 'healthcare':
                return this.generateHealthcareTemplate(businessData, template);
            case 'technology':
                return this.generateTechnologyTemplate(businessData, template);
            case 'education':
                return this.generateEducationTemplate(businessData, template);
            case 'realestate':
                return this.generateRealEstateTemplate(businessData, template);
            case 'photography':
                return this.generatePhotographyTemplate(businessData, template);
            case 'consulting':
                return this.generateConsultingTemplate(businessData, template);
            default:
                return this.generateModernTemplate(businessData, template);
        }
    }

    // Modern Template Generator
    generateModernTemplate(businessData, template) {
        const { businessName, businessType, location, phoneNumber, services, description } = businessData;
        
        return {
            html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${description}">
    <title>${businessName} - Professional ${businessType}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        ${this.generateModernCSS(template)}
    </style>
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <h2>${businessName}</h2>
            </div>
            <ul class="nav-menu">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <div class="mobile-menu-toggle">
                <i class="fas fa-bars"></i>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1 class="hero-title">${businessName}</h1>
                <p class="hero-subtitle">Professional ${businessType} Services</p>
                <p class="hero-description">${description}</p>
                <div class="hero-buttons">
                    <a href="#contact" class="btn btn-primary">Get Started</a>
                    <a href="#services" class="btn btn-outline">Our Services</a>
                </div>
            </div>
            <div class="hero-visual">
                <div class="hero-graphic"></div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
        <div class="container">
            <div class="section-header">
                <h2>About ${businessName}</h2>
                <p>Your trusted ${businessType} partner</p>
            </div>
            <div class="about-grid">
                <div class="about-content">
                    <h3>Excellence in ${businessType}</h3>
                    <p>${description}</p>
                    <p>We are committed to delivering exceptional ${businessType.toLowerCase()} services with professionalism and attention to detail.</p>
                    <div class="about-stats">
                        <div class="stat">
                            <h4>5+</h4>
                            <p>Years Experience</p>
                        </div>
                        <div class="stat">
                            <h4>100+</h4>
                            <p>Happy Clients</p>
                        </div>
                        <div class="stat">
                            <h4>24/7</h4>
                            <p>Support</p>
                        </div>
                    </div>
                </div>
                <div class="about-image">
                    <div class="image-placeholder">
                        <i class="fas fa-${this.getBusinessIcon(businessType)}"></i>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="services">
        <div class="container">
            <div class="section-header">
                <h2>Our Services</h2>
                <p>Comprehensive solutions for your needs</p>
            </div>
            <div class="services-grid">
                ${this.generateServicesHTML(services, template)}
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
        <div class="container">
            <div class="section-header">
                <h2>Get In Touch</h2>
                <p>Ready to start your project? Contact us today.</p>
            </div>
            <div class="contact-grid">
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <h4>Location</h4>
                            <p>${location}</p>
                        </div>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <h4>Phone</h4>
                            <p>${phoneNumber}</p>
                        </div>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <div>
                            <h4>Email</h4>
                            <p>info@${this.generateEmailDomain(businessName)}</p>
                        </div>
                    </div>
                </div>
                <div class="contact-form">
                    <form id="contactForm">
                        <div class="form-row">
                            <div class="form-group">
                                <input type="text" name="name" placeholder="Your Name" required>
                            </div>
                            <div class="form-group">
                                <input type="email" name="email" placeholder="Your Email" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <input type="tel" name="phone" placeholder="Your Phone">
                        </div>
                        <div class="form-group">
                            <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>${businessName}</h3>
                    <p>Professional ${businessType} services in ${location}</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div class="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Services</h4>
                    <ul>
                        ${services.map(service => `<li><a href="#services">${service}</a></li>`).join('')}
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Contact Info</h4>
                    <p><i class="fas fa-phone"></i> ${phoneNumber}</p>
                    <p><i class="fas fa-envelope"></i> info@${this.generateEmailDomain(businessName)}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${location}</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 ${businessName}. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script>
        ${this.generateModernJS(businessData)}
    </script>
</body>
</html>`,
            css: this.generateModernCSS(template),
            js: this.generateModernJS(businessData)
        };
    }

    // Generate Modern CSS
    generateModernCSS(template) {
        return `
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: ${template.fonts.body};
    line-height: 1.6;
    color: ${template.colors.text};
    background: #ffffff;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Navigation */
.navbar {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 1000;
    transition: all 0.3s ease;
}

.nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

.nav-logo h2 {
    color: ${template.colors.primary};
    font-size: 1.8rem;
    font-weight: 700;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    text-decoration: none;
    color: ${template.colors.text};
    font-weight: 500;
    transition: color 0.3s ease;
    position: relative;
}

.nav-menu a::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${template.colors.primary};
    transition: width 0.3s ease;
}

.nav-menu a:hover::after {
    width: 100%;
}

.nav-menu a:hover {
    color: ${template.colors.primary};
}

/* Hero Section */
.hero {
    background: linear-gradient(135deg, ${template.colors.primary} 0%, ${template.colors.accent} 100%);
    color: white;
    padding: 140px 0 100px;
    position: relative;
    overflow: hidden;
}

.hero-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

.hero-title {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    animation: fadeInUp 1s ease;
}

.hero-subtitle {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    opacity: 0.9;
    animation: fadeInUp 1s ease 0.2s both;
}

.hero-description {
    font-size: 1.1rem;
    margin-bottom: 2rem;
    opacity: 0.8;
    animation: fadeInUp 1s ease 0.4s both;
}

.hero-buttons {
    display: flex;
    gap: 1rem;
    animation: fadeInUp 1s ease 0.6s both;
}

.hero-visual {
    display: flex;
    justify-content: center;
    align-items: center;
}

.hero-graphic {
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 6rem;
    animation: float 3s ease-in-out infinite;
}

/* Buttons */
.btn {
    display: inline-block;
    padding: 14px 32px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
    border: 2px solid transparent;
    cursor: pointer;
}

.btn-primary {
    background: white;
    color: ${template.colors.primary};
    border-color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-outline {
    border-color: white;
    color: white;
}

.btn-outline:hover {
    background: white;
    color: ${template.colors.primary};
}

/* Section Styles */
section {
    padding: 100px 0;
}

.section-header {
    text-align: center;
    margin-bottom: 4rem;
}

.section-header h2 {
    font-size: 2.5rem;
    color: ${template.colors.primary};
    margin-bottom: 1rem;
    font-weight: 700;
}

.section-header p {
    font-size: 1.2rem;
    color: ${template.colors.text};
    opacity: 0.8;
}

/* About Section */
.about {
    background: ${template.colors.secondary};
}

.about-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 4rem;
    align-items: center;
}

.about-content h3 {
    color: ${template.colors.primary};
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
}

.about-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    margin-top: 3rem;
}

.stat {
    text-align: center;
    padding: 2rem;
    background: white;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.stat h4 {
    font-size: 2.5rem;
    color: ${template.colors.primary};
    margin-bottom: 0.5rem;
}

.about-image {
    display: flex;
    justify-content: center;
}

.image-placeholder {
    width: 100%;
    height: 400px;
    background: linear-gradient(135deg, ${template.colors.primary} 0%, ${template.colors.accent} 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 4rem;
}

/* Services Section */
.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.service-card {
    background: white;
    padding: 3rem 2rem;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    text-align: center;
    transition: all 0.3s ease;
    border: 1px solid rgba(0, 0, 0, 0.05);
}

.service-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.service-icon {
    width: 80px;
    height: 80px;
    background: ${template.colors.primary};
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    font-size: 2rem;
}

.service-card h3 {
    color: ${template.colors.text};
    margin-bottom: 1rem;
    font-size: 1.3rem;
}

/* Contact Section */
.contact {
    background: ${template.colors.secondary};
}

.contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
}

.contact-info {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 2rem;
    background: white;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.contact-item i {
    color: ${template.colors.primary};
    font-size: 1.5rem;
    width: 30px;
}

.contact-form {
    background: white;
    padding: 3rem;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 1rem;
}

.form-group {
    margin-bottom: 1rem;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 14px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-family: inherit;
    font-size: 1rem;
    transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: ${template.colors.primary};
}

/* Footer */
.footer {
    background: ${template.colors.text};
    color: white;
    padding: 4rem 0 2rem;
}

.footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.footer-section h3,
.footer-section h4 {
    color: ${template.colors.primary};
    margin-bottom: 1rem;
}

.footer-section ul {
    list-style: none;
}

.footer-section ul li {
    margin-bottom: 0.5rem;
}

.footer-section a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: color 0.3s ease;
}

.footer-section a:hover {
    color: ${template.colors.primary};
}

.social-links {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
}

.social-links a {
    width: 40px;
    height: 40px;
    background: ${template.colors.primary};
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
}

.social-links a:hover {
    transform: translateY(-3px);
    background: ${template.colors.accent};
}

.footer-bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.6);
}

/* Animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes float {
    0%, 100% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-20px);
    }
}

/* Responsive Design */
@media (max-width: 768px) {
    .nav-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: white;
        flex-direction: column;
        padding: 2rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .nav-menu.active {
        display: flex;
    }
    
    .mobile-menu-toggle {
        display: block;
        font-size: 1.5rem;
        color: ${template.colors.primary};
        cursor: pointer;
    }
    
    .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 2rem;
    }
    
    .hero-title {
        font-size: 2.5rem;
    }
    
    .about-grid,
    .contact-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .about-stats {
        grid-template-columns: 1fr;
    }
    
    .form-row {
        grid-template-columns: 1fr;
    }
}`;
    }

    // Generate Modern JavaScript
    generateModernJS(businessData) {
        return `
// Modern Template JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Show success message
            showNotification('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
    
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .stat, .contact-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
});

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = \`
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${this.templates?.modern?.colors?.primary || '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    \`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}`;
    }

    // Generate services HTML
    generateServicesHTML(services, template) {
        return services.map((service, index) => `
            <div class="service-card">
                <div class="service-icon">
                    <i class="fas fa-${this.getServiceIcon(service)}"></i>
                </div>
                <h3>${service}</h3>
                <p>Professional ${service} services tailored to meet your specific needs and requirements.</p>
            </div>
        `).join('');
    }

    // Get business icon
    getBusinessIcon(businessType) {
        const icons = {
            'Restaurant': 'utensils',
            'Retail': 'shopping-bag',
            'Healthcare': 'heartbeat',
            'Technology': 'laptop-code',
            'Education': 'graduation-cap',
            'Finance': 'chart-line',
            'Real Estate': 'home',
            'Consulting': 'briefcase',
            'Manufacturing': 'industry',
            'Entertainment': 'film',
            'Travel': 'plane',
            'Fashion': 'tshirt',
            'Sports': 'football-ball',
            'Media': 'newspaper',
            'Non-Profit': 'hands-helping'
        };
        return icons[businessType] || 'building';
    }

    // Get service icon
    getServiceIcon(service) {
        const icons = {
            'Consulting': 'lightbulb',
            'Design': 'palette',
            'Development': 'code',
            'Marketing': 'bullhorn',
            'Support': 'headset',
            'Training': 'chalkboard-teacher',
            'Analysis': 'chart-bar',
            'Management': 'tasks',
            'Maintenance': 'tools',
            'Installation': 'cogs'
        };
        return icons[service] || 'check-circle';
    }

    // Generate email domain
    generateEmailDomain(businessName) {
        const domain = businessName
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')
            .replace(/\s+/g, '');
        return `${domain}.com`;
    }

    // Placeholder for other template generators
    generateCreativeTemplate(businessData, template) {
        // Similar structure but with creative styling
        return this.generateModernTemplate(businessData, template);
    }

    generateMinimalTemplate(businessData, template) {
        // Similar structure but with minimal styling
        return this.generateModernTemplate(businessData, template);
    }

    generateCorporateTemplate(businessData, template) {
        // Similar structure but with corporate styling
        return this.generateModernTemplate(businessData, template);
    }

    generateRestaurantTemplate(businessData, template) {
        // Similar structure but with restaurant-specific features
        return this.generateModernTemplate(businessData, template);
    }

    generateEcommerceTemplate(businessData, template) {
        // Similar structure but with e-commerce features
        return this.generateModernTemplate(businessData, template);
    }

    generateHealthcareTemplate(businessData, template) {
        // Similar structure but with healthcare features
        return this.generateModernTemplate(businessData, template);
    }

    generateTechnologyTemplate(businessData, template) {
        // Similar structure but with tech-focused design
        return this.generateModernTemplate(businessData, template);
    }

    generateEducationTemplate(businessData, template) {
        // Similar structure but with education features
        return this.generateModernTemplate(businessData, template);
    }

    generateRealEstateTemplate(businessData, template) {
        // Similar structure but with real estate features
        return this.generateModernTemplate(businessData, template);
    }

    generatePhotographyTemplate(businessData, template) {
        // Similar structure but with photography focus
        return this.generateModernTemplate(businessData, template);
    }

    generateConsultingTemplate(businessData, template) {
        // Similar structure but with consulting focus
        return this.generateModernTemplate(businessData, template);
    }
}

module.exports = TemplateEngine;
