// Admin-specific JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeAdminFeatures();
});

function initializeAdminFeatures() {
    // Initialize charts if Chart.js is available
    if (typeof Chart !== 'undefined') {
        initializeCharts();
    }
    
    // Initialize data tables
    initializeDataTables();
    
    // Set up form handlers
    setupFormHandlers();
    
    // Initialize real-time updates
    initializeRealTimeUpdates();
}

function initializeCharts() {
    // Dashboard charts
    if (document.getElementById('dashboardChart')) {
        createDashboardChart();
    }
    
    // Analytics charts
    if (document.getElementById('analyticsChart')) {
        createAnalyticsChart();
    }
}

function createDashboardChart() {
    const ctx = document.getElementById('dashboardChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Daily Queries',
                data: [12, 19, 15, 25, 22, 18, 20],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function createAnalyticsChart() {
    const ctx = document.getElementById('analyticsChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Flight Status', 'Baggage', 'Refunds', 'Rebooking', 'Other'],
            datasets: [{
                data: [45, 32, 28, 25, 26],
                backgroundColor: [
                    'rgb(59, 130, 246)',
                    'rgb(16, 185, 129)',
                    'rgb(245, 158, 11)',
                    'rgb(239, 68, 68)',
                    'rgb(139, 92, 246)'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function initializeDataTables() {
    // Add sorting and filtering to tables
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        addTableSorting(table);
        addTableFiltering(table);
    });
}

function addTableSorting(table) {
    const headers = table.querySelectorAll('th');
    headers.forEach((header, index) => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            sortTable(table, index);
        });
    });
}

function sortTable(table, columnIndex) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    const isAscending = !table.dataset.sortAsc || table.dataset.sortAsc === 'false';
    
    rows.sort((a, b) => {
        const aText = a.cells[columnIndex].textContent.trim();
        const bText = b.cells[columnIndex].textContent.trim();
        
        if (isAscending) {
            return aText.localeCompare(bText);
        } else {
            return bText.localeCompare(aText);
        }
    });
    
    // Clear and re-append sorted rows
    tbody.innerHTML = '';
    rows.forEach(row => tbody.appendChild(row));
    
    // Update sort indicator
    table.dataset.sortAsc = isAscending.toString();
    
    // Update header indicators
    const headers = table.querySelectorAll('th');
    headers.forEach((header, index) => {
        const icon = header.querySelector('i');
        if (icon) icon.remove();
        
        if (index === columnIndex) {
            const sortIcon = document.createElement('i');
            sortIcon.className = `fas fa-sort-${isAscending ? 'up' : 'down'} ml-2`;
            header.appendChild(sortIcon);
        }
    });
}

function addTableFiltering(table) {
    // Add search input above table if it doesn't exist
    if (!table.previousElementSibling?.classList.contains('table-search')) {
        const searchDiv = document.createElement('div');
        searchDiv.className = 'table-search mb-4';
        searchDiv.innerHTML = `
            <input type="text" placeholder="Search table..." 
                   class="form-input w-full max-w-md" 
                   onkeyup="filterTable(this, this.closest('.table-search').nextElementSibling)">
        `;
        table.parentNode.insertBefore(searchDiv, table);
    }
}

function filterTable(input, table) {
    const filter = input.value.toLowerCase();
    const tbody = table.querySelector('tbody');
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(filter) ? '' : 'none';
    });
}

function setupFormHandlers() {
    // Handle form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
    
    // Handle file uploads
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', handleFileUpload);
    });
}

function handleFormSubmit(event) {
    const form = event.target;
    
    // Validate form
    if (!validateForm(form)) {
        event.preventDefault();
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Processing...';
        submitButton.disabled = true;
        
        // Reset button after 3 seconds if form hasn't been submitted
        setTimeout(() => {
            if (submitButton.disabled) {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }
        }, 3000);
    }
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
        showNotification('File size must be less than 10MB', 'error');
        event.target.value = '';
        return;
    }
    
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Only PDF and Word documents are allowed', 'error');
        event.target.value = '';
        return;
    }
    
    // Show file info
    const fileInfo = document.createElement('div');
    fileInfo.className = 'mt-2 text-sm text-gray-600';
    fileInfo.innerHTML = `
        <i class="fas fa-file mr-2"></i>
        ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)
    `;
    
    // Remove existing file info
    const existingInfo = event.target.parentNode.querySelector('.file-info');
    if (existingInfo) existingInfo.remove();
    
    fileInfo.className += ' file-info';
    event.target.parentNode.appendChild(fileInfo);
}

function initializeRealTimeUpdates() {
    // Simulate real-time updates for demo purposes
    // In production, this would use WebSockets or Server-Sent Events
    
    setInterval(() => {
        updateDashboardStats();
        updateNotificationCount();
    }, 30000); // Update every 30 seconds
}

function updateDashboardStats() {
    // Update dashboard statistics with simulated data
    const statElements = document.querySelectorAll('[data-stat]');
    statElements.forEach(element => {
        const currentValue = parseInt(element.textContent);
        const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const newValue = Math.max(0, currentValue + change);
        
        if (newValue !== currentValue) {
            element.textContent = newValue;
            
            // Add animation
            element.classList.add('animate-pulse');
            setTimeout(() => {
                element.classList.remove('animate-pulse');
            }, 1000);
        }
    });
}

function updateNotificationCount() {
    const notificationBadge = document.querySelector('.notification-badge');
    if (notificationBadge) {
        const currentCount = parseInt(notificationBadge.textContent) || 0;
        const newCount = Math.max(0, currentCount + Math.floor(Math.random() * 2));
        
        if (newCount !== currentCount) {
            notificationBadge.textContent = newCount;
            notificationBadge.classList.add('animate-bounce');
            setTimeout(() => {
                notificationBadge.classList.remove('animate-bounce');
            }, 1000);
        }
    }
}

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        
        // Focus on first input
        const firstInput = modal.querySelector('input, select, textarea');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        
        // Reset form if present
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// Export functions
function exportData(format, data, filename) {
    if (format === 'csv') {
        exportToCSV(data, filename);
    } else if (format === 'pdf') {
        exportToPDF(data, filename);
    }
}

function exportToCSV(data, filename) {
    const csv = convertToCSV(data);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename + '.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

function convertToCSV(data) {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');
    
    return csvContent;
}

function exportToPDF(data, filename) {
    // This would require a PDF library like jsPDF
    showNotification('PDF export feature coming soon!', 'info');
}

// Global functions
window.showModal = showModal;
window.hideModal = hideModal;
window.filterTable = filterTable;
window.exportData = exportData;