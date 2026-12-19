// Four variables as requested
const firstNumber = 5;
const secondNumber = 10;
const evenLabel = "even";
const oddLabel = "odd";

function checkEvenOrOdd(number) {
  let parity;

  if (number % 2 === 0) {
    parity = evenLabel;
  } else {
    parity = oddLabel;
  }

  const message = `The number ${number} is ${parity}.`;
  console.log(message);
  return message;
}

const firstResult = checkEvenOrOdd(firstNumber);
const secondResult = checkEvenOrOdd(secondNumber);

// Optional: also show the sample results on the page
const outputEl = document.getElementById("output");
if (outputEl) {
  outputEl.innerHTML = `<p>${firstResult}</p><p>${secondResult}</p>`;
}