const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true
    },
    goal: {
      type: String,
      required: true,
      enum: ["Weight Loss", "Muscle Gain", "Stay Fit"],
      default: "Stay Fit"
    },
    age: {
      type: Number,
      min: 10,
      max: 100,
      default: null
    },
    heightCm: {
      type: Number,
      min: 80,
      max: 250,
      default: null
    },
    weightKg: {
      type: Number,
      min: 25,
      max: 250,
      default: null
    },
    progress: {
      type: Number,
      min: 0,
      max: 90,
      default: 0
    },
    streak: {
      type: Number,
      min: 0,
      default: 0
    },
    rewardPoints: {
      type: Number,
      min: 0,
      default: 0
    },
    latestBadge: {
      type: String,
      default: "Start Strong"
    },
    completedDays: {
      type: [Number],
      default: []
    },
    lastCompletedDate: {
      type: String,
      default: ""
    },
    progressPhotos: {
      type: [
        {
          label: {
            type: String,
            trim: true,
            default: "Progress photo"
          },
          imageUrl: {
            type: String,
            required: true
          },
          createdAt: {
            type: Date,
            default: Date.now
          }
        }
      ],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
