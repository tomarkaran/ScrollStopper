// Default state: blocker is enabled
const DEFAULT_STATE = true;

// Initialize storage with default state
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(['blockerEnabled'], (result) => {
    if (result.blockerEnabled === undefined) {
      chrome.storage.local.set({ blockerEnabled: DEFAULT_STATE });
    }
  });
});

// Check if URL should be blocked
function shouldBlockUrl(url) {
  if (!url) return false;
  
  const blockedPatterns = [
    'youtube.com/shorts/',
    'instagram.com/reels/'
  ];
  
  return blockedPatterns.some(pattern => url.includes(pattern));
}

// Get redirect URL based on the current URL
function getRedirectUrl(currentUrl) {
  if (currentUrl.includes('youtube.com')) {
    return 'https://www.youtube.com';
  } else if (currentUrl.includes('instagram.com')) {
    return 'https://www.instagram.com';
  }
  // Fallback to Google search
  return 'https://www.google.com/search?q=google.com';
}

// Handle URL blocking
async function handleUrlBlocking(tabId, url) {
  if (!url) return;
  
  // Check if blocker is enabled
  const result = await chrome.storage.local.get(['blockerEnabled']);
  const isEnabled = result.blockerEnabled !== false; // Default to true
  
  if (isEnabled && shouldBlockUrl(url)) {
    const redirectUrl = getRedirectUrl(url);
    
    try {
      await chrome.tabs.update(tabId, { url: redirectUrl });
      console.log(`Blocked ${url} and redirected to ${redirectUrl}`);
    } catch (error) {
      console.error('Error redirecting tab:', error);
    }
  }
}

// Listen for history state updates (SPA navigation)
chrome.webNavigation.onHistoryStateUpdated.addListener(
  (details) => {
    if (details.frameId === 0) { // Main frame only
      handleUrlBlocking(details.tabId, details.url);
    }
  },
  { url: [{ hostContains: 'youtube.com' }, { hostContains: 'instagram.com' }] }
);

// Listen for completed navigation (initial page loads and full page navigations)
chrome.webNavigation.onCompleted.addListener(
  (details) => {
    if (details.frameId === 0) { // Main frame only
      handleUrlBlocking(details.tabId, details.url);
    }
  },
  { url: [{ hostContains: 'youtube.com' }, { hostContains: 'instagram.com' }] }
);

// Also listen for tab updates as a fallback
chrome.tabs.onUpdated.addListener(
  async (tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url) {
      handleUrlBlocking(tabId, tab.url);
    }
  }
);

