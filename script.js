// DOM Elements
const startScreen = document.getElementById("Start-Screen");
const quizScreen = document.getElementById("Quiz_screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("Start");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("Answer");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-msg");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");

// Quiz Questions
const quizQuestions = [
  {
    question: "What Is The Colour Of Sky?",
    answers: [
      { text: "Green", correct: false },
      { text: "Red", correct: false },
      { text: "Pink", correct: false },
      { text: "Blue", correct: true },
    ],
  },
  {
    question: "Who Painted The Mona Lisa??",
    answers: [
      { text: "Leonardo da Vinci", correct: true },
      { text: "Pablo Picasso", correct: false },
      { text: "Salman Khan", correct: false },
      { text: "Michel", correct: false },
    ],
  },
  {
    question: "What Is The Chemical Symbol For Gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
  {
    question: "Which Of These Is Not A Programming Language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What Does CPU Stand For?",
    answers: [
      { text: "Control Processor Unit", correct: false },
      { text: "Central Processing Unit", correct: true },
      { text: "Central Power Unit", correct: false},
      { text: "Central Progress Unit", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;
const totalQuestions = quizQuestions.length;

// Start Quiz
startButton.addEventListener("click", startQuiz);

function startQuiz() {
  startScreen.style.display = "none";
  quizScreen.style.display = "block";
  totalQuestionsSpan.textContent = totalQuestions;
  score = 0;
  currentQuestionIndex = 0;
  scoreSpan.textContent = score;
  loadQuestion();
}

function loadQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const answerButton = document.createElement("button");
    answerButton.textContent = answer.text;
    answerButton.classList.add("answer-btn");
    answerButton.addEventListener("click", () =>
      selectAnswer(answer.correct, answerButton)
    );
    answersContainer.appendChild(answerButton);
  });

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  updateProgressBar();
}


function selectAnswer(isCorrect, selectedButton) {
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn) => (btn.disabled = true));


  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("incorrect");
   
    const correctAnswer = quizQuestions[currentQuestionIndex].answers.find(
      (a) => a.correct
    );
    buttons.forEach((btn) => {
      if (btn.textContent === correctAnswer.text) {
        btn.classList.add("correct");
      }
    });
  }

  scoreSpan.textContent = score;


  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < totalQuestions) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

// Show Result
function showResult() {
  quizScreen.style.display = "none";
  resultScreen.style.display = "block";
  finalScoreSpan.textContent = score;
  maxScoreSpan.textContent = totalQuestions;

  const percentage = (score / totalQuestions) * 100;
  if (percentage >= 80) {
    resultMessage.textContent = "Excellent work!";
  } else if (percentage >= 50) {
    resultMessage.textContent = "Good job!";
  } else {
    resultMessage.textContent = "Better luck next time!";
  }
}

// Restart Quiz
restartButton.addEventListener("click", restartQuiz);
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultScreen.style.display = "none";
  startScreen.style.display = "block";
  scoreSpan.textContent = 0;
  progressBar.style.width = "0%";
}

// Update Progress Bar
function updateProgressBar() {
  const progressPercentage = (currentQuestionIndex / totalQuestions) * 100;
  progressBar.style.width = progressPercentage + "%";
}
