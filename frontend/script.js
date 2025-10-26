const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resumeBtn = document.getElementById('resume');
const stopBtn = document.getElementById('stop');
const cancelBtn = document.getElementById('cancel');
const timerDisplay = document.querySelector('.timer-display');
const body = document.querySelector('body');

let sessionId = null;
let timerInterval = null;
let seconds = 0;

const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds]
        .map(v => v < 10 ? "0" + v : v)
        .join(":");
}

const updateTimer = () => {
    seconds++;
    timerDisplay.textContent = formatTime(seconds);
}

const updateBackgroundColor = (color) => {
    body.style.backgroundColor = color;
}

startBtn.addEventListener('click', async () => {
    const response = await fetch('http://localhost:3003/timer/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 1 }), // Assuming user ID 1 for now
    });
    const data = await response.json();
    sessionId = data.sessionId;

    seconds = 0;
    timerInterval = setInterval(updateTimer, 1000);

    startBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
    stopBtn.style.display = 'inline-block';
    cancelBtn.style.display = 'inline-block';
    updateBackgroundColor('#d4e6f1');
});

pauseBtn.addEventListener('click', async () => {
    await fetch('http://localhost:3003/timer/pause', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
    });

    clearInterval(timerInterval);

    pauseBtn.style.display = 'none';
    resumeBtn.style.display = 'inline-block';
    updateBackgroundColor('#fcf3cf');
});

resumeBtn.addEventListener('click', async () => {
    await fetch('http://localhost:3003/timer/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
    });

    timerInterval = setInterval(updateTimer, 1000);

    resumeBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
    updateBackgroundColor('#d4e6f1');
});

stopBtn.addEventListener('click', async () => {
    await fetch('http://localhost:3003/timer/stop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
    });

    clearInterval(timerInterval);
    sessionId = null;

    startBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    resumeBtn.style.display = 'none';
    stopBtn.style.display = 'none';
    cancelBtn.style.display = 'none';
    updateBackgroundColor('#e6eefc');
    fetchStats();
});

cancelBtn.addEventListener('click', async () => {
    await fetch('http://localhost:3003/timer/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
    });

    clearInterval(timerInterval);
    sessionId = null;
    timerDisplay.textContent = '00:00:00';


    startBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    resumeBtn.style.display = 'none';
    stopBtn.style.display = 'none';
    cancelBtn.style.display = 'none';
    updateBackgroundColor('#e6eefc');
});

const fetchStats = async () => {
    const response = await fetch('http://localhost:3003/stats?userId=1'); // Assuming user ID 1
    const data = await response.json();
    document.getElementById('stats-today').textContent = `${Math.floor(data.total_day / 3600)}h ${Math.floor((data.total_day % 3600) / 60)}m`;
    document.getElementById('stats-week').textContent = `${Math.floor(data.total_week / 3600)}h ${Math.floor((data.total_week % 3600) / 60)}m`;
    document.getElementById('stats-month').textContent = `${Math.floor(data.total_month / 3600)}h ${Math.floor((data.total_month % 3600) / 60)}m`;
    document.getElementById('stats-year').textContent = `${Math.floor(data.total_year / 3600)}h ${Math.floor((data.total_year % 3600) / 60)}m`;
};

fetchStats();
