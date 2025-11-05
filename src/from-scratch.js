const makeIdFunc = () => {
  let count = 0;
  return () => {
    count++
    return count;
  }
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;
  return (guess) => {
    if (attempts === 3) {
      return 'Account locked';
    } else if (guess === correctPassword) {
      return true;
    }
    attempts++;
    return false;
  }

};

const makeMultiplier = (multiplier) => {
  return (number) => {
    return number.map(multiple => multiple * multiplier)
  }
};

const makeFilterByLength = (length) => {
  return (strings) => {
    return strings.filter(string => string.length <= length)
  }
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade <= 100 && grade >= 0) {
        grades.push(grade)
        return true
      } else {
        return false
      }
    },
    getAverage() {
      grades.reduce((acc, cur) => acc + cur, 0) / grades.length
    }
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return items.slice();
    },
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
