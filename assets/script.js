document.getElementById("single-selection-value").addEventListener("change", () => {
  const selectedValue = document.getElementById("single-selection-value");
  alert(`Current selected value: ${selectedValue.value}`);
});

// Mouse-Based selection of inputs
document.getElementById("multi-selection-value").addEventListener("mousedown", (e) => {
  if (e.target.tagName === "OPTION") {
    e.preventDefault(); // Prevent default behavior
    e.target.selected = !e.target.selected;
  }
});

// Get multiple values
function getValues() {
  const selected = [];
  document.querySelectorAll("#multi-selection-value option:checked")
  .forEach(item => selected.push(item.value));

  alert(`Selected values: ${selected.join(", ")}`);
}