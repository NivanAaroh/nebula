const DEFAULT_URL = "https://nebula-red-gamma.vercel.app/";
const field = document.getElementById("url");
const status = document.getElementById("status");
const saveButton = document.getElementById("save");
const openButton = document.getElementById("open");
const resetButton = document.getElementById("reset");

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}
function normaliseAndValidate(value) {
  const raw = value.trim();
  if (!raw) throw new Error("Enter a homepage URL.");
  let parsed;
  try { parsed = new URL(raw); } catch { throw new Error("That URL doesn't look valid."); }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Use a web address beginning with http:// or https://.");
  }
  return parsed.href;
}
chrome.storage.sync.get({ destinationUrl: DEFAULT_URL }, ({ destinationUrl }) => {
  field.value = destinationUrl || DEFAULT_URL;
});
saveButton.addEventListener("click", () => {
  try {
    const destinationUrl = normaliseAndValidate(field.value);
    chrome.storage.sync.set({ destinationUrl }, () => {
      if (chrome.runtime.lastError) {
        showStatus("Could not save: " + chrome.runtime.lastError.message, true);
        return;
      }
      field.value = destinationUrl;
      showStatus("Saved. Your next new tab will open this page.");
    });
  } catch (error) {
    showStatus(error.message, true);
  }
});
openButton.addEventListener("click", () => {
  try { chrome.tabs.create({ url: normaliseAndValidate(field.value) }); }
  catch (error) { showStatus(error.message, true); }
});
resetButton.addEventListener("click", () => {
  field.value = DEFAULT_URL;
  chrome.storage.sync.set({ destinationUrl: DEFAULT_URL }, () => {
    if (chrome.runtime.lastError) showStatus("Could not reset: " + chrome.runtime.lastError.message, true);
    else showStatus("Restored the Nebula default URL.");
  });
});
