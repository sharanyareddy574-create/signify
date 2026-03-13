// Learning Mode JS
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""); // All letters
const letterGifs = {}; // We'll map letters to GIF URLs (example)
letters.forEach(letter => {
    // You can replace these with actual alphabet GIF URLs
    letterGifs[letter] = `https://media.giphy.com/media/3o7TKPfXj5L8JQpCWY/giphy.gif`;
});

let currentIndex = 0;
let score = 0;
let startTime = Date.now();

const letterGif = document.getElementById("letterGif");
const currentLetterEl = document.getElementById("currentLetter");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const letterInput = document.getElementById("letterInput");
const submitBtn = document.getElementById("submitLetter");
const feedback = document.getElementById("feedback");
const restartBtn = document.getElementById("restartBtn");

function loadLetter() {
    if(currentIndex >= letters.length){
        feedback.innerHTML = `<p>🎉 Completed! You scored ${score} / 26 letters in ${(Date.now()-startTime)/1000} seconds.</p>`;
        letterGif.src = "";
        currentLetterEl.innerText = "Letter: Finished";
        return;
    }
    const letter = letters[currentIndex];
    letterGif.src = letterGifs[letter];
    currentLetterEl.innerText = `Letter: ${letter}`;
    letterInput.value = "";
    letterInput.focus();
}
loadLetter();

// Timer update
setInterval(() => {
    timerEl.innerText = `Time: ${Math.floor((Date.now()-startTime)/1000)}s`;
}, 1000);

submitBtn.addEventListener("click", () => {
    const answer = letterInput.value.toUpperCase();
    const correctLetter = letters[currentIndex];
    if(answer === correctLetter){
        score++;
        scoreEl.innerText = `Completed: ${score} / 26`;
        feedback.innerHTML = `<p style="color:green">✅ Correct!</p>`;
        currentIndex++;
        loadLetter();
    } else {
        feedback.innerHTML = `<p style="color:red">❌ Wrong, try again!</p>`;
        letterInput.value = "";
        letterInput.focus();
    }
});

restartBtn.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    startTime = Date.now();
    scoreEl.innerText = `Completed: 0 / 26`;
    feedback.innerHTML = "";
    loadLetter();
});