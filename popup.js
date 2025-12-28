// Get DOM elements
const toggle = document.getElementById('blockerToggle');
const status = document.getElementById('status');

// Load current state and update UI
function loadState() {
  chrome.storage.local.get(['blockerEnabled'], (result) => {
    const isEnabled = result.blockerEnabled !== false; // Default to true
    toggle.checked = isEnabled;
    updateStatus(isEnabled);
  });
}

// Update status text
function updateStatus(isEnabled) {
  if (isEnabled) {
    status.textContent = '✓ Blocker is ON';
    status.className = 'status active';
  } else {
    status.textContent = '✗ Blocker is OFF';
    status.className = 'status inactive';
  }
}

// Handle toggle change
toggle.addEventListener('change', (e) => {
  const isEnabled = e.target.checked;
  chrome.storage.local.set({ blockerEnabled: isEnabled }, () => {
    updateStatus(isEnabled);
    console.log(`Blocker ${isEnabled ? 'enabled' : 'disabled'}`);
  });
});

// Load state when popup opens
loadState();

