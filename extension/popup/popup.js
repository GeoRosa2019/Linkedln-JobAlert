const saveButton = document.getElementById('saveButton');
const statusMessage = document.getElementById('statusMessage');

saveButton.addEventListener('click', () => {
    const keywords = document.getElementById('keywords').value;
    const exclude = document.getElementById('exclude').value;

    const data = {
        keywords: keywords.split(',').map(k => k.trim()),
        exclude: exclude.split(',').map(e => e.trim())
    };

    chrome.storage.local.set({ preferences: data }, () => {
        status.textContent = "Saved!";
        setTimeout(() => status.textContent = "", 2000);
    });
});

// Load saved data on open
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get('preferences', (result) => {
        if (result.preferences) {
            document.getElementById('keywords').value = result.preferences.keywords.join(', ');
            document.getElementById('exclude').value = result.preferences.exclude.join(', ');
        }
    });
});