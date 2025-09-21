function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// example
const numbers = [5, 10, 15, 20];
console.log("Sum of array:", sumArray(numbers));
