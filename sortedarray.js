function isSortedAscending(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

// example
const array1 = [1, 2, 3, 4, 5];
const array2 = [5, 3, 4, 1, 2];

console.log(isSortedAscending(array1));
console.log(isSortedAscending(array2));
