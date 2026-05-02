const workoutList = document.getElementById("workoutList");
const welcomeMessage = document.getElementById("welcomeMessage");
const goalMessage = document.getElementById("goalMessage");
const resultsCount = document.getElementById("resultsCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const streakCount = document.getElementById("streakCount");
const completeWorkoutBtn = document.getElementById("completeWorkoutBtn");
const currentWeekBadge = document.getElementById("currentWeekBadge");
const prevDayBtn = document.getElementById("prevDayBtn");
const nextDayBtn = document.getElementById("nextDayBtn");
const dayPicker = document.getElementById("dayPicker");
const plannerTabs = document.getElementById("plannerTabs");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
const focusBadge = document.getElementById("focusBadge");
const selectedDayLabel = document.getElementById("selectedDayLabel");
const progressPercentText = document.getElementById("progressPercentText");
const progressStreakText = document.getElementById("progressStreakText");
const phaseText = document.getElementById("phaseText");
const progressWeekDays = document.getElementById("progressWeekDays");
const weeklyCompletionText = document.getElementById("weeklyCompletionText");
const goalHint = document.getElementById("goalHint");
const dietRule = document.getElementById("dietRule");
const dietTip = document.getElementById("dietTip");
const vegBreakfast = document.getElementById("vegBreakfast");
const vegLunch = document.getElementById("vegLunch");
const vegSnack = document.getElementById("vegSnack");
const vegDinner = document.getElementById("vegDinner");
const nonVegBreakfast = document.getElementById("nonVegBreakfast");
const nonVegLunch = document.getElementById("nonVegLunch");
const nonVegSnack = document.getElementById("nonVegSnack");
const nonVegDinner = document.getElementById("nonVegDinner");
const rewardPointsText = document.getElementById("rewardPointsText");
const latestBadgeText = document.getElementById("latestBadgeText");
const rankBadge = document.getElementById("rankBadge");
const progressRankText = document.getElementById("progressRankText");
const dailyMissionTitle = document.getElementById("dailyMissionTitle");
const dailyMissionText = document.getElementById("dailyMissionText");
const dailyRewardPill = document.getElementById("dailyRewardPill");
const dailyQuoteText = document.getElementById("dailyQuoteText");
const nextRankText = document.getElementById("nextRankText");
const nextRankPointsText = document.getElementById("nextRankPointsText");
const rankProgressFill = document.getElementById("rankProgressFill");
const weeklyGoalText = document.getElementById("weeklyGoalText");
const weeklyGoalCount = document.getElementById("weeklyGoalCount");
const weeklyGoalFill = document.getElementById("weeklyGoalFill");
const challengeHeatmap = document.getElementById("challengeHeatmap");
const profileForm = document.getElementById("profileForm");
const profileName = document.getElementById("profileName");
const profileGoal = document.getElementById("profileGoal");
const profileAge = document.getElementById("profileAge");
const profileHeight = document.getElementById("profileHeight");
const profileWeight = document.getElementById("profileWeight");
const profileStatus = document.getElementById("profileStatus");
const bmiValue = document.getElementById("bmiValue");
const bmiStatus = document.getElementById("bmiStatus");
const photoForm = document.getElementById("photoForm");
const photoLabel = document.getElementById("photoLabel");
const photoUrl = document.getElementById("photoUrl");
const photoGrid = document.getElementById("photoGrid");
const rewardModal = document.getElementById("rewardModal");
const rewardTitle = document.getElementById("rewardTitle");
const rewardMessage = document.getElementById("rewardMessage");
const rewardBadgeText = document.getElementById("rewardBadgeText");
const rewardPointsEarnedText = document.getElementById("rewardPointsEarnedText");
const closeRewardBtn = document.getElementById("closeRewardBtn");
const rewardContinueBtn = document.getElementById("rewardContinueBtn");

let selectedMode = "All";
let selectedLevel = "All";
let currentWorkout = null;
let activeTab = "workout";
let selectedDay = 1;
let userState = null;

const GOAL_CONTENT = {
  "Weight Loss": {
    message: "Your plan is tuned for fat loss with steady daily consistency.",
    hint: "Stay in a calorie-controlled routine and preview future workout days whenever you want.",
    workoutTip: "Keep your rest time short and focus on steady movement.",
    veg: {
      breakfast: "<strong>Breakfast:</strong> Oats with chia seeds and apple",
      lunch: "<strong>Lunch:</strong> Rice, dal, cucumber salad, and grilled paneer",
      snack: "<strong>Snack:</strong> Fruit and roasted chana",
      dinner: "<strong>Dinner:</strong> Roti, stir-fried vegetables, and curd"
    },
    nonVeg: {
      breakfast: "<strong>Breakfast:</strong> Boiled eggs, toast, and black coffee or milk",
      lunch: "<strong>Lunch:</strong> Rice, grilled chicken, and salad",
      snack: "<strong>Snack:</strong> Fruit and boiled eggs",
      dinner: "<strong>Dinner:</strong> Chicken soup, vegetables, and 1-2 rotis"
    },
    rule: "Choose high-protein meals, reduce sugar, and keep portion sizes under control.",
    tip: "Use oats, eggs, dal, curd, and seasonal vegetables for a budget fat-loss diet."
  },
  "Muscle Gain": {
    message: "Your plan is tuned for muscle gain with strength-focused food and training.",
    hint: "Complete today's workout and preview future days to plan your recovery and meals.",
    workoutTip: "Move with controlled form and try to improve reps or quality each week.",
    veg: {
      breakfast: "<strong>Breakfast:</strong> Oats, milk, banana, and peanut butter",
      lunch: "<strong>Lunch:</strong> Rice, dal, paneer, soy chunks, and salad",
      snack: "<strong>Snack:</strong> Banana shake and roasted peanuts",
      dinner: "<strong>Dinner:</strong> Roti, paneer bhurji, curd, and vegetables"
    },
    nonVeg: {
      breakfast: "<strong>Breakfast:</strong> 4 eggs, toast, and milk",
      lunch: "<strong>Lunch:</strong> Rice, chicken curry, and curd",
      snack: "<strong>Snack:</strong> Peanut butter sandwich and banana",
      dinner: "<strong>Dinner:</strong> Roti, grilled chicken, and vegetables"
    },
    rule: "Eat enough calories, include protein in every meal, and do not skip recovery.",
    tip: "Eggs, milk, oats, peanuts, soy chunks, and paneer are strong low-cost muscle gain foods."
  },
  "Stay Fit": {
    message: "Your plan is tuned to keep you active, balanced, and consistent every day.",
    hint: "Keep the routine simple, stay regular, and preview future days whenever you need.",
    workoutTip: "Focus on form, moderate effort, and building a habit you can keep.",
    veg: {
      breakfast: "<strong>Breakfast:</strong> Oats with milk and banana",
      lunch: "<strong>Lunch:</strong> Rice, dal, salad, paneer or soy chunks",
      snack: "<strong>Snack:</strong> Roasted chana and fruit",
      dinner: "<strong>Dinner:</strong> Roti, mixed vegetables, curd"
    },
    nonVeg: {
      breakfast: "<strong>Breakfast:</strong> Eggs, toast, and milk",
      lunch: "<strong>Lunch:</strong> Rice, chicken curry, salad",
      snack: "<strong>Snack:</strong> Peanut butter sandwich and fruit",
      dinner: "<strong>Dinner:</strong> Roti, boiled eggs or grilled chicken, vegetables"
    },
    rule: "Drink enough water, include protein in each meal, and keep junk food limited.",
    tip: "Buy eggs, oats, rice, dal, curd, bananas, peanuts, and seasonal vegetables in bulk."
  }
};

const REWARD_MESSAGES = [
  "You kept the promise today. Tomorrow gets easier because of this.",
  "One more day locked in. Small wins like this build the full transformation.",
  "That workout counts. Come back tomorrow and protect your streak.",
  "Strong move. Your future self is going to thank you for this one.",
  "Done for today. Keep showing up and the 90-day challenge becomes real."
];

const DAILY_QUOTES = [
  "Discipline turns small actions into visible change.",
  "Your body follows the promises you keep.",
  "Do the workout before your excuses get organized.",
  "One focused session is better than a perfect plan you never start.",
  "Consistency is quiet, but the results get loud.",
  "Train today like you are voting for the person you want to become.",
  "The streak is not pressure. It is proof."
];

const RANKS = [
  { name: "Rookie", points: 0 },
  { name: "Bronze Starter", points: 100 },
  { name: "Silver Builder", points: 350 },
  { name: "Gold Grinder", points: 700 },
  { name: "90-Day Champion", points: 1200 }
];

const MISSION_IMAGES = {
  Home: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1400&q=80",
  Gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",
  Cardio: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1400&q=80",
  Stretch: "https://images.unsplash.com/photo-1599447292461-7b7f5b1c49b9?auto=format&fit=crop&w=1400&q=80",
  default: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80"
};

const WORKOUT_THUMBNAILS = {
  Home: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
  Gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
  Cardio: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80",
  Stretch: "https://images.unsplash.com/photo-1599447292461-7b7f5b1c49b9?auto=format&fit=crop&w=900&q=80",
  default: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80"
};

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

async function loadUser() {
  userState = await apiRequest("/api/user");
  welcomeMessage.textContent = `Welcome, ${userState.name}`;
  applyGoalContent();
  fillProfileForm();
  updateProgressUI();
  renderPhotos();
}

function applyGoalContent() {
  const content = GOAL_CONTENT[userState.goal] || GOAL_CONTENT["Stay Fit"];

  goalMessage.textContent = content.message;
  goalHint.textContent = content.hint;
  dietRule.textContent = content.rule;
  dietTip.textContent = content.tip;

  vegBreakfast.innerHTML = content.veg.breakfast;
  vegLunch.innerHTML = content.veg.lunch;
  vegSnack.innerHTML = content.veg.snack;
  vegDinner.innerHTML = content.veg.dinner;

  nonVegBreakfast.innerHTML = content.nonVeg.breakfast;
  nonVegLunch.innerHTML = content.nonVeg.lunch;
  nonVegSnack.innerHTML = content.nonVeg.snack;
  nonVegDinner.innerHTML = content.nonVeg.dinner;
}

function createWorkoutCard(workout) {
  const content = GOAL_CONTENT[userState.goal] || GOAL_CONTENT["Stay Fit"];
  const thumbnail = WORKOUT_THUMBNAILS[workout.type] || WORKOUT_THUMBNAILS.default;

  return `
    <article class="focus-card">
      <div class="focus-copy">
        <img class="workout-thumb" src="${thumbnail}" alt="${workout.type} workout preview" />
        <p class="eyebrow">Day ${workout.dayNumber}</p>
        <h4>${workout.exerciseName}</h4>
        <p class="subtext">${workout.repsSets}</p>
        <div class="workout-meta">
          <span class="tag">${workout.type}</span>
          <span class="tag">${workout.difficulty}</span>
        </div>
        <div class="focus-tips">
          <div class="tip-card">
            <span>Goal</span>
            <strong>${userState.goal}</strong>
          </div>
          <div class="tip-card">
            <span>Reminder</span>
            <strong>${content.workoutTip}</strong>
          </div>
        </div>
      </div>
      <div class="focus-video">
        <iframe
          class="video-frame"
          src="${workout.videoUrl}"
          title="${workout.exerciseName}"
          allowfullscreen
        ></iframe>
      </div>
    </article>
  `;
}

function renderProgressWeekDays() {
  const nextDay = Math.min(userState.progress + 1, 90);

  if (userState.progress >= 90) {
    weeklyCompletionText.textContent = "Challenge completed";
    progressWeekDays.innerHTML = `
      <div class="status-card">
        <span>Completed Days</span>
        <strong>90 / 90</strong>
        <p class="subtext">You completed the full challenge. Keep your routine alive.</p>
      </div>
    `;
    return;
  }

  weeklyCompletionText.textContent = `Current challenge day: ${nextDay}`;
  progressWeekDays.innerHTML = `
    <div class="status-card">
      <span>Completed Days</span>
      <strong>${userState.completedDays.length} / 90</strong>
      <p class="subtext">Your official progress is currently on day ${nextDay}. Preview any day when planning ahead.</p>
    </div>
  `;
}

function getWeeklyCompletedCount() {
  const currentDay = Math.min(userState.progress + 1, 90);
  const weekStart = Math.floor((currentDay - 1) / 7) * 7 + 1;
  const weekEnd = Math.min(weekStart + 6, 90);

  return userState.completedDays.filter((day) => day >= weekStart && day <= weekEnd).length;
}

function getRankProgress() {
  const currentRankIndex = RANKS.findLastIndex(
    (rank) => userState.rewardPoints >= rank.points
  );
  const currentRank = RANKS[Math.max(currentRankIndex, 0)];
  const nextRank = RANKS[currentRankIndex + 1];

  if (!nextRank) {
    return {
      currentRank,
      nextRank: null,
      pointsNeeded: 0,
      percent: 100
    };
  }

  const pointsIntoRank = userState.rewardPoints - currentRank.points;
  const pointsForRank = nextRank.points - currentRank.points;

  return {
    currentRank,
    nextRank,
    pointsNeeded: nextRank.points - userState.rewardPoints,
    percent: Math.min((pointsIntoRank / pointsForRank) * 100, 100)
  };
}

function renderInspirationWidgets() {
  const quoteIndex = userState.progress % DAILY_QUOTES.length;
  const weeklyCompletedCount = getWeeklyCompletedCount();
  const weeklyGoalPercent = Math.min((weeklyCompletedCount / 5) * 100, 100);
  const rankProgress = getRankProgress();
  const completedDays = new Set(userState.completedDays);
  const currentDay = Math.min(userState.progress + 1, 90);

  dailyQuoteText.textContent = DAILY_QUOTES[quoteIndex];
  weeklyGoalText.textContent =
    weeklyCompletedCount >= 5
      ? "Weekly goal completed. Keep the rhythm alive."
      : "Complete 5 workouts this week.";
  weeklyGoalCount.textContent = `${Math.min(weeklyCompletedCount, 5)} / 5`;
  weeklyGoalFill.style.width = `${weeklyGoalPercent}%`;

  if (rankProgress.nextRank) {
    nextRankText.textContent = `Next rank: ${rankProgress.nextRank.name}`;
    nextRankPointsText.textContent = `${rankProgress.pointsNeeded} pts`;
  } else {
    nextRankText.textContent = "Top rank reached";
    nextRankPointsText.textContent = "Max";
  }

  rankProgressFill.style.width = `${rankProgress.percent}%`;
  challengeHeatmap.innerHTML = Array.from({ length: 90 }, (_, index) => {
    const day = index + 1;
    const classes = [
      "heatmap-day",
      completedDays.has(day) ? "completed" : "",
      day === currentDay ? "current" : ""
    ]
      .filter(Boolean)
      .join(" ");

    return `<span class="${classes}" title="Day ${day}"></span>`;
  }).join("");
}

function renderSelectedWorkout() {
  const currentChallengeDay = Math.min(userState.progress + 1, 90);

  if (!currentWorkout) {
    workoutList.innerHTML =
      '<p class="empty-state">No workout matches the selected filters for this day.</p>';
    selectedDayLabel.textContent = `Viewing day ${selectedDay}`;
    renderProgressWeekDays();
    return;
  }

  selectedDayLabel.textContent = `Viewing day ${currentWorkout.dayNumber}`;
  workoutList.innerHTML = createWorkoutCard(currentWorkout);
  document.documentElement.style.setProperty(
    "--mission-image",
    `url("${MISSION_IMAGES[currentWorkout.type] || MISSION_IMAGES.default}")`
  );
  resultsCount.textContent =
    selectedDay === currentChallengeDay
      ? `Current challenge day ${currentChallengeDay}`
      : `Previewing day ${selectedDay}. Current challenge day is ${currentChallengeDay}.`;
  currentWeekBadge.textContent = `Day ${currentChallengeDay}`;
  dailyMissionTitle.textContent = `Day ${currentWorkout.dayNumber}: ${currentWorkout.exerciseName}`;
  dailyMissionText.textContent =
    selectedDay === currentChallengeDay
      ? "Finish this workout to earn points, protect your streak, and move one day closer to the full 90-day challenge."
      : `You are previewing day ${selectedDay}. Your current challenge day is ${currentChallengeDay}.`;
  dailyRewardPill.textContent =
    userState.streak > 0 && (userState.streak + 1) % 7 === 0
      ? "+35 points today"
      : "+10 points today";
  dayPicker.value = String(selectedDay);
  prevDayBtn.disabled = selectedDay <= 1;
  nextDayBtn.disabled = selectedDay >= 90;
  renderProgressWeekDays();
}

async function loadWorkouts() {
  const query = new URLSearchParams({
    mode: selectedMode,
    level: selectedLevel,
    day: selectedDay
  });
  const workouts = await apiRequest(`/api/workouts?${query.toString()}`);

  currentWorkout = workouts[0] || null;
  renderSelectedWorkout();
}

function updateProgressUI() {
  const progressPercent = Math.min((userState.progress / 90) * 100, 100);
  const currentPhase =
    userState.progress <= 30
      ? "Beginner"
      : userState.progress <= 60
        ? "Intermediate"
        : "Advanced";

  progressFill.style.width = `${progressPercent}%`;
  progressText.textContent = `Day ${userState.progress} of 90`;
  streakCount.textContent = `${userState.streak} Days`;
  progressPercentText.textContent = `${Math.round(progressPercent)}%`;
  progressStreakText.textContent = `${userState.streak} Days`;
  phaseText.textContent = currentPhase;
  rewardPointsText.textContent = userState.rewardPoints;
  latestBadgeText.textContent = userState.latestBadge;
  rankBadge.textContent = userState.rank;
  progressRankText.textContent = userState.rank;
  renderInspirationWidgets();

  if (userState.bmi) {
    bmiValue.textContent = userState.bmi.value;
    bmiStatus.textContent = `${userState.bmi.status} range based on your saved height and weight.`;
  } else {
    bmiValue.textContent = "Add details";
    bmiStatus.textContent = "Your BMI status will appear here after saving height and weight.";
  }
}

function fillProfileForm() {
  profileName.value = userState.name || "";
  profileGoal.value = userState.goal || "Stay Fit";
  profileAge.value = userState.age || "";
  profileHeight.value = userState.heightCm || "";
  profileWeight.value = userState.weightKg || "";
}

function getRewardMessage(progress) {
  return REWARD_MESSAGES[(progress - 1) % REWARD_MESSAGES.length];
}

function showRewardModal(reward) {
  rewardTitle.textContent =
    reward.progress >= 90 ? "Challenge completed!" : `Day ${reward.progress} completed!`;
  rewardMessage.textContent = getRewardMessage(reward.progress);
  rewardBadgeText.textContent = `${reward.latestBadge} - ${reward.rank}`;
  rewardPointsEarnedText.textContent = `+${reward.pointsEarned} points`;
  rewardModal.classList.add("active");
  rewardModal.setAttribute("aria-hidden", "false");
}

function hideRewardModal() {
  rewardModal.classList.remove("active");
  rewardModal.setAttribute("aria-hidden", "true");
}

async function markWorkoutComplete() {
  try {
    completeWorkoutBtn.disabled = true;
    const result = await apiRequest("/api/progress/complete", {
      method: "POST",
      body: JSON.stringify({})
    });

    userState = result.user;
    updateProgressUI();
    completeWorkoutBtn.classList.remove("complete-pulse");
    void completeWorkoutBtn.offsetWidth;
    completeWorkoutBtn.classList.add("complete-pulse");
    showRewardModal(result.reward);
    selectedDay = Math.min(userState.progress + 1, 90);
    await loadWorkouts();
  } catch (error) {
    alert(error.message);
  } finally {
    completeWorkoutBtn.disabled = false;
  }
}

function setActiveButton(groupElement, dataKey, value) {
  const buttons = groupElement.querySelectorAll(".filter-btn");

  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset[dataKey] === value);
  });
}

function setupFilters() {
  const modeFilters = document.getElementById("modeFilters");
  const levelFilters = document.getElementById("levelFilters");

  modeFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");

    if (!button) {
      return;
    }

    selectedMode = button.dataset.mode;
    setActiveButton(modeFilters, "mode", selectedMode);
    loadWorkouts();
  });

  levelFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");

    if (!button) {
      return;
    }

    selectedLevel = button.dataset.level;
    setActiveButton(levelFilters, "level", selectedLevel);
    loadWorkouts();
  });
}

function setupDayNavigation() {
  prevDayBtn.addEventListener("click", () => {
    selectedDay = Math.max(1, selectedDay - 1);
    loadWorkouts();
  });

  nextDayBtn.addEventListener("click", () => {
    selectedDay = Math.min(90, selectedDay + 1);
    loadWorkouts();
  });

  dayPicker.addEventListener("change", () => {
    const value = Number(dayPicker.value);

    if (Number.isNaN(value)) {
      dayPicker.value = String(selectedDay);
      return;
    }

    selectedDay = Math.min(90, Math.max(1, value));
    loadWorkouts();
  });
}

function setupTabs() {
  plannerTabs.addEventListener("click", (event) => {
    const button = event.target.closest(".tab-btn");

    if (!button) {
      return;
    }

    activeTab = button.dataset.tab;
    focusBadge.textContent =
      activeTab === "workout"
        ? "Workout"
        : activeTab === "progress"
          ? "Progress"
          : activeTab === "diet"
            ? "Diet"
            : "Profile";

    tabButtons.forEach((tabButton) => {
      tabButton.classList.toggle("active", tabButton.dataset.tab === activeTab);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `${activeTab}Tab`);
    });
  });
}

function renderPhotos() {
  if (!userState.progressPhotos || userState.progressPhotos.length === 0) {
    photoGrid.innerHTML =
      '<p class="empty-state">No photos yet. Add your first weekly progress image URL.</p>';
    return;
  }

  photoGrid.innerHTML = userState.progressPhotos
    .map(
      (photo) => `
        <article class="photo-card">
          <img src="${photo.imageUrl}" alt="${photo.label}" />
          <div>
            <strong>${photo.label}</strong>
            <span>${new Date(photo.createdAt).toLocaleDateString()}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function setupProfile() {
  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    profileStatus.textContent = "Saving profile...";

    try {
      userState = await apiRequest("/api/profile", {
        method: "PUT",
        body: JSON.stringify({
          name: profileName.value,
          goal: profileGoal.value,
          age: profileAge.value,
          heightCm: profileHeight.value,
          weightKg: profileWeight.value
        })
      });

      welcomeMessage.textContent = `Welcome, ${userState.name}`;
      applyGoalContent();
      fillProfileForm();
      updateProgressUI();
      await loadWorkouts();
      profileStatus.textContent = "Profile saved successfully.";
    } catch (error) {
      profileStatus.textContent = error.message;
    }
  });

  photoForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      userState = await apiRequest("/api/photos", {
        method: "POST",
        body: JSON.stringify({
          label: photoLabel.value,
          imageUrl: photoUrl.value
        })
      });

      photoLabel.value = "";
      photoUrl.value = "";
      renderPhotos();
    } catch (error) {
      alert(error.message);
    }
  });
}

async function initDashboard() {
  try {
    await loadUser();
    setupFilters();
    setupDayNavigation();
    setupTabs();
    setupProfile();
    selectedDay = Math.min(userState.progress + 1, 90);
    await loadWorkouts();
    completeWorkoutBtn.addEventListener("click", markWorkoutComplete);
    closeRewardBtn.addEventListener("click", hideRewardModal);
    rewardContinueBtn.addEventListener("click", hideRewardModal);
    rewardModal.addEventListener("click", (event) => {
      if (event.target === rewardModal) {
        hideRewardModal();
      }
    });
  } catch (error) {
    workoutList.innerHTML =
      '<p class="empty-state">Unable to load dashboard data right now.</p>';
  }
}

initDashboard();
