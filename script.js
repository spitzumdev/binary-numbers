const placeValues = [128, 64, 32, 16, 8, 4, 2, 1];
let bits = Array(8).fill(0);

const bitGrid = document.getElementById("bitGrid");
const equation = document.getElementById("equation");
const decimalOutput = document.getElementById("decimalOutput");
const decimalSlider = document.getElementById("decimalSlider");

// Build the eight bit columns.
placeValues.forEach(function (value, index) {
  const column = document.createElement("div");
  column.className = "bit-column";

  const placeNumber = document.createElement("div");
  placeNumber.className = "place-number";
  placeNumber.textContent = value;

  const power = document.createElement("div");
  power.className = "power";
  power.innerHTML = "2<sup>" + (7 - index) + "</sup>";

  const bitButton = document.createElement("button");
  bitButton.className = "bit-button";
  bitButton.type = "button";
  bitButton.textContent = "0";
  bitButton.setAttribute("aria-label", "Toggle bit with place value " + value);
  bitButton.setAttribute("aria-pressed", "false");

  const contribution = document.createElement("div");
  contribution.className = "contribution";
  contribution.textContent = "0";

  bitButton.addEventListener("click", function () {
    bits[index] = bits[index] === 0 ? 1 : 0;
    updateTrainer();
  });

  column.appendChild(placeNumber);
  column.appendChild(power);
  column.appendChild(bitButton);
  column.appendChild(contribution);
  bitGrid.appendChild(column);
});

// Calculate the decimal value represented by the current bits.
function getDecimalValue() {
  let total = 0;

  bits.forEach(function (bit, index) {
    total = total + bit * placeValues[index];
  });

  return total;
}

// Update the bits, contributions, equation, and slider.
function updateTrainer() {
  const columns = bitGrid.querySelectorAll(".bit-column");
  const decimalValue = getDecimalValue();
  const binaryValue = bits.join("");

  bits.forEach(function (bit, index) {
    const column = columns[index];
    const button = column.querySelector(".bit-button");
    const contribution = column.querySelector(".contribution");
    const value = bit * placeValues[index];

    button.textContent = bit;
    button.classList.toggle("active", bit === 1);
    button.setAttribute("aria-pressed", String(bit === 1));

    contribution.textContent = bit === 1 ? "+" + value : "0";
    contribution.classList.toggle("active", bit === 1);
  });

  const activeValues = [];

  bits.forEach(function (bit, index) {
    if (bit === 1) {
      activeValues.push(placeValues[index]);
    }
  });

  let calculation = "0";

  if (activeValues.length > 0) {
    calculation = activeValues.join(" + ");
  }

  equation.innerHTML =
    binaryValue + "<sub>2</sub> = " +
    calculation + " = " +
    decimalValue + "<sub>10</sub>";

  decimalOutput.textContent = decimalValue;
  decimalSlider.value = decimalValue;
}

// Moving the slider changes the binary bits.
decimalSlider.addEventListener("input", function () {
  const value = Number(decimalSlider.value);
  const binaryString = value.toString(2).padStart(8, "0");

  bits = binaryString.split("").map(Number);
  updateTrainer();
});

// Show the initial state: 00000000 = 0.
updateTrainer();
