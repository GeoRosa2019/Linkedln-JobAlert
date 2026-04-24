chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Example notificiation
function showNotification(title, message) {
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'images/icon-48.png',
    title: title,
    message: message
  });
}