// Website Editor JavaScript
const API_BASE_URL = 'http://localhost:3000/api';

// Editor state
let editorState = {
    websiteId: null,
    originalContent: null,
    currentContent: null,
    changes: {},
    isDirty: false,
    editMode: false
};

// Initialize editor when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEditor();
    setupEventListeners();
    loadWebsiteData();
});

// Initialize editor
function initializeEditor() {
    // Get website ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    editorState.websiteId = urlParams.get('id');
    
    if (!editorState.websiteId) {
        showNotification('Website ID not found', 'error');
        closeEditor();
        return;
    }
    
    // Setup tool categories
    setupToolCategories();
    
    // Setup device selector
    setupDeviceSelector();
    
    // Setup upload areas
    setupUploadAreas();
    
    // Setup color inputs
    setupColorInputs();
    
    // Setup range inputs
    setupRangeInputs();
}

// Setup event listeners
function setupEventListeners() {
    // Tool category switching
    document.querySelectorAll('.tool-category').forEach(category => {
        category.addEventListener('click', function() {
            switchToolPanel(this.dataset.category);
        });
    });
    
    // Auto-save functionality
    let autoSaveTimer;
    document.querySelectorAll('input, textarea, select').forEach(element => {
        element.addEventListener('input', function() {
            clearTimeout(autoSaveTimer);
            editorState.isDirty = true;
            autoSaveTimer = setTimeout(() => {
                updatePreview();
            }, 500);
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 's':
                    e.preventDefault();
                    saveWebsite();
                    break;
                case 'z':
                    e.preventDefault();
                    revertChanges();
                    break;
                case 'p':
                    e.preventDefault();
                    previewWebsite();
                    break;
            }
        }
    });
}

// Setup tool categories
function setupToolCategories() {
    const categories = document.querySelectorAll('.tool-category');
    const panels = document.querySelectorAll('.tool-panel');
    
    categories.forEach(category => {
        category.addEventListener('click', function() {
            // Remove active class from all categories and panels
            categories.forEach(cat => cat.classList.remove('active'));
            panels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked category and corresponding panel
            this.classList.add('active');
            const panelId = this.dataset.category + '-panel';
            const panel = document.getElementById(panelId);
            if (panel) {
                panel.classList.add('active');
            }
        });
    });
}

// Setup device selector
function setupDeviceSelector() {
    const deviceSelector = document.getElementById('device-selector');
    const previewFrame = document.getElementById('preview-frame');
    
    deviceSelector.addEventListener('change', function() {
        previewFrame.className = 'preview-frame ' + this.value;
    });
}

// Setup upload areas
function setupUploadAreas() {
    // Logo upload
    const logoUploadArea = document.getElementById('logo-upload-area');
    const logoInput = document.getElementById('logo-input');
    
    logoUploadArea.addEventListener('click', () => logoInput.click());
    logoInput.addEventListener('change', handleLogoUpload);
    
    // Hero image upload
    const heroImageUploadArea = document.getElementById('hero-image-upload-area');
    const heroImageInput = document.getElementById('hero-image-input');
    
    heroImageUploadArea.addEventListener('click', () => heroImageInput.click());
    heroImageInput.addEventListener('change', handleHeroImageUpload);
    
    // Gallery upload
    const galleryUploadArea = document.getElementById('gallery-upload-area');
    const galleryInput = document.getElementById('gallery-input');
    
    galleryUploadArea.addEventListener('click', () => galleryInput.click());
    galleryInput.addEventListener('change', handleGalleryUpload);
}

// Setup color inputs
function setupColorInputs() {
    const colorInputs = [
        { color: 'primary-color', text: 'primary-color-text' },
        { color: 'secondary-color', text: 'secondary-color-text' },
        { color: 'accent-color', text: 'accent-color-text' },
        { color: 'text-color', text: 'text-color-text' }
    ];
    
    colorInputs.forEach(input => {
        const colorInput = document.getElementById(input.color);
        const textInput = document.getElementById(input.text);
        
        colorInput.addEventListener('input', function() {
            textInput.value = this.value;
            updatePreview();
        });
        
        textInput.addEventListener('input', function() {
            if (/^#[0-9A-F]{6}$/i.test(this.value)) {
                colorInput.value = this.value;
                updatePreview();
            }
        });
    });
}

// Setup range inputs
function setupRangeInputs() {
    const sectionPadding = document.getElementById('section-padding');
    const paddingValue = document.getElementById('padding-value');
    
    if (sectionPadding && paddingValue) {
        sectionPadding.addEventListener('input', function() {
            paddingValue.textContent = this.value + 'px';
            updatePreview();
        });
    }
}

// Load website data
async function loadWebsiteData() {
    try {
        const response = await fetch(`${API_BASE_URL}/websites/${editorState.websiteId}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load website data');
        }
        
        const data = await response.json();
        editorState.originalContent = data.website;
        editorState.currentContent = JSON.parse(JSON.stringify(data.website));
        
        populateEditorFields();
        loadWebsitePreview();
        
    } catch (error) {
        console.error('Error loading website data:', error);
        showNotification('Failed to load website', 'error');
    }
}

// Populate editor fields with website data
function populateEditorFields() {
    const website = editorState.currentContent;
    
    // Content fields
    if (website.aiContent) {
        const ai = website.aiContent;
        
        // Hero section
        if (ai.homepage) {
            document.getElementById('hero-headline').value = ai.homepage.heroHeadline || '';
            document.getElementById('hero-subtitle').value = ai.homepage.heroSubtitle || '';
            document.getElementById('hero-description').value = ai.homepage.heroDescription || '';
        }
        
        // About section
        if (ai.about) {
            document.getElementById('about-heading').value = ai.about.heading || '';
            document.getElementById('about-content').value = ai.about.mainParagraph || '';
            document.getElementById('about-mission').value = ai.about.mission || '';
        }
        
        // Contact section
        if (ai.contact) {
            document.getElementById('contact-heading').value = ai.contact.heading || '';
            document.getElementById('contact-description').value = ai.contact.description || '';
        }
    }
    
    // Style fields
    if (website.colors) {
        document.getElementById('primary-color').value = website.colors.primary || '#2563eb';
        document.getElementById('primary-color-text').value = website.colors.primary || '#2563eb';
        document.getElementById('secondary-color').value = website.colors.secondary || '#f8fafc';
        document.getElementById('secondary-color-text').value = website.colors.secondary || '#f8fafc';
        document.getElementById('accent-color').value = website.colors.accent || '#10b981';
        document.getElementById('accent-color-text').value = website.colors.accent || '#10b981';
        document.getElementById('text-color').value = website.colors.text || '#1e293b';
        document.getElementById('text-color-text').value = website.colors.text || '#1e293b';
    }
    
    // Business info as fallback
    document.getElementById('hero-headline').value = document.getElementById('hero-headline').value || website.businessName || '';
    document.getElementById('hero-subtitle').value = document.getElementById('hero-subtitle').value || `Professional ${website.businessType} Services` || '';
    document.getElementById('hero-description').value = document.getElementById('hero-description').value || website.description || '';
}

// Load website preview
async function loadWebsitePreview() {
    try {
        const response = await fetch(`${API_BASE_URL}/websites/${editorState.websiteId}/view`);
        
        if (!response.ok) {
            throw new Error('Failed to load website preview');
        }
        
        const html = await response.text();
        const previewFrame = document.getElementById('preview-frame');
        previewFrame.innerHTML = html;
        
        // Add editable classes to text elements
        makeContentEditable();
        
    } catch (error) {
        console.error('Error loading preview:', error);
        showNotification('Failed to load preview', 'error');
    }
}

// Make content editable
function makeContentEditable() {
    const previewFrame = document.getElementById('preview-frame');
    
    if (!editorState.editMode) return;
    
    // Add editable classes to common text elements
    const editableSelectors = [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'p', 'span', 'a', 'li', 'td', 'th'
    ];
    
    editableSelectors.forEach(selector => {
        const elements = previewFrame.contentWindow.document.querySelectorAll(selector);
        elements.forEach(element => {
            element.classList.add('editable');
            element.contentEditable = true;
            
            element.addEventListener('input', function() {
                editorState.isDirty = true;
                updateEditorField(this);
            });
            
            element.addEventListener('blur', function() {
                this.contentEditable = false;
            });
            
            element.addEventListener('focus', function() {
                this.contentEditable = true;
            });
        });
    });
}

// Update editor field from edited content
function updateEditorField(element) {
    const tagName = element.tagName.toLowerCase();
    const text = element.textContent.trim();
    
    // Map elements to editor fields
    const fieldMap = {
        'h1': 'hero-headline',
        'h2': 'hero-subtitle'
    };
    
    const fieldName = fieldMap[tagName];
    if (fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            field.value = text;
        }
    }
}

// Update preview with current editor values
function updatePreview() {
    const previewFrame = document.getElementById('preview-frame');
    const frameDoc = previewFrame.contentWindow.document;
    
    // Update text content
    updateTextContent(frameDoc);
    
    // Update styles
    updateStyles(frameDoc);
    
    // Update colors
    updateColors(frameDoc);
}

// Update text content
function updateTextContent(doc) {
    const textMappings = [
        { selector: 'h1', field: 'hero-headline' },
        { selector: 'h2', field: 'hero-subtitle' },
        { selector: '.hero-description', field: 'hero-description' },
        { selector: '.about-heading', field: 'about-heading' },
        { selector: '.about-content', field: 'about-content' },
        { selector: '.contact-heading', field: 'contact-heading' },
        { selector: '.contact-description', field: 'contact-description' }
    ];
    
    textMappings.forEach(mapping => {
        const element = doc.querySelector(mapping.selector);
        const field = document.getElementById(mapping.field);
        
        if (element && field) {
            element.textContent = field.value;
        }
    });
}

// Update styles
function updateStyles(doc) {
    const headingFont = document.getElementById('heading-font').value;
    const bodyFont = document.getElementById('body-font').value;
    const sectionPadding = document.getElementById('section-padding').value;
    
    // Update fonts
    const style = doc.createElement('style');
    style.textContent = `
        body { font-family: ${bodyFont}; }
        h1, h2, h3, h4, h5, h6 { font-family: ${headingFont}; }
        section { padding: ${sectionPadding}px 0; }
    `;
    
    // Remove old style and add new one
    const oldStyle = doc.querySelector('#editor-styles');
    if (oldStyle) {
        oldStyle.remove();
    }
    style.id = 'editor-styles';
    doc.head.appendChild(style);
}

// Update colors
function updateColors(doc) {
    const primaryColor = document.getElementById('primary-color').value;
    const secondaryColor = document.getElementById('secondary-color').value;
    const accentColor = document.getElementById('accent-color').value;
    const textColor = document.getElementById('text-color').value;
    
    // Update CSS variables
    const root = doc.documentElement;
    root.style.setProperty('--primary-color', primaryColor);
    root.style.setProperty('--secondary-color', secondaryColor);
    root.style.setProperty('--accent-color', accentColor);
    root.style.setProperty('--text-color', textColor);
    
    // Update specific elements
    const elements = doc.querySelectorAll('.btn-primary, .btn-primary:hover');
    elements.forEach(el => {
        el.style.backgroundColor = primaryColor;
    });
}

// Handle logo upload
function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
        showNotification('Logo file size must be less than 2MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const logoPreview = document.getElementById('logo-preview');
        const logoImage = document.getElementById('logo-image');
        
        logoImage.src = e.target.result;
        logoPreview.style.display = 'block';
        
        // Update preview
        updateLogoInPreview(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Handle hero image upload
function handleHeroImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Image file size must be less than 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imagePreview = document.getElementById('hero-image-preview');
        const heroImage = document.getElementById('hero-image');
        
        heroImage.src = e.target.result;
        imagePreview.style.display = 'block';
        
        // Update preview
        updateHeroImageInPreview(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Handle gallery upload
function handleGalleryUpload(event) {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
        if (file.size > 5 * 1024 * 1024) {
            showNotification(`File ${file.name} is too large`, 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            addGalleryImage(e.target.result, file.name);
        };
        reader.readAsDataURL(file);
    });
}

// Add gallery image
function addGalleryImage(src, name) {
    const galleryGrid = document.getElementById('gallery-grid');
    
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.innerHTML = `
        <img src="${src}" alt="${name}">
        <button class="btn-remove" onclick="removeGalleryImage(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    galleryGrid.appendChild(galleryItem);
    updateGalleryInPreview();
}

// Remove logo
function removeLogo() {
    const logoPreview = document.getElementById('logo-preview');
    const logoInput = document.getElementById('logo-input');
    
    logoPreview.style.display = 'none';
    logoInput.value = '';
    
    updateLogoInPreview(null);
}

// Remove hero image
function removeHeroImage() {
    const imagePreview = document.getElementById('hero-image-preview');
    const imageInput = document.getElementById('hero-image-input');
    
    imagePreview.style.display = 'none';
    imageInput.value = '';
    
    updateHeroImageInPreview(null);
}

// Remove gallery image
function removeGalleryImage(button) {
    button.parentElement.remove();
    updateGalleryInPreview();
}

// Update logo in preview
function updateLogoInPreview(src) {
    const previewFrame = document.getElementById('preview-frame');
    const frameDoc = previewFrame.contentWindow.document;
    
    const logo = frameDoc.querySelector('.nav-logo img, .logo img');
    if (logo) {
        if (src) {
            logo.src = src;
            logo.style.display = 'block';
        } else {
            logo.style.display = 'none';
        }
    }
}

// Update hero image in preview
function updateHeroImageInPreview(src) {
    const previewFrame = document.getElementById('preview-frame');
    const frameDoc = previewFrame.contentWindow.document;
    
    const heroImage = frameDoc.querySelector('.hero-image img, .hero img');
    if (heroImage) {
        if (src) {
            heroImage.src = src;
            heroImage.style.display = 'block';
        } else {
            heroImage.style.display = 'none';
        }
    }
}

// Update gallery in preview
function updateGalleryInPreview() {
    const previewFrame = document.getElementById('preview-frame');
    const frameDoc = previewFrame.contentWindow.document;
    
    const galleryGrid = document.getElementById('gallery-grid');
    const galleryImages = galleryGrid.querySelectorAll('img');
    
    const gallery = frameDoc.querySelector('.gallery, .gallery-grid');
    if (gallery) {
        gallery.innerHTML = '';
        galleryImages.forEach(img => {
            const item = frameDoc.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = `<img src="${img.src}" alt="">`;
            gallery.appendChild(item);
        });
    }
}

// Switch tool panel
function switchToolPanel(category) {
    const panels = document.querySelectorAll('.tool-panel');
    const categories = document.querySelectorAll('.tool-category');
    
    panels.forEach(panel => panel.classList.remove('active'));
    categories.forEach(cat => cat.classList.remove('active'));
    
    const activePanel = document.getElementById(category + '-panel');
    const activeCategory = document.querySelector(`[data-category="${category}"]`);
    
    if (activePanel) activePanel.classList.add('active');
    if (activeCategory) activeCategory.classList.add('active');
}

// Toggle edit mode
function toggleEditMode() {
    editorState.editMode = !editorState.editMode;
    makeContentEditable();
    
    const button = event.target;
    if (editorState.editMode) {
        button.innerHTML = '<i class="fas fa-eye"></i> Preview';
        button.classList.add('active');
    } else {
        button.innerHTML = '<i class="fas fa-edit"></i> Edit Mode';
        button.classList.remove('active');
    }
}

// Toggle preview
function togglePreview() {
    const previewFrame = document.getElementById('preview-frame');
    
    if (previewFrame.style.display === 'none') {
        previewFrame.style.display = 'block';
    } else {
        previewFrame.style.display = 'none';
    }
}

// Save website
async function saveWebsite() {
    if (!editorState.isDirty) {
        showNotification('No changes to save', 'info');
        return;
    }
    
    showLoading(true);
    
    try {
        const websiteData = collectWebsiteData();
        
        const response = await fetch(`${API_BASE_URL}/websites/${editorState.websiteId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(websiteData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to save website');
        }
        
        const data = await response.json();
        editorState.currentContent = data.website;
        editorState.isDirty = false;
        
        showNotification('Website saved successfully!', 'success');
        
    } catch (error) {
        console.error('Error saving website:', error);
        showNotification('Failed to save website', 'error');
    } finally {
        showLoading(false);
    }
}

// Collect website data from editor
function collectWebsiteData() {
    const website = editorState.currentContent;
    
    // Collect content changes
    const contentChanges = {
        homepage: {
            heroHeadline: document.getElementById('hero-headline').value,
            heroSubtitle: document.getElementById('hero-subtitle').value,
            heroDescription: document.getElementById('hero-description').value
        },
        about: {
            heading: document.getElementById('about-heading').value,
            mainParagraph: document.getElementById('about-content').value,
            mission: document.getElementById('about-mission').value
        },
        contact: {
            heading: document.getElementById('contact-heading').value,
            description: document.getElementById('contact-description').value
        }
    };
    
    // Collect style changes
    const styleChanges = {
        colors: {
            primary: document.getElementById('primary-color').value,
            secondary: document.getElementById('secondary-color').value,
            accent: document.getElementById('accent-color').value,
            text: document.getElementById('text-color').value
        },
        fonts: {
            heading: document.getElementById('heading-font').value,
            body: document.getElementById('body-font').value
        }
    };
    
    // Collect SEO changes
    const seoChanges = {
        title: document.getElementById('seo-title').value,
        description: document.getElementById('seo-description').value,
        keywords: document.getElementById('seo-keywords').value
    };
    
    return {
        ...website,
        aiContent: contentChanges,
        colors: styleChanges.colors,
        fonts: styleChanges.fonts,
        seo: seoChanges,
        lastModified: new Date()
    };
}

// Revert changes
function revertChanges() {
    if (!editorState.isDirty) {
        showNotification('No changes to revert', 'info');
        return;
    }
    
    if (confirm('Are you sure you want to revert all changes?')) {
        editorState.currentContent = JSON.parse(JSON.stringify(editorState.originalContent));
        populateEditorFields();
        loadWebsitePreview();
        editorState.isDirty = false;
        
        showNotification('Changes reverted', 'success');
    }
}

// Preview website
function previewWebsite() {
    const subdomain = editorState.currentContent.subdomain;
    if (subdomain) {
        window.open(`https://${subdomain}.${process.env.BASE_DOMAIN || 'moiteekdigitaltech.com'}`, '_blank');
    } else {
        showNotification('No subdomain assigned to website', 'error');
    }
}

// Publish website
async function publishWebsite() {
    if (editorState.isDirty) {
        if (!confirm('You have unsaved changes. Save them before publishing?')) {
            return;
        }
        await saveWebsite();
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/websites/${editorState.websiteId}/publish`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to publish website');
        }
        
        showNotification('Website published successfully!', 'success');
        
    } catch (error) {
        console.error('Error publishing website:', error);
        showNotification('Failed to publish website', 'error');
    }
}

// Close editor
function closeEditor() {
    if (editorState.isDirty) {
        if (!confirm('You have unsaved changes. Are you sure you want to close?')) {
            return;
        }
    }
    
    window.location.href = '/index.html#my-websites';
}

// Show loading overlay
function showLoading(show) {
    const overlay = document.getElementById('loading-overlay');
    overlay.style.display = show ? 'flex' : 'none';
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Handle window before unload
window.addEventListener('beforeunload', function(e) {
    if (editorState.isDirty) {
        e.preventDefault();
        e.returnValue = '';
        return '';
    }
});
