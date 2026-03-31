// =============================
// Tab System
// =============================
function showTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = "none");
  const selected = document.getElementById(tabId);
  if (selected) selected.style.display = "block";
}

// =============================
// Toast Notifications
// =============================
function showToast(msg, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = msg;
  toast.className = `show ${type}`;
  setTimeout(() => toast.className = "", 2000);
}

// =============================
// Copy to Clipboard
// =============================
function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => showToast("Copied ✅"))
    .catch(() => showToast("Copy failed ❌", "error"));
}

// =============================
// History Management
// =============================
function saveHistory(item) {
  let history = JSON.parse(localStorage.getItem("waHistory")) || [];
  history.unshift(item);
  if (history.length > 50) history.pop();
  localStorage.setItem("waHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const panel = document.getElementById("historyPanel");
  if (!panel) return;
  const history = JSON.parse(localStorage.getItem("waHistory")) || [];
  panel.innerHTML = history.length === 0 ? "<p>No history yet.</p>" : "";
  history.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "new-entry";
    div.innerHTML = `<p>${i+1}. <a href="${item}" target="_blank">${item}</a>
      <button onclick="copyText('${item}')">Copy 📋</button></p>`;
    panel.appendChild(div);
  });
}

function clearHistory() {
  localStorage.removeItem("waHistory");
  renderHistory();
  showToast("History cleared ✅");
}

// =============================
// Dark Mode
// =============================
function toggleDark() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

// =============================
// WhatsApp Messaging
// =============================
function generateMessageLink(phoneId, messageId, outputId) {
  const phone = document.getElementById(phoneId).value.trim();
  const message = document.getElementById(messageId).value.trim();
  if (!phone || !message) return showToast("Enter phone & message ❌", "error");

  let formatted = phone.replace(/\D/g,"");
  if (formatted.startsWith("0")) formatted = "92" + formatted.slice(1);
  else if(!formatted.startsWith("92")) formatted = "92" + formatted;

  const link = `https://wa.me/${formatted}?text=${encodeURIComponent(message)}`;
  document.getElementById(outputId).innerHTML = `<a href="${link}" target="_blank">${link}</a>
    <button onclick="copyText('${link}')">Copy 📋</button>`;
  saveHistory(link);
  showToast("Message link generated ✅");
}

// =============================
// Number Formatter
// =============================
function formatNumber() {
  const input = document.getElementById("formatInput").value.trim();
  if (!input) return showToast("Enter number ❌","error");
  let num = input.replace(/\D/g,"");
  if(num.startsWith("0")) num = "92" + num.slice(1);
  else if(!num.startsWith("92")) num = "92" + num;
  document.getElementById("formatResult").innerHTML = `<span>${num}</span>
    <button onclick="copyText('${num}')">Copy 📋</button>`;
  saveHistory(num);
  showToast("Number formatted ✅");
}

// =============================
// QR Code Generator
// =============================
function generateQR() {
  const phone = document.getElementById("qrPhone").value.trim();
  const msg = document.getElementById("qrMessage").value.trim();
  const size = parseInt(document.getElementById("qrSize").value);
  const container = document.getElementById("qrResult");

  if(!phone) return showToast("Enter phone ❌","error");
  container.innerHTML = "";

  let formatted = phone.replace(/\D/g,"");
  if(formatted.startsWith("0")) formatted = "92" + formatted.slice(1);
  else if(!formatted.startsWith("92")) formatted = "92" + formatted;

  const link = `https://wa.me/${formatted}?text=${encodeURIComponent(msg)}`;
  new QRCode(container, {text: link, width: size, height: size});

  const copyBtn = document.createElement("button");
  copyBtn.innerText = "Copy QR Link 📋";
  copyBtn.onclick = () => copyText(link);
  container.appendChild(copyBtn);

  saveHistory(link);
  showToast("QR code generated ✅");
}

// =============================
// Bulk Links Generator
// =============================
function generateBulk() {
  const numbers = document.getElementById("bulkNumbers").value.trim().split(",");
  const msg = document.getElementById("bulkMessage").value.trim();
  const container = document.getElementById("bulkResult");

  if(!numbers.length || !msg) return showToast("Enter numbers & message ❌","error");
  container.innerHTML = "";
  const links = [];

  numbers.forEach((n, i) => {
    let num = n.replace(/\D/g,"");
    if(num.startsWith("0")) num = "92" + num.slice(1);
    else if(!num.startsWith("92")) num = "92" + num;
    const link = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    links.push(link);
    const div = document.createElement("div");
    div.innerHTML = `${i+1}. <a href="${link}" target="_blank">${link}</a>
      <button onclick="copyText('${link}')">Copy 📋</button>`;
    container.appendChild(div);
    saveHistory(link);
  });

  const copyAll = document.createElement("button");
  copyAll.innerText = "Copy All 📋";
  copyAll.onclick = () => copyText(links.join("\n"));
  container.appendChild(copyAll);

  showToast(`Bulk links generated ✅`);
}

// =============================
// Single Link Generator
// =============================
function generateLink() {
  const phone = document.getElementById("linkPhone").value.trim();
  const msg = document.getElementById("linkMessage").value.trim();
  if(!phone) return showToast("Enter phone ❌","error");

  let formatted = phone.replace(/\D/g,"");
  if(formatted.startsWith("0")) formatted = "92" + formatted.slice(1);
  else if(!formatted.startsWith("92")) formatted = "92" + formatted;

  const link = `https://wa.me/${formatted}?text=${encodeURIComponent(msg)}`;
  document.getElementById("linkResult").innerHTML = `<a href="${link}" target="_blank">${link}</a>
    <button onclick="copyText('${link}')">Copy 📋</button>`;

  saveHistory(link);
  showToast("Link generated ✅");
}

// =============================
// DOM Loaded
// =============================
window.addEventListener("DOMContentLoaded", () => {
  showTab("messaging");

  if(localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

  renderHistory();

  // Tabs
  document.querySelectorAll(".tabs button").forEach(btn => {
    btn.addEventListener("click", () => showTab(btn.dataset.tab));
  });

  // Dark Mode
  document.getElementById("darkModeBtn").addEventListener("click", toggleDark);

  // WhatsApp Messaging
  document.getElementById("waForm").addEventListener("submit", e => {
    e.preventDefault();
    generateMessageLink("phone", "message", "toolOutput");
  });

  // Bulk Generator
  document.getElementById("generateBulkBtn").addEventListener("click", generateBulk);

  // QR Generator
  document.getElementById("generateQRBtn").addEventListener("click", generateQR);

  // Single Link Generator
  document.getElementById("generateLinkBtn").addEventListener("click", generateLink);

  // Number Formatter
  document.getElementById("formatBtn").addEventListener("click", formatNumber);

  // Clear History
  document.getElementById("clearHistoryBtn").addEventListener("click", clearHistory);
});