function rotateArray(arr, k) {
  k = k % arr.length;
  return arr.slice(-k).concat(arr.slice(0, -k));
}

// ✅ Example usage:
const original = [1, 2, 3, 4, 5, 6];
const rotated = rotateArray(original, 2);
console.log("Original array:", original);
console.log("Rotated array:", rotated);

// Output: [1, 2, 3, 4, 5, 6]
// Output: [5, 6, 1, 2, 3, 4]
