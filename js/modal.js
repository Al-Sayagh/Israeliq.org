// modal.js - Système de modals custom pour remplacer alert/confirm
// Nouveau fichier pour une meilleure UX

const Modal = {
    _activeModal: null,
    _modalQueue: [],
    _initialized: false,
    
    // Initialize modal system
    init() {
        if (this._initialized) return;
        
        // Add CSS if not already present
        if (!document.getElementById('modalStyles')) {
            this.injectStyles();
        }
        
        // Setup keyboard listeners
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this._activeModal) {
                const cancelBtn = this._activeModal.querySelector('.modal-cancel');
                if (cancelBtn) {
                    cancelBtn.click();
                }
            }
        });
        
        this._initialized = true;
    },
    
    // Inject modal styles
    injectStyles() {
        const style = document.createElement('style');
        style.id = 'modalStyles';
        style.textContent = `
            .custom-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: modalFadeIn 0.3s ease-out;
                backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
            }
            
            @keyframes modalFadeIn {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }
            
            .custom-modal {
                background: white;
                border-radius: 12px;
                max-width: 450px;
                width: 90%;
                max-height: 90vh;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                animation: modalSlideUp 0.3s ease-out;
            }
            
            @keyframes modalSlideUp {
                from {
                    transform: translateY(50px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            .modal-header {
                background: linear-gradient(135deg, #0038b8, #00216c);
                padding: 30px;
                text-align: center;
                position: relative;
            }
            
            .modal-header::before,
            .modal-header::after {
                content: '';
                position: absolute;
                left: 0;
                right: 0;
                height: 2px;
                background: rgba(255, 255, 255, 0.3);
            }
            
            .modal-header::before { top: 10px; }
            .modal-header::after { bottom: 10px; }
            
            .modal-icon {
                font-size: 48px;
                animation: modalPulse 2s infinite;
                filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
            }
            
            @keyframes modalPulse {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.05);
                }
            }
            
            .modal-body {
                padding: 30px;
                text-align: center;
                max-height: 50vh;
                overflow-y: auto;
            }
            
            .modal-title {
                color: #00216c;
                font-size: 1.5em;
                margin-bottom: 15px;
                font-weight: 700;
                font-family: 'Heebo', sans-serif;
            }
            
            .modal-message {
                color: #2c3e50;
                line-height: 1.6;
                font-size: 1.1em;
                white-space: pre-wrap;
                font-family: 'Heebo', sans-serif;
            }
            
            .modal-buttons {
                display: flex;
                gap: 15px;
                padding: 20px 30px;
                background: #f7f9fc;
                justify-content: center;
            }
            
            .modal-btn {
                padding: 12px 30px;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                text-transform: uppercase;
                letter-spacing: 1px;
                font-family: 'Heebo', sans-serif;
                font-size: 14px;
                min-width: 120px;
            }
            
            .modal-confirm {
                background: linear-gradient(135deg, #0038b8, #00216c);
                color: white;
                box-shadow: 0 4px 15px rgba(0, 56, 184, 0.3);
            }
            
            .modal-cancel {
                background: white;
                color: #0038b8;
                border: 2px solid #0038b8;
            }
            
            .modal-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
            }
            
            .modal-btn:active {
                transform: translateY(0);
            }
            
            .modal-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                transform: none;
            }
            
            @media (max-width: 480px) {
                .custom-modal {
                    width: 95%;
                    margin: 10px;
                }
                
                .modal-buttons {
                    flex-direction: column;
                }
                
                .modal-btn {
                    width: 100%;
                }
            }
            
            /* Loading modal styles */
            .modal-loading {
                display: inline-block;
                width: 20px;
                height: 20px;
                border: 3px solid rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                border-top-color: white;
                animation: modalSpin 1s ease-in-out infinite;
                margin-left: 10px;
            }
            
            @keyframes modalSpin {
                to { transform: rotate(360deg); }
            }
            
            /* Input modal styles */
            .modal-input {
                width: 100%;
                padding: 12px;
                border: 2px solid #e1e8f0;
                border-radius: 6px;
                font-size: 16px;
                margin: 15px 0;
                font-family: 'Heebo', sans-serif;
                transition: border-color 0.3s;
            }
            
            .modal-input:focus {
                outline: none;
                border-color: #0038b8;
                box-shadow: 0 0 0 3px rgba(0, 56, 184, 0.1);
            }
            
            /* Dark mode support */
            @media (prefers-color-scheme: dark) {
                .custom-modal-overlay {
                    background: rgba(0, 0, 0, 0.9);
                }
                
                .custom-modal {
                    background: #1a1a2e;
                    color: #eee;
                }
                
                .modal-body {
                    background: #1a1a2e;
                }
                
                .modal-title {
                    color: #fff;
                }
                
                .modal-message {
                    color: #ddd;
                }
                
                .modal-buttons {
                    background: #16213e;
                }
                
                .modal-cancel {
                    background: #16213e;
                    color: #4a7fff;
                    border-color: #4a7fff;
                }
            }
            
            /* Accessibility */
            .modal-btn:focus {
                outline: 2px solid #0038b8;
                outline-offset: 2px;
            }
            
            @media (prefers-reduced-motion: reduce) {
                .custom-modal-overlay,
                .custom-modal,
                .modal-icon,
                .modal-btn {
                    animation: none;
                    transition: none;
                }
            }
        `;
        
        document.head.appendChild(style);
    },
    
    // Show modal with options
    show(options = {}) {
        this.init();
        
        return new Promise((resolve) => {
            // Default options
            const defaults = {
                title: 'Notification',
                message: '',
                icon: 'ℹ️',
                showCancel: false,
                confirmText: 'OK',
                cancelText: 'Cancel',
                type: 'info', // info, success, warning, error, question
                allowOutsideClick: true,
                allowEscapeKey: true,
                showInput: false,
                inputPlaceholder: '',
                inputValue: '',
                inputValidator: null,
                loading: false,
                customClass: '',
                onOpen: null,
                onClose: null
            };
            
            const config = { ...defaults, ...options };
            
            // Create modal HTML
            const modalHTML = this.buildModalHTML(config);
            
            // Remove any existing modal
            if (this._activeModal) {
                this._activeModal.remove();
            }
            
            // Add to DOM
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            this._activeModal = document.getElementById('customModal');
            
            // Get elements
            const confirmBtn = this._activeModal.querySelector('.modal-confirm');
            const cancelBtn = this._activeModal.querySelector('.modal-cancel');
            const overlay = this._activeModal;
            const modal = this._activeModal.querySelector('.custom-modal');
            const input = this._activeModal.querySelector('.modal-input');
            
            // Setup event handlers
            const handleConfirm = async () => {
                if (config.showInput) {
                    const value = input ? input.value : '';
                    
                    // Validate input if validator provided
                    if (config.inputValidator) {
                        const error = await config.inputValidator(value);
                        if (error) {
                            this.showError(error);
                            return;
                        }
                    }
                    
                    this.close();
                    resolve(value);
                } else {
                    this.close();
                    resolve(true);
                }
            };
            
            const handleCancel = () => {
                this.close();
                resolve(config.showInput ? null : false);
            };
            
            // Bind events
            confirmBtn.addEventListener('click', handleConfirm);
            
            if (cancelBtn) {
                cancelBtn.addEventListener('click', handleCancel);
            }
            
            // Handle outside click
            if (config.allowOutsideClick) {
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) {
                        handleCancel();
                    }
                });
            }
            
            // Handle enter key for input
            if (input) {
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        handleConfirm();
                    }
                });
                
                // Auto-focus input
                setTimeout(() => input.focus(), 100);
            } else {
                // Auto-focus confirm button
                setTimeout(() => confirmBtn.focus(), 100);
            }
            
            // Callback on open
            if (config.onOpen) {
                config.onOpen(this._activeModal);
            }
            
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
        });
    },
    
    // Build modal HTML
    buildModalHTML(config) {
        const modalId = 'customModal';
        const inputHTML = config.showInput ? 
            `<input type="text" class="modal-input" placeholder="${this.escapeHtml(config.inputPlaceholder)}" value="${this.escapeHtml(config.inputValue)}">` : 
            '';
        
        const cancelBtnHTML = config.showCancel ? 
            `<button class="modal-btn modal-cancel">${this.escapeHtml(config.cancelText)}</button>` : 
            '';
        
        const loadingSpinner = config.loading ? 
            '<span class="modal-loading"></span>' : 
            '';
        
        return `
            <div class="custom-modal-overlay ${config.customClass}" id="${modalId}">
                <div class="custom-modal">
                    <div class="modal-header">
                        <div class="modal-icon">${config.icon}</div>
                    </div>
                    <div class="modal-body">
                        <h3 class="modal-title">${this.escapeHtml(config.title)}</h3>
                        <p class="modal-message">${this.escapeHtml(config.message)}</p>
                        ${inputHTML}
                    </div>
                    <div class="modal-buttons">
                        ${cancelBtnHTML}
                        <button class="modal-btn modal-confirm" ${config.loading ? 'disabled' : ''}>
                            ${this.escapeHtml(config.confirmText)}
                            ${loadingSpinner}
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Close current modal
    close() {
        if (this._activeModal) {
            // Restore body scroll
            document.body.style.overflow = '';
            
            // Animate out
            this._activeModal.style.animation = 'modalFadeIn 0.3s ease-out reverse';
            const modal = this._activeModal.querySelector('.custom-modal');
            if (modal) {
                modal.style.animation = 'modalSlideUp 0.3s ease-out reverse';
            }
            
            // Remove after animation
            setTimeout(() => {
                if (this._activeModal) {
                    this._activeModal.remove();
                    this._activeModal = null;
                }
                
                // Show next modal in queue if any
                if (this._modalQueue.length > 0) {
                    const next = this._modalQueue.shift();
                    this.show(next.options).then(next.resolve);
                }
            }, 300);
        }
    },
    
    // Show error message in current modal
    showError(message) {
        const messageEl = this._activeModal?.querySelector('.modal-message');
        if (messageEl) {
            const originalMessage = messageEl.textContent;
            messageEl.style.color = '#e74c3c';
            messageEl.textContent = message;
            
            setTimeout(() => {
                messageEl.style.color = '';
                messageEl.textContent = originalMessage;
            }, 3000);
        }
    },
    
    // Escape HTML for security
    escapeHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },
    
    // Convenience methods
    alert(message, title = 'Alert') {
        return this.show({
            title,
            message,
            icon: 'ℹ️',
            showCancel: false
        });
    },
    
    confirm(message, title = 'Confirm') {
        return this.show({
            title,
            message,
            icon: '❓',
            showCancel: true
        });
    },
    
    success(message, title = 'Success') {
        return this.show({
            title,
            message,
            icon: '✅',
            showCancel: false
        });
    },
    
    error(message, title = 'Error') {
        return this.show({
            title,
            message,
            icon: '❌',
            showCancel: false
        });
    },
    
    prompt(message, title = 'Input', placeholder = '', defaultValue = '') {
        return this.show({
            title,
            message,
            icon: '✏️',
            showCancel: true,
            showInput: true,
            inputPlaceholder: placeholder,
            inputValue: defaultValue
        });
    },
    
    loading(message = 'Loading...', title = 'Please Wait') {
        const modal = this.show({
            title,
            message,
            icon: '⏳',
            showCancel: false,
            loading: true,
            allowOutsideClick: false,
            allowEscapeKey: false
        });
        
        // Return object with close method
        return {
            close: () => this.close(),
            modal
        };
    },
    
    // Queue modal if one is already showing
    queue(options) {
        return new Promise((resolve) => {
            if (this._activeModal) {
                this._modalQueue.push({ options, resolve });
            } else {
                this.show(options).then(resolve);
            }
        });
    }
};

// Export pour utilisation globale
window.Modal = Modal;

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Modal.init());
} else {
    Modal.init();
}