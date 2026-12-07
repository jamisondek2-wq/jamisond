// variables
let currentBpm = 120;
let isPlaying = false;
let timerId = null;
let recentBpms = []; // Array to store up to 5 recent BPMs

// Audio context for generating the click sound
let audioCtx = null;

// Get DOM elements
const bpmCircle = document.getElementById("bpm-circle");
const bpmDisplay = document.getElementById("bpm-display");
const bpmInput = document.getElementById("bpm-input");
const recentList = document.getElementById("recent-list");

// Function to play a short metronome click sound
const clickSound = new Audio("cartoon-mixed-fx-metronome.wav"); // Change to "click.mp3" if using an MP3

// Function to play the downloaded click sound
function playClick() {
    clickSound.currentTime = 0;
    clickSound.play();
}

// Function to set and validate a new BPM (10 to 300 limit)
function setBpm(newBpm) {
    if (isNaN(newBpm)) return;

    if (newBpm < 10) {
        newBpm = 10;
    } else if (newBpm > 300) {
        newBpm = 300;
    }

    currentBpm = newBpm;
    bpmDisplay.textContent = currentBpm;

    // If the metronome is currently playing, restart the interval at the new speed
    if (isPlaying) {
        clearInterval(timerId);
        const intervalMs = 60000 / currentBpm;
        timerId = setInterval(playClick, intervalMs);
    }
}

// Function for the + and - buttons
function changeBpm(amount) {
    setBpm(currentBpm + amount);
}

//  typing a number into the "Enter #" input box
function handleBpmInput(event) {
    if (event.key === "Enter") {
        const enteredValue = parseInt(bpmInput.value);
        if (!isNaN(enteredValue)) {
            setBpm(enteredValue);
            bpmInput.value = ""; // Clear input box after setting
        }
    }
}

bpmInput.onkeydown = handleBpmInput;

// Start or stop the metronome when the big circle is clicked
function toggleMetronome() {
    if (isPlaying) {
        // Stop the metronome
        clearInterval(timerId);
        isPlaying = false;
        bpmCircle.classList.remove("playing");
    } else {
        // Start the metronome
        isPlaying = true;
        bpmCircle.classList.add("playing");
        playClick(); // Play immediate first beat
        const intervalMs = 60000 / currentBpm;
        timerId = setInterval(playClick, intervalMs);
    }

    // Add current BPM to the recent list every time start/stop is toggled
    addRecentBpm(currentBpm);
}

// Add BPM to the array (keeping only the 5 most recent)
function addRecentBpm(bpm) {
    // Remove duplicate if this BPM is already in the list so it moves to #1
    const existingIndex = recentBpms.indexOf(bpm);
    if (existingIndex !== -1) {
        recentBpms.splice(existingIndex, 1);
    }

    // Add to the front of the array
    recentBpms.unshift(bpm);

    // Keep only the top 5
    if (recentBpms.length > 5) {
        recentBpms.pop();
    }

    updateRecentDisplay();
}

// Render the clickable list of 5 most recent BPMs
function updateRecentDisplay() {
    recentList.innerHTML = "";

    for (let i = 0; i < recentBpms.length; i++) {
        const bpmValue = recentBpms[i];
        const listItem = document.createElement("li");
        listItem.textContent = `${bpmValue} BPM`;

        // Make each recent BPM clickable to jump back to that tempo
        listItem.setAttribute("onclick", `selectRecentBpm(${bpmValue})`);

        recentList.appendChild(listItem);
    }
}

// Function called when a user clicks an item in the Recent list
function selectRecentBpm(bpm) {
    setBpm(bpm);
}