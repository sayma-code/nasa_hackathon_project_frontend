function submitPrompt() {
  let prompt = document.getElementById("prompt").value.trim();
  let outputDiv = document.getElementById("output");

  if (!prompt) {
    outputDiv.textContent = "Please enter a question...";
    return;
  }

  outputDiv.textContent = "Loading...";

  fetch("https://nasa-hackathon-project-2025.onrender.com", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt: prompt })
  })
  .then(response => response.json())
  .then(data => {
    if (data.error) {
      outputDiv.textContent = "Error: " + data.error;
    } else {
      outputDiv.textContent = `AI Response:\n${data.response}\n\nNumber of commas: ${data.comma_count}`;
    }
  })
  .catch(error => {
    outputDiv.textContent = "Error: " + error.message;
  });
}