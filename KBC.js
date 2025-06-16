// Game questions
const questions = [
    {
        question: "1. In the world of Pokémon, what is the signature electric-type move of Pikachu?",
        options: ["Flamethrower", "Bubble Beam", "Thunderbolt", "Razor Leaf"],
        correctAnswer: 2,
        prize: 1000
    },
    {
        question: "2. Which of the following is primarily used to give a website its basic structure and content, similar to a building's skeleton?",
        options: ["CSS", "JavaScript", "Python", "HTML"],
        correctAnswer: 3,
        prize: 2000
    },
    {
        question: "3. The 2024 Summer Olympics, a major global sporting event, are scheduled to be held in which European capital city?",
        options: ["London", "Paris", "Rome", "Berlin"],
        correctAnswer: 1,
        prize: 3000
    },
    {
        question: "4. In the anime Dragon Ball Z, what is the name of the technique that allows Goku to teleport instantly to another location?",
        options: ["Kamehameha", "Spirit Bomb", "Instant Transmission", "Kaio-ken"],
        correctAnswer: 2,
        prize: 5000
    },
    {
        question: "5. What does the CSS acronym stand for in web development?",
        options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Syntax"],
        correctAnswer: 2,
        prize: 10000
    },
    {
        question: "6. In the anime Death Note, what must the user of the notebook know about their victim besides their name for the death to take effect?",
        options: ["Their age", "Their face", "Their blood type", "Their address"],
        correctAnswer: 1,
        prize: 20000
    },
    {
        question: "7. In January 2024, the international group known as BRICS officially expanded. Which of the following countries was one of the new members to join?",
        options: ["Argentina", "Nigeria", "Saudi Arabia", "Turkey"],
        correctAnswer: 2,
        prize: 40000
    },
    {
        question: "8. In JavaScript, which of the following keywords is used to declare a variable that cannot be reassigned a new value?",
        options: ["var", "let", "const", "static"],
        correctAnswer: 2,
        prize: 80000
    },
    {
        question: "9. In the highly acclaimed anime Fullmetal Alchemist: Brotherhood, what is the 'First Law of Alchemy' that the Elric brothers often refer to?",
        options: ["The Law of Conservation of Mass", "The Law of Equivalent Exchange", "The Law of Human Transmutation", "The Law of the Philosopher's Stone"],
        correctAnswer: 1,
        prize: 160000
    },
    {
        question: "10. The popular JavaScript library React, used for building user interfaces, was developed and is maintained by which technology giant?",
        options: ["Google", "Microsoft", "Apple", "Meta (formerly Facebook)"],
        correctAnswer: 3,
        prize: 320000
    },
    {
        question: "11. In the final arc of the Attack on Titan manga and anime, what is the cataclysmic event initiated by Eren Yeager to destroy the world outside of Paradis Island?",
        options: ["The Cleansing", "The Great Titan War", "The Rumbling", "The Reiss Coronation"],
        correctAnswer: 2,
        prize: 640000
    },
    {
        question: "12. AUKUS is a trilateral security pact announced in 2021 that has been prominent in recent global affairs. The pact is between which three countries?",
        options: ["America, Ukraine, Korea", "Australia, United Kingdom, United States", "Argentina, United Kingdom, South Africa", "Australia, Ukraine, Sweden"],
        correctAnswer: 1,
        prize: 1250000
    },
    {
        question: "13. The HTTP status code 418 I'm a teapot was originally defined as an April Fools' joke in 1998 but is a well-known piece of internet trivia. What protocol was it part of?",
        options: ["FTP (File Transfer Protocol)", "SMTP (Simple Mail Transfer Protocol)", "HTCPCP (Hyper Text Coffee Pot Control Protocol)", "BGP (Border Gateway Protocol)"],
        correctAnswer: 2,
        prize: 2500000
    },
    {
        question: "14. The iconic mecha from the original 1979 anime Mobile Suit Gundam, piloted by Amuro Ray, is officially designated by what model number?",
        options: ["MS-06 Zaku II", "GAT-X105 Strike", "RX-78-2", "XXXG-00W0 Wing Gundam Zero"],
        correctAnswer: 2,
        prize: 5000000
    },
    {
        question: "15. Who is the computer scientist credited with inventing the World Wide Web, HTTP, and the first web browser, fundamentally creating the web as we know it today?",
        options: ["Vint Cerf", "Linus Torvalds", "Richard Stallman", "Tim Berners-Lee"],
        correctAnswer: 3,
        prize: 10000000
    }
];

// Game state
let currentQuestionIndex = 0;
let score = 0;
let lifelines = ["50:50", "PhoneAFriend"];
let timeLeft = 30;
let timer;
let gameActive = true;

// DOM elements
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const scoreDisplay = document.getElementById("score-display");
const timerDisplay = document.getElementById("timer-display");
const fiftyFiftyBtn = document.getElementById("fifty-fifty");
const phoneFriendBtn = document.getElementById("phone-friend");

// Initialize game
function startGame() {
    updatePrizeLadder();
    loadQuestion();
}

// Load current question
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        endGame(true);
        return;
    }

    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    optionsContainer.innerHTML = "";

    // Create option buttons
    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(button);
    });

    // Reset timer
    startTimer();
    updatePrizeLadderHighlight();
}

// Check selected answer
function checkAnswer(selectedIndex) {
    if (!gameActive) return;

    clearInterval(timer);
    gameActive = false;

    const question = questions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll("#options-container button");

    // Highlight correct answer
    optionButtons[question.correctAnswer].style.backgroundColor = "#4CAF50";
    optionButtons[question.correctAnswer].style.color = "#000";

    if (selectedIndex === question.correctAnswer) {
        // Correct answer
        optionButtons[selectedIndex].style.backgroundColor = "#4CAF50";
        optionButtons[selectedIndex].style.color = "#000";
        score = question.prize;
        scoreDisplay.textContent = `Score: ₹${score.toLocaleString('en-IN')}`;
        
        setTimeout(() => {
            currentQuestionIndex++;
            gameActive = true;
            loadQuestion();
        }, 2000);
    } else {
        // Wrong answer
        optionButtons[selectedIndex].style.backgroundColor = "#f44336";
        optionButtons[selectedIndex].style.color = "#000";
        
        setTimeout(() => {
            endGame(false);
        }, 2000);
    }
}

// Timer functions
function startTimer() {
    clearInterval(timer);
    timeLeft = 30;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            if (gameActive) {
                endGame(false);
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerDisplay.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 10) {
        timerDisplay.style.color = "#f44336";
    } else {
        timerDisplay.style.color = "#FFD700";
    }
}

// Lifeline functions
function useFiftyFifty() {
    if (!lifelines.includes("50:50") || !gameActive) return;

    const question = questions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll("#options-container button");
    let wrongOptions = [];

    // Find incorrect options
    for (let i = 0; i < optionButtons.length; i++) {
        if (i !== question.correctAnswer) {
            wrongOptions.push(i);
        }
    }

    // Randomly remove 2 wrong options
    wrongOptions.sort(() => Math.random() - 0.5);
    wrongOptions.slice(0, 2).forEach(index => {
        optionButtons[index].style.display = "none";
    });

    // Disable lifeline
    lifelines = lifelines.filter(item => item !== "50:50");
    fiftyFiftyBtn.disabled = true;
}

function usePhoneAFriend() {
    if (!lifelines.includes("PhoneAFriend") || !gameActive) return;

    const question = questions[currentQuestionIndex];
    const friendAnswers = ["A", "B", "C", "D"];
    
    // Simulate a friend's guess (70% chance to be correct)
    const isCorrect = Math.random() < 0.7;
    const answer = isCorrect ? 
        friendAnswers[question.correctAnswer] : 
        friendAnswers[Math.floor(Math.random() * 4)];
    
    alert(`Your friend says: "I think the answer is ${answer}!"`);

    // Disable lifeline
    lifelines = lifelines.filter(item => item !== "PhoneAFriend");
    phoneFriendBtn.disabled = true;
}

// End game
function endGame(isWinner) {
    gameActive = false;
    clearInterval(timer);
    
    if (isWinner) {
        alert(`Congratulations! You've won ₹${score.toLocaleString('en-IN')}!`);
    } else {
        alert(`Game Over! You won ₹${score.toLocaleString('en-IN')}`);
    }
    
    // Reset game
    setTimeout(() => {
        currentQuestionIndex = 0;
        score = 0;
        lifelines = ["50:50", "PhoneAFriend"];
        fiftyFiftyBtn.disabled = false;
        phoneFriendBtn.disabled = false;
        scoreDisplay.textContent = `Score: ₹0`;
        gameActive = true;
        loadQuestion();
    }, 2000);
}

// Prize ladder functions
function updatePrizeLadder() {
    const prizes = [
        "₹1,000", "₹2,000", "₹3,000", "₹5,000", "₹10,000",
        "₹20,000", "₹40,000", "₹80,000", "₹1,60,000", "₹3,20,000",
        "₹6,40,000", "₹12,50,000", "₹25,00,000", "₹50,00,000", "₹1,00,00,000"
    ];

    // Reverse to show from bottom to top
    prizes.reverse().forEach((prize, index) => {
        const prizeElement = document.getElementById(`prize-${index}`);
        if (prizeElement) {
            prizeElement.textContent = prize;
        }
    });
}

function updatePrizeLadderHighlight() {
    // Remove highlight from all
    document.querySelectorAll("#prize-ladder div").forEach(div => {
        div.classList.remove("current-prize");
    });

    // Highlight current prize
    if (currentQuestionIndex < questions.length) {
        const currentPrize = questions[currentQuestionIndex].prize;
        const prizeElements = document.querySelectorAll("#prize-ladder div");
        
        for (let i = 0; i < prizeElements.length; i++) {
            if (prizeElements[i].textContent.includes(currentPrize.toLocaleString('en-IN'))) {
                prizeElements[i].classList.add("current-prize");
                break;
            }
        }
    }
}

// Start the game
startGame();