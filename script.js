// Timer 30 Minuten (1800 Sekunden)
const TIMER_DURATION = 1800;
const countdownEl = document.getElementById('countdown');
const tubeFillEl = document.getElementById('tube-fill');
const infoEl = document.getElementById('info');

// Lokaler Speicher-Key
const STORAGE_KEY = 'qr_timer_start';

// Timer-Startzeit setzen oder auslesen
let startTime = localStorage.getItem(STORAGE_KEY);
if (!startTime) {
    startTime = Date.now();
    localStorage.setItem(STORAGE_KEY, startTime);
} else {
    startTime = parseInt(startTime);
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    let remaining = TIMER_DURATION - elapsed;
    if (remaining < 0) remaining = 0;

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    countdownEl.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;

    // Rohr-Füllung
    const fillPercent = (remaining / TIMER_DURATION) * 100;
    tubeFillEl.style.height = fillPercent + '%';

    if (remaining === 0) {
        infoEl.classList.remove('hidden');
        clearInterval(timerInterval);
    }
}

// Alle 1 Sekunde aktualisieren
updateTimer();
const timerInterval = setInterval(updateTimer, 1000);
