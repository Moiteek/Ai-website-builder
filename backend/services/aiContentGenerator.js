class AIContentGenerator {
    constructor() {
        this.apiKey = process.env.OPENAI_API_KEY;
        this.baseURL = 'https://api.openai.com/v1';
    }

    // Generate homepage content
    async generateHomepageContent(businessData) {
        const { businessName, businessType, location, services } = businessData;
        
        const prompt = `Generate professional homepage content for a business website with the following details:
        
Business Name: ${businessName}
Business Type: ${businessType}
Location: ${location}
Services: ${services.join(', ')}

Please generate:
1. A compelling hero headline (max 10 words)
2. A hero subtitle (max 15 words)
3. A brief hero description (50-80 words)
4. A tagline for the business

Format the response as JSON:
{
  "heroHeadline": "...",
  "heroSubtitle": "...",
  "heroDescription": "...",
  "tagline": "..."
}

Make it professional, engaging, and specific to the business type and location.`;

        try {
            const response = await this.callOpenAI(prompt);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating homepage content:', error);
            return this.getFallbackHomepageContent(businessData);
        }
    }

    // Generate about section content
    async generateAboutContent(businessData) {
        const { businessName, businessType, location, services } = businessData;
        
        const prompt = `Generate professional about section content for a business website with the following details:
        
Business Name: ${businessName}
Business Type: ${businessType}
Location: ${location}
Services: ${services.join(', ')}

Please generate:
1. An about section heading (max 8 words)
2. Main about paragraph (100-150 words) - should tell the business story, highlight expertise, and build trust
3. Mission statement (20-30 words)
4. Vision statement (20-30 words)
5. 3 key features/benefits (each 10-15 words)

Format the response as JSON:
{
  "heading": "...",
  "mainParagraph": "...",
  "mission": "...",
  "vision": "...",
  "keyFeatures": ["...", "...", "..."]
}

Make it professional, trustworthy, and specific to the business type and location.`;

        try {
            const response = await this.callOpenAI(prompt);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating about content:', error);
            return this.getFallbackAboutContent(businessData);
        }
    }

    // Generate service descriptions
    async generateServiceDescriptions(businessData) {
        const { businessName, businessType, services } = businessData;
        
        const prompt = `Generate professional service descriptions for a business website with the following details:
        
Business Name: ${businessName}
Business Type: ${businessType}
Services: ${services.join(', ')}

For each service, please generate:
1. Service name (as provided)
2. Service description (50-80 words)
3. 3 key benefits (each 5-10 words)

Format the response as JSON:
{
  "services": [
    {
      "name": "Service Name 1",
      "description": "Professional description...",
      "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"]
    }
  ]
}

Make it professional, benefit-focused, and specific to the business type.`;

        try {
            const response = await this.callOpenAI(prompt);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating service descriptions:', error);
            return this.getFallbackServiceDescriptions(businessData);
        }
    }

    // Generate contact section content
    async generateContactContent(businessData) {
        const { businessName, businessType } = businessData;
        
        const prompt = `Generate professional contact section content for a business website with the following details:
        
Business Name: ${businessName}
Business Type: ${businessType}

Please generate:
1. Contact section heading (max 8 words)
2. Contact description (30-50 words)
3. Call to action text (15-25 words)

Format the response as JSON:
{
  "heading": "...",
  "description": "...",
  "callToAction": "..."
}

Make it professional and inviting.`;

        try {
            const response = await this.callOpenAI(prompt);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating contact content:', error);
            return this.getFallbackContactContent(businessData);
        }
    }

    // Generate complete website content
    async generateCompleteContent(businessData) {
        try {
            const [homepage, about, services, contact] = await Promise.all([
                this.generateHomepageContent(businessData),
                this.generateAboutContent(businessData),
                this.generateServiceDescriptions(businessData),
                this.generateContactContent(businessData)
            ]);

            return {
                homepage,
                about,
                services,
                contact,
                generatedAt: new Date().toISOString()
            };
        } catch (error) {
            console.error('Error generating complete content:', error);
            return this.getFallbackCompleteContent(businessData);
        }
    }

    // Call OpenAI API
    async callOpenAI(prompt) {
        if (!this.apiKey) {
            throw new Error('OpenAI API key not configured');
        }

        const response = await fetch(`${this.baseURL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a professional content writer specializing in business website content. Always respond with valid JSON format.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 1000,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content.trim();
    }

    // Fallback content methods
    getFallbackHomepageContent(businessData) {
        const { businessName, businessType } = businessData;
        return {
            heroHeadline: `Professional ${businessType} Services`,
            heroSubtitle: `Expert Solutions for Your Business`,
            heroDescription: `${businessName} provides professional ${businessType.toLowerCase()} services with a commitment to excellence and customer satisfaction.`,
            tagline: `Your Trusted ${businessType} Partner`
        };
    }

    getFallbackAboutContent(businessData) {
        const { businessName, businessType, location } = businessData;
        return {
            heading: `About ${businessName}`,
            mainParagraph: `${businessName} is a leading ${businessType.toLowerCase()} provider in ${location}. We are committed to delivering exceptional services that meet our clients' needs and exceed their expectations. Our team of experienced professionals brings expertise and dedication to every project.`,
            mission: `To provide outstanding ${businessType.toLowerCase()} services with integrity and excellence.`,
            vision: `To be the trusted ${businessType.toLowerCase()} partner in our community.`,
            keyFeatures: [
                'Professional Service',
                'Quality Results',
                'Customer Satisfaction'
            ]
        };
    }

    getFallbackServiceDescriptions(businessData) {
        const { services } = businessData;
        return {
            services: services.map(service => ({
                name: service,
                description: `Professional ${service.toLowerCase()} services tailored to meet your specific needs and requirements.`,
                benefits: [
                    'Expert Service',
                    'Quality Results',
                    'Timely Delivery'
                ]
            }))
        };
    }

    getFallbackContactContent(businessData) {
        const { businessName, businessType } = businessData;
        return {
            heading: `Contact ${businessName}`,
            description: `Get in touch with us for professional ${businessType.toLowerCase()} services. We're here to help.`,
            callToAction: `Contact us today to discuss your ${businessType.toLowerCase()} needs.`
        };
    }

    getFallbackCompleteContent(businessData) {
        return {
            homepage: this.getFallbackHomepageContent(businessData),
            about: this.getFallbackAboutContent(businessData),
            services: this.getFallbackServiceDescriptions(businessData),
            contact: this.getFallbackContactContent(businessData),
            generatedAt: new Date().toISOString()
        };
    }

    // Generate content for specific template sections
    async generateTemplateContent(businessData, templateType) {
        switch (templateType) {
            case 'homepage':
                return await this.generateHomepageContent(businessData);
            case 'about':
                return await this.generateAboutContent(businessData);
            case 'services':
                return await this.generateServiceDescriptions(businessData);
            case 'contact':
                return await this.generateContactContent(businessData);
            case 'complete':
                return await this.generateCompleteContent(businessData);
            default:
                throw new Error(`Unknown template type: ${templateType}`);
        }
    }
}

module.exports = AIContentGenerator;
