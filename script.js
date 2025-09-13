// Selectors
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");

// Resize canvas
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let tasks = [];
let confetti = [];

// Add Task
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const date = taskDate.value;
  if (text === "") return;

  const task = { text, date, completed: false };
  tasks.push(task);
  taskInput.value = "";
  taskDate.value = "";
  renderTasks();
});

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text} ${task.date ? <small>📅 ${task.date}</small> : ""}</span>
      <div>
        <button class="complete-btn">✔</button>
        <button class="edit-btn">✏</button>
        <button class="delete-btn">🗑</button>
      </div>
    `;

    // Buttons
    li.querySelector(".complete-btn").addEventListener("click", () => {
      task.completed = !task.completed;
      if (task.completed) launchConfetti();
      renderTasks();
    });
    li.querySelector(".edit-btn").addEventListener("click", () => {
      const newText = prompt("Edit your task:", task.text);
      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        renderTasks();
      }
    });
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    taskList.appendChild(li);
  });
  updateProgress();
}

// Clear All
clearAllBtn.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});

// Progress Update
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total ? (completed / total) * 100 : 0;

  progressBar.style.width = percent + "%";
  progressText.textContent = ${completed} of ${total} tasks completed;

  progressBar.classList.remove("low", "medium", "high");
  if (percent <= 30) progressBar.classList.add("low");
  else if (percent <= 70) progressBar.classList.add("medium");
  else progressBar.classList.add("high");
}

// Confetti Effect
function launchConfetti() {
  for (let i = 0; i < 50; i++) {
    confetti.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 0.5 + 0.5,
      color: hsl(${Math.random() * 360}, 100%, 50%)
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confetti.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, false);
    ctx.fillStyle = c.color;
    ctx.fill();
    c.y += c.d * 5;
    if (c.y > confettiCanvas.height) confetti.splice(i, 1);
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();