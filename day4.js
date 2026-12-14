const parse = (number) => {
  return String(number)
    .split("")
    .map((value) => Number(value));
};

const isDoublePresent = (array) => {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] === array[i + 1]) return true;
  }
  return false;
};

const isDecreasingValue = (array) => {
  for (let i = 1; i < array.length; i++) {
    if (array[i] < array[i - 1]) return true;
  }
  return false;
};

const isPasswordValid = (number) => {
  return isDoublePresent(parse(number)) && !isDecreasingValue(parse(number));
};

const findNoOfPasswords = ({ min, max }) => {
  let count = 0;
  for (let i = min; i <= max; i++) {
    if (isPasswordValid(i)) count++;
  }

  return count;
};

console.log(findNoOfPasswords({ min: 248345, max: 746315 }));
