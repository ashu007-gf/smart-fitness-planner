const express = require("express");
const path = require("path");
const session = require("express-session");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./models/User");
const workouts = require("./data/workouts");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/smart-fitness-planner";

const rewardBadges = [
  { days: 90, name: "90-Day Finisher" },
  { days: 60, name: "Discipline Builder" },
  { days: 30, name: "Habit Master" },
  { days: 14, name: "Two Week Warrior" },
  { days: 7, name: "One Week Streak" },
  { days: 3, name: "Momentum Maker" },
  { days: 1, name: "Start Strong" }
];

function getBadgeForProgress(progress) {
  const badge = rewardBadges.find((rewardBadge) => progress >= rewardBadge.days);
  return badge ? badge.name : "Start Strong";
}

function getRankForPoints(points) {
  if (points >= 1200) {
    return "90-Day Champion";
  }

  if (points >= 700) {
    return "Gold Grinder";
  }

  if (points >= 350) {
    return "Silver Builder";
  }

  if (points >= 100) {
    return "Bronze Starter";
  }

  return "Rookie";
}

function calculateBmi(heightCm, weightKg) {
  if (!heightCm || !weightKg) {
    return null;
  }

  const heightMeters = heightCm / 100;
  const bmi = weightKg / (heightMeters * heightMeters);
  const roundedBmi = Number(bmi.toFixed(1));
  const status =
    roundedBmi < 18.5
      ? "Underweight"
      : roundedBmi < 25
        ? "Healthy"
        : roundedBmi < 30
          ? "Overweight"
          : "Obese";

  return {
    value: roundedBmi,
    status
  };
}

function toUserPayload(user) {
  return {
    name: user.name,
    email: user.email,
    goal: user.goal,
    age: user.age,
    heightCm: user.heightCm,
    weightKg: user.weightKg,
    bmi: calculateBmi(user.heightCm, user.weightKg),
    progress: user.progress,
    streak: user.streak,
    rewardPoints: user.rewardPoints,
    latestBadge: user.latestBadge || getBadgeForProgress(user.progress),
    rank: getRankForPoints(user.rewardPoints),
    completedDays: user.completedDays,
    lastCompletedDate: user.lastCompletedDate,
    progressPhotos: user.progressPhotos
  };
}

function getTodayString() {
  return new Date().toDateString();
}

function getYesterdayString() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toDateString();
}

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log("MongoDB connection error:", error.message));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "smart-fitness-planner-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

app.use(express.static(path.join(__dirname, "public")));

// Simple route guard to protect the dashboard and API endpoints.
function isAuthenticated(req, res, next) {
  if (!req.session.userId) {
    return res.redirect("/login");
  }

  next();
}

app.get("/", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/dashboard");
  }

  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "signup.html"));
});

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password, goal } = req.body;

    if (!name || !email || !password || !goal) {
      return res.status(400).send("All fields are required.");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).send("User already exists. Please login.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the new user in MongoDB with a hashed password.
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      goal
    });

    req.session.userId = newUser._id;
    req.session.userName = newUser.name;
    req.session.userGoal = newUser.goal;

    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).send("Unable to create account. Please try again.");
  }
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email and password are required.");
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send("User not found. Please sign up first.");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).send("Invalid password.");
    }

    req.session.userId = user._id;
    req.session.userName = user.name;
    req.session.userGoal = user.goal;

    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).send("Unable to login. Please try again.");
  }
});

app.get("/dashboard", isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});

app.get("/api/user", isAuthenticated, (req, res) => {
  User.findById(req.session.userId)
    .then((user) => {
      if (!user) {
        return res.status(404).json({ message: "User not found." });
      }

      res.json(toUserPayload(user));
    })
    .catch(() => res.status(500).json({ message: "Unable to load user." }));
});

app.put("/api/profile", isAuthenticated, async (req, res) => {
  try {
    const { name, goal, age, heightCm, weightKg } = req.body;
    const updates = {};

    if (name) {
      updates.name = name.trim();
    }

    if (goal && ["Weight Loss", "Muscle Gain", "Stay Fit"].includes(goal)) {
      updates.goal = goal;
    }

    if (age !== undefined) {
      updates.age = age ? Number(age) : null;
    }

    if (heightCm !== undefined) {
      updates.heightCm = heightCm ? Number(heightCm) : null;
    }

    if (weightKg !== undefined) {
      updates.weightKg = weightKg ? Number(weightKg) : null;
    }

    const user = await User.findByIdAndUpdate(req.session.userId, updates, {
      new: true,
      runValidators: true
    });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    req.session.userName = user.name;
    req.session.userGoal = user.goal;

    res.json(toUserPayload(user));
  } catch (error) {
    res.status(400).json({ message: "Unable to update profile." });
  }
});

app.post("/api/progress/complete", isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const todayString = getTodayString();

    if (user.lastCompletedDate === todayString) {
      return res.status(400).json({ message: "You already completed today's workout." });
    }

    const nextProgress = Math.min(user.progress + 1, 90);
    const newStreak =
      user.lastCompletedDate === getYesterdayString() ? user.streak + 1 : 1;
    const bonusPoints = newStreak > 0 && newStreak % 7 === 0 ? 25 : 0;
    const pointsEarned = 10 + bonusPoints;
    const latestBadge = getBadgeForProgress(nextProgress);

    user.progress = nextProgress;
    user.streak = newStreak;
    user.rewardPoints += pointsEarned;
    user.latestBadge = latestBadge;
    user.lastCompletedDate = todayString;

    if (!user.completedDays.includes(nextProgress)) {
      user.completedDays.push(nextProgress);
    }

    await user.save();

    res.json({
      user: toUserPayload(user),
      reward: {
        progress: nextProgress,
        pointsEarned,
        latestBadge,
        rank: getRankForPoints(user.rewardPoints)
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to complete workout." });
  }
});

app.post("/api/photos", isAuthenticated, async (req, res) => {
  try {
    const { label, imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ message: "Photo URL is required." });
    }

    const user = await User.findById(req.session.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.progressPhotos.unshift({
      label: label || `Day ${Math.max(user.progress, 1)} progress`,
      imageUrl
    });

    user.progressPhotos = user.progressPhotos.slice(0, 8);
    await user.save();

    res.json(toUserPayload(user));
  } catch (error) {
    res.status(400).json({ message: "Unable to save photo." });
  }
});

app.get("/api/workouts", isAuthenticated, (req, res) => {
  const { mode, level, week, day } = req.query;

  let filteredWorkouts = workouts;

  // Filter the workout list using the selected mode and difficulty level.
  if (mode && mode !== "All") {
    filteredWorkouts = filteredWorkouts.filter((workout) => workout.type === mode);
  }

  if (level && level !== "All") {
    filteredWorkouts = filteredWorkouts.filter(
      (workout) => workout.difficulty === level
    );
  }

  if (week) {
    const weekNumber = Number(week);

    if (!Number.isNaN(weekNumber) && weekNumber > 0) {
      const startDay = (weekNumber - 1) * 7 + 1;
      const endDay = Math.min(startDay + 6, 90);

      filteredWorkouts = filteredWorkouts.filter(
        (workout) => workout.dayNumber >= startDay && workout.dayNumber <= endDay
      );
    }
  }

  if (day) {
    const dayNumber = Number(day);

    if (!Number.isNaN(dayNumber) && dayNumber > 0) {
      filteredWorkouts = filteredWorkouts.filter(
        (workout) => workout.dayNumber === dayNumber
      );
    }
  }

  res.json(filteredWorkouts);
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
