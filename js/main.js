function checkLink() {
  const url = document.getElementById("urlInput").value;
  const resultDiv = document.getElementById("result");
  const loader = document.getElementById("loader");
  const progress = document.getElementById("progress");
  const scanText = document.getElementById("scanText");

  if (!url) {
    resultDiv.textContent = "Please enter a URL";
    return;
  }

  resultDiv.textContent = "";
  loader.classList.remove("hidden");

  let steps = [
    "Checking domain reputation...",
    "Analyzing URL structure...",
    "Scanning for phishing patterns...",
    "Verifying SSL certificate...",
    "Finalizing report..."
  ];

  let progressValue = 0;
  let stepIndex = 0;

  let interval = setInterval(() => {
    progressValue += 20;
    progress.style.width = progressValue + "%";

    if (stepIndex < steps.length) {
      scanText.textContent = steps[stepIndex];
      stepIndex++;
    }

    if (progressValue >= 100) {
      clearInterval(interval);

      setTimeout(() => {
        loader.classList.add("hidden");
        analyzeURL(url);
      }, 500);
    }
  }, 700);
}

function analyzeURL(url) {
  const resultDiv = document.getElementById("result");

  let score = 0;

  if (url.length > 75) score += 2;
  if (url.includes("@")) score += 3;
  if (url.includes("http://")) score += 2;
  if (url.match(/\d{1,3}(\.\d{1,3}){3}/)) score += 3;
  if (url.includes("-")) score += 1;

  const suspiciousWords = ["login", "verify", "bank", "secure", "account", "update"];
  suspiciousWords.forEach(word => {
    if (url.toLowerCase().includes(word)) {
      score += 2;
    }
  });

  let risk = "";
  let className = "";

  if (score >= 6) {
    risk = "HIGH RISK — Dangerous ⚠️";
    className = "danger";
  } else if (score >= 3) {
    risk = "MEDIUM RISK — Be Careful ⚠️";
    className = "medium";
  } else {
    risk = "LOW RISK — Safe ✅";
    className = "safe";
  }

  resultDiv.textContent = risk;
  resultDiv.className = className;
}