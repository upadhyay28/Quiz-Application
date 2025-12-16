 // Quiz questions and answers
        const questions = [
            {
                question: "What is the capital of India?",
                options: ["New Delhi", "Berlin", "Paris", "Madrid"],
                correct: 0
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "Which river is the longest in India??",
                options: ["Yamuna", "Ganga", "Brahmaputra", "Godavari"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correct: 3
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let selectedAnswer = null;

        function startQuiz() {
            showSection('quizScreen');
            loadQuestion();
        }

        function loadQuestion() {
            const question = questions[currentQuestion];
            document.getElementById('questionCount').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
            document.getElementById('questionText').textContent = question.question;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                optionDiv.onclick = () => selectOption(index);
                optionsContainer.appendChild(optionDiv);
            });

            updateProgressBar();
            selectedAnswer = null;
            document.getElementById('nextBtn').disabled = true;
        }

        function selectOption(index) {
            const options = document.querySelectorAll('.option');
            options.forEach(opt => opt.classList.remove('selected'));
            options[index].classList.add('selected');
            selectedAnswer = index;
            document.getElementById('nextBtn').disabled = false;
        }

        function nextQuestion() {
            const question = questions[currentQuestion];
            const options = document.querySelectorAll('.option');
            
            // Show correct/wrong answers
            options.forEach((opt, index) => {
                opt.classList.add('disabled');
                if (index === question.correct) {
                    opt.classList.add('correct');
                } else if (index === selectedAnswer) {
                    opt.classList.add('wrong');
                }
            });

            // Check if answer is correct
            if (selectedAnswer === question.correct) {
                score++;
            }

            // Wait a bit before moving to next question
            setTimeout(() => {
                currentQuestion++;
                if (currentQuestion < questions.length) {
                    loadQuestion();
                } else {
                    showResults();
                }
            }, 1500);

            document.getElementById('nextBtn').disabled = true;
        }

        function updateProgressBar() {
            const progress = ((currentQuestion + 1) / questions.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function showResults() {
            showSection('resultScreen');
            document.getElementById('scoreDisplay').textContent = `${score}/${questions.length}`;
            
            const percentage = (score / questions.length) * 100;
            let message = '';
            
            if (percentage === 100) {
                message = "Perfect! You got all questions correct! 🌟";
            } else if (percentage >= 70) {
                message = "Great job! You did very well! 👏";
            } else if (percentage >= 50) {
                message = "Good effort! Keep practicing! 💪";
            } else {
                message = "Keep learning and try again! 📚";
            }
            
            document.getElementById('resultMessage').textContent = message;
        }

        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            selectedAnswer = null;
            showSection('startScreen');
        }

        function showSection(sectionId) {
            document.querySelectorAll('.quiz-section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(sectionId).classList.add('active');
        }