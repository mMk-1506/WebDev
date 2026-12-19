const divideAsync = (numerator, denominator) => {
  return new Promise((resolve, reject) => {
    if (
      typeof numerator !== "number" ||
      typeof denominator !== "number" ||
      Number.isNaN(numerator) ||
      Number.isNaN(denominator)
    ) {
      reject(new Error("Both inputs must be valid numbers."));
      return;
    }

    if (denominator === 0) {
      reject(new Error("Division by zero is not allowed."));
      return;
    }

    resolve(numerator / denominator);
  });
};

const testCases = [
  [10, 2],
  [10, 0],
  [25, 5],
  [-18, 3],
  [7, 0],
  [9, 2],
];

const outputEl = document.getElementById("output");
const logLines = [];

async function runTests() {
  for (let i = 0; i < testCases.length; i++) {
    const [a, b] = testCases[i];
    const header = `Example ${i + 1}: Dividing ${a} by ${b}...`;
    console.log(header);
    logLines.push(header);

    try {
      const result = await divideAsync(a, b);
      const line = `Result: ${result}`;
      console.log(line);
      logLines.push(line);
    } catch (error) {
      const line = `Error: ${error.message}`;
      console.error(line);
      logLines.push(line);
    }

    logLines.push("");
  }

  if (outputEl) {
    outputEl.textContent = logLines.join("\n").trim();
  }
}

runTests();