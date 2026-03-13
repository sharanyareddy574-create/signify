// ==========================
// Modal Handling
// ==========================
const modal = document.getElementById("modelsModal");
const btn = document.getElementById("tryBtn");
const span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
  modal.style.display = "block";
}
span.onclick = function() {
  modal.style.display = "none";
}
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// ==========================
// Navigation
// ==========================
function openSignToText() {
  window.location.href = "pages/signToText.html"; // Opens camera page
}

function opentextToSign() {
  modal.style.display = "none";
  const section = document.getElementById("textToSignSection");
  section.style.display = "block";
  section.scrollIntoView({ behavior: "smooth" });
}

// ==========================
// Emergency Section JS
// ==========================
function openEmergency() {
  const section = document.getElementById("emergencySection");
  section.style.display = "block";
  section.scrollIntoView({ behavior: "smooth" });
}

const emergencyBtn = document.getElementById("emergencyBtn");
emergencyBtn.addEventListener("click", () => {
  alert("🚨 Emergency Triggered! Notify relevant contacts immediately.");
  // Replace this with API/email/SMS later
});

// ==========================
// Text-to-Sign Logic
// ==========================
const wordGifs = {
  "thank you": "https://media.tenor.com/iz46FDU45NkAAAAM/thank-you-thx.gif",
  "happy": "https://media1.tenor.com/m/eK0a2rxh1mIAAAAC/happy-deaf.gif",
  "applause": "https://media1.tenor.com/m/Plh8Wf5ev84AAAAC/applause-deaf.gif",
  "wonderful": "https://media1.tenor.com/m/FAX5vVK9x0MAAAAC/wonderful-simax.gif",
  "how are you": "https://media.tenor.com/fbqREsHDLSYAAAA1/how-are-you-deaf.webp"
};

const input = document.getElementById("textInput");
const button = document.getElementById("convertBtn");
const output = document.getElementById("signOutput");

button.addEventListener("click", () => {
  const text = input.value.trim().toLowerCase();
  output.innerHTML = "";

  if (text.length === 0) {
    alert("Please type something!");
    return;
  }

  if (wordGifs[text]) {
    const img = document.createElement("img");
    img.src = wordGifs[text];
    img.alt = text;
    img.className = "sign-gif";
    output.appendChild(img);
  } else {
    output.innerHTML = "<p style='color:#fff;'>No GIF available for this word yet!</p>";
  }
});

// =====================
// Learning Mode JS
// =====================

// Reference to Learning Mode section
const learningSection = document.getElementById("learningModeSection");

// Big A-Z image (already in HTML), so no need to generate here

// Letters A-Z
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Reference to container where checkboxes will appear
const letterContainer = document.getElementById("letterCheckboxes");

// Clear previous content just in case
letterContainer.innerHTML = "";

// Generate checkboxes dynamically
letters.forEach(letter => {
  const wrapper = document.createElement("label");
  wrapper.style.display = "flex";
  wrapper.style.alignItems = "center";
  wrapper.style.gap = "5px";
  wrapper.style.fontSize = "1.1rem";
  wrapper.style.cursor = "pointer";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = letter;
  checkbox.className = "letter-checkbox";

  const text = document.createElement("span");
  text.innerText = letter;

  wrapper.appendChild(checkbox);
  wrapper.appendChild(text);

  letterContainer.appendChild(wrapper);
});

// Track checked letters for progress
const checkedLetters = new Set();
document.querySelectorAll(".letter-checkbox").forEach(cb => {
  cb.addEventListener("change", (e) => {
    if (e.target.checked) {
      checkedLetters.add(e.target.value);
    } else {
      checkedLetters.delete(e.target.value);
    }
    console.log("Letters learned:", Array.from(checkedLetters).join(", "));
    // You can update progress section here
  });
});

// ==========================
// Progress bar update
// ==========================
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

document.querySelectorAll(".letter-checkbox").forEach(cb => {
  cb.addEventListener("change", (e) => {
    const count = checkedLetters.size;
    const total = letters.length;
    progressText.textContent = `${count} / ${total} letters learned`;
    progressBar.style.width = `${(count / total) * 100}%`;
  });
});

// Function to open Learning Mode from Try It Now button
function openLearningMode() {
  // Hide modal if open
  const modal = document.getElementById("modelsModal");
  if (modal) modal.style.display = "none";

  learningSection.style.display = "block";
  learningSection.scrollIntoView({ behavior: "smooth" });
}