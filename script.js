let startTime;
let elapsedTime = 0;
let timerInterval;
let lapData = [];

const display = document.getElementById('display');
const lapsList = document.getElementById('lapsList');
const status = document.getElementById('status');

// Format time as HH:MM:SS.ms
function formatTime(time) {
    let hh = Math.floor(time / 3600000);
    let mm = Math.floor((time % 3600000) / 60000);
    let ss = Math.floor((time % 60000) / 1000);
    let ms = Math.floor((time % 1000) / 10);

    return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}<span class="ms">.${ms.toString().padStart(2, '0')}</span>`;
}

function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    display.innerHTML = formatTime(elapsedTime);
}

// Control functions
function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    toggleButtons(true);
    status.innerText = "System Active";
    status.style.color = "var(--primary)";
}

function pause() {
    clearInterval(timerInterval);
    toggleButtons(false);
    status.innerText = "Paused";
    status.style.color = "var(--warning)";
}

function reset() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    display.innerHTML = `00:00:00<span class="ms">.00</span>`;
    toggleButtons(false);
    status.innerText = "System Ready";
    status.style.color = "var(--accent)";
}

function lap() {
    const timeStamp = formatTime(elapsedTime);
    lapData.push(timeStamp.replace('<span class="ms">', '').replace('</span>', ''));
    
    const li = document.createElement('li');
    li.className = 'lap-item';
    li.innerHTML = `<span>Lap ${lapData.length}</span> <span>${timeStamp}</span>`;
    lapsList.prepend(li);
}

function clearLaps() {
    lapData = [];
    lapsList.innerHTML = '';
}

function downloadLaps() {
    if (lapData.length === 0) return alert("No laps recorded!");
    const content = lapData.map((t, i) => `Lap ${i + 1}: ${t}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'laps_report.txt';
    a.click();
}

function toggleButtons(isRunning) {
    document.getElementById('startBtn').disabled = isRunning;
    document.getElementById('pauseBtn').disabled = !isRunning;
    document.getElementById('lapBtn').disabled = !isRunning;
}

// Listeners
document.getElementById('startBtn').onclick = start;
document.getElementById('pauseBtn').onclick = pause;
document.getElementById('resetBtn').onclick = reset;
document.getElementById('lapBtn').onclick = lap;
document.getElementById('clearLapsBtn').onclick = clearLaps;
document.getElementById('downloadBtn').onclick = downloadLaps;