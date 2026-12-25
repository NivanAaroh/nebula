const DEFAULT_URL = "https://nebula-red-gamma.vercel.app/";
chrome.storage.sync.get({ destinationUrl: DEFAULT_URL }, ({ destinationUrl }) => {
  const value = typeof destinationUrl === "string" ? destinationUrl.trim() : DEFAULT_URL;
  const safeUrl = /^https?:\/\//i.test(value) ? value : DEFAULT_URL;
  location.replace(safeUrl);
});
