const TemplateEngine = require('./templateEngine');

class WebsiteGenerator {
    constructor() {
        this.templateEngine = new TemplateEngine();
    }

    // Generate complete website HTML
    generateWebsite(businessData, templateName = 'modern') {
        const website = this.templateEngine.generateWebsite(businessData, templateName);
        return website;
    }
}

module.exports = WebsiteGenerator;
