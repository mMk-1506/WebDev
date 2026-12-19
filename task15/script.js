const sampleArray = [4, 8, 2, 11, 6, 7, 10];

// 1. Arrow function: find maximum number
const findMaxNumber = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
};

// 2. Anonymous function expression: sum of all elements
const calculateSum = function (arr) {
  let total = 0;
  for (const value of arr) {
    total += value;
  }
  return total;
};

// 3. Function declaration: count odd numbers
function countOddNumbers(arr) {
  let oddCount = 0;
  for (const value of arr) {
    if (value % 2 !== 0) {
      oddCount++;
    }
  }
  return oddCount;
}

const maxNumber = findMaxNumber(sampleArray);
const totalSum = calculateSum(sampleArray);
const oddCount = countOddNumbers(sampleArray);

console.log(`Ex Array:- [${sampleArray.join(", ")}]`);
console.log(`Maximum number: ${maxNumber}`);
console.log(`Sum of all elements: ${totalSum}`);
console.log(`Count of odd numbers: ${oddCount}`);

// Optional: display summary in the page
const outputEl = document.getElementById("output");
if (outputEl) {
  outputEl.textContent = [
    `Ex Array:- [${sampleArray.join(", ")}]`,
    `Maximum number: ${maxNumber}`,
    `Sum of all elements: ${totalSum}`,
    `Count of odd numbers: ${oddCount}`,
  ].join("\n");
}