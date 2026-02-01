
const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Home Text Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    correct: 2
  },
  {
    question: "Which is not a programming language?",
    options: ["Python", "Java", "HTML", "C++"],
    correct: 2
  },
  {
    question: "JavaScript is a ___ language?",
    options: ["Markup", "Styling", "Programming", "Database"],
    correct: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "<!-- -->", "**"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;


function loadQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");


  optionsEl.innerHTML = "";


  questionEl.innerText = quizData[currentQuestion].question;


  for (let i = 0; i < quizData[currentQuestion].options.length; i++) {
    const btn = document.createElement("button");
    btn.innerText = quizData[currentQuestion].options[i];

    btn.addEventListener("click", function () {
      checkAnswer(i);
    });

    optionsEl.appendChild(btn);
  }
}


function checkAnswer(selectedIndex) {
  if (selectedIndex === quizData[currentQuestion].correct) {
    score++;
  }
}


document.getElementById("nextBtn").addEventListener("click", function () {
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML =
      "<h2>Quiz Finished!</h2>" +
      "<p>Your Score: " + score + " / " + quizData.length + "</p>";
  }
});


loadQuestion();
function loadQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");

  optionsEl.innerHTML = "";

  questionEl.innerText = quizData[currentQuestion].question;

  for (let i = 0; i < quizData[currentQuestion].options.length; i++) {
    const btn = document.createElement("button");
    btn.innerText = quizData[currentQuestion].options[i];
    btn.classList.add("option");

    btn.addEventListener("click", function () {
     
      document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
      btn.classList.add("selected");

      checkAnswer(i);
    });

    optionsEl.appendChild(btn);
  }
}

