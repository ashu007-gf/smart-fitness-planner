const homeExercises = [
  {
    exerciseName: "Bodyweight Squats",
    repsSets: "3 sets x 15 reps",
    videoUrl: "https://www.youtube.com/embed/aclHkVaku9U"
  },
  {
    exerciseName: "Push-Ups",
    repsSets: "3 sets x 12 reps",
    videoUrl: "https://www.youtube.com/embed/IODxDxX7oi4"
  },
  {
    exerciseName: "Plank Hold",
    repsSets: "3 rounds x 40 seconds",
    videoUrl: "https://www.youtube.com/embed/pSHjTRCQxIw"
  },
  {
    exerciseName: "Lunges",
    repsSets: "3 sets x 12 reps each leg",
    videoUrl: "https://www.youtube.com/embed/QOVaHwm-Q6U"
  },
  {
    exerciseName: "Mountain Climbers",
    repsSets: "3 rounds x 30 seconds",
    videoUrl: "https://www.youtube.com/embed/nmwgirgXLYM"
  }
];

const gymExercises = [
  {
    exerciseName: "Bench Press",
    repsSets: "4 sets x 10 reps",
    videoUrl: "https://www.youtube.com/embed/rT7DgCr-3pg"
  },
  {
    exerciseName: "Lat Pulldown",
    repsSets: "4 sets x 12 reps",
    videoUrl: "https://www.youtube.com/embed/CAwf7n6Luuc"
  },
  {
    exerciseName: "Leg Press",
    repsSets: "4 sets x 12 reps",
    videoUrl: "https://www.youtube.com/embed/IZxyjW7MPJQ"
  },
  {
    exerciseName: "Dumbbell Shoulder Press",
    repsSets: "3 sets x 12 reps",
    videoUrl: "https://www.youtube.com/embed/qEwKCR5JCog"
  },
  {
    exerciseName: "Cable Row",
    repsSets: "4 sets x 12 reps",
    videoUrl: "https://www.youtube.com/embed/GZbfZ033f74"
  }
];

const cardioExercises = [
  {
    exerciseName: "Brisk Walking",
    repsSets: "30 minutes",
    videoUrl: "https://www.youtube.com/embed/cwlvTcWR3Gs"
  },
  {
    exerciseName: "Jump Rope",
    repsSets: "5 rounds x 2 minutes",
    videoUrl: "https://www.youtube.com/embed/1BZM5YJzvIU"
  },
  {
    exerciseName: "High Knees",
    repsSets: "4 rounds x 40 seconds",
    videoUrl: "https://www.youtube.com/embed/oDdkytliOqE"
  }
];

const stretchExercises = [
  {
    exerciseName: "Full Body Stretch",
    repsSets: "15 minutes",
    videoUrl: "https://www.youtube.com/embed/L_xrDAtykMI"
  },
  {
    exerciseName: "Hamstring Stretch",
    repsSets: "3 rounds x 30 seconds",
    videoUrl: "https://www.youtube.com/embed/v6Vq4Z2Nf4A"
  },
  {
    exerciseName: "Shoulder Mobility Stretch",
    repsSets: "3 rounds x 30 seconds",
    videoUrl: "https://www.youtube.com/embed/6jHsraw2NIk"
  }
];

const levels = ["Beginner", "Intermediate", "Advanced"];
const allGroups = {
  Home: homeExercises,
  Gym: gymExercises,
  Cardio: cardioExercises,
  Stretch: stretchExercises
};
const typeOrder = ["Home", "Gym", "Cardio", "Stretch"];

const workouts = Array.from({ length: 90 }, (_, index) => {
  const dayNumber = index + 1;
  const type = typeOrder[index % typeOrder.length];
  const difficulty = levels[Math.floor(index / 30)];
  const exercisePool = allGroups[type];
  const selectedExercise = exercisePool[index % exercisePool.length];

  return {
    dayNumber,
    exerciseName: selectedExercise.exerciseName,
    repsSets: selectedExercise.repsSets,
    difficulty,
    type,
    videoUrl: selectedExercise.videoUrl
  };
});

module.exports = workouts;
