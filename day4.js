const parse = (number) => {
  return String(number)
    .split("")
    .map((value) => Number(value));
};

const isAdjacentValid = (array, i) => {
  const count = array.reduce((count, num) => {
    return num === array[i] ? count + 1 : count;
  }, 0);

  return count === 2;
};

const isAdjacentPresent = (array) => {
  let hasAdjacent = false;

  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] === array[i + 1] && !hasAdjacent) {
      hasAdjacent = isAdjacentValid(array, i);
    }
  }

  return hasAdjacent;
};

const isDecreasingValue = (array) => {
  for (let i = 1; i < array.length; i++) {
    if (array[i] < array[i - 1]) return true;
  }
  return false;
};

const isPasswordValid = (number) => {
  return isAdjacentPresent(parse(number)) && !isDecreasingValue(parse(number));
};

const findNoOfPasswords = ({ min, max }) => {
  let count = 0;
  for (let i = min; i <= max; i++) {
    if (isPasswordValid(i)) count++;
  }

  return count;
};

console.log(findNoOfPasswords({ min: 248345, max: 746315 }));
