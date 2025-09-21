function reverseArray(arr) {
  let result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

// example
const original = [10, 20, 30, 40, 50];
const reversed = reverseArray(original);
console.log("Original array:", original);
console.log("Reversed array:", reversed);
