// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Navigation links smooth scroll
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Particle effect
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(99, 102, 241, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${10 + Math.random() * 20}s infinite linear`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles
createParticles();

// Quiz data
const quizData = [
    {
        question: "SINIC理論を提唱したのは誰ですか？",
        answers: [
            "立石一真（オムロン創業者）",
            "松下幸之助（パナソニック創業者）",
            "本田宗一郎（ホンダ創業者）",
            "盛田昭夫（ソニー創業者）"
        ],
        correct: 0,
        explanation: "SINIC理論は1970年にオムロン創業者の立石一真氏が国際未来学会で発表しました。"
    },
    {
        question: "SINIC理論における3つの相互作用要素は何ですか？",
        answers: [
            "経済・政治・文化",
            "科学・技術・社会",
            "教育・産業・環境",
            "情報・通信・交通"
        ],
        correct: 1,
        explanation: "SINIC理論では科学・技術・社会の3つが相互に影響を与えながら発展すると説明しています。"
    },
    {
        question: "SINIC理論が予測する「最適化社会」はいつ頃実現するとされていますか？",
        answers: [
            "2025年頃",
            "2030年頃",
            "2033年以降",
            "2040年頃"
        ],
        correct: 2,
        explanation: "SINIC理論では2033年以降に最適化社会が実現すると予測しています。"
    },
    {
        question: "現在（2024年）はSINIC理論のどの段階にありますか？",
        answers: [
            "機械化社会",
            "自動化社会",
            "情報化社会",
            "最適化社会"
        ],
        correct: 1,
        explanation: "2024年現在は「自動化社会」の段階にあり、AIやロボットによる自動化が進んでいます。"
    },
    {
        question: "SINIC理論の最終段階として描かれる理想社会は？",
        answers: [
            "超知能社会",
            "宇宙社会",
            "自然社会",
            "永続社会"
        ],
        correct: 2,
        explanation: "SINIC理論の最終段階は「自然社会」で、人間と自然が調和した理想的な社会を描いています。"
    }
];

// Quiz state
let currentQuestion = 0;
let userAnswers = [];
let selectedAnswer = null;

// Quiz elements
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers');
const currentQuestionSpan = document.getElementById('current-question');
const progressFill = document.querySelector('.progress-fill');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-btn');
const quizResult = document.getElementById('quiz-result');

// Initialize quiz
function initQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    selectedAnswer = null;
    showQuestion();
    updateProgress();
    quizResult.style.display = 'none';
    submitBtn.style.display = 'none';
    restartBtn.style.display = 'none';
}

// Show current question
function showQuestion() {
    const question = quizData[currentQuestion];
    questionText.textContent = question.question;
    
    answersContainer.innerHTML = '';
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        
        if (userAnswers[currentQuestion] === index) {
            button.classList.add('selected');
        }
        
        answersContainer.appendChild(button);
    });
    
    // Update button states
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = userAnswers[currentQuestion] === undefined;
    
    if (currentQuestion === quizData.length - 1) {
        nextBtn.style.display = 'none';
        if (userAnswers[currentQuestion] !== undefined) {
            submitBtn.style.display = 'block';
        }
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

// Select answer
function selectAnswer(index) {
    selectedAnswer = index;
    userAnswers[currentQuestion] = index;
    
    // Update button styles
    const buttons = answersContainer.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.classList.toggle('selected', i === index);
    });
    
    // Enable next button
    nextBtn.disabled = false;
    
    if (currentQuestion === quizData.length - 1) {
        submitBtn.style.display = 'block';
    }
}

// Update progress
function updateProgress() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    currentQuestionSpan.textContent = currentQuestion + 1;
}

// Navigation
prevBtn.onclick = () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
        updateProgress();
    }
};

nextBtn.onclick = () => {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        showQuestion();
        updateProgress();
    }
};

// Submit quiz
submitBtn.onclick = () => {
    let score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizData[index].correct) {
            score++;
        }
    });
    
    showResults(score);
};

// Show results
function showResults(score) {
    quizResult.style.display = 'block';
    const scoreText = document.querySelector('.score-text');
    const resultFeedback = document.querySelector('.result-feedback');
    
    scoreText.textContent = `${score} / ${quizData.length} 問正解！`;
    
    let feedback = '';
    if (score === quizData.length) {
        feedback = '完璧です！SINIC理論をよく理解していますね！';
    } else if (score >= quizData.length * 0.8) {
        feedback = '素晴らしい！SINIC理論についてよく学習されています。';
    } else if (score >= quizData.length * 0.6) {
        feedback = '良いスタートです！もう少し理論を深めてみましょう。';
    } else {
        feedback = 'SINIC理論は奥が深いですね。もう一度チャレンジしてみましょう！';
    }
    
    resultFeedback.innerHTML = `<p>${feedback}</p>`;
    
    // Show explanations
    const explanations = document.createElement('div');
    explanations.className = 'explanations';
    explanations.innerHTML = '<h4>解説</h4>';
    
    quizData.forEach((q, index) => {
        const isCorrect = userAnswers[index] === q.correct;
        const expDiv = document.createElement('div');
        expDiv.className = `explanation ${isCorrect ? 'correct' : 'incorrect'}`;
        expDiv.innerHTML = `
            <p><strong>問${index + 1}: ${q.question}</strong></p>
            <p>正解: ${q.answers[q.correct]}</p>
            <p>${q.explanation}</p>
        `;
        explanations.appendChild(expDiv);
    });
    
    resultFeedback.appendChild(explanations);
    
    // Hide quiz controls and show restart
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'none';
    restartBtn.style.display = 'block';
}

// Restart quiz
restartBtn.onclick = () => {
    prevBtn.style.display = 'block';
    nextBtn.style.display = 'block';
    initQuiz();
};

// Initialize quiz on load
initQuiz();

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
});

// Typing effect for hero title
function typeWriter() {
    const title = document.querySelector('.hero-title');
    const text = title.textContent;
    title.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    type();
}

// Run typing effect on load
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});

// Timeline items animation
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
    
    setTimeout(() => {
        item.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    }, index * 200);
});

// Add hover effects to cycle elements
document.querySelectorAll('.cycle-element').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Future phase interactive effects
document.querySelectorAll('.future-phase').forEach(phase => {
    phase.addEventListener('click', function() {
        this.classList.toggle('expanded');
        
        if (this.classList.contains('expanded')) {
            this.style.maxHeight = this.scrollHeight + 'px';
            this.style.background = 'rgba(99, 102, 241, 0.15)';
        } else {
            this.style.maxHeight = null;
            this.style.background = 'rgba(99, 102, 241, 0.05)';
        }
    });
});

// Dynamic navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Add tooltips to prediction cards
document.querySelectorAll('.prediction-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.card-icon');
        icon.style.transform = 'scale(1.2) rotate(360deg)';
        icon.style.transition = 'transform 0.5s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.card-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Console message
console.log('%cSINIC理論学習アプリへようこそ！', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c未来を創造する第一歩は、未来を理解することから始まる', 'color: #8b5cf6; font-size: 14px;');