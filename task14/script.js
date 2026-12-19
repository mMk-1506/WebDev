// Distinct variables for operations (at least 5 required)
const sumLimitN = 10;
const tableBaseN = 5;
const targetNumber = 153;
const primeCheckNumber = targetNumber;
const factorTargetNumber = targetNumber;
const digitSumNumber = targetNumber;
const armstrongCandidate = targetNumber;

// 1. Sum of first n numbers
let sumOfFirstN = 0;
for (let i = 1; i <= sumLimitN; i++) {
    sumOfFirstN += i;
}
console.log(`Sum of first ${sumLimitN} numbers: ${sumOfFirstN}`);

// 2. Multiplication table of n
console.log(`Multiplication table of ${tableBaseN}:`);
const tableLines = [];
for (let i = 1; i <= 10; i++) {
    const row = `${tableBaseN} x ${i} = ${tableBaseN * i}`;
    console.log(row);
    tableLines.push(row);
}

// 3. Check if prime
let isPrime = primeCheckNumber > 1;
for (let divisor = 2; divisor * divisor <= primeCheckNumber; divisor++) {
    if (primeCheckNumber % divisor === 0) {
        isPrime = false;
        break;
    }
}
const primeLabel = isPrime ? "Yes" : "No";
console.log(`Is it a prime number? ${primeLabel}`);

// 4. Factors
const factors = [];
for (let i = 1; i <= factorTargetNumber; i++) {
    if (factorTargetNumber % i === 0) {
        factors.push(i);
    }
}
console.log(`Factors: ${factors.join(", ")}`);

// 5. Sum of digits
let tempForDigits = Math.abs(digitSumNumber);
let digitSum = 0;
while (tempForDigits > 0) {
    digitSum += tempForDigits % 10;
    tempForDigits = Math.floor(tempForDigits / 10);
}
console.log(`Sum of its digits: ${digitSum}`);

// 6. Armstrong number check (using digit count so it works beyond 3 digits too)
const digitsString = String(Math.abs(armstrongCandidate));
const power = digitsString.length;
let armstrongSum = 0;
let tempForArmstrong = Math.abs(armstrongCandidate);

while (tempForArmstrong > 0) {
    const digit = tempForArmstrong % 10;
    armstrongSum += digit ** power;
    tempForArmstrong = Math.floor(tempForArmstrong / 10);
}

const isArmstrong = armstrongSum === armstrongCandidate;
const armstrongLabel = isArmstrong ? "Yes" : "No";
console.log(`Is it an Armstrong number? ${armstrongLabel}`);

// Optional: mirror summary in #output
const outputEl = document.getElementById("output");
if (outputEl) {
    outputEl.textContent = [
        `Ex - Number :- ${targetNumber}`,
        `Sum of first ${sumLimitN} numbers: ${sumOfFirstN}`,
        `Sum of its digits: ${digitSum}`,
        `Is it an Armstrong number? ${armstrongLabel}`,
        `Is it a prime number? ${primeLabel}`,
        `Factors: ${factors.join(", ")}`,
        "",
        `Table of ${tableBaseN}:`,
        ...tableLines,
    ].join("\n");
}