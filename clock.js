// Use Nepal civil time regardless of the visitor's device time zone.
const nepalClock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit', hour12: true
});
const timeElement = document.getElementById('nepal-time');
const periodElement = document.getElementById('period');
function updateClock() {
  const now = new Date();
  const parts = nepalClock.formatToParts(now);
  timeElement.textContent = parts.filter(part => part.type !== 'dayPeriod').map(part => part.value).join('').trim();
  periodElement.textContent = parts.find(part => part.type === 'dayPeriod').value;
  timeElement.dateTime = now.toISOString();
  timeElement.setAttribute('aria-label', nepalClock.format(now) + ' Nepal time');
}
updateClock();
setInterval(updateClock, 1000);
document.addEventListener('visibilitychange', updateClock);
// Double-click the artwork for an uncluttered fullscreen view. Escape exits.
document.getElementById('gl').addEventListener('dblclick', () => {
  if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  }
});
