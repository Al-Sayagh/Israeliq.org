// state.js - Gestion centralisée de l'état de l'application

const State = {
    // User information
    userInfo: {
        firstName: '',
        lastName: '',
        email: ''
    },
    
    // Quiz configuration
    quizMode: 'all', // 'all' or 'single'
    quizType: 'exam', // 'exam' or 'practice'
    selectedCategories: [],
    
    // Quiz progress
    currentQuestions: [],
    currentQuestionIndex: 0,
    answers: [], // User answers (-1 for timeout, undefined for skipped)
    hasAnswered: [], // Track if question has been answered
    
    // Timer state
    questionTimer: null,
    timeRemaining: 30,
    autoProgressTimeout: null,
    timerPaused: false,
    
    // Scoring
    bonusPoints: [],
    totalBonusPoints: 0,
    timeouts: 0,
    
    // Practice mode features
    hintsUsed: [],
    practiceReviews: 0,
    
    // Timing
    startTime: null,
    endTime: null,
    
    // Methods to manage state
    reset() {
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.hasAnswered = [];
        this.bonusPoints = [];
        this.totalBonusPoints = 0;
        this.timeouts = 0;
        this.hintsUsed = [];
        this.practiceReviews = 0;
        this.startTime = null;
        this.endTime = null;
        this.timerPaused = false;
        this.clearTimers();
    },
    
    clearTimers() {
        if (this.questionTimer) {
            clearInterval(this.questionTimer);
            this.questionTimer = null;
        }
        if (this.autoProgressTimeout) {
            clearTimeout(this.autoProgressTimeout);
            this.autoProgressTimeout = null;
        }
    },
    
    setUserInfo(firstName, lastName, email) {
        this.userInfo = {
            firstName: firstName || 'Anonymous',
            lastName: lastName || '',
            email: email || ''
        };
        this.saveToLocalStorage();
    },
    
    saveToLocalStorage() {
        try {
            localStorage.setItem('quizUserInfo', JSON.stringify(this.userInfo));
            localStorage.setItem('quizState', JSON.stringify({
                quizMode: this.quizMode,
                quizType: this.quizType
            }));
            return true;
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
            return false;
        }
    },
    
    loadFromLocalStorage() {
        try {
            const userInfo = localStorage.getItem('quizUserInfo');
            if (userInfo) {
                this.userInfo = JSON.parse(userInfo);
            }
            
            const state = localStorage.getItem('quizState');
            if (state) {
                const saved = JSON.parse(state);
                this.quizMode = saved.quizMode || 'all';
                this.quizType = saved.quizType || 'exam';
            }
            return true;
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
            return false;
        }
    },
    
    saveResults() {
        try {
            const results = {
                userInfo: this.userInfo,
                score: this.calculateScore(),
                totalQuestions: this.currentQuestions.length,
                percentage: this.calculatePercentage(),
                categoryScores: this.calculateCategoryScores(),
                bonusPoints: this.totalBonusPoints,
                timeouts: this.timeouts,
                completedAt: new Date().toISOString(),
                duration: this.calculateDuration(),
                quizType: this.quizType,
                quizMode: this.quizMode
            };
            
            const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
            savedResults.push(results);
            
            // Keep only last 10 results
            if (savedResults.length > 10) {
                savedResults.shift();
            }
            
            localStorage.setItem('quizResults', JSON.stringify(savedResults));
            return results;
        } catch (e) {
            console.warn('Could not save results:', e);
            return null;
        }
    },
    
    calculateScore() {
        if (!this.currentQuestions || this.currentQuestions.length === 0) return 0;
        
        return this.currentQuestions.reduce((score, question, index) => {
            const correctAnswer = question.shuffledCorrect !== undefined ? 
                question.shuffledCorrect : question.correct;
            return score + (this.answers[index] === correctAnswer ? 1 : 0);
        }, 0);
    },
    
    calculatePercentage() {
        if (!this.currentQuestions || this.currentQuestions.length === 0) return 0;
        
        const score = this.calculateScore();
        return Math.round((score / this.currentQuestions.length) * 100);
    },
    
    calculateDuration() {
        if (!this.startTime || !this.endTime) return 0;
        
        const start = new Date(this.startTime).getTime();
        const end = new Date(this.endTime).getTime();
        
        if (isNaN(start) || isNaN(end) || end < start) return 0;
        
        return Math.round((end - start) / 1000 / 60); // minutes
    },
    
    calculateCategoryScores() {
        const scores = {};
        
        if (!this.currentQuestions || this.currentQuestions.length === 0) return scores;
        
        this.currentQuestions.forEach((question, index) => {
            if (!scores[question.category]) {
                scores[question.category] = { correct: 0, total: 0 };
            }
            scores[question.category].total++;
            
            const correctAnswer = question.shuffledCorrect !== undefined ? 
                question.shuffledCorrect : question.correct;
            if (this.answers[index] === correctAnswer) {
                scores[question.category].correct++;
            }
        });
        
        return scores;
    },
    
    getCurrentQuestion() {
        if (!this.currentQuestions || this.currentQuestionIndex < 0 || 
            this.currentQuestionIndex >= this.currentQuestions.length) {
            return null;
        }
        return this.currentQuestions[this.currentQuestionIndex];
    },
    
    recordAnswer(answerIndex) {
        if (this.currentQuestionIndex < 0 || this.currentQuestionIndex >= this.currentQuestions.length) {
            return false;
        }
        
        this.answers[this.currentQuestionIndex] = answerIndex;
        this.hasAnswered[this.currentQuestionIndex] = true;
        
        // Calculate bonus points in exam mode
        if (this.quizType === 'exam' && answerIndex !== -1) {
            const question = this.getCurrentQuestion();
            if (question) {
                const correctAnswer = question.shuffledCorrect !== undefined ? 
                    question.shuffledCorrect : question.correct;
                
                if (answerIndex === correctAnswer && this.timeRemaining > 20) {
                    const bonus = this.timeRemaining - 20;
                    this.bonusPoints[this.currentQuestionIndex] = bonus;
                    this.totalBonusPoints += bonus;
                }
            }
        }
        
        return true;
    },
    
    recordTimeout() {
        this.answers[this.currentQuestionIndex] = -1;
        this.hasAnswered[this.currentQuestionIndex] = true;
        this.timeouts++;
    },
    
    canGoBack() {
        return this.currentQuestionIndex > 0;
    },
    
    canGoForward() {
        return this.currentQuestionIndex < this.currentQuestions.length - 1;
    },
    
    isLastQuestion() {
        return this.currentQuestionIndex === this.currentQuestions.length - 1;
    },
    
    hasAnsweredCurrent() {
        return this.hasAnswered[this.currentQuestionIndex] === true;
    },
    
    getProgress() {
        const current = this.currentQuestionIndex + 1;
        const total = this.currentQuestions ? this.currentQuestions.length : 0;
        const percentage = total > 0 ? Math.round((current / total) * 100) : 0;
        return { current, total, percentage };
    },
    
    getRank() {
        const score = this.calculateScore();
        return Config.ranks.find(r => score >= r.min && score <= r.max) || Config.ranks[0];
    },
    
    isEligibleForCertificate() {
        return this.calculatePercentage() >= Config.CERTIFICATE_THRESHOLD;
    }
};

// Initialize state on load
State.loadFromLocalStorage();

// Export for global use
window.State = State;