// Main JavaScript file for AeroAssist

// Global variables
let chatbotOpen = false;
let currentUser = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set up event listeners
    setupEventListeners();
    
    // Initialize chatbot if present
    if (document.getElementById('chatbotModal')) {
        initializeChatbot();
    }
    
    // Check for user session
    checkUserSession();
}

function setupEventListeners() {
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(event) {
        closeDropdowns(event);
    });
    
    // Handle escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModals();
        }
    });
}

function closeDropdowns(event) {
    const dropdowns = document.querySelectorAll('.dropdown-menu');
    dropdowns.forEach(dropdown => {
        if (!event.target.closest('.dropdown')) {
            dropdown.classList.add('hidden');
        }
    });
}

function closeModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.add('hidden');
    });
    
    // Close chatbot
    const chatbotModal = document.getElementById('chatbotModal');
    if (chatbotModal) {
        chatbotModal.classList.add('hidden');
        chatbotOpen = false;
    }
}

function initializeChatbot() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
}

function checkUserSession() {
    // This would typically check with the server for session status
    // For now, we'll assume the user is logged in if we're on a protected page
    const isProtectedPage = window.location.pathname.includes('/admin/') || 
                           window.location.pathname.includes('/passenger/');
    
    if (isProtectedPage) {
        // User is logged in
        currentUser = {
            loggedIn: true,
            role: window.location.pathname.includes('/admin/') ? 'admin' : 'passenger'
        };
    }
}

// Chatbot functions
function toggleChatbot() {
    const modal = document.getElementById('chatbotModal');
    if (modal) {
        modal.classList.toggle('hidden');
        chatbotOpen = !chatbotOpen;
        
        if (chatbotOpen) {
            // Focus on input when opening
            setTimeout(() => {
                const input = document.getElementById('chatInput');
                if (input) input.focus();
            }, 100);
        }
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessageToChat(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Send message to server
    fetch('/api/chatbot', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
    })
    .then(response => response.json())
    .then(data => {
        hideTypingIndicator();
        addMessageToChat(data.response, 'bot');
    })
    .catch(error => {
        hideTypingIndicator();
        addMessageToChat('Sorry, I\'m having trouble connecting. Please try again.', 'bot', true);
    });
}

function addMessageToChat(message, sender, isError = false) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `mb-4 ${sender === 'user' ? 'flex justify-end' : ''}`;
    
    const messageClass = sender === 'user' 
        ? 'bg-blue-600 text-white' 
        : isError 
            ? 'bg-red-100 text-red-600' 
            : 'bg-blue-100 text-gray-800';
    
    messageDiv.innerHTML = `
        <div class="${messageClass} p-3 rounded-lg max-w-xs">
            <p class="text-sm">${message}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'mb-4';
    typingDiv.innerHTML = `
        <div class="bg-gray-200 p-3 rounded-lg max-w-xs">
            <p class="text-sm text-gray-600">AeroAssist is typing...</p>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function sendQuickMessage(message) {
    const input = document.getElementById('chatInput');
    if (input) {
        input.value = message;
        sendChatMessage();
    }
}

// Utility functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(time) {
    return new Date(`2000-01-01 ${time}`).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
            
            // Validate email fields
            if (input.type === 'email' && !validateEmail(input.value)) {
                input.classList.add('border-red-500');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Export functions for global use
window.toggleChatbot = toggleChatbot;
window.sendChatMessage = sendChatMessage;
window.sendQuickMessage = sendQuickMessage;
window.showNotification = showNotification;
window.validateForm = validateForm;