const API_KEY = "AIzaSyDkaHtAy5uTI3C5vlN96so0Lc1dXlRZ38U";
const SAFE_BROWSING_URL = "https://safebrowsing.googleapis.com/v4/threatMatches:find?key=" + API_KEY;

// Check the safety of a URL
async function checkUrlSafety(url) {
  const requestBody = {
    client: {
      clientId: "cybersec_guard",
      clientVersion: "1.0"
    },
    threatInfo: {
      threatTypes: ["MALWARE", "SOCIAL_ENGINEERING"],
      platformTypes: ["ANY_PLATFORM"],
      threatEntryTypes: ["URL"],
      threatEntries: [{ url }]
    }
  };

  try {
    const response = await fetch(SAFE_BROWSING_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody)
    });
    const data = await response.json();
    return data.matches ? true : false;
  } catch (error) {
    console.error("Error checking URL safety:", error);
    return false;
  }
}

// Listen for scan requests from the popup using chrome.runtime.onMessage
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "scanPage") {
    const url = sender.tab.url;
    checkUrlSafety(url).then(isUnsafe => {
      sendResponse({ isUnsafe });
    });
    return true; // Ensure asynchronous response handling
  }
});

//helloo
// Handle the rule-based blocking for unsafe URLs using declarativeNetRequest
const ruleId = Math.floor(Math.random() * 1000000); // Generate a random integer ID
chrome.declarativeNetRequest.updateDynamicRules({
  addRules: [{
    id: ruleId, // Use the randomly generated integer ID
    priority: 1,
    action: {
      type: 'block'
    },
    condition: {
      urlFilter: 'https://*/*', // Match all URLs, customize filter as needed
      resourceTypes: ['main_frame']
    }
  }]
}, () => {
  if (chrome.runtime.lastError) {
    console.error('Error updating rules:', chrome.runtime.lastError);
  } else {
    console.log('Rules updated successfully');
  }
});
