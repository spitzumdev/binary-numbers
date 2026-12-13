const weights = [128, 64, 32, 16, 8, 4, 2, 1];
let bits = Array(8).fill(0);

const bitsContainer = document.getElementById("bits");
const decimalElement = document.getElementById("decimal");
const binaryElement = document.getElementById("binary");
const equationElement = document.getElementById("equation");

// Create the eight clickable bit cards.
weights.forEach(function (weight, index) {
  const card = document.createElement("div");
  card.className = "bit-card";

  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Bit with place value " + weight);
  button.setAttribute("aria-pressed", "false");

  button.innerHTML =
    '<span class="bit">0</span>' +
    '<span class="weight">' + weight + '</span>' +
    '<span class="contribution">+ 0</span>';

  button.addEventListener("click", function () {
    if (bits[index] === 0) {
      bits[index] = 1;
    } else {
      bits[index] = 0;
    }

    updateDisplay();
  });

  card.appendChild(button);
  bitsContainer.appendChild(card);
});

// Update the binary number, decimal result, and calculation.
function updateDisplay() {
  const buttons = bitsContainer.querySelectorAll("button");
  let total = 0;
  const activeValues = [];

  bits.forEach(function (bit, index) {
    const contribution = bit * weights[index];
    total = total + contribution;

    if (bit === 1) {
      activeValues.push(weights[index]);
    }

    const button = buttons[index];
    button.setAttribute("aria-pressed", String(bit === 1));
    button.querySelector(".bit").textContent = bit;
    button.querySelector(".contribution").textContent = "+ " + contribution;
  });

  const binaryNumber = bits.join("");

  decimalElement.textContent = total;
  binaryElement.textContent = binaryNumber;

  if (activeValues.length > 0) {
    equationElement.textContent =
      activeValues.join(" + ") + " = " + total;
  } else {
    equationElement.textContent = "All bits are 0, so the total is 0.";
  }
}

// Convert a decimal number into an 8-bit binary number.
function setNumber(value) {
  const binaryString = value.toString(2).padStart(8, "0");
  bits = binaryString.split("").map(Number);
  updateDisplay();
}

// Clear all bits.
document.getElementById("clear").addEventListener("click", function () {
  setNumber(0);
});

// Change every 0 to 1 and every 1 to 0.
document.getElementById("invert").addEventListener("click", function () {
  bits = bits.map(function (bit) {
    return bit === 1 ? 0 : 1;
  });

  updateDisplay();
});

// Generate a random 8-bit number (from 0 to 255).
document.getElementById("random").addEventListener("click", function () {
  const randomNumber = Math.floor(Math.random() * 256);
  setNumber(randomNumber);
});

// Load one of the five examples from the exercise.
const presetButtons = document.querySelectorAll(".preset");

presetButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = Number(button.dataset.value);
    setNumber(value);
  });
});

// Show the initial value.
updateDisplay();
