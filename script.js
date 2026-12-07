const tipOptions = [
  { tipPercentage: 15 },
  { tipPercentage: 18 },
  { tipPercentage: 20 }
];

const billInput = document.querySelector("#bill-amount");
const calculateButton = document.querySelector("#calculate");
const resultsBody = document.querySelector("#results");
const message = document.querySelector("#message");

function billProblem(bill) {
  if (bill.trim() === "") {
    return "Type an amount first.";
  }

  if (Number(bill) < 0) {
    return "Please enter a positive amount.";
  }

  if (Number(bill) >= 0) {
    return "";
  }

  return "Only numbers please.";
}

function calculateTips() {
  const billAmount = Number(billInput.value);
  const problem = billProblem(billInput.value);

  message.textContent = problem;

  if (problem !== "") {
    resultsBody.textContent = "";
    return;
  }

  resultsBody.textContent = "";

  for (const option of tipOptions) {
    const tipAmount = billAmount * option.tipPercentage / 100;
    const total = billAmount + tipAmount;

    const item = document.createElement("li");

    item.textContent = `${option.tipPercentage}% tip: $${tipAmount.toFixed(2)} | Total: $${total.toFixed(2)}`;

    resultsBody.append(item);
  }
}

calculateButton.addEventListener("click", calculateTips);

billInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    calculateTips();
  }
});

