// validation.js - Module de validation et protection complète

(function() {
    'use strict';
    
    window.QuizValidator = {
        initialized: false,
        
        init() {
            if (this.initialized) return;
            
            console.log('🔍 Initializing validation module...');
            
            // Apply fixes
            this.fixState();
            this.fixCrossReferences();
            this.setupErrorHandling();
            this.setupSafetyFunctions();
            
            this.initialized = true;
            console.log('✅ Validation module ready');
        },
        
        fixState() {
            if (!window.State) return;
            
            // Ensure arrays are always initialized
            const originalReset = State.reset;
            State.reset = function() {
                originalReset.call(this);
                this.answers = this.answers || [];
                this.hasAnswered = this.hasAnswered || [];
                this.hintsUsed = this.hintsUsed || [];
                this.bonusPoints = this.bonusPoints || [];
            };
            
            // Safe calculation methods
            const originalCalcDuration = State.calculateDuration;
            State.calculateDuration = function() {
                if (!this.startTime || !this.endTime) return 0;
                
                try {
                    const duration = originalCalcDuration.call(this);
                    return duration >= 0 ? duration : 0;
                } catch (e) {
                    console.warn('Duration calculation error:', e);
                    return 0;
                }
            };
        },
        
        fixCrossReferences() {
            // Ensure Quiz can safely call UI
            if (window.Quiz && window.Quiz.showCurrentQuestion) {
                const original = Quiz.showCurrentQuestion;
                Quiz.showCurrentQuestion = function() {
                    if (!window.UI || !window.UI.displayQuestion) {
                        console.error('UI not ready');
                        setTimeout(() => Quiz.showCurrentQuestion(), 100);
                        return;
                    }
                    return original.call(this);
                };
            }
        },
        
        setupErrorHandling() {
            window.addEventListener('error', (event) => {
                console.error('Error caught:', event.error);
                
                // Don't break the app for non-critical errors
                const critical = ['Cannot read', 'undefined is not', 'null is not'];
                const isCritical = critical.some(msg => 
                    event.error && event.error.toString().includes(msg)
                );
                
                if (!isCritical) {
                    event.preventDefault();
                }
            });
            
            window.addEventListener('unhandledrejection', (event) => {
                console.error('Unhandled promise rejection:', event.reason);
                event.preventDefault();
            });
        },
        
        setupSafetyFunctions() {
            // Safe execution wrapper
            window.safeExecute = function(fn, context = window, ...args) {
                try {
                    if (typeof fn === 'function') {
                        return fn.apply(context, args);
                    }
                } catch (error) {
                    console.error('Execution error:', error);
                    return null;
                }
            };
            
            // Double-click protection
            const clickProtection = {};
            window.protectDoubleClick = function(elementId, delay = 1000) {
                const element = document.getElementById(elementId);
                if (!element) return;
                
                const originalOnclick = element.onclick;
                element.onclick = function(e) {
                    if (clickProtection[elementId]) {
                        console.log('Double-click prevented');
                        return;
                    }
                    
                    clickProtection[elementId] = true;
                    setTimeout(() => {
                        clickProtection[elementId] = false;
                    }, delay);
                    
                    if (originalOnclick) {
                        return originalOnclick.call(this, e);
                    }
                };
            };
        }
    };
    
    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            QuizValidator.init();
        });
    } else {
        QuizValidator.init();
    }
})();