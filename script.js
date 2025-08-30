let currentQuestionIndex = 0;
let score = 0;

const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1
  },
  {
    question: "What is 2 + 2?",
    answers: ["3", "4", "5", "6"],
    correctAnswer: 1
  }
];

function loadQuestion() {
  const question = questions[currentQuestionIndex];
  document.getElementById('question').textContent = question.question;
  const answersList = document.getElementById('answers');
  answersList.innerHTML = '';

  question.answers.forEach((answer, index) => {
    const li = document.createElement('li');
    li.textContent = answer;
    li.onclick = () => checkAnswer(index);
    answersList.appendChild(li);
  });
}

function checkAnswer(index) {
  const correctAnswerIndex = questions[currentQuestionIndex].correctAnswer;

  if (index === correctAnswerIndex) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('question-container').style.display = 'none';
  document.getElementById('result-container').style.display = 'block';
  document.getElementById('score').textContent = `Your score: ${score} out of ${questions.length}`;
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById('result-container').style.display = 'none';
  document.getElementById('question-container').style.display = 'block';
  loadQuestion();
}

window.onload = startQuiz;
 
