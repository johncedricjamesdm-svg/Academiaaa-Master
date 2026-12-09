// Demo credentials. This browser-only example is not secure authentication.
const STORAGE_KEY = "academiaMasterDemo";
const DEMO_STUDENT = {
  email: "student@academiamaster.com",
  password: "student123",
  name: "Alex Morgan"
};
const DEMO_ADMIN = {
  email: "admin@academiamaster.com",
  password: "admin123",
  name: "Admin"
};

// Each module includes a lesson and exactly 10 multiple-choice questions.
// Each question format is [question, answer choices, index of correct choice].
const modules = [
  {
    id: "Algorithm", title: "Algorithm Basics", emoji: "🌐", duration: "12 min",
    summary: "A sets of instructions to solve a problem or accomplish a task.",
    lesson: "Algorithnm is a step-by-step procedure or set of instructions used to solve a problem or accomplish a specific task.",
    points: ["Clear – Each step is easy to understand.", "Ordered – Steps are arranged in the correct sequence.", "Finite – It has a beginning and an end." ,"Effective – Following the steps should solve the problem."],
    questions: [
      ["1. What is an algorithm?", ["A. A step-by-step set of instructions", "B.A programming language", "C. A computer hardware component"," D. A type of computer error"], 0],
      ["2. What does the 'Clear' characteristic of an algorithm mean?", ["A. Steps are arranged randomly", "B. Steps are easy to understand", "C. Steps have no specific purpose", "D. Steps continue without stopping"], 1],
      ["3. True or False: An ordered algorithm has steps arranged in the correct sequence.", ["True", "False"], 0],
      ["4. True or False: A finite algorithm has no beginning and no ending.", ["True", "False"], 1],
      ["5. What happens when an effective algorithm is followed?", ["A. The problem should be solved", "B. The instructions become confusing", "C. The steps are performed randomly", "D. The process continues endlessly"], 0],
      ["6. Which key point means that every step of an algorithm is easy to understand?", ["A. Ordered", "B. Finite", "C. Effective" ,"D. Clear"], 0],
      ["7. What does it mean when an algorithm is ordered?", ["A. Steps are arranged randomly", "B. Steps are arranged in the correct sequence", "C. Steps are difficult to follow" ,"D. Steps have no specific order"], 1],
      ["8. 4. What does finite mean in an algorithm?", ["A. It has unlimited steps", "B. It has confusing instructions", "C. It has a beginning and an end" ,"D. It has no final result"], 2],
      ["9. What makes an algorithm effective?", ["A. It solves the problem by following the steps", "B. It uses complicated instructions", "C. It contains unnecessary steps" ,"D. It has no specific purpose"], 0],
      ["10. Why is it important for an algorithm to be effective?", ["A. To ensure the steps accomplish the intended task", "B. To make the instructions longer", "C. To make the process more confusing" ,"D. To avoid following the instructions"], 0]
    ]
  },
  {
    id: "Flowchart", title: "Flowchart Basics", emoji: "📊", duration: "15 min",
    summary: "Visual representation of an algorithm using standardized symbols.",
    lesson: "Flowcharts is a Graphical representation of an algorithm. It uses standardized symbols connected by arrows to show the sequence of steps in solving a problem or completing a task.",
    points: ["Plan the program before coding.", "Understand the sequence of steps.", "Identify errors more easily.", "Improve communication among programmers.", "Make programs easier to maintain and update."],
    questions: [
      ["1. What is a flowchart?", ["A. Computer hardware", "B. Graphical algorithm representation", "C. Programming language", "D. Computer application"], 1],
      ["2. What is the importance of a flowchart?", ["A. Decorate programs", "B. Replace coding", "C. Plan before coding", "D. Increase computer speed"], 2],
      ["3. How does a flowchart help programmers?", ["A. Understand step sequences", "B. Repair computers", "C. Design hardware", "D. Install software"], 0],
      ["4. What symbol represents Start and End?", ["A. Rectangle", "B. Diamond", "C. Oval", "D. Parallelogram"], 2],
      ["5. What symbol represents an action or instruction?", ["A. Diamond", "B. Rectangle", "C. Oval", "D. Arrow"], 1],
      ["6. What symbol represents Input and Output?", ["A. Oval", "B. Diamond", "C. Rectangle", "D. Parallelogram"], 3],
      ["7. What symbol represents a condition or question?", ["A. Diamond", "B. Oval", "C. Rectangle", "D. Arrow"], 0],
      ["8. What is the purpose of a Flowline?", ["A. Show input", "B. Show direction of progress", "C. End the program", "D. Connect pages"], 1],
      ["9. What is the purpose of a Connector?", ["A. Display output", "B. Show decisions", "C. Connect flowchart parts", "D. Start a process"], 2],
      ["10. What happens if the water is not boiling yet?", ["A. Pour it immediately", "B. Stir the coffee", "C. Turn off the heat", "D. Wait until it boils"], 3]  
    ]
  },
  {
    id: "Coding", title: " Introduction to Coding", emoji: "👾", duration: "18 min",
    summary: "An introduction to the fundamentals of coding and programming.",
    lesson: "Coding - Coding is the process of writing instructions using a programming language so that a computer can perform a specific task.",
    points: ["Solves Problems – Helps create solutions to different problems through computer programs.", "Develops Critical Thinking – Improves logical thinking and problem-solving skills.", "Creates Applications – Allows people to develop websites, mobile apps, and computer software.", "Improves Creativity – Gives people the opportunity to turn their ideas into working programs.","Automates Tasks – Helps computers perform repetitive tasks faster and more efficiently."],
    questions: [
      [
      ["1. What is coding?", ["A. Writing instructions using a programming language", "B. Repairing computer hardware", "C. Designing computer parts", "D. Browsing the internet"], 0],
      ["2. What is the main purpose of coding?", ["A. To decorate websites", "B. To give instructions to computers", "C. To increase screen brightness", "D. To clean computer files"], 1],
      ["3. Which of the following is an example of a programming language?", ["A. Microsoft Word", "B. Google Chrome", "C. Python", "D. Windows Explorer"], 2],
      ["4. Why is coding important in solving problems?", ["A. It creates solutions through computer programs", "B. It makes computers heavier", "C. It removes computer applications", "D. It slows down computer processes"], 0],
      ["5. How does coding develop critical thinking?", ["A. By avoiding difficult tasks", "B. By memorizing random words", "C. By improving logical thinking and problem-solving skills", "D. By reducing creativity"], 2],
      ["6. What can people create using coding?", ["A. Only computer keyboards", "B. Websites, mobile applications, and software", "C. Only computer monitors", "D. Electrical wires"], 1],
      ["7. How does coding help automate tasks?", ["A. It makes people repeat tasks manually", "B. It removes all computer programs", "C. It makes tasks more complicated", "D. It allows computers to perform repetitive tasks automatically"], 3],
      ["8. How does coding improve creativity?", ["A. By limiting people's ideas", "B. By allowing people to turn their ideas into working programs", "C. By preventing people from creating applications", "D. By removing programming languages"], 1],
      ["9. Which of the following is a career related to coding?", ["A. Software Developer", "B. Professional Athlete", "C. Chef", "D. Painter"], 0],
      ["10. What is one major benefit of learning coding?", ["A. It eliminates the need for technology", "B. It prevents people from using computers", "C. It develops useful skills and provides career opportunities", "D. It makes computer programs unnecessary"], 2]
]
    ]
  },
  {
    id: "Programming", title: "Introduction to Programming", emoji: "🛠️", duration: "16 min",
    summary: "Programming is the process of creating computer programs using programming languages to instruct computers on how to perform specific tasks.",
    lesson: "Programming is a complete process of designing, writing, testing, debugging, and maintaining computer programs. It involves using programming languages to create instructions that a computer can understand and execute. Programming allows developers to build software applications, websites, games, and other digital solutions.",
    points: ["Solves Problems – Helps people develop computer programs that provide solutions to real-world problems.", "Develops Critical Thinking – Improves logical thinking, analysis, and problem-solving skills.", "Creates Applications – Allows developers to build websites, mobile apps, games, and computer software.", "Improves Creativity – Gives people the opportunity to turn their ideas into useful and working programs.","Improves Creativity – Gives people the opportunity to turn their ideas into useful and working programs."],
    questions: [
      [
      ["1. What is programming?", ["A. Playing computer games", "B. Designing, writing, testing, and maintaining computer programs", "C. Browsing the internet", "D. Repairing computer hardware"], 1],
      ["2. What is the main purpose of programming?", ["A. To give computers instructions to perform tasks", "B. To decorate computer screens", "C. To increase internet speed", "D. To repair computer parts"], 0],
      ["3. Which of the following can be created through programming?", ["A. Websites", "B. Mobile applications", "C. Computer games", "D. All of the above"], 3],
      ["4. What does testing mean in programming?", ["A. Changing the computer's appearance", "B. Checking if a program works correctly", "C. Deleting program files", "D. Turning off the computer"], 1],
      ["5. What is debugging?", ["A. Finding and fixing errors in a program", "B. Creating a computer virus", "C. Installing applications", "D. Designing a website logo"], 0],
      ["6. How does programming help solve problems?", ["A. By making computers slower", "B. By removing the need for technology", "C. By creating digital solutions", "D. By limiting computer functions"], 2],
      ["7. Which skills can programming develop?", ["A. Logical thinking", "B. Problem-solving", "C. Creativity", "D. All of the above"], 3],
      ["8. What is the role of a programming language?", ["A. To clean computer files", "B. To write instructions that computers can understand", "C. To connect computer cables", "D. To protect computer screens"], 1],
      ["9. Why is maintaining a program important?", ["A. To keep it updated and working properly", "B. To make it impossible to use", "C. To remove all its features", "D. To stop it from running"], 0],
      ["10. What is one major benefit of learning programming?", ["A. It removes the need for education", "B. It prevents people from using technology", "C. It provides useful skills and career opportunities", "D. It makes every task difficult"], 2]
]
    ]
  },
  {
    id: "Code", title: "What is Code?", emoji: "💻", duration: "14 min",
    summary: "A code is a set of Instructions.",
    lesson: "Code is a set of instructions written in a programming language that tells a computer how to perform specific tasks. It is the foundation of software applications, websites, and digital systems. Code can be written in various programming languages, each with its own syntax and rules. It allows developers to create functionality, manipulate data, and control the behavior of computer programs.",
    points: ["Gives Instructions to Computers – Tells computers what actions to perform and how to complete specific tasks.", "Builds Software and Applications – Provides the instructions needed to create websites, mobile apps, games, and software.", "Controls Program Functions – Determines how a computer program behaves and responds to user actions.","Processes and Manages Data – Allows programs to store, organize, calculate, and manipulate information.","Solves Problems – Helps developers create instructions that address different problems through technology."],
    questions: [
      [
      ["1. What is code?", ["A. A computer device", "B. A set of instructions written in a programming language", "C. A type of hardware", "D. An internet connection"], 1],
      ["2. What is the main purpose of code?", ["A. To tell computers how to perform specific tasks", "B. To decorate computer screens", "C. To increase internet speed", "D. To repair computer hardware"], 0],
      ["3. What is the foundation of software applications and websites?", ["A. Hardware", "B. Electricity", "C. Code", "D. Computer monitors"], 2],
      ["4. What are programming languages used for?", ["A. Cleaning computer files", "B. Writing instructions that computers can execute", "C. Connecting computer cables", "D. Designing keyboards"], 1],
      ["5. What does syntax refer to in programming? ", ["A. The rules and structure of writing code", "B. The computer's physical parts", "C. The speed of the internet", "D. The size of a computer screen"], 0],
      ["6. What can developers create using code?", ["A. Websites", "B. Mobile applications", "C. Digital systems", "D. All of the above"], 3],
      ["7. What does code allow developers to manipulate?", ["A. Computer screens", "B. Electrical wires", "C. Data", "D. Computer keyboards"], 2],
      ["8. How does code control a computer program?", ["A. By changing its physical appearance", "B. By defining its functions and behavior", "C. By removing its instructions", "D. By turning off the computer"], 1],
      ["9. Why is code important in digital systems?", ["A. It provides instructions that make them work", "B. It replaces all computer hardware", "C. It prevents computers from processing data", "D. It removes the need for software"], 0],
      ["10. What is one major benefit of learning code?", ["A. It prevents people from using technology", "B. It makes computers unnecessary", "C. It helps people understand and create digital technologies", "D. It eliminates programming languages"], 2]
]
    ]
  }
];

function makeInitialData() {
  // Seed the demo student so its credentials work on first visit.
  return {
    users: {
      [DEMO_STUDENT.email]: {
        email: DEMO_STUDENT.email,
        password: DEMO_STUDENT.password,
        name: DEMO_STUDENT.name,
        role: "student",
        completed: [],
        correctAnswers: 0
      }
    },
    logins: []
  };
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.users && Array.isArray(saved.logins)) {
      // Add the demo student if older saved data does not contain it.
      if (!saved.users[DEMO_STUDENT.email]) {
        saved.users[DEMO_STUDENT.email] = makeInitialData().users[DEMO_STUDENT.email];
      }
      return saved;
    }
  } catch (error) {
    console.warn("Could not read saved demo data.", error);
  }
  const freshData = makeInitialData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(freshData));
  return freshData;
}

let data = loadData();
let currentUser = null;
let selectedRole = "student";
let activeModule = null;
let questionIndex = 0;
let quizScore = 0;
let answerLocked = false;
let toastTimer;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function formatTime(dateString) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dateString));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function chooseRole(role) {
  selectedRole = role;
  document.querySelectorAll(".role-option").forEach(button => {
    const selected = button.dataset.role === role;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-selected", String(selected));
  });
  document.getElementById("demoCredentials").textContent = role === "student"
    ? `${DEMO_STUDENT.email} · ${DEMO_STUDENT.password}`
    : `${DEMO_ADMIN.email} · ${DEMO_ADMIN.password}`;
  document.getElementById("loginError").textContent = "";
}

function signIn(event) {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim().toLowerCase();
  const password = document.getElementById("passwordInput").value;
  let account;

  if (selectedRole === "admin") {
    if (email === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      account = { ...DEMO_ADMIN, role: "admin" };
    }
  } else {
    const storedStudent = data.users[email];
    if (storedStudent && storedStudent.role === "student" && storedStudent.password === password) {
      account = storedStudent;
    }
  }

  if (!account) {
    document.getElementById("loginError").textContent =
      selectedRole === "admin"
        ? "The admin email or password is incorrect."
        : "The student email or password is incorrect.";
    return;
  }

  currentUser = account;
  if (currentUser.role === "student") {
    currentUser.completed ||= [];
    currentUser.correctAnswers ||= 0;
  }

  data.logins.unshift({
    email: currentUser.email,
    name: currentUser.name,
    role: currentUser.role,
    time: new Date().toISOString()
  });
  saveData();

  document.getElementById("loginOverlay").classList.add("hidden");
  document.getElementById("loginForm").reset();
  renderApp();
  showToast(`Welcome, ${currentUser.name.split(" ")[0]}!`);
}

function renderModuleCard(module) {
  const complete = currentUser.completed.includes(module.id);
  return `
    <article class="module-card" role="button" tabindex="0" data-module="${module.id}" aria-label="Open ${escapeHTML(module.title)}">
      <div class="module-card-top">
        <span class="module-emoji" aria-hidden="true">${module.emoji}</span>
        <span class="module-status ${complete ? "done" : ""}">${complete ? "✓ COMPLETED" : "READY TO LEARN"}</span>
      </div>
      <h3>${escapeHTML(module.title)}</h3>
      <p>${escapeHTML(module.summary)}</p>
      <div class="module-card-footer"><span>${module.duration} · 10 questions</span><span class="module-arrow">→</span></div>
    </article>`;
}

function renderModules() {
  const cards = modules.map(renderModuleCard).join("");
  document.getElementById("dashboardModules").innerHTML = cards;
  document.getElementById("allModules").innerHTML = cards;
}

function renderStudentHistory(target, limit = Infinity) {
  const entries = data.logins.filter(item => item.email === currentUser.email).slice(0, limit);
  document.getElementById(target).innerHTML = entries.length
    ? entries.map(item => `<tr><td>${escapeHTML(formatTime(item.time))}</td><td>${escapeHTML(item.email)}</td><td><span class="status-pill">● Successful</span></td></tr>`).join("")
    : `<tr class="empty-row"><td colspan="3">Your sign-ins will appear here.</td></tr>`;
}

function renderAdminHistory(target, limit = Infinity) {
  const entries = data.logins.filter(item => item.role === "student").slice(0, limit);
  document.getElementById(target).innerHTML = entries.length
    ? entries.map(item => `<tr><td>${escapeHTML(formatTime(item.time))}</td><td>${escapeHTML(item.name)}</td><td>${escapeHTML(item.email)}</td><td><span class="status-pill">● Successful</span></td></tr>`).join("")
    : `<tr class="empty-row"><td colspan="4">No student sign-ins have been recorded.</td></tr>`;
}

function renderFullHistory() {
  const isAdmin = currentUser.role === "admin";
  document.getElementById("historyDescription").textContent = isAdmin
    ? "A timestamped record of student sign-ins in this browser."
    : "A timestamped record of your recent sign-ins.";
  document.getElementById("fullHistoryHead").innerHTML = isAdmin
    ? "<tr><th>DATE &amp; TIME</th><th>STUDENT</th><th>EMAIL</th><th>STATUS</th></tr>"
    : "<tr><th>DATE &amp; TIME</th><th>ACCOUNT</th><th>STATUS</th></tr>";

  const entries = data.logins.filter(item => isAdmin ? item.role === "student" : item.email === currentUser.email);
  const columns = isAdmin ? 4 : 3;
  document.getElementById("fullHistory").innerHTML = entries.length
    ? entries.map(item => isAdmin
      ? `<tr><td>${escapeHTML(formatTime(item.time))}</td><td>${escapeHTML(item.name)}</td><td>${escapeHTML(item.email)}</td><td><span class="status-pill">● Successful</span></td></tr>`
      : `<tr><td>${escapeHTML(formatTime(item.time))}</td><td>${escapeHTML(item.email)}</td><td><span class="status-pill">● Successful</span></td></tr>`
    ).join("")
    : `<tr class="empty-row"><td colspan="${columns}">No sign-in activity to show yet.</td></tr>`;
}

function renderApp() {
  const isAdmin = currentUser.role === "admin";
  document.getElementById("roleBadge").textContent = isAdmin ? "Administrator" : "Student";
  document.getElementById("userAvatar").textContent = currentUser.name.charAt(0).toUpperCase();
  document.getElementById("welcomeTitle").textContent = `Welcome back, ${currentUser.name.split(" ")[0]}!`;
  document.getElementById("welcomeSubtitle").textContent = isAdmin
    ? "Here’s what’s happening in your learning community."
    : "Ready to make progress today?";
  document.getElementById("studentDashboard").classList.toggle("hidden", isAdmin);
  document.getElementById("adminDashboard").classList.toggle("hidden", !isAdmin);
  document.querySelector(".student-only").classList.toggle("hidden", isAdmin);

  if (isAdmin) {
    const students = Object.values(data.users).filter(user => user.role === "student");
    document.getElementById("totalStudents").textContent = students.length;
    document.getElementById("adminCompleted").textContent =
      students.reduce((sum, student) => sum + (student.completed || []).length, 0);
    document.getElementById("studentLogins").textContent =
      data.logins.filter(item => item.role === "student").length;
    renderAdminHistory("adminRecentHistory", 6);
  } else {
    const progress = Math.round(currentUser.completed.length / modules.length * 100);
    document.getElementById("progressNumber").textContent = `${progress}%`;
    document.getElementById("ringValue").textContent = `${progress}%`;
    document.getElementById("progressRing").style.background =
      `conic-gradient(var(--purple) ${progress}%, #efeff6 0)`;
    document.getElementById("progressRing").setAttribute("aria-label", `Overall progress: ${progress}%`);
    document.getElementById("completedCount").textContent = currentUser.completed.length;
    document.getElementById("correctCount").textContent = currentUser.correctAnswers;
    document.getElementById("progressHint").textContent = progress === 100
      ? "All modules complete — amazing!"
      : progress > 0 ? "You’re building great momentum" : "Your journey starts here";
    renderModules();
    renderStudentHistory("studentRecentHistory", 4);
  }
  showView("dashboard");
}

function showView(name) {
  document.querySelectorAll(".view").forEach(view =>
    view.classList.toggle("active", view.id === `${name}View`)
  );
  document.querySelectorAll(".nav-link").forEach(button =>
    button.classList.toggle("active", button.dataset.view === name)
  );
  const labels = { dashboard: "Dashboard", modules: "Learning modules", history: "Login history" };
  document.getElementById("breadcrumbPage").textContent = labels[name];
  if (name === "modules" && currentUser.role === "student") renderModules();
  if (name === "history") renderFullHistory();
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModule(id) {
  if (currentUser.role !== "student") return;
  activeModule = modules.find(module => module.id === id);
  if (!activeModule) return;
  document.getElementById("moduleModal").classList.remove("hidden");
  renderLesson();
  document.getElementById("closeModal").focus();
}

function renderLesson() {
  document.getElementById("modalContent").innerHTML = `
    <div class="modal-kicker">PROGRAMMING MODULE · 10 QUESTIONS</div>
    <h2 class="modal-title" id="modalTitle">${activeModule.emoji} ${escapeHTML(activeModule.title)}</h2>
    <p class="muted">${escapeHTML(activeModule.summary)}</p>
    <div class="lesson-box">
      <strong>Read the lesson</strong>
      <p class="lesson-copy">${escapeHTML(activeModule.lesson)}</p>
      <ul>${activeModule.points.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
    </div>
    <button id="startQuiz" class="primary-button" type="button">I’ve read this — start activity →</button>
    ${currentUser.completed.includes(activeModule.id) ? '<p class="quiz-feedback good">✓ You completed this module. Take the activity again to practice.</p>' : ""}
  `;
  document.getElementById("startQuiz").addEventListener("click", startQuiz);
}

function startQuiz() {
  questionIndex = 0;
  quizScore = 0;
  answerLocked = false;
  renderQuestion();
}

function renderQuestion() {
  const question = activeModule.questions[questionIndex];
  document.getElementById("modalContent").innerHTML = `
    <div class="modal-kicker">FLASHCARD ACTIVITY · QUESTION ${questionIndex + 1} OF 10</div>
    <h2 class="modal-title" id="modalTitle">${escapeHTML(activeModule.title)}</h2>
    <div class="quiz-card">
      <div class="quiz-question">${escapeHTML(question[0])}</div>
      <div class="answer-list">
        ${question[1].map((option, index) => `<button class="answer-option" type="button" data-answer="${index}">${escapeHTML(option)}</button>`).join("")}
      </div>
      <p id="quizFeedback" class="quiz-feedback" aria-live="polite">Choose the best answer.</p>
      <div class="quiz-controls">
        <span class="muted">Score: ${quizScore}</span>
        <button id="nextQuestion" class="primary-button hidden" type="button">${questionIndex === 9 ? "See results" : "Next question →"}</button>
      </div>
    </div>
  `;
  document.querySelectorAll(".answer-option").forEach(button =>
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer)))
  );
  document.getElementById("nextQuestion").addEventListener("click", advanceQuiz);
}

function selectAnswer(choice) {
  if (answerLocked) return;
  answerLocked = true;
  const question = activeModule.questions[questionIndex];
  const options = [...document.querySelectorAll(".answer-option")];
  const feedback = document.getElementById("quizFeedback");

  options.forEach((button, index) => {
    button.disabled = true;
    if (index === question[2]) button.classList.add("correct");
    if (index === choice && choice !== question[2]) button.classList.add("incorrect");
  });

  if (choice === question[2]) {
    quizScore++;
    feedback.textContent = "Correct — nice work!";
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Not quite. The correct answer is: ${question[1][question[2]]}`;
    feedback.classList.add("bad");
  }
  document.getElementById("nextQuestion").classList.remove("hidden");
}

function advanceQuiz() {
  if (questionIndex < 9) {
    questionIndex++;
    answerLocked = false;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  // A score of at least 7 out of 10 marks a module as complete.
  currentUser.correctAnswers += quizScore;
  const passed = quizScore >= 7;
  if (passed && !currentUser.completed.includes(activeModule.id)) {
    currentUser.completed.push(activeModule.id);
  }
  saveData();
  renderApp();

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-kicker">ACTIVITY COMPLETE</div>
    <h2 class="modal-title" id="modalTitle">${passed ? "🎉 Great work!" : "Keep practicing!"}</h2>
    <div class="lesson-box">
      You answered <strong>${quizScore} of 10</strong> questions correctly.
      ${passed
        ? "<p class='lesson-copy'>This module is now marked complete. Keep going!</p>"
        : "<p class='lesson-copy'>Review the lesson and try again. You need at least 7 correct answers to complete this module.</p>"}
    </div>
    <div class="quiz-controls">
      <button id="closeResults" class="secondary-button" type="button">Close</button>
      <button id="retryQuiz" class="primary-button" type="button">Try again</button>
    </div>
  `;
  document.getElementById("closeResults").addEventListener("click", closeModule);
  document.getElementById("retryQuiz").addEventListener("click", startQuiz);
}

function closeModule() {
  document.getElementById("moduleModal").classList.add("hidden");
  activeModule = null;
}

function signOut() {
  currentUser = null;
  document.getElementById("loginForm").reset();
  document.getElementById("loginError").textContent = "";
  document.getElementById("loginOverlay").classList.remove("hidden");
  document.getElementById("sidebar").classList.remove("open");
}

document.querySelectorAll(".role-option").forEach(button =>
  button.addEventListener("click", () => chooseRole(button.dataset.role))
);
document.getElementById("loginForm").addEventListener("submit", signIn);
document.getElementById("logoutButton").addEventListener("click", signOut);
document.getElementById("menuButton").addEventListener("click", () =>
  document.getElementById("sidebar").classList.toggle("open")
);
document.getElementById("closeModal").addEventListener("click", closeModule);
document.getElementById("moduleModal").addEventListener("click", event => {
  if (event.target.id === "moduleModal") closeModule();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.getElementById("moduleModal").classList.contains("hidden")) {
    closeModule();
  }
  const card = event.target.closest?.(".module-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openModule(card.dataset.module);
  }
});

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-view]");
  if (nav) showView(nav.dataset.view);

  const goButton = event.target.closest("[data-go]");
  if (goButton) showView(goButton.dataset.go);

  const moduleCard = event.target.closest("[data-module]");
  if (moduleCard) openModule(moduleCard.dataset.module);
});

document.getElementById("dateLabel").textContent =
  new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" })
    .format(new Date()).toUpperCase();

chooseRole("student");