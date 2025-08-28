// =================== Part 1: Basics ===================
document.getElementById("checkBasics").addEventListener("click", () => {
  const name = document.getElementById("nameInput").value;
  const age = parseInt(document.getElementById("ageInput").value);
  let message = "";

  if (!name || isNaN(age)) {
    message = "⚠️ Please enter valid name and age!";
  } else if (age < 18) {
    message = `👋 Hello ${name}, you're a young explorer!`;
  } else if (age < 40) {
    message = `💪 Hey ${name}, you're in the prime of your life!`;
  } else {
    message = `🌟 Greetings ${name}, full of wisdom and experience!`;
  }

  document.getElementById("basicsOutput").textContent = message;
});

// =================== Part 2: Functions ===================
function addNumbers() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  document.getElementById("calcOutput").textContent = `Result: ${n1 + n2}`;
}

function multiplyNumbers() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  document.getElementById("calcOutput").textContent = `Result: ${n1 * n2}`;
}

function formatString() {
  const str = document.getElementById("stringInput").value;
  document.getElementById("stringOutput").textContent =
    `Uppercase: ${str.toUpperCase()} | Length: ${str.length}`;
}

// =================== Part 3: Loops ===================
document.getElementById("showNumbers").addEventListener("click", () => {
  let numbers = "";
  for (let i = 1; i <= 10; i++) {
    numbers += i + " ";
  }
  document.getElementById("numbersOutput").textContent = numbers;
});

document.getElementById("generateTable").addEventListener("click", () => {
  const tableList = document.getElementById("tableOutput");
  tableList.innerHTML = "";
  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.textContent = `5 × ${i} = ${5 * i}`;
    tableList.appendChild(li);
  }
});

// =================== Part 4: DOM ===================
// To-Do List
document.getElementById("addTodo").addEventListener("click", () => {
  const task = document.getElementById("todoInput").value.trim();
  if (task) {
    const li = document.createElement("li");
    li.textContent = task;

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";
    delBtn.addEventListener("click", () => li.remove());

    li.appendChild(delBtn);
    document.getElementById("todoList").appendChild(li);
    document.getElementById("todoInput").value = "";
  }
});

// Quote Generator
const quotes = [
  "🌟 Believe in yourself and all that you are.",
  "🔥 Success is not for the lazy.",
  "💡 Learning never exhausts the mind.",
  "🚀 Dream big, work hard, stay focused.",
  "✨ Every day is a new opportunity."
];
document.getElementById("newQuote").addEventListener("click", () => {
  const index = Math.floor(Math.random() * quotes.length);
  document.getElementById("quoteOutput").textContent = quotes[index];
});

// Countdown
document.getElementById("startCountdown").addEventListener("click", () => {
  let time = parseInt(document.getElementById("countdownInput").value);
  const display = document.getElementById("countdownDisplay");

  if (isNaN(time) || time <= 0) {
    display.textContent = "⚠️ Enter a valid number!";
    return;
  }

  display.textContent = "";
  const interval = setInterval(() => {
    display.textContent = `⏳ ${time} seconds left...`;
    time--;

    if (time < 0) {
      clearInterval(interval);
      display.textContent = "🎉 Time's up!";
    }
  }, 1000);
});


