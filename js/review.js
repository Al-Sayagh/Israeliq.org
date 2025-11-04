// review.js - Système de review des questions et réponses

const Review = {
    currentFilter: 'all',
    
    // Build and display review
    build() {
        const container = document.getElementById('reviewQuestionsContainer');
        if (!container) return;
        
        // Safety check
        if (!State.currentQuestions || State.currentQuestions.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 20px;">No questions available for review.</p>';
            return;
        }
        
        container.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];
        
        // Calculate statistics
        let correct = 0, incorrect = 0, skipped = 0;
        
        State.currentQuestions.forEach((question, idx) => {
            const userAnswer = State.answers[idx];
            const correctAnswer = question.shuffledCorrect !== undefined ? 
                question.shuffledCorrect : question.correct;
            
            let status = 'skipped';
            if (userAnswer === undefined || userAnswer === -1) {
                skipped++;
                status = 'skipped';
            } else if (userAnswer === correctAnswer) {
                correct++;
                status = 'correct';
            } else {
                incorrect++;
                status = 'incorrect';
            }
            
            // Create review card
            const card = this.createReviewCard(question, idx, userAnswer, correctAnswer, status, letters);
            container.appendChild(card);
        });
        
        // Update statistics display
        this.updateStatistics(correct, incorrect, skipped);
    },
    
    createReviewCard(question, index, userAnswer, correctAnswer, status, letters) {
        const card = document.createElement('div');
        card.className = `review-question-card ${status}`;
        card.setAttribute('data-status', status);
        
        // Header
        const header = document.createElement('div');
        header.className = 'review-question-header';
        
        const questionNumber = document.createElement('div');
        questionNumber.className = 'review-question-number';
        questionNumber.textContent = `Question ${index + 1} - ${question.category}`;
        header.appendChild(questionNumber);
        
        const badge = document.createElement('div');
        badge.className = `review-status-badge ${status}`;
        badge.textContent = this.getStatusText(status, userAnswer);
        header.appendChild(badge);
        
        card.appendChild(header);
        
        // Question text
        const questionText = document.createElement('div');
        questionText.className = 'review-question-text';
        questionText.textContent = question.question;
        card.appendChild(questionText);
        
        // Options
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'review-options';
        
        const optionsToShow = question.shuffledOptions || question.options;
        optionsToShow.forEach((optionText, i) => {
            const option = this.createReviewOption(
                optionText, 
                i, 
                letters[i], 
                i === correctAnswer, 
                i === userAnswer,
                userAnswer !== correctAnswer && i === userAnswer
            );
            optionsContainer.appendChild(option);
        });
        
        card.appendChild(optionsContainer);
        
        // Explanation
        if (question.explanation) {
            const explanation = this.createExplanation(question);
            card.appendChild(explanation);
        }
        
        return card;
    },
    
    createReviewOption(text, index, letter, isCorrect, isSelected, isIncorrect) {
        const option = document.createElement('div');
        option.className = 'review-option';
        
        if (isCorrect) option.classList.add('correct-answer');
        if (isSelected) option.classList.add('user-selected');
        if (isIncorrect) option.classList.add('incorrect');
        
        // Letter
        const letterSpan = document.createElement('span');
        letterSpan.className = 'review-option-letter';
        letterSpan.textContent = `${letter}.`;
        option.appendChild(letterSpan);
        
        // Text
        const textSpan = document.createElement('span');
        textSpan.textContent = text;
        option.appendChild(textSpan);
        
        // Marker
        if (isCorrect || isSelected) {
            const marker = document.createElement('span');
            marker.className = 'review-option-marker';
            
            if (isCorrect && isSelected) {
                marker.classList.add('marker-correct');
                marker.textContent = '✓ Your correct answer';
            } else if (isCorrect) {
                marker.classList.add('marker-correct');
                marker.textContent = '✓ Correct answer';
            } else if (isSelected) {
                marker.classList.add('marker-incorrect');
                marker.textContent = '✗ Your answer';
            }
            
            option.appendChild(marker);
        }
        
        return option;
    },
    
    createExplanation(question) {
        const explanation = document.createElement('div');
        explanation.className = 'review-explanation';
        
        const title = document.createElement('div');
        title.className = 'review-explanation-title';
        title.textContent = 'Explanation';
        explanation.appendChild(title);
        
        const text = document.createElement('div');
        text.className = 'review-explanation-text';
        text.textContent = question.explanation;
        explanation.appendChild(text);
        
        if (question.source) {
            const source = document.createElement('div');
            source.className = 'review-source';
            source.textContent = `Source: ${question.source}`;
            explanation.appendChild(source);
        }
        
        return explanation;
    },
    
    getStatusText(status, userAnswer) {
        if (userAnswer === -1) return '⏱️ Timed out';
        switch (status) {
            case 'correct': return '✓ Correct';
            case 'incorrect': return '✗ Incorrect';
            case 'skipped': return '⊘ Skipped';
            default: return '';
        }
    },
    
    updateStatistics(correct, incorrect, skipped) {
        const reviewCorrect = document.getElementById('reviewCorrect');
        const reviewIncorrect = document.getElementById('reviewIncorrect');
        const reviewSkipped = document.getElementById('reviewSkipped');
        const reviewPercentage = document.getElementById('reviewPercentage');
        
        if (reviewCorrect) reviewCorrect.textContent = correct;
        if (reviewIncorrect) reviewIncorrect.textContent = incorrect;
        if (reviewSkipped) reviewSkipped.textContent = skipped;
        
        const total = State.currentQuestions ? State.currentQuestions.length : 0;
        const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
        if (reviewPercentage) reviewPercentage.textContent = `${percentage}%`;
    },
    
    // Filter review by status
    filter(type) {
        this.currentFilter = type;
        
        const cards = document.querySelectorAll('.review-question-card');
        cards.forEach(card => {
            const status = card.getAttribute('data-status');
            const show = type === 'all' || status === type;
            card.style.display = show ? 'block' : 'none';
        });
        
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === type) {
                btn.classList.add('active');
            }
        });
    },
    
    // Show review section
    show() {
        this.build();
        const reviewSection = document.getElementById('reviewSection');
        if (reviewSection) {
            reviewSection.classList.add('active');
            reviewSection.scrollIntoView({ behavior: 'smooth' });
        }
    },
    
    // Hide review section
    hide() {
        const reviewSection = document.getElementById('reviewSection');
        if (reviewSection) {
            reviewSection.classList.remove('active');
        }
    }
};

// Export for global use
window.Review = Review;