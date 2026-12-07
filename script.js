
// 1. TYPING ANIMATION

const typing = document.getElementById("typing");

const words = [
    "Web Designer",
    "CCA Student",
    "Frontend Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const word = words[wordIndex];

    typing.textContent = word.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > word.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex < 0) {
            charIndex = 0;
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// 2. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});


// 3. DARK AND LIGHT THEME

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
    document.body.classList.toggle("light", theme === "light");
    themeBtn.textContent = theme === "light" ? "☾" : "☀";
}

const savedTheme = localStorage.getItem("jagbirTheme") || "dark";
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("light")
        ? "dark"
        : "light";

    applyTheme(newTheme);
    localStorage.setItem("jagbirTheme", newTheme);
});


// 4. SCROLL REVEAL

const revealItems = document.querySelectorAll(
    ".heading, .about-card, .detail, .skill-card, " +
    ".project-card, .education-card, .contact-info, #contactForm"
);

revealItems.forEach(item => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealItems.forEach(item => revealObserver.observe(item));


// 5. SKILL BAR ANIMATION

const bars = document.querySelectorAll(".progress span");

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width;
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

bars.forEach(bar => skillObserver.observe(bar));


// 6. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
    }

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email.";
        return;
    }

    formStatus.textContent =
        "Thank you, " + name +
        "! Your form is validated. Connect a backend to receive messages.";

    contactForm.reset();
});


// 7. BACK TO TOP

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 400);
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 8. FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Welcome to Jagbir Singh's Portfolio!");

const result = document.getElementById("result");
const previous = document.getElementById("previous");

let current = "0";
let stored = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
    result.value = current;
}

function formatNumber(number) {
    return String(Number(number.toPrecision(12)));
}

// Add numbers
function addNumber(number) {
    if (resetNext) {
        current = number;
        resetNext = false;
    } else if (current === "0") {
        current = number;
    } else {
        current += number;
    }

    updateDisplay();
}

// Add decimal
function addDecimal() {
    if (resetNext) {
        current = "0";
        resetNext = false;
    }

    if (!current.includes(".")) {
        current += ".";
    }

    updateDisplay();
}

// Choose operator
function chooseOperator(op) {
    if (current === "Error") return;

    if (operator && !resetNext) {
        calculate();
    }

    stored = Number(current);
    operator = op;
    previous.textContent = current + " " + op;
    resetNext = true;
}

// Perform calculation
function calculate() {
    if (stored === null || !operator || current === "Error") return;

    const first = stored;
    const second = Number(current);
    let answer;

    switch (operator) {
        case "+":
            answer = first + second;
            break;

        case "-":
            answer = first - second;
            break;

        case "*":
            answer = first * second;
            break;

        case "/":
            if (second === 0) {
                current = "Error";
                previous.textContent = "Cannot divide by zero";
                stored = null;
                operator = null;
                resetNext = true;
                updateDisplay();
                return;
            }
            answer = first / second;
            break;
    }

    if (!Number.isFinite(answer)) {
        current = "Error";
    } else {
        previous.textContent = first + " " + operator + " " + second + " =";
        current = formatNumber(answer);
    }

    stored = null;
    operator = null;
    resetNext = true;
    updateDisplay();
}

// Percentage
function percentage() {
    if (current === "Error") return;

    current = formatNumber(Number(current) / 100);
    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    current = "0";
    stored = null;
    operator = null;
    resetNext = false;
    previous.textContent = "";
    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (resetNext || current === "Error") {
        current = "0";
        resetNext = false;
    } else {
        current = current.length > 1
            ? current.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

// Button events
document.querySelector(".buttons").addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    switch (action) {
        case "number":
            addNumber(value);
            break;

        case "decimal":
            addDecimal();
            break;

        case "operator":
            chooseOperator(value);
            break;

        case "calculate":
            calculate();
            break;

        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "percent":
            percentage();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        addNumber(key);
    } else if (key === ".") {
        addDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "%") {
        percentage();
    }
});

updateDisplay();
