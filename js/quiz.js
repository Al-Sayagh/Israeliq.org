// quiz.js - Logique principale du quiz

const Quiz = {
    // Initialize quiz with selected categories
    initialize() {
        // Safety check
        if (!State || !UI || !Config || !QuestionsDB) {
            console.error('Dependencies not loaded');
            return false;
        }
        
        State.reset();
        State.currentQuestions = [];
        State.startTime = new Date();
        
        // Gather questions from selected categories
        State.selectedCategories.forEach(categoryId => {
            const categoryQuestions = QuestionsDB[categoryId];
            if (!categoryQuestions) {
                console.warn(`No questions found for category ${categoryId}`);
                return;
            }
            
            const category = Config.categories.find(c => c.id === categoryId);
            if (!category) {
                console.warn(`Category config not found for ID ${categoryId}`);
                return;
            }
            
            categoryQuestions.forEach(question => {
                const questionWithCategory = {
                    ...question,
                    category: category.name
                };
                // Shuffle options for each question
                const shuffled = this.shuffleQuestionOptions(questionWithCategory);
                State.currentQuestions.push(shuffled);
            });
        });
        
        // Validate we have questions
        if (State.currentQuestions.length === 0) {
            alert('No questions available for selected categories');
            return false;
        }
        
        // Initialize answer tracking arrays with proper length
        const questionCount = State.currentQuestions.length;
        State.answers = new Array(questionCount).fill(undefined);
        State.hasAnswered = new Array(questionCount).fill(false);
        State.hintsUsed = new Array(questionCount).fill(false);
        State.bonusPoints = new Array(questionCount).fill(0);
        
        State.currentQuestionIndex = 0;
        
        return true;
    },
    
    // Shuffle options for a question
    shuffleQuestionOptions(question) {
        const optionsWithIndices = question.options.map((option, index) => ({
            text: option,
            originalIndex: index
        }));
        
        const shuffled = this.shuffleArray(optionsWithIndices);
        
        return {
            ...question,
            shuffledOptions: shuffled.map(item => item.text),
            shuffledCorrect: shuffled.findIndex(item => item.originalIndex === question.correct)
        };
    },
    
    // Fisher-Yates shuffle algorithm
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    // Display current question
    showCurrentQuestion() {
        State.clearTimers();
        
        const question = State.getCurrentQuestion();
        if (!question) {
            console.error('No current question');
            return;
        }
        
        // Update progress
        UI.updateProgress();
        
        // Display question
        UI.displayQuestion(question);
        
        // If already answered, show feedback
        if (State.hasAnsweredCurrent()) {
            const userAnswer = State.answers[State.currentQuestionIndex];
            const correctAnswer = question.shuffledCorrect !== undefined ? 
                question.shuffledCorrect : question.correct;
            
            UI.showAnswerFeedback(userAnswer, correctAnswer);
            
            const isCorrect = userAnswer === correctAnswer;
            const isTimeout = userAnswer === -1;
            UI.showExplanation(question, isCorrect, isTimeout);
        } else {
            // Hide explanation for new question
            const explanationSection = document.getElementById('explanationSection');
            if (explanationSection) {
                explanationSection.classList.remove('show');
            }
            
            // Start timer for exam mode
            if (State.quizType === 'exam') {
                this.startTimer();
            }
        }
        
        // Update navigation buttons
        UI.updateButtons();
    },
    
    // Handle option selection
    selectOption(index) {
        // Prevent selecting if already answered
        if (State.hasAnsweredCurrent()) return;
        
        // Validate index
        if (index < 0 || index > 3) return;
        
        // Clear timers
        State.clearTimers();
        
        // Record answer
        State.recordAnswer(index);
        
        const question = State.getCurrentQuestion();
        if (!question) return;
        
        const correctAnswer = question.shuffledCorrect !== undefined ? 
            question.shuffledCorrect : question.correct;
        const isCorrect = index === correctAnswer;
        
        // Show feedback
        UI.showAnswerFeedback(index, correctAnswer);
        UI.showExplanation(question, isCorrect);
        
        // Auto-progress in exam mode
        if (State.quizType === 'exam') {
            State.autoProgressTimeout = setTimeout(() => {
                if (State.isLastQuestion()) {
                    this.complete();
                } else {
                    this.nextQuestion();
                }
            }, Config.AUTO_PROGRESS_DELAY);
        }
        
        UI.updateButtons();
    },
    
    // Timer management
    startTimer() {
        if (State.quizType !== 'exam') return;
        
        State.timeRemaining = Config.EXAM_TIME_LIMIT;
        UI.updateTimer(State.timeRemaining, Config.EXAM_TIME_LIMIT);
        
        State.questionTimer = setInterval(() => {
            State.timeRemaining--;
            UI.updateTimer(State.timeRemaining, Config.EXAM_TIME_LIMIT);
            
            if (State.timeRemaining <= 0) {
                clearInterval(State.questionTimer);
                this.handleTimeout();
            }
        }, 1000);
    },
    
    handleTimeout() {
        State.recordTimeout();
        
        const question = State.getCurrentQuestion();
        if (!question) return;
        
        const correctAnswer = question.shuffledCorrect !== undefined ? 
            question.shuffledCorrect : question.correct;
        
        // Show correct answer
        UI.showAnswerFeedback(-1, correctAnswer);
        UI.showExplanation(question, false, true);
        
        // Auto-progress
        State.autoProgressTimeout = setTimeout(() => {
            if (State.isLastQuestion()) {
                this.complete();
            } else {
                this.nextQuestion();
            }
        }, Config.AUTO_PROGRESS_DELAY);
        
        UI.updateButtons();
    },
    
    // Navigation
    nextQuestion() {
        State.clearTimers();
        
        if (State.canGoForward()) {
            State.currentQuestionIndex++;
            this.showCurrentQuestion();
        } else if (State.hasAnsweredCurrent() || State.quizType === 'practice') {
            this.complete();
        }
    },
    
    previousQuestion() {
        State.clearTimers();
        
        if (State.canGoBack()) {
            State.currentQuestionIndex--;
            this.showCurrentQuestion();
        }
    },
    
    // Complete quiz
    complete() {
        State.clearTimers();
        State.endTime = new Date();
        
        // Save results
        const results = State.saveResults();
        
        // Display results
        this.showResults(results);
    },
    
    // Display results
    showResults(results) {
        UI.showSection('resultsSection');
        
        // Display rank
        const rank = State.getRank();
        const rankName = document.getElementById('rankName');
        const rankDescription = document.getElementById('rankDescription');
        
        if (rankName) rankName.textContent = rank.name;
        if (rankDescription) rankDescription.textContent = rank.description;
        
        // Display score
        const score = State.calculateScore();
        const total = State.currentQuestions.length;
        const percentage = State.calculatePercentage();
        
        const scoreDisplay = document.getElementById('scoreDisplay');
        if (scoreDisplay) {
            scoreDisplay.textContent = `${score}/${total} (${percentage}%)`;
        }
        
        // Display bonus points if earned
        if (State.totalBonusPoints > 0) {
            const bonusDisplay = document.getElementById('bonusDisplay');
            const bonusPoints = document.getElementById('bonusPoints');
            if (bonusDisplay) bonusDisplay.style.display = 'block';
            if (bonusPoints) bonusPoints.textContent = State.totalBonusPoints;
        }
        
        // Display timeout count
        if (State.timeouts > 0) {
            const timeoutNotice = document.getElementById('timeoutNotice');
            const timeoutCount = document.getElementById('timeoutCount');
            if (timeoutNotice) timeoutNotice.style.display = 'block';
            if (timeoutCount) timeoutCount.textContent = State.timeouts;
        }
        
        // Display result message
        const resultMessage = document.getElementById('resultMessage');
        if (resultMessage) {
            resultMessage.textContent = Config.getResultMessage(percentage);
        }
        
        // Certificate eligibility
        const certNotice = document.getElementById('certificateNotice');
        const downloadBtn = document.getElementById('downloadCertBtn');
        
        if (percentage >= Config.CERTIFICATE_THRESHOLD) {
            if (certNotice) {
                certNotice.innerHTML = `
                    <div style="background: linear-gradient(135deg, #FFD700, #FFA500);
                                color: #00216c; padding: 20px; border-radius: 10px;
                                font-weight: 700; text-align: center; 
                                box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);">
                        <div style="font-size: 1.5em; margin-bottom: 10px;">
                            🏆 CERTIFICATE EARNED! 🏆
                        </div>
                        <div>You have proven your knowledge with ${percentage}% accuracy!</div>
                    </div>
                `;
            }
            if (downloadBtn) downloadBtn.style.display = 'inline-block';
        } else {
            if (certNotice) {
                certNotice.innerHTML = `
                    <div style="background: rgba(231, 76, 60, 0.1); 
                                border: 2px solid #e74c3c; padding: 20px; 
                                border-radius: 10px; text-align: center;">
                        <h3 style="color: #e74c3c; margin-bottom: 10px;">
                            📜 Certificate Not Yet Earned
                        </h3>
                        <p>You need <strong>70% or higher</strong> to earn your Certificate of Excellence.</p>
                        <p>Your score: <strong>${percentage}%</strong> - You need 
                           <strong>${70 - percentage}%</strong> more!</p>
                        <p>Review your answers below and retake the assessment when ready.</p>
                    </div>
                `;
            }
            if (downloadBtn) downloadBtn.style.display = 'none';
        }
        
        // Display category results
        this.displayCategoryResults();
    },
    
    displayCategoryResults() {
        const categoryScores = State.calculateCategoryScores();
        const container = document.getElementById('categoryResults');
        
        if (!container) return;
        
        container.innerHTML = '<h3>RESULTS BY SECTION</h3>';
        
        for (const category in categoryScores) {
            const score = categoryScores[category];
            const percentage = Math.round((score.correct / score.total) * 100);
            
            let stars = '';
            if (percentage >= 90) stars = '⭐⭐⭐⭐⭐';
            else if (percentage >= 80) stars = '⭐⭐⭐⭐';
            else if (percentage >= 70) stars = '⭐⭐⭐';
            else if (percentage >= 60) stars = '⭐⭐';
            else if (percentage >= 50) stars = '⭐';
            else stars = '☆';
            
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'category-result';
            categoryDiv.innerHTML = `
                <h4>${category}</h4>
                <div class="category-score">
                    <span class="score-text">${score.correct}/${score.total} (${percentage}%)</span>
                    <span style="margin-left: 10px;">${stars}</span>
                </div>
            `;
            container.appendChild(categoryDiv);
        }
    }
};

// Export for global use
window.Quiz = Quiz;