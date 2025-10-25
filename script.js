let questions = [];
let currentQuestion = 0;
let score = 0;
let username = "";

function goToLogin() {
  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("loginScreen").style.display = "block";
}

function goToLanguage() {
  username = document.getElementById("username").value.trim();
  if (username === "") {
    alert("Please enter your name!");
    return;
  }
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("langScreen").style.display = "block";
}

function setLanguage(lang) {
  let fileName = "";
  if (lang === "en") fileName = "questions_en.json";
  else {
    alert("Kannada version coming soon!");
    return;
  }

  fetch(fileName)
    .then(res => res.json())
    .then(data => {
      questions = data;
      document.getElementById("langScreen").style.display = "none";
      document.getElementById("quizScreen").style.display = "block";
      showQuestion();
    })
    .catch(err => {
      console.error("Error loading questions:", err);
      alert("⚠️ Failed to load questions! Please run using Live Server.");
    });
}

function showQuestion() {
  const q = questions[currentQuestion];
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = `<h3>${q.q}</h3>`;

  q.options.forEach(option => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, option, q.answer);
    quizDiv.appendChild(btn);
  });

  updateProgress();
}

function checkAnswer(btn, selected, correct) {
  const options = document.querySelectorAll(".option");
  options.forEach(o => o.style.pointerEvents = "none"); // disable further clicks

  if (selected === correct) {
    btn.classList.add("correct");
    document.getElementById("feedback").textContent = "✅ Correct Answer!";
    score++;
  } else {
    btn.classList.add("wrong");
    document.getElementById("feedback").textContent = "❌ Wrong Answer!";
    options.forEach(o => {
      if (o.textContent === correct) o.classList.add("correct");
    });
  }
}

function nextQuestion() {
  currentQuestion++;
  document.getElementById("feedback").textContent = "";
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function updateProgress() {
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  document.getElementById("progress-fill").style.width = `${progress}%`;
  document.getElementById("progress").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
}

function showResult() {
  document.getElementById("quizScreen").style.display = "none";
  document.getElementById("resultScreen").style.display = "block";
  document.getElementById("finalScore").textContent =
    `${username}, you scored ${score} out of ${questions.length}! 🎯`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("resultScreen").style.display = "none";
  document.getElementById("langScreen").style.display = "block";
}

function exitQuiz() {
  if(confirm("Are you sure you want to exit the quiz?")) {
    currentQuestion = 0;
    score = 0;
    document.getElementById("quizScreen").style.display = "none";
    document.getElementById("welcomeScreen").style.display = "block";
    document.getElementById("feedback").textContent = "";
  }
}
