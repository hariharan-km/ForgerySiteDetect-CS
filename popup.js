// Get the button element
const scanButton = document.getElementById("scanButton");
const resultDiv = document.getElementById("result");

// Add event listener to the button
scanButton.addEventListener("click", () => {
  // Send a message to the background to scan the page URL
  chrome.runtime.sendMessage({ action: "scanPage" }, (response) => {
    if (chrome.runtime.lastError) {
      console.error("Error:", chrome.runtime.lastError);
      resultDiv.textContent = "Error occurred while scanning.";
      resultDiv.style.color = "red";
    } else {
      if (response && response.isUnsafe) {
        resultDiv.textContent = "Warning: This page is unsafe!";
        resultDiv.style.color = "red";
      } else {
        resultDiv.textContent = "The page is safe.";
        resultDiv.style.color = "green";
      }
    }
  });
});
