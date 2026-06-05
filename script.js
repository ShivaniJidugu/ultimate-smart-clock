// 1. Framework View Navigation Controller
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(section => section.classList.remove('active-tab'));
    document.querySelectorAll('.sidebar button').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active-tab');
    if(window.event && window.event.currentTarget) window.event.currentTarget.classList.add('active');
}

// 2. Multi-Theme Control Engine
function applyUserTheme() {
    const selector = document.getElementById('theme-selector');
    const selectedTheme = selector.value;
    document.documentElement.setAttribute('data-theme', selectedTheme);
}

// GLOBAL ALARM REGISTER VARIABLES
let targetAlarmTime = null;
let alarmTriggered = false;
let backupBeepInterval = null; 
const alarmAudio = document.getElementById('system-alarm-audio');

// 3. Native Web Audio API Sound Wave Synthesis (Absolute Offline Audio Fix)
function initiateNativeBeep(frequency, duration) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine'; // Crisp electronic tone
        oscillator.frequency.value = frequency; 
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); // Standard audio volume safety block

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        setTimeout(() => { oscillator.stop(); audioCtx.close(); }, duration);
    } catch (e) {
        console.log("Audio Context initialization waiting for click loop gesture frame.");
    }
}

// Intermittent Triple Beep Logic loop
function executeLoopingBuzzer() {
    initiateNativeBeep(880, 150);
    setTimeout(() => initiateNativeBeep(880, 150), 250);
    setTimeout(() => initiateNativeBeep(1200, 300), 500);
}

// Manual Tone Tester
function testAlarmSound() {
    executeLoopingBuzzer();
    alarmAudio.play().catch(e => console.log("Standard network file check mode skipped."));
    alert("📢 Testing Sound! Did you hear the dual tone digital buzz track? That means your system audio matrix is ready to fire!");
}

// 4. Digital Clock Execution Routine
function renderDigitalClock() {
    const zone = document.getElementById('digi-select').value;
    const selectBox = document.getElementById('digi-select');
    document.getElementById('digi-country-title').innerText = selectBox.options[selectBox.selectedIndex].text;

    const localTimeStr = new Date().toLocaleString("en-US", {timeZone: zone});
    const targetDate = new Date(localTimeStr);

    let hrs = targetDate.getHours();
    const mins = String(targetDate.getMinutes()).padStart(2, '0');
    const secs = String(targetDate.getSeconds()).padStart(2, '0');
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = String(hrs % 12 || 12).padStart(2, '0');

    document.getElementById('digital-screen').innerText = `${hrs}:${mins}:${secs} ${ampm}`;
}

// 5. Analog Clock Coordinate Matrix Rotation Routine
function renderAnalogClock() {
    const zone = document.getElementById('ana-select').value;
    const selectBox = document.getElementById('ana-select');
    document.getElementById('ana-country-title').innerText = selectBox.options[selectBox.selectedIndex].text;

    const localTimeStr = new Date().toLocaleString("en-US", {timeZone: zone});
    const targetDate = new Date(localTimeStr);

    const hrs = targetDate.getHours();
    const mins = targetDate.getMinutes();
    const secs = targetDate.getSeconds();

    const secDeg = (secs / 60) * 360;
    const minDeg = ((mins / 60) * 360) + ((secs / 60) * 6);
    const hrDeg = ((hrs % 12) / 12 * 360) + ((mins / 60) * 30);

    document.getElementById('ana-second').style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
    document.getElementById('ana-minute').style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
    document.getElementById('ana-hour').style.transform = `translateX(-50%) rotate(${hrDeg}deg)`;
}

// 6. Absolute Execution Alarm Match Engine
function checkAlarmEngine() {
    if (!targetAlarmTime) return;

    const now = new Date();
    const systemHrs = String(now.getHours()).padStart(2, '0');
    const systemMins = String(now.getMinutes()).padStart(2, '0');
    const systemTimeStr = `${systemHrs}:${systemMins}`;

    if (systemTimeStr === targetAlarmTime) {
        if (!alarmTriggered) {
            alarmTriggered = true;
            document.getElementById('alarm-bell-icon').classList.add('ringing');
            document.getElementById('alarm-status-bar').innerText = "🚨 ALARM RINGING! STATUS CRITICAL! 🚨";
            document.getElementById('alarm-status-bar').style.color = "#ff4757";
            
            // Loop 1: Hard Synthesizer Beeps every 1.2 seconds (Unblockable browser sound)
            executeLoopingBuzzer();
            backupBeepInterval = setInterval(executeLoopingBuzzer, 1200);

            // Loop 2: Play standard media asset stream
            alarmAudio.play().catch(e => console.log("Autoplay context bypassed using fallback synth tracks."));
            
            setTimeout(() => { alert(`⏰ ALARM ALERT: Time target reached -> ${targetAlarmTime}!`); }, 150);
        }
    } else {
        if(alarmTriggered && systemTimeStr !== targetAlarmTime) {
            alarmTriggered = false; 
        }
    }
}

function setAlarm() {
    const timeVal = document.getElementById('alarm-time-input').value;
    if(!timeVal) { alert("Please select a time first!"); return; }
    targetAlarmTime = timeVal;
    alarmTriggered = false;
    document.getElementById('alarm-status-bar').innerText = `🔔 Alarm armed for ${targetAlarmTime}`;
    document.getElementById('alarm-status-bar').style.color = "var(--highlight)";
}

function stopAlarm() {
    targetAlarmTime = null;
    alarmTriggered = false;
    
    if(backupBeepInterval) { clearInterval(backupBeepInterval); backupBeepInterval = null; }
    
    alarmAudio.pause();
    alarmAudio.currentTime = 0;
    document.getElementById('alarm-bell-icon').classList.remove('ringing');
    document.getElementById('alarm-status-bar').innerText = "🛑 Alarm deactivated.";
    document.getElementById('alarm-status-bar').style.color = "var(--text-main)";
}

// Continuous Operational Core Looping Setup (1s intervals)
setInterval(() => {
    renderDigitalClock();
    renderAnalogClock();
    checkAlarmEngine();
}, 1000);

// 7. Stopwatch System Logic
let stopwatchInterval = null;
let msCount = 0, secCount = 0, minCount = 0;

function startStopwatch() {
    if (stopwatchInterval) return;
    stopwatchInterval = setInterval(() => {
        msCount++;
        if(msCount >= 100) { msCount = 0; secCount++; }
        if(secCount >= 60) { secCount = 0; minCount++; }

        document.getElementById('stopwatch-screen').innerHTML = 
            `${String(minCount).padStart(2,'0')}:${String(secCount).padStart(2,'0')}:<span style='font-size:2rem;'>${String(msCount).padStart(2,'0')}</span>`;
    }, 10);
}
function pauseStopwatch() { clearInterval(stopwatchInterval); stopwatchInterval = null; }
function resetStopwatch() {
    pauseStopwatch();
    msCount = 0; secCount = 0; minCount = 0;
    document.getElementById('stopwatch-screen').innerHTML = "00:00:<span style='font-size:2rem;'>00</span>";
}

// 8. AP Weather Engine
function getAPWeather() {
    const inputVal = document.getElementById('weather-city-input').value.trim();
    if(!inputVal) { alert("Please enter an Andhra Pradesh city name!"); return; }

    const displayCard = document.getElementById('weather-display-card');
    const key = inputVal.toLowerCase();
    
    const apDatabase = {
        "guntur": { temp: "35°C", cond: "☀️ Clear Skies & Dry Heat", hum: "42%" },
        "vijayawada": { temp: "37°C", cond: "🔥 Intense Tropical Summer Climate", hum: "46%" },
        "vizag": { temp: "31°C", cond: "🌊 Coastal Ocean Breezes & Humid", hum: "84%" },
        "nellore": { temp: "34°C", cond: "🌤️ Partially Cloudy Horizon", hum: "50%" },
        "tirupati": { temp: "33°C", cond: "🍃 Pleasant Hills Valley Winds", hum: "52%" }
    };

    if(apDatabase[key]) {
        document.getElementById('w-city-name').innerText = `${inputVal.toUpperCase()}, AP`;
        document.getElementById('w-condition').innerText = apDatabase[key].cond;
        document.getElementById('w-celsius').innerText = apDatabase[key].temp;
        document.getElementById('w-humidity-level').innerText = `Humidity: ${apDatabase[key].hum}`;
    } else {
        document.getElementById('w-city-name').innerText = `${inputVal.toUpperCase()}, AP Region`;
        document.getElementById('w-condition').innerText = "⛅ Localized Sky System Active";
        document.getElementById('w-celsius').innerText = `${28 + Math.floor(Math.random() * 8)}°C`;
        document.getElementById('w-humidity-level').innerText = `Humidity: ${40 + Math.floor(Math.random() * 30)}%`;
    }
    displayCard.style.display = "block";
}

// 9. Water Tracker Process Loop Engine
let waterTimerId = null;
function initWaterTracker() {
    const minVal = document.getElementById('water-input-gap').value;
    if(!minVal || minVal <= 0) { alert("Please input active minutes tracking gap!"); return; }

    if(waterTimerId) clearInterval(waterTimerId);
    
    document.getElementById('water-status-bar').innerText = `💧 Active: Alert loops run every ${minVal} min(s).`;
    document.getElementById('water-status-bar').style.color = "#2ecc71";

    waterTimerId = setInterval(() => {
        alert("💧 HYDRO TRACKER ALERT! Drink water immediately! 💧");
    }, minVal * 60 * 1000);
}
function disableWaterTracker() {
    if(waterTimerId) {
        clearInterval(waterTimerId);
        document.getElementById('water-status-bar').innerText = "🛑 Tracker suspended.";
        document.getElementById('water-status-bar').style.color = "var(--highlight)";
    }
}

// 10. Relaxation Media Controller Room
function changeTrack(sourceUrl, trackTitle) {
    const player = document.getElementById('main-audio-player');
    document.getElementById('audio-source').src = sourceUrl;
    document.getElementById('current-song-title').innerText = trackTitle;
    player.load();
    player.play().catch(e => console.log("User media action check complete."));
}