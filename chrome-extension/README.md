# Nebula New Tab — Chrome Extension

Replaces Chrome's New Tab page with the homepage URL you configure.

## Default destination
https://nebula-red-gamma.vercel.app/

## Install locally
1. Extract `nebula-new-tab-extension.zip` to a permanent folder on your computer.
2. Open Chrome and visit `chrome://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the extracted `nebula-new-tab-extension` folder (the one containing `manifest.json`).
6. Open a new tab to test it.

## Change the destination
Click the extension's puzzle-piece menu, pin **Nebula New Tab** if desired, then click its icon. Enter a URL and choose **Save URL**. You can also right-click the extension icon and choose **Options**.

## Multiple Chrome profiles
Repeat the local installation steps in every Chrome profile. Chrome extensions are installed per profile. The saved destination is stored with `chrome.storage.sync`, so Chrome can sync it within a profile when Chrome Sync is enabled; separate Chrome profiles should be configured separately.

## Share
Share the ZIP with another person. They can extract it and use **Load unpacked**. This local installation does not require Chrome Web Store publishing or paid hosting.

## Notes
- This extension uses Manifest V3 and only requests the `storage` permission.
- It does not change your Nebula website or its files.
- Only `http://` and `https://` destinations are accepted.
- Keep the extracted extension folder in place. Do not delete or move it after loading the unpacked extension.
