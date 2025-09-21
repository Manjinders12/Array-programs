function findMaxWithSpread(arr) {
  if (arr.length === 0) {
    return -Infinity;
  }
  return Math.max(...arr);
}

const numbers = [10, 50, 4, 100, 25];
const maxNumber = findMaxWithSpread(numbers);
console.log(`The maximum number is: ${maxNumber}`);
