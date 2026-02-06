function detectPain() {
  // Get input values
  const painType = document.getElementById("painType").value;
  const painLevel = parseInt(document.getElementById("painLevel").value);
  const duration = document.getElementById("duration").value;
  const result = document.getElementById("result");

  // Validation
  if (painType === "" || duration === "" || isNaN(painLevel)) {
    alert("Please fill all fields");
    return;
  }

  // Reset styles
  result.style.display = "block";
  result.className = "";

  // Logic
  if (painLevel <= 3 && duration === "short") {
    result.classList.add("safe");
    result.innerHTML =
      "✅ Mild pain detected. This is usually normal during pregnancy. Take rest and stay hydrated.";
  } 
  else if (painLevel <= 6 || duration === "medium") {
    result.classList.add("warning");
    result.innerHTML =
      "⚠️ Moderate pain detected. Monitor symptoms and consult a doctor if pain increases.";
  } 
  else {
    result.classList.add("danger");
    result.innerHTML =
      "🚨 Severe or prolonged pain detected. Please seek medical attention immediately.";
  }
}