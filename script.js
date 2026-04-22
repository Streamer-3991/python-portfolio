const displayName = document.getElementById("displayName");
const displayGrade = document.getElementById("displayGrade");
const profileImage = document.getElementById("profileImage");

const nameInput = document.getElementById("nameInput");
const gradeInput = document.getElementById("gradeInput");
const photoInput = document.getElementById("photoInput");
const saveProfileBtn = document.getElementById("saveProfileBtn");

const fibInput = document.getElementById("fibInput");
const generateFibBtn = document.getElementById("generateFibBtn");
const fibResult = document.getElementById("fibResult");
const openFibonacciBtn = document.getElementById("openFibonacciBtn");
const fibonacciSection = document.getElementById("fibonacciSection");

const defaultName = "Manuel Chavarro";
const defaultGrade = "12th";
const defaultPhoto = "img/profile.jpg";

function loadProfile() {
  const savedName = localStorage.getItem("portfolioName") || defaultName;
  const savedGrade = localStorage.getItem("portfolioGrade") || defaultGrade;
  const savedPhoto = localStorage.getItem("portfolioPhoto") || defaultPhoto;

  displayName.textContent = savedName;
  displayGrade.textContent = savedGrade;
  profileImage.src = savedPhoto;

  nameInput.value = savedName;
  gradeInput.value = savedGrade;
  photoInput.value = savedPhoto;
}

function saveProfile() {
  const name = nameInput.value.trim() || defaultName;
  const grade = gradeInput.value.trim() || defaultGrade;
  const photo = photoInput.value.trim() || defaultPhoto;

  localStorage.setItem("portfolioName", name);
  localStorage.setItem("portfolioGrade", grade);
  localStorage.setItem("portfolioPhoto", photo);

  displayName.textContent = name;
  displayGrade.textContent = grade;
  profileImage.src = photo;

  alert("Profile saved successfully.");
}

function fibonacci(n) {
  const sequence = [];
  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    sequence.push(a);
    let next = a + b;
    a = b;
    b = next;
  }

  return sequence;
}

function generateSequence() {
  const n = parseInt(fibInput.value);

  if (isNaN(n) || n <= 0) {
    fibResult.textContent = "Please enter a valid number greater than 0.";
    return;
  }

  const sequence = fibonacci(n);
  fibResult.textContent = sequence.join(", ");
}

function createParticles() {
  const particlesContainer = document.getElementById("particles");

  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");
    particle.classList.add("particle");

    const size = Math.random() * 5 + 3;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 8;
    const delay = Math.random() * 8;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    particlesContainer.appendChild(particle);
  }
}

saveProfileBtn.addEventListener("click", saveProfile);
generateFibBtn.addEventListener("click", generateSequence);

openFibonacciBtn.addEventListener("click", () => {
  fibonacciSection.scrollIntoView({ behavior: "smooth" });
});

loadProfile();
createParticles();