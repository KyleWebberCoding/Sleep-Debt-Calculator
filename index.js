const getSleepHours = function (day) {
  if (day === "Monday") {
    return 8;
  } else if (day === "Tuesday") {
    return 7;
  } else if (day === "Tuesday") {
    return 7;
  } else if (day === "Wednesday") {
    return 7;
  } else if (day === "Thursday") {
    return 7;
  } else if (day === "Friday") {
    return 7;
  } else if (day === "Saturday") {
    return 7;
  } else if (day === "Sunday") {
    return 7;
  }
};

const getActualSleepHours = () => 
  getSleepHours("Monday") +
  getSleepHours("Tuesday") +
  getSleepHours("Wednesday") +
  getSleepHours("Thursday") +
  getSleepHours("Friday") +
  getSleepHours("Saturday") +
  getSleepHours("Sunday");

console.log(getSleepHours('Monday'));
console.log(getActualSleepHours());

const getIdealSleepHours = () => {
  let idealHours = 8;
  return idealHours * 7;
};

const calculateSleepDebt = () => {
  const actualSleepHours = getActualSleepHours();
  const idealSleepHours = getIdealSleepHours();

  if (actualSleepHours === idealSleepHours) {
    console.log("You've got the perfect amount of sleep!");
  } else if (actualSleepHours > idealSleepHours) {
    console.log("You've got " + (actualSleepHours - actualSleepHours) + "more hours of sleep this week!");
  } else if (actualSleepHours < idealSleepHours) {
    console.log("You should get some rest because you've slept " + (idealSleepHours - actualSleepHours) + " hours less than you should have this week.");
  } else {
    console.log("Error! Something went wrong, check your code.");
  }
};

calculateSleepDebt();