# Scroll Stopper Chrome Extension

A Chrome Extension (Manifest V3) that blocks YouTube Shorts and Instagram Reels to help you stay focused.

## Features

- 🛑 Automatically redirects away from YouTube Shorts and Instagram Reels
- 🔄 Catches redirects even when clicking internal links (SPA navigation)
- 🎛️ Toggle switch to enable/disable the blocker
- 💾 Remembers your preference

## Installation Instructions

### Step 1: Prepare the Extension Files

Make sure you have all the following files in a folder:
- `manifest.json`
- `background.js`
- `popup.html`
- `popup.js`

**Note about icons:** The manifest references icon files (`icon16.png`, `icon48.png`, `icon128.png`). These are optional. If you want to add icons:
1. Create three PNG images with sizes 16x16, 48x48, and 128x128 pixels
2. Name them `icon16.png`, `icon48.png`, and `icon128.png`
3. Place them in the same folder as the other files

If you don't add icons, Chrome will use a default icon.

### Step 2: Load the Extension in Chrome

1. Open Google Chrome
2. Navigate to `chrome://extensions/` (or go to Menu → Extensions → Manage Extensions)
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked**
5. Select the folder containing your extension files
6. The extension should now appear in your extensions list

### Step 3: Pin the Extension (Optional)

1. Click the puzzle piece icon (🧩) in Chrome's toolbar
2. Find "Scroll Stopper" in the list
3. Click the pin icon to keep it visible in your toolbar

### Step 4: Use the Extension

1. Click the extension icon in your toolbar
2. Use the toggle switch to turn the blocker ON or OFF
3. The extension will automatically redirect you when you try to access:
   - YouTube Shorts (`youtube.com/shorts/`)
   - Instagram Reels (`instagram.com/reels/`)

## How It Works

- The extension monitors URL changes using `chrome.webNavigation.onHistoryStateUpdated` to catch single-page application (SPA) navigation
- When you click internal links on YouTube or Instagram, the extension detects the URL change and redirects if needed
- The blocker state is stored locally and persists across browser sessions

## Redirect Behavior

- **YouTube Shorts** → Redirects to `https://www.youtube.com`
- **Instagram Reels** → Redirects to `https://www.instagram.com`
- **Fallback** → Redirects to Google search

## Troubleshooting

- If the extension doesn't work, make sure it's enabled in `chrome://extensions/`
- Check that the toggle is set to ON in the popup
- Try refreshing the page after enabling/disabling the blocker
- Make sure you've granted the necessary permissions when prompted


