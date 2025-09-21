function secondLargest(arr) {
  let unique = [...new Set(arr)];
  if (unique.length < 2) return null;
  unique.sort((a, b) => b - a);
  return unique[1];
}

// example:
const nums1 = [10, 20, 30, 40, 50];
const nums2 = [5, 5, 5];
const nums3 = [88, 53, 32];

console.log("Second largest:", secondLargest(nums1));
console.log("Second largest:", secondLargest(nums2));
console.log("Second largest:", secondLargest(nums3));
