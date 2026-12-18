
const P = 100000;  // Principal amount
const r = 0.10;    // Rate of interest (10%)
const n = 1;       // Compounded once per year
const t = 3;       // Time in years

// Calculate final amount
const A = P * Math.pow((1 + r / n), (n * t));

// Calculate compound interest
const CI = A - P;

// Display results
console.log("Principal Amount: " + P);
console.log("Final Amount: " + A.toFixed(2));
console.log("The compound interest after " + t + " years is: " + CI.toFixed(2));
