// ui.js - Gestion de l'interface utilisateur

const UI = {
    // Section visibility management
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('section').forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        
        // Show requested section
        const section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'block';
            setTimeout(() => section.classList.add('active'), 10);
        }
    },
    
    // Form validation
    validateForm(firstName, lastName, email) {
        const errors = [];
        
        // Clean inputs
        firstName = (firstName || '').trim();
        lastName = (lastName || '').trim();
        email = (email || '').trim();
        
        // At least one name required
        if (!firstName && !lastName) {
            errors.push("Please enter at least a first name or last name");
        }
        
        // Check for suspicious input (XSS protection)
        const suspicious = /<[^>]*>|javascript:|on\w+=/i;
        if (suspicious.test(firstName) || suspicious.test(lastName) || suspicious.test(email)) {
            errors.push("Invalid characters detected");
            return errors;
        }
        
        // Length validation
        if (firstName && firstName.length > 50) {
            errors.push("First name too long (max 50 characters)");
        }
        if (lastName && lastName.length > 50) {
            errors.push("Last name too long (max 50 characters)");
        }
        
        // Email validation if provided
        if (email && email.trim() !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                errors.push("Invalid email format");
            }
            if (email.length > 100) {
                errors.push("Email too long (max 100 characters)");
            }
        }
        
        return errors;
    },
    
    showFormErrors(errors) {
        // Remove existing error messages
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        if (errors.length > 0) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = `
                background: #fff3cd; 
                border: 1px solid #ffeaa7; 
                color: #856404; 
                padding: 15px; 
                margin: 20px 0; 
                border-radius: 4px;
                font-weight: 500;
            `;
            errorDiv.innerHTML = '⚠️ ' + errors.join('<br>⚠️ ');
            
            const formGrid = document.querySelector('.form-grid');
            if (formGrid) {
                formGrid.parentNode.insertBefore(errorDiv, formGrid.nextSibling);
            }
            
            return false;
        }
        return true;
    },
    
    // Category UI
    populateCategories() {
        const categoryGrid = document.getElementById('categoryGrid');
        if (!categoryGrid) return;
        
        categoryGrid.innerHTML = '';
        
        Config.categories.forEach(category => {
            const card = document.createElement('div');
            card.className = 'category-card';
            card.setAttribute('data-category', category.id);
            
            card.innerHTML = `
                <div class="category-icon">${category.icon}</div>
                <div class="category-name">${category.name}</div>
                <div class="category-description">${category.description}</div>
                <div class="category-questions">10 Questions</div>
            `;
            
            card.addEventListener('click', () => this.selectCategory(category.id));
            categoryGrid.appendChild(card);
        });
    },
    
    selectCategory(categoryId) {
        const card = document.querySelector(`[data-category="${categoryId}"]`);
        if (!card) return;
        
        if (State.quizMode === 'all') {
            // In 'all' mode, all categories are always selected
            return;
        }
        
        // Single mode: toggle selection
        if (State.selectedCategories.includes(categoryId)) {
            State.selectedCategories = State.selectedCategories.filter(c => c !== categoryId);
            card.classList.remove('selected');
        } else {
            // Clear previous selections
            document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
            State.selectedCategories = [categoryId];
            card.classList.add('selected');
        }
        
        // Update start button state
        const startBtn = document.getElementById('startQuizBtn');
        if (startBtn) {
            startBtn.disabled = State.selectedCategories.length === 0;
        }
    },
    
    selectAllCategories() {
        State.selectedCategories = Config.categories.map(c => c.id);
        document.querySelectorAll('.category-card').forEach(card => {
            card.classList.add('selected');
        });
        const startBtn = document.getElementById('startQuizBtn');
        if (startBtn) {
            startBtn.disabled = false;
        }
    },
    
    // Progress display
    updateProgress() {
        const progress = State.getProgress();
        
        const progressText = document.getElementById('progressText');
        const progressPercent = document.getElementById('progressPercent');
        const progressFill = document.getElementById('progressFill');
        
        if (progressText) progressText.textContent = `Question ${progress.current} of ${progress.total}`;
        if (progressPercent) progressPercent.textContent = `${progress.percentage}%`;
        if (progressFill) progressFill.style.width = `${progress.percentage}%`;
    },
    
    // Question display
    displayQuestion(question) {
        if (!question) return;
        
        // Update category badge
        const categoryBadge = document.getElementById('categoryBadge');
        if (categoryBadge) categoryBadge.textContent = question.category.toUpperCase();
        
        // Update question number and text
        const progress = State.getProgress();
        const questionNumber = document.getElementById('questionNumber');
        const questionText = document.getElementById('questionText');
        
        if (questionNumber) questionNumber.textContent = `Question ${progress.current}/${progress.total}`;
        if (questionText) questionText.textContent = question.question;
        
        // Display options
        const optionsContainer = document.getElementById('optionsContainer');
        if (!optionsContainer) return;
        
        optionsContainer.innerHTML = '';
        
        const letters = ['A', 'B', 'C', 'D'];
        const optionsToShow = question.shuffledOptions || question.options;
        
        optionsToShow.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            
            // Add accessibility attributes
            optionDiv.setAttribute('role', 'button');
            optionDiv.setAttribute('tabindex', '0');
            optionDiv.setAttribute('aria-label', `Option ${letters[index]}: ${option}`);
            
            optionDiv.innerHTML = `
                <span class="option-letter">${letters[index]}</span>
                <span>${option}</span>
            `;
            
            // Event listeners with safety check
            optionDiv.addEventListener('click', () => {
                if (window.Quiz && window.Quiz.selectOption) {
                    Quiz.selectOption(index);
                } else {
                    console.error('Quiz module not ready');
                }
            });
            
            optionDiv.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (window.Quiz && window.Quiz.selectOption) {
                        Quiz.selectOption(index);
                    }
                }
            });
            
            optionsContainer.appendChild(optionDiv);
        });
        
        // Show hint button in practice mode
        const hintBtn = document.getElementById('hintBtn');
        const hintText = document.getElementById('hintText');
        if (State.quizType === 'practice' && question.hint) {
            if (hintBtn) {
                hintBtn.style.display = 'block';
                hintBtn.disabled = State.hintsUsed[State.currentQuestionIndex];
            }
            if (hintText) {
                hintText.style.display = 'none';
                hintText.textContent = question.hint;
            }
        } else {
            if (hintBtn) hintBtn.style.display = 'none';
            if (hintText) hintText.style.display = 'none';
        }
    },
    
    showAnswerFeedback(selectedIndex, correctIndex) {
        const options = document.querySelectorAll('.option');
        
        // Disable all options
        options.forEach(option => {
            option.classList.add('disabled');
            option.removeAttribute('tabindex');
        });
        
        // Mark selected answer
        if (selectedIndex >= 0 && options[selectedIndex]) {
            options[selectedIndex].classList.add(
                selectedIndex === correctIndex ? 'correct' : 'incorrect'
            );
        }
        
        // Show correct answer if wrong
        if (selectedIndex !== correctIndex && options[correctIndex]) {
            options[correctIndex].classList.add('show-correct');
        }
    },
    
    // Timer UI
    initTimer() {
        const timerContainer = document.getElementById('timerContainer');
        const timerBar = document.getElementById('timerBar');
        const practiceNotice = document.getElementById('practiceNotice');
        
        if (State.quizType === 'practice') {
            if (timerContainer) timerContainer.style.display = 'none';
            if (timerBar) timerBar.style.display = 'none';
            if (practiceNotice) practiceNotice.style.display = 'block';
        } else {
            if (timerContainer) timerContainer.style.display = 'flex';
            if (timerBar) timerBar.style.display = 'block';
            if (practiceNotice) practiceNotice.style.display = 'none';
        }
    },
    
    updateTimer(timeRemaining, maxTime) {
        const timerDisplay = document.getElementById('timerDisplay');
        const timerFill = document.getElementById('timerFill');
        
        if (!timerDisplay || !timerFill) return;
        
        timerDisplay.textContent = timeRemaining;
        const percentRemaining = (timeRemaining / maxTime) * 100;
        timerFill.style.width = percentRemaining + '%';
        
        // Update timer color based on time remaining
        timerDisplay.classList.remove('warning', 'danger');
        timerFill.classList.remove('warning', 'danger');
        
        if (timeRemaining <= 5) {
            timerDisplay.classList.add('danger');
            timerFill.classList.add('danger');
        } else if (timeRemaining <= 10) {
            timerDisplay.classList.add('warning');
            timerFill.classList.add('warning');
        }
    },
    
    // Explanation display
    showExplanation(question, isCorrect, isTimeout = false) {
        const explanationSection = document.getElementById('explanationSection');
        const explanationTitle = document.getElementById('explanationTitle');
        const explanationText = document.getElementById('explanationText');
        const sourceLink = document.getElementById('sourceLink');
        
        if (!explanationSection || !explanationTitle || !explanationText) return;
        
        explanationSection.classList.remove('correct', 'incorrect', 'show');
        
        // Set title and style based on result
        if (isTimeout) {
            explanationTitle.textContent = '⏱️ Time\'s Up!';
            explanationTitle.style.color = '#ff9800';
        } else if (isCorrect) {
            explanationSection.classList.add('correct');
            explanationTitle.textContent = '✓ Correct!';
            explanationTitle.style.color = '';
        } else {
            explanationSection.classList.add('incorrect');
            explanationTitle.textContent = '✗ Incorrect';
            explanationTitle.style.color = '';
        }
        
        explanationText.textContent = question.explanation;
        
        // Handle source link
        if (sourceLink && question.source) {
            sourceLink.textContent = `Source: ${question.source}`;
            sourceLink.style.display = 'inline-block';
            sourceLink.href = '#';
            sourceLink.onclick = (e) => {
                e.preventDefault();
                alert(`Source: ${question.source}\n\nThis information is based on verified historical documents.`);
            };
        } else if (sourceLink) {
            sourceLink.style.display = 'none';
        }
        
        // Show auto-progress notice in exam mode
        const autoProgressNotice = document.getElementById('autoProgressNotice');
        if (State.quizType === 'exam' && autoProgressNotice) {
            autoProgressNotice.style.display = 'block';
            this.startCountdown();
        } else if (autoProgressNotice) {
            autoProgressNotice.style.display = 'none';
        }
        
        explanationSection.classList.add('show');
    },
    
    startCountdown() {
        let count = 3;
        const countdownTimer = document.getElementById('countdownTimer');
        if (!countdownTimer) return;
        
        countdownTimer.textContent = count;
        const interval = setInterval(() => {
            count--;
            if (count >= 0) {
                countdownTimer.textContent = count;
            }
            if (count < 0) {
                clearInterval(interval);
            }
        }, 1000);
    },
    
    // Button states
    updateButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.disabled = !State.canGoBack();
        }
        
        if (nextBtn) {
            if (State.isLastQuestion()) {
                nextBtn.innerHTML = 'COMPLETE ✔';
                nextBtn.disabled = !State.hasAnsweredCurrent() && State.quizType === 'exam';
            } else {
                nextBtn.innerHTML = 'NEXT ►';
                nextBtn.disabled = !State.hasAnsweredCurrent() && State.quizType === 'exam';
            }
        }
    },
    
    // Mode selection UI
    setQuizType(type) {
        State.quizType = type;
        
        const practiceCard = document.getElementById('practiceCard');
        const examCard = document.getElementById('examCard');
        
        if (type === 'practice' && practiceCard && examCard) {
            practiceCard.classList.add('selected');
            examCard.classList.remove('selected');
        } else if (examCard && practiceCard) {
            examCard.classList.add('selected');
            practiceCard.classList.remove('selected');
        }
    },
    
    setQuizMode(mode) {
        State.quizMode = mode;
        
        const singleBtn = document.getElementById('singleModeBtn');
        const allBtn = document.getElementById('allModeBtn');
        
        if (mode === 'single' && singleBtn && allBtn) {
            singleBtn.classList.add('active');
            allBtn.classList.remove('active');
            State.selectedCategories = [];
            document.querySelectorAll('.category-card').forEach(card => {
                card.classList.remove('selected');
            });
            const startBtn = document.getElementById('startQuizBtn');
            if (startBtn) startBtn.disabled = true;
        } else if (allBtn && singleBtn) {
            allBtn.classList.add('active');
            singleBtn.classList.remove('active');
            this.selectAllCategories();
        }
    },
    
    // Show hint (practice mode)
    showHint() {
        const hintBtn = document.getElementById('hintBtn');
        const hintText = document.getElementById('hintText');
        
        if (!hintBtn || !hintText) return;
        
        State.hintsUsed[State.currentQuestionIndex] = true;
        hintBtn.disabled = true;
        hintText.style.display = 'block';
        hintText.classList.add('show');
    },
    
    // Loading state
    setLoading(elementId, isLoading, originalText = '') {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        if (isLoading) {
            element.disabled = true;
            element.textContent = 'LOADING...';
        } else {
            element.disabled = false;
            element.textContent = originalText;
        }
    }
};

// Export for global use
window.UI = UI;