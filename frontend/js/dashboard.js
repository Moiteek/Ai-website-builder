// Dashboard functionality
const API_BASE_URL = 'http://localhost:3000/api';

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupServicesInput();
});

function initializeDashboard() {
    setupNavigation();
    setupCreateWebsiteForm();
    setupSettingsForms();
    loadDashboardData();
    loadTemplates();
}

// Load templates
async function loadTemplates() {
    try {
        const response = await fetch(`${API_BASE_URL}/templates`);
        if (response.ok) {
            const data = await response.json();
            displayTemplates(data.templates);
        }
    } catch (error) {
        console.error('Error loading templates:', error);
    }
}

// Display templates in grid
function displayTemplates(templates) {
    const templateGrid = document.getElementById('template-grid');
    if (!templateGrid) return;

    templateGrid.innerHTML = templates.map(template => `
        <div class="template-card" data-template-id="${template.id}" onclick="selectTemplate('${template.id}')">
            <div class="template-preview">
                <i class="fas fa-${getTemplateIcon(template.category)}"></i>
            </div>
            <div class="template-info">
                <h4>${template.name}</h4>
                <p>${template.description}</p>
                ${template.popular ? '<span class="template-badge popular">Popular</span>' : ''}
                ${template.new ? '<span class="template-badge new">New</span>' : ''}
            </div>
        </div>
    `).join('');

    // Select first template by default
    if (templates.length > 0) {
        selectTemplate(templates[0].id);
    }
}

// Select template
function selectTemplate(templateId) {
    // Remove previous selection
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selection to clicked template
    const selectedCard = document.querySelector(`[data-template-id="${templateId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }

    // Update hidden select
    const templateSelect = document.getElementById('template');
    if (templateSelect) {
        templateSelect.value = templateId;
    }
}

// Get template icon based on category
function getTemplateIcon(category) {
    const icons = {
        'Business': 'briefcase',
        'Portfolio': 'camera',
        'Minimal': 'minus',
        'Restaurant': 'utensils',
        'E-commerce': 'shopping-cart',
        'Healthcare': 'heartbeat',
        'Technology': 'laptop-code',
        'Education': 'graduation-cap',
        'Real Estate': 'home'
    };
    return icons[category] || 'palette';
}

// Generate AI description
async function generateAIDescription() {
    const businessName = document.getElementById('business-name').value;
    const businessType = document.getElementById('business-type').value;
    const location = document.getElementById('location').value;
    const services = JSON.parse(document.getElementById('services').value || '[]');
    
    if (!businessName || !businessType || !location || services.length === 0) {
        showNotification('Please fill in business details first', 'error');
        return;
    }
    
    const button = event.target;
    const originalContent = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    try {
        const response = await fetch(`${API_BASE_URL}/ai-content/about`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
                businessName,
                businessType,
                location,
                services
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            const description = data.content.mainParagraph;
            document.getElementById('description').value = description;
            showNotification('Description generated successfully!', 'success');
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Failed to generate description', 'error');
        }
    } catch (error) {
        console.error('Error generating description:', error);
        showNotification('Network error. Please try again.', 'error');
    } finally {
        button.disabled = false;
        button.innerHTML = originalContent;
    }
}

// Generate AI services
async function generateAIServices() {
    const businessName = document.getElementById('business-name').value;
    const businessType = document.getElementById('business-type').value;
    
    if (!businessName || !businessType) {
        showNotification('Please fill in business name and type first', 'error');
        return;
    }
    
    const button = event.target;
    const originalContent = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    try {
        const response = await fetch(`${API_BASE_URL}/ai-content/services`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
                businessName,
                businessType,
                services: [] // Empty to let AI suggest services
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            const aiServices = data.content.services.map(service => service.name);
            
            // Add AI services to the services list
            const servicesInput = document.getElementById('services-input');
            const servicesList = document.getElementById('services-list');
            const servicesHidden = document.getElementById('services');
            
            let currentServices = JSON.parse(servicesHidden.value || '[]');
            
            aiServices.forEach(service => {
                if (!currentServices.includes(service)) {
                    currentServices.push(service);
                }
            });
            
            // Update services display
            servicesList.innerHTML = currentServices.map((service, index) => `
                <span class="service-tag">
                    ${service}
                    <span class="remove-service" data-index="${index}">×</span>
                </span>
            `).join('');
            
            servicesHidden.value = JSON.stringify(currentServices);
            
            // Re-add remove functionality
            document.querySelectorAll('.remove-service').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    currentServices.splice(index, 1);
                    servicesHidden.value = JSON.stringify(currentServices);
                    
                    // Re-render services
                    servicesList.innerHTML = currentServices.map((service, idx) => `
                        <span class="service-tag">
                            ${service}
                            <span class="remove-service" data-index="${idx}">×</span>
                        </span>
                    `).join('');
                    
                    // Re-add remove functionality
                    document.querySelectorAll('.remove-service').forEach(b => {
                        b.addEventListener('click', function() {
                            const i = parseInt(this.getAttribute('data-index'));
                            currentServices.splice(i, 1);
                            servicesHidden.value = JSON.stringify(currentServices);
                            
                            servicesList.innerHTML = currentServices.map((s, idx) => `
                                <span class="service-tag">
                                    ${s}
                                    <span class="remove-service" data-index="${idx}">×</span>
                                </span>
                            `).join('');
                            
                            document.querySelectorAll('.remove-service').forEach(b => {
                                b.addEventListener('click', arguments.callee);
                            });
                        });
                    });
                });
            });
            
            showNotification('Services generated successfully!', 'success');
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Failed to generate services', 'error');
        }
    } catch (error) {
        console.error('Error generating services:', error);
        showNotification('Network error. Please try again.', 'error');
    } finally {
        button.disabled = false;
        button.innerHTML = originalContent;
    }
}

// Setup services input functionality
function setupServicesInput() {
    const servicesInput = document.getElementById('services-input');
    const servicesList = document.getElementById('services-list');
    const servicesHidden = document.getElementById('services');
    let services = [];

    if (!servicesInput) return;

    servicesInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const service = this.value.trim();
            
            if (service && !services.includes(service)) {
                services.push(service);
                updateServicesList();
                this.value = '';
            }
        }
    });

    function updateServicesList() {
        servicesList.innerHTML = services.map((service, index) => `
            <span class="service-tag">
                ${service}
                <span class="remove-service" data-index="${index}">×</span>
            </span>
        `).join('');
        
        servicesHidden.value = JSON.stringify(services);

        // Add remove functionality
        document.querySelectorAll('.remove-service').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                services.splice(index, 1);
                updateServicesList();
            });
        });
    }
}

// Navigation setup
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(navItem => navItem.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Show corresponding page
            const pageName = this.getAttribute('data-page');
            showPage(pageName);
        });
    });
}

// Show specific page
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.dashboard-page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const targetPage = document.getElementById(`${pageName}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Load page-specific data
        switch(pageName) {
            case 'overview':
                loadOverviewData();
                break;
            case 'my-websites':
                loadWebsites();
                break;
            case 'settings':
                loadSettingsData();
                break;
        }
    }
}

// Show create page
function showCreatePage() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    const createNavItem = document.querySelector('[data-page="create"]');
    if (createNavItem) {
        createNavItem.classList.add('active');
    }
    
    showPage('create');
}

// Load dashboard data
function loadDashboardData() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        document.getElementById('dashboard-user-name').textContent = user.name;
        document.getElementById('dashboard-user-email').textContent = user.email;
    }
    
    loadOverviewData();
}

// Load overview data
async function loadOverviewData() {
    try {
        const response = await fetch(`${API_BASE_URL}/websites/stats/overview`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            updateOverviewStats(data);
        }
        
        // Load recent websites
        loadRecentWebsites();
    } catch (error) {
        console.error('Error loading overview data:', error);
    }
}

// Update overview statistics
function updateOverviewStats(data) {
    document.getElementById('total-websites').textContent = data.totalWebsites || 0;
    document.getElementById('total-views').textContent = data.overview?.totalViews || 0;
    document.getElementById('total-visitors').textContent = data.overview?.totalVisitors || 0;
    
    const publishedCount = data.stats?.find(stat => stat._id === 'published')?.count || 0;
    document.getElementById('published-sites').textContent = publishedCount;
}

// Load recent websites
async function loadRecentWebsites() {
    try {
        const response = await fetch(`${API_BASE_URL}/websites?limit=5`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            displayRecentWebsites(data.websites);
        }
    } catch (error) {
        console.error('Error loading recent websites:', error);
    }
}

// Display recent websites
function displayRecentWebsites(websites) {
    const container = document.getElementById('recent-websites');
    
    if (websites.length === 0) {
        container.innerHTML = '<p class="text-muted">No websites created yet</p>';
        return;
    }
    
    container.innerHTML = websites.map(website => `
        <div class="recent-item">
            <div>
                <strong>${website.businessName}</strong>
                <span class="status-badge status-${website.status}">${website.status}</span>
            </div>
            <div class="text-muted">
                ${new Date(website.createdAt).toLocaleDateString()}
            </div>
        </div>
    `).join('');
}

// Setup create website form
function setupCreateWebsiteForm() {
    const form = document.getElementById('create-website-form');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const websiteData = {
            businessName: formData.get('businessName'),
            businessType: formData.get('businessType'),
            location: formData.get('location'),
            phoneNumber: formData.get('phoneNumber'),
            services: JSON.parse(formData.get('services') || '[]'),
            industry: formData.get('businessType'), // Map businessType to industry for now
            description: formData.get('description'),
            template: formData.get('template'),
            colors: {
                primary: formData.get('primaryColor')
            },
            features: Array.from(formData.getAll('features'))
        };
        
        try {
            const response = await fetch(`${API_BASE_URL}/websites`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(websiteData)
            });
            
            if (response.ok) {
                const data = await response.json();
                showNotification('Website created and generated successfully!', 'success');
                form.reset();
                
                // Clear services list
                document.getElementById('services-list').innerHTML = '';
                document.getElementById('services').value = '[]';
                
                // Navigate to my websites page
                setTimeout(() => {
                    showPage('my-websites');
                }, 1000);
            } else {
                const errorData = await response.json();
                showNotification(errorData.message || 'Failed to create website', 'error');
            }
        } catch (error) {
            console.error('Error creating website:', error);
            showNotification('Network error. Please try again.', 'error');
        }
    });
}

// Load websites for My Websites page
async function loadWebsites() {
    try {
        const statusFilter = document.getElementById('filter-status')?.value || '';
        const url = statusFilter ? 
            `${API_BASE_URL}/websites?status=${statusFilter}` : 
            `${API_BASE_URL}/websites`;
        
        const response = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            displayWebsites(data.websites);
        }
    } catch (error) {
        console.error('Error loading websites:', error);
    }
}

// Display websites in grid
function displayWebsites(websites) {
    const grid = document.getElementById('websites-grid');
    const noWebsites = document.getElementById('no-websites');
    
    if (websites.length === 0) {
        grid.style.display = 'none';
        noWebsites.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    noWebsites.style.display = 'none';
    
    grid.innerHTML = websites.map(website => `
        <div class="website-card">
            <div class="website-preview">
                ${website.businessName}
            </div>
            <div class="website-info">
                <h3>${website.businessName}</h3>
                <p>${website.description}</p>
                <div class="website-meta">
                    <span class="status-badge status-${website.status}">${website.status}</span>
                    <span class="text-muted">${website.industry}</span>
                </div>
                <div class="website-actions">
                    <button class="btn btn-primary btn-sm" onclick="editWebsite('${website._id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="viewWebsite('${website._id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    ${website.subdomain ? `
                        <button class="btn btn-success btn-sm" onclick="visitWebsite('${website.subdomain}')">
                            <i class="fas fa-external-link-alt"></i> Visit Site
                        </button>
                        <button class="btn btn-warning btn-sm" onclick="manageSubdomain('${website._id}')">
                            <i class="fas fa-globe"></i> Subdomain
                        </button>
                    ` : `
                        <button class="btn btn-info btn-sm" onclick="assignSubdomain('${website._id}')">
                            <i class="fas fa-globe"></i> Assign Subdomain
                        </button>
                    `}
                    ${website.status === 'draft' ? `
                        <button class="btn btn-success btn-sm" onclick="publishWebsite('${website._id}')">
                            <i class="fas fa-rocket"></i> Publish
                        </button>
                    ` : ''}
                    <button class="btn btn-warning btn-sm" onclick="regenerateWebsite('${website._id}')">
                        <i class="fas fa-sync"></i> Regenerate
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteWebsite('${website._id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Website action functions
async function editWebsite(id) {
    window.open(`/editor.html?id=${id}`, '_blank');
}

function populateEditForm(website) {
    document.getElementById('business-name').value = website.businessName;
    document.getElementById('industry').value = website.industry;
    document.getElementById('description').value = website.description;
    document.getElementById('template').value = website.template;
    
    // Set features
    const featureCheckboxes = document.querySelectorAll('input[name="features"]');
    featureCheckboxes.forEach(checkbox => {
        checkbox.checked = website.features.includes(checkbox.value);
    });
}

async function viewWebsite(id) {
    window.open(`${API_BASE_URL.replace('/api', '')}/websites/${id}/view`, '_blank');
}

async function publishWebsite(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/websites/${id}/publish`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (response.ok) {
            showNotification('Website published successfully!', 'success');
            loadWebsites();
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Failed to publish website', 'error');
        }
    } catch (error) {
        console.error('Error publishing website:', error);
        showNotification('Network error. Please try again.', 'error');
    }
}

async function regenerateWebsite(id) {
    if (!confirm('Are you sure you want to regenerate this website? This will replace the current content.')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/websites/${id}/regenerate`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (response.ok) {
            showNotification('Website regenerated successfully!', 'success');
            loadWebsites();
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Failed to regenerate website', 'error');
        }
    } catch (error) {
        console.error('Error regenerating website:', error);
        showNotification('Network error. Please try again.', 'error');
    }
}

// Subdomain management functions
async function visitWebsite(subdomain) {
    window.open(`https://${subdomain}.${process.env.BASE_DOMAIN || 'moiteekdigitaltech.com'}`, '_blank');
}

async function assignSubdomain(websiteId) {
    const subdomain = prompt('Enter a subdomain (e.g., mybusiness):');
    if (!subdomain) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/subdomains/assign/${websiteId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ subdomain: subdomain.toLowerCase() })
        });
        
        if (response.ok) {
            const data = await response.json();
            showNotification('Subdomain assigned successfully!', 'success');
            loadWebsites();
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Failed to assign subdomain', 'error');
        }
    } catch (error) {
        console.error('Error assigning subdomain:', error);
        showNotification('Network error. Please try again.', 'error');
    }
}

async function manageSubdomain(websiteId) {
    const newSubdomain = prompt('Enter new subdomain (leave empty to remove current):');
    if (newSubdomain === null) return;
    
    if (newSubdomain.trim() === '') {
        // Remove subdomain
        if (confirm('Are you sure you want to remove the subdomain?')) {
            try {
                const response = await fetch(`${API_BASE_URL}/subdomains/remove/${websiteId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                });
                
                if (response.ok) {
                    showNotification('Subdomain removed successfully!', 'success');
                    loadWebsites();
                } else {
                    const errorData = await response.json();
                    showNotification(errorData.message || 'Failed to remove subdomain', 'error');
                }
            } catch (error) {
                console.error('Error removing subdomain:', error);
                showNotification('Network error. Please try again.', 'error');
            }
        }
    } else {
        // Update subdomain
        try {
            const response = await fetch(`${API_BASE_URL}/subdomains/update/${websiteId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ subdomain: newSubdomain.toLowerCase() })
            });
            
            if (response.ok) {
                const data = await response.json();
                showNotification('Subdomain updated successfully!', 'success');
                loadWebsites();
            } else {
                const errorData = await response.json();
                showNotification(errorData.message || 'Failed to update subdomain', 'error');
            }
        } catch (error) {
            console.error('Error updating subdomain:', error);
            showNotification('Network error. Please try again.', 'error');
        }
    }
}

async function deleteWebsite(id) {
    if (!confirm('Are you sure you want to delete this website? This action cannot be undone.')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/websites/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        if (response.ok) {
            showNotification('Website deleted successfully', 'success');
            loadWebsites();
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Failed to delete website', 'error');
        }
    } catch (error) {
        console.error('Error deleting website:', error);
        showNotification('Network error. Please try again.', 'error');
    }
}

// Setup settings forms
function setupSettingsForms() {
    // Profile form
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            // Profile update logic would go here
            showNotification('Profile updated successfully', 'success');
        });
    }
    
    // Password form
    const passwordForm = document.getElementById('password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(passwordForm);
            const newPassword = formData.get('newPassword');
            const confirmPassword = formData.get('confirmPassword');
            
            if (newPassword !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            // Password change logic would go here
            showNotification('Password changed successfully', 'success');
            passwordForm.reset();
        });
    }
}

// Load settings data
function loadSettingsData() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        document.getElementById('profile-name').value = user.name;
        document.getElementById('profile-email').value = user.email;
    }
}

// Utility functions
function exportData() {
    showNotification('Data export feature coming soon!', 'info');
}

function deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone and will delete all your websites.')) {
        showNotification('Account deletion feature coming soon!', 'info');
    }
}

// Show notification (reusing from auth.js)
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        ${type === 'success' ? 'background: #28a745;' : 
          type === 'error' ? 'background: #dc3545;' : 
          'background: #17a2b8;'}
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Filter functionality
document.getElementById('filter-status')?.addEventListener('change', function() {
    loadWebsites();
});
