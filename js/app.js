// app.js - Orchestration principale de l'application

/**
 * ===================================================================
 * == FONCTION POUR L'ENVOI DES DONNÉES D'INSCRIPTION À NETLIFY ==
 * ===================================================================
 * Prépare et envoie les données d'inscription à Netlify Forms.
 * Cette fonction utilise l'API Fetch pour envoyer les données en arrière-plan.
 */
function sendRegistrationToNetlify() {
  
  // 1. On crée un objet pour stocker nos données.
  const submissionData = {
    "form-name": "quiz-submissions", // 🔑 Très important : doit correspondre au 'name' du formulaire HTML.
    "firstName": document.getElementById('firstName').value.trim(),
    "lastName":  document.getElementById('lastName').value.trim(),
    "email":     document.getElementById('email').value.trim(),
    "quizMode":  State.quizMode || 'all',
    "quizType":  State.quizType || 'exam'
  };

  // 2. On transforme cet objet en une chaîne de caractères au format x-www-form-urlencoded.
  const encodedData = Object.keys(submissionData)
    .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(submissionData[key]))
    .join('&');

  // 3. On envoie les données à Netlify en utilisant une requête POST.
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: encodedData
  })
  .then(() => {
    console.log("Form submission successful: Registration data sent to Netlify.");
  })
  .catch(error => {
    console.error("Netlify form submission error:", error);
  });
}


const App = {
    initialized: false,
    
    // Initialize application
    init() {
        // Prevent double initialization
        if (this.initialized) {
            console.log('App already initialized');
            return;
        }
        
        console.log('🚀 Initializing Jewish Warrior Project Quiz...');
        
        // Verify dependencies
        if (!this.checkDependencies()) {
            setTimeout(() => this.init(), 100);
            return;
        }
        
        // Setup everything
        this.setupEventListeners();
        this.setupAccessibility();
        UI.populateCategories();
        
        // Set default mode
        if (State.quizMode === 'all') {
            UI.selectAllCategories();
        }
        
        // Load saved user info
        this.loadSavedUserInfo();
        
        this.initialized = true;
        console.log('✅ Application ready!');
    },
    
    checkDependencies() {
        const required = ['Config', 'QuestionsDB', 'State', 'UI', 'Quiz', 'Review', 'Certificate'];
        const missing = required.filter(dep => !window[dep]);
        
        if (missing.length > 0) {
            console.log('Waiting for modules:', missing);
            return false;
        }
        
        return true;
    },
    
    setupEventListeners() {
        // Form section
        const proceedBtn = document.getElementById('proceedBtn');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', () => this.proceedToCategories());
        }
        
        // Category selection
        const practiceCard = document.getElementById('practiceCard');
        if (practiceCard) {
            practiceCard.addEventListener('click', () => UI.setQuizType('practice'));
        }
        
        const examCard = document.getElementById('examCard');
        if (examCard) {
            examCard.addEventListener('click', () => UI.setQuizType('exam'));
        }
        
        const singleModeBtn = document.getElementById('singleModeBtn');
        if (singleModeBtn) {
            singleModeBtn.addEventListener('click', () => UI.setQuizMode('single'));
        }
        
        const allModeBtn = document.getElementById('allModeBtn');
        if (allModeBtn) {
            allModeBtn.addEventListener('click', () => UI.setQuizMode('all'));
        }
        
        const backToFormBtn = document.getElementById('backToFormBtn');
        if (backToFormBtn) {
            backToFormBtn.addEventListener('click', () => this.backToForm());
        }
        
        const startQuizBtn = document.getElementById('startQuizBtn');
        if (startQuizBtn) {
            startQuizBtn.addEventListener('click', () => this.startQuiz());
        }
        
        // Quiz navigation
        const prevBtn = document.getElementById('prevBtn');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousQuestion());
        }
        
        const nextBtn = document.getElementById('nextBtn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }
        
        // Hint button
        const hintBtn = document.getElementById('hintBtn');
        if (hintBtn) {
            hintBtn.addEventListener('click', () => this.showHint());
        }
        
        // Results section
        const downloadCertBtn = document.getElementById('downloadCertBtn');
        if (downloadCertBtn) {
            downloadCertBtn.addEventListener('click', () => Certificate.generate());
        }
        
        const reviewBtn = document.getElementById('reviewBtn');
        if (reviewBtn) {
            reviewBtn.addEventListener('click', () => Review.show());
        }
        
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
        
        const hideReviewBtn = document.getElementById('hideReviewBtn');
        if (hideReviewBtn) {
            hideReviewBtn.addEventListener('click', () => Review.hide());
        }
        
        // Review filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                if (filter) Review.filter(filter);
            });
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    },
    
    setupAccessibility() {
        // Add ARIA labels
        const timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) {
            timerDisplay.setAttribute('aria-live', 'polite');
            timerDisplay.setAttribute('aria-label', 'Time remaining');
        }
        
        const progressContainer = document.querySelector('.progress-container');
        if (progressContainer) {
            progressContainer.setAttribute('aria-live', 'polite');
        }
    },
    
    handleKeyPress(e) {
        // Only during quiz
        const quizSection = document.getElementById('quizSection');
        if (!quizSection || !quizSection.classList.contains('active')) return;
        
        // Arrow navigation
        if (e.key === 'ArrowLeft' && State.canGoBack()) {
            this.previousQuestion();
        } else if (e.key === 'ArrowRight' && (State.hasAnsweredCurrent() || State.quizType === 'practice')) {
            this.nextQuestion();
        }
        
        // Number keys for answers
        const num = parseInt(e.key);
        if (num >= 1 && num <= 4 && !State.hasAnsweredCurrent()) {
            Quiz.selectOption(num - 1);
        }
    },
    
    loadSavedUserInfo() {
        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const email = document.getElementById('email');
        
        if (State.userInfo.firstName && firstName) {
            firstName.value = State.userInfo.firstName;
        }
        if (State.userInfo.lastName && lastName) {
            lastName.value = State.userInfo.lastName;
        }
        if (State.userInfo.email && email) {
            email.value = State.userInfo.email;
        }
    },
    
    // Navigation functions
    proceedToCategories() {
        UI.setLoading('proceedBtn', true);
        
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        
        // Validate
        const errors = UI.validateForm(firstName, lastName, email);
        if (!UI.showFormErrors(errors)) {
            UI.setLoading('proceedBtn', false, 'PROCEED TO ASSESSMENT');
            return;
        }
        
        // Save user info
        State.setUserInfo(firstName, lastName, email);
        
        // ==========================================================
        // == APPEL DE LA FONCTION D'ENVOI À NETLIFY ! ==
        // ==========================================================
        sendRegistrationToNetlify();
        
        // Transition
        setTimeout(() => {
            UI.showSection('categoryMenuSection');
            UI.setLoading('proceedBtn', false, 'PROCEED TO ASSESSMENT');
        }, 300);
    },
    
    backToForm() {
        UI.showSection('formSection');
    },
    
    startQuiz() {
        // Validate selection
        if (State.selectedCategories.length === 0) {
            alert('Please select at least one category.');
            return;
        }
        
        UI.setLoading('startQuizBtn', true);
        
        // Initialize quiz
        if (!Quiz.initialize()) {
            UI.setLoading('startQuizBtn', false, 'START ASSESSMENT');
            return;
        }
        
        // Show quiz section
        setTimeout(() => {
            UI.showSection('quizSection');
            UI.initTimer();
            Quiz.showCurrentQuestion();
            UI.setLoading('startQuizBtn', false, 'START ASSESSMENT');
        }, 300);
    },
    
    previousQuestion() {
        if (State.canGoBack()) {
            Quiz.previousQuestion();
        }
    },
    
    nextQuestion() {
        if (State.isLastQuestion()) {
            if (State.hasAnsweredCurrent() || State.quizType === 'practice') {
                Quiz.complete();
            }
        } else {
            Quiz.nextQuestion();
        }
    },
    
    showHint() {
        if (State.quizType === 'practice') {
            UI.showHint();
        }
    },
    
    restart() {
        if (confirm('Are you sure you want to restart the quiz? Your progress will be lost.')) {
            State.reset();
            UI.showSection('categoryMenuSection');
            
            // Clear any displayed content
            const explanationSection = document.getElementById('explanationSection');
            if (explanationSection) {
                explanationSection.classList.remove('show');
            }
            
            const reviewSection = document.getElementById('reviewSection');
            if (reviewSection) {
                reviewSection.classList.remove('active');
            }
        }
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Wait a bit for all modules to load
        setTimeout(() => App.init(), 100);
    });
} else {
    setTimeout(() => App.init(), 100);
}

// Export for global use
window.App = App;