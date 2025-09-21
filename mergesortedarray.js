function mergeSortedArrays(arr1, arr2) {
  let merged = [],
    i = 0,
    j = 0;
  while (i < arr1.length && j < arr2.length) {
    merged.push(arr1[i] < arr2[j] ? arr1[i++] : arr2[j++]);
  }
  return merged.concat(arr1.slice(i)).concat(arr2.slice(j));
}
// example
const array1 = [1, 3, 5];
const array2 = [2, 4, 6];
const mergedArray = mergeSortedArrays(array1, array2);
console.log("Merged sorted array:", mergedArray);
