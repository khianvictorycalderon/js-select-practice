document.getElementById("single-selection-value").addEventListener("change", () => {
  const selectedValue = document.getElementById("single-selection-value");
  alert(`Current selected value: ${selectedValue.value}`);
});