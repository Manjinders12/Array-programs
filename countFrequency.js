function countFrequency(arr) {
  let freq = {};
  for (let num of arr) {
    freq[num] = (freq[num] || 0) + 1;
  }
  return freq;
}

// example
const sampleArray = [1, 2, 2, 3, 1, 4, 2, 3];
const frequencies = countFrequency(sampleArray);
console.log("Element frequencies:", frequencies);
