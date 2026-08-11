// =====================================
// PRODUCTIVITY HUB - GAME SYSTEM
// =====================================

let coins = Number(localStorage.getItem("productivityCoins")) || 0;
let streak = Number(localStorage.getItem("productivityStreak")) || 0;

let lastStudyDate = localStorage.getItem("lastStudyDate") || "";

let timeLeft = 40 * 60;
let timerRunning = false;
let timerPaused = false;
let timerInterval = null;

let breakTimeLeft = 30 * 60;
let breakTimerRunning = false;
let breakTimerInterval = null;


// =====================================
// SAVE PROGRESS
// =====================================

function saveProgress() {
    localStorage.setItem("productivityCoins", coins);
    localStorage.setItem("productivityStreak", streak);
    localStorage.setItem("lastStudyDate", lastStudyDate);
}


// =====================================
// UPDATE STREAK
// =====================================

function updateStreak() {

    const today = new Date().toDateString();

    if (lastStudyDate === today) {
        return;
    }

    if (lastStudyDate === "") {

        streak = 1;

    } else {

        const previousDate = new Date(lastStudyDate);
        const currentDate = new Date(today);

        const difference =
            Math.floor(
                (currentDate - previousDate) /
                (1000 * 60 * 60 * 24)
            );

        if (difference === 1) {

            streak += 1;

} else {

    const breakPassActive =
        localStorage.getItem("breakPassActive") === "true";

    if (breakPassActive) {

        // Break Pass protects the streak
        localStorage.removeItem("breakPassActive");

        alert(
            "☕ Break Pass Used!\n\n" +
            "Your streak was protected. 🔥"
        );

    } else {

        streak = 1;

        coins = Math.max(0, coins - 20);

        alert("🔥 Streak broken!\n\n-20 🪙 Coins");
    }
}
    }

    lastStudyDate = today;

    saveProgress();
}


// =====================================
// HTML ELEMENTS
// =====================================

const coinsDisplay = document.getElementById("coins");
const rankDisplay = document.getElementById("rank");
const coinProgress = document.getElementById("coin-progress");
const rankProgress = document.getElementById("rank-progress");

const streakDisplay = document.getElementById("streak");

const timerDisplay = document.getElementById("timer");

    const breakTimerDisplayNew =
    document.getElementById("break-timer-display");

const startBreakButton =
    document.getElementById("start-break-btn");

const startButton = document.getElementById("start-btn");
const pauseButton = document.getElementById("pause-btn");
const resetButton = document.getElementById("reset-btn");


// =====================================
// UPDATE SCREEN
// =====================================

function updateScreen() {

    coinsDisplay.textContent = coins;
    streakDisplay.textContent = streak;

    updateRank();
}


// =====================================
// RANK SYSTEM
// =====================================

function updateRank() {

    let rankName = "Beginner";
    let nextRank = 1000;

    if (coins >= 10000000) {

        rankName = "Platinum";
        nextRank = 10000000;

    } else if (coins >= 100000) {

        rankName = "Diamond";
        nextRank = 10000000;

    } else if (coins >= 20000) {

        rankName = "Gold";
        nextRank = 100000;

    } else if (coins >= 10000) {

        rankName = "Silver";
        nextRank = 20000;

    } else if (coins >= 1000) {

        rankName = "Copper";
        nextRank = 10000;
    }

    rankDisplay.textContent = rankName;

    coinProgress.textContent = coins.toLocaleString();

    let previousRank;

    if (rankName === "Beginner") {

        previousRank = 0;

    } else if (rankName === "Copper") {

        previousRank = 1000;

    } else if (rankName === "Silver") {

        previousRank = 10000;

    } else if (rankName === "Gold") {

        previousRank = 20000;

    } else if (rankName === "Diamond") {

        previousRank = 100000;

    } else {

        previousRank = 10000000;
    }


    let progress;

    if (rankName === "Platinum") {

        progress = 100;

    } else {

        progress =
            ((coins - previousRank) /
            (nextRank - previousRank)) * 100;
    }

    progress = Math.max(0, Math.min(progress, 100));

    rankProgress.style.width = progress + "%";
}


// =====================================
// TIMER DISPLAY
// =====================================

function updateTimerDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    timerDisplay.textContent = `${minutes}:${seconds}`;
}
// =====================================
// START TIMER
// =====================================

startButton.addEventListener("click", function () {

    if (timerRunning) {
        return;
    }

    timerRunning = true;
    timerPaused = false;

    startButton.disabled = true;

    pauseButton.disabled = false;
    pauseButton.textContent = "⏸️ Pause";

    timerInterval = setInterval(function () {

        timeLeft--;

        updateTimerDisplay();

        // =============================
        // SESSION COMPLETE
        // =============================

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            timerRunning = false;
            timerPaused = false;

            coins += 10;
            completedSessions++;

            localStorage.setItem(
                "completedSessions",
                completedSessions
            );

            updateAchievements();
            updateStreak();
            saveProgress();

            alert(
                "🎉 Study Session Complete!\n\n" +
                "+10 🪙 Coins"
            );

            timeLeft = 40 * 60;

            updateTimerDisplay();
            updateScreen();

            startButton.disabled = false;
            startButton.textContent = "▶️ Start Studying";

            pauseButton.disabled = true;
            pauseButton.textContent = "⏸️ Pause";
        }

    }, 1000);

});

 


// =====================================
// PAUSE / RESUME TIMER
// =====================================

pauseButton.addEventListener("click", function () {

    if (!timerRunning && !timerPaused) {
        return;
    }


    // PAUSE
    if (timerRunning) {

        clearInterval(timerInterval);

        timerInterval = null;

        timerRunning = false;
        timerPaused = true;

        pauseButton.textContent = "▶️ Resume";

        startButton.disabled = true;

        return;
    }


    // RESUME
    if (timerPaused) {

        timerRunning = true;
        timerPaused = false;

        pauseButton.textContent = "⏸️ Pause";

        timerInterval = setInterval(function () {

            timeLeft--;

            updateTimerDisplay();


            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                timerInterval = null;

                timerRunning = false;
                timerPaused = false;

                coins += 10;
                completedSessions++;

localStorage.setItem(
    "completedSessions",
    completedSessions
);

updateAchievements();

                updateStreak();
                saveProgress();

                alert("🎉 Study Session Complete!\n\n+10 🪙 Coins");

                timeLeft = 40 * 60;

                updateTimerDisplay();
                updateScreen();

                startButton.disabled = false;
                startButton.textContent = "▶️ Start Studying";

                pauseButton.disabled = true;
                pauseButton.textContent = "⏸️ Pause";
            }

        }, 1000);
    }
});


// =====================================
// RESET TIMER
// =====================================

resetButton.addEventListener("click", function () {

    clearInterval(timerInterval);

    timerInterval = null;

    timerRunning = false;
    timerPaused = false;

    timeLeft = 40 * 60;

    updateTimerDisplay();

    startButton.disabled = false;
    startButton.textContent = "▶️ Start Studying";

    pauseButton.disabled = true;
    pauseButton.textContent = "⏸️ Pause";
});


// =====================================
// INITIAL LOAD
// =====================================

updateTimerDisplay();
updateScreen();
// =====================================
// ACHIEVEMENT SYSTEM
// =====================================

let completedSessions =
    Number(localStorage.getItem("completedSessions")) || 0;

const firstStepAchievement =
    document.getElementById("first-step");

const sevenDayAchievement =
    document.getElementById("seven-day-warrior");


function updateAchievements() {

    // First Step
    if (completedSessions >= 1) {

        firstStepAchievement.classList.remove("locked");

        firstStepAchievement.innerHTML = `
            🌱 <strong>First Step</strong>
            <span>✅ Achievement Unlocked!</span>
        `;
    }


    // 7 Day Warrior
    if (streak >= 7) {

        sevenDayAchievement.classList.remove("locked");

        sevenDayAchievement.innerHTML = `
            🔥 <strong>7 Day Warrior</strong>
            <span>✅ Achievement Unlocked!</span>
        `;
    }
}
updateTimerDisplay();
updateScreen();
updateAchievements();
// =====================================
// REWARDS SHOP SYSTEM
// =====================================

let purchasedRewards =
    JSON.parse(localStorage.getItem("purchasedRewards")) || {};

const rewardButtons = document.querySelectorAll(".buy-reward");
const premiumStatus =
    document.getElementById("premium-status");
    const specialBadge =
    document.getElementById("special-badge");
    const breakPassStatus =
    document.getElementById("break-pass-status");




function saveRewards() {
    localStorage.setItem(
        "purchasedRewards",
        JSON.stringify(purchasedRewards)
    );
}


function updateRewards() {

    rewardButtons.forEach(function(button) {

        const reward = button.dataset.reward;

        if (purchasedRewards[reward]) {

            button.textContent = "✅ Purchased";
            button.disabled = true;

        }

    });


    // Premium Student Status

    if (purchasedRewards["premium"]) {

        premiumStatus.classList.remove("hidden");

    } else {

        premiumStatus.classList.add("hidden");

    }

// Special Badge

if (purchasedRewards["special-badge"]) {

    specialBadge.classList.remove("locked");

    specialBadge.innerHTML = `
        🏆 <strong>Special Badge</strong>
        <span>✅ Badge Unlocked!</span>
    `;

} else {

    specialBadge.classList.add("locked");

}
// Break Pass

if (purchasedRewards["break-pass"]) {

    breakPassStatus.classList.remove("hidden");

} else if (!breakTimerRunning) {

    breakPassStatus.classList.add("hidden");

}
}

rewardButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const reward = button.dataset.reward;
        const cost = Number(button.dataset.cost);


        // Already purchased
        if (purchasedRewards[reward]) {
            return;
        }


        // Not enough coins
        if (coins < cost) {

            alert(
                "❌ Not enough coins!\n\n" +
                "You need " + cost + " 🪙 coins."
            );

            return;
        }


        // Deduct coins
        coins -= cost;


        // Mark as purchased
        purchasedRewards[reward] = true;
        if (reward === "break-pass") {
    breakPassStatus.classList.remove("hidden");
}


        // Save everything
        saveProgress();
        saveRewards();


        // Update screen
        updateScreen();
        updateRewards();
        applyCustomTheme();
    

        alert(
            "🎉 Reward Purchased!\n\n" +
            "-" + cost + " 🪙 Coins"
        );

    });

});



// Load purchased rewards
updateRewards();
// =====================================
// CUSTOM THEME REWARD
// =====================================

function applyCustomTheme() {

    if (purchasedRewards["custom-theme"]) {
        document.body.classList.add("custom-theme");
    } else {
        document.body.classList.remove("custom-theme");
    }

}

applyCustomTheme();
// =====================================
// BREAK TIMER
// =====================================

startBreakButton.addEventListener("click", function () {

    if (breakTimerRunning) {
        return;
    }

    // Break Pass must be purchased
    if (!purchasedRewards["break-pass"]) {

        alert(
            "🔒 Break Pass Required!\n\n" +
            "Purchase a Break Pass first."
        );

        return;
    }

    // Activate streak protection
    localStorage.setItem("breakPassActive", "true");

    // Consume the purchased Break Pass
    purchasedRewards["break-pass"] = false;

    saveRewards();

    breakTimeLeft = 30 * 60;
    breakTimerRunning = true;

    startBreakButton.disabled = true;
    startBreakButton.textContent = "☕ Break Running...";

    breakTimerDisplayNew.textContent = "30:00";

    breakTimerInterval = setInterval(function () {

        breakTimeLeft--;

        let minutes = Math.floor(breakTimeLeft / 60);
        let seconds = breakTimeLeft % 60;

        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");

        breakTimerDisplayNew.textContent =
            `${minutes}:${seconds}`;

        if (breakTimeLeft <= 0) {

            clearInterval(breakTimerInterval);

            breakTimerInterval = null;
            breakTimerRunning = false;

            startBreakButton.disabled = false;
            startBreakButton.textContent = "☕ Start Break";

            breakTimerDisplayNew.textContent = "30:00";

            updateRewards();

            alert(
                "☕ Break Complete!\n\n" +
                "Your streak protection is ready. 🔥"
            );
        }

    }, 1000);

});
// =====================================
// USER PROFILE SYSTEM
// =====================================

let username =
    localStorage.getItem("productivityUsername") || "Student";

let avatar =
    localStorage.getItem("productivityAvatar") || "";

const profileAvatar =
    document.getElementById("profile-avatar");

const profileName =
    document.getElementById("profile-name");

const editProfileButton =
    document.getElementById("edit-profile-btn");


// =====================================
// LOAD PROFILE
// =====================================

function loadProfile() {

    profileName.textContent = username;

    if (avatar) {

        profileAvatar.innerHTML = "";

        const image =
            document.createElement("img");

        image.src = avatar;

        image.alt = "Profile Avatar";

        profileAvatar.appendChild(image);

    } else {

        profileAvatar.textContent = "👤";

    }
}


// =====================================
// EDIT PROFILE
// =====================================

editProfileButton.addEventListener("click", function () {

    const newName =
        prompt("Enter your name:", username);

    if (newName === null) {
        return;
    }

    const trimmedName =
        newName.trim();

    if (trimmedName === "") {

        alert("Please enter a name.");

        return;
    }

    username = trimmedName;

    localStorage.setItem(
        "productivityUsername",
        username
    );

    loadProfile();

});


// =====================================
// CHANGE AVATAR
// =====================================

profileAvatar.addEventListener("click", function () {

    const fileInput =
        document.createElement("input");

    fileInput.type = "file";

    fileInput.accept = "image/*";

    fileInput.click();


    fileInput.addEventListener("change", function () {

        const file =
            fileInput.files[0];

        if (!file) {
            return;
        }

        const reader =
            new FileReader();

        reader.onload = function (event) {

            avatar =
                event.target.result;

            localStorage.setItem(
                "productivityAvatar",
                avatar
            );

            loadProfile();

        };

        reader.readAsDataURL(file);

    });

});


// =====================================
// INITIAL PROFILE LOAD
// =====================================

loadProfile();