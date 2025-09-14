// ===== GLOBAL VARIABLES =====
let currentStation = 0;
let isPowered = false;
let isPlaying = false;
let volume = 0.5;
let isDragging = false;

// ===== RADIO STATIONS WITH WORKING AUDIO URLS =====
const stations = [
    {
        name: "NIGHTRIDE FM",
        info: "Good Morning NightCity",
        frequency: "107.7",
        url: "GoodMorningNightCity-converted.mp3"
    },
    {
        name: "BODY HEAT",
        info: "DARKSYNTH • INDUSTRIAL", 
        frequency: "103.5",
        url: "1-01 Trauma.mp3"
    },
    {
        name: "RITUAL FM",
        info: "DARK AMBIENT • DRONE",
        frequency: "95.1", 
        url: "1-03 To the Fullest.mp3"
    }
];

// ===== RADIO FUNCTIONALITY =====
function loadStation(index) {
    if (!isPowered) return;

    console.log('Loading station:', index);
    
    const radioAudio = document.getElementById('radioAudio');
    const audioSource = document.getElementById('audioSource');
    const stationName = document.getElementById('stationName');
    const stationInfo = document.getElementById('stationInfo');
    const frequencyDisplay = document.getElementById('frequencyDisplay');
    const presetBtns = document.querySelectorAll('.preset-btn');

    if (!radioAudio || !audioSource || !stationName || !stationInfo || !frequencyDisplay) {
        console.error('Missing radio elements');
        return;
    }

    const station = stations[index];
    stationName.textContent = station.name;
    stationInfo.textContent = 'LOADING...';
    frequencyDisplay.textContent = station.frequency + ' FM';

    // Stop current audio
    radioAudio.pause();
    radioAudio.currentTime = 0;
    
    // Set new source
    audioSource.src = station.url;
    radioAudio.load();
    radioAudio.volume = volume;

    // Try to play when loaded
    const playWhenReady = () => {
        if (isPowered) {
            radioAudio.play().then(() => {
                isPlaying = true;
                stationInfo.textContent = station.info;
                console.log('Playing:', station.name);
            }).catch(e => {
                console.log('Autoplay prevented or failed:', e);
                stationInfo.textContent = 'CLICK TO PLAY • ' + station.info;
                isPlaying = false;
            });
        }
    };

    radioAudio.addEventListener('canplay', playWhenReady, { once: true });

    // Update preset button states
    presetBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
    });

    currentStation = index;
}

function updateVolumeDisplay() {
    const volumeFill = document.getElementById('volumeFill');
    const volumeThumb = document.getElementById('volumeThumb');
    const radioAudio = document.getElementById('radioAudio');
    
    if (!volumeFill || !volumeThumb) return;
    
    const percentage = volume * 100;
    volumeFill.style.width = percentage + '%';
    volumeThumb.style.left = percentage + '%';
    
    if (radioAudio) {
        radioAudio.volume = volume;
    }
}

function updateVolume(e) {
    const volumeControl = document.getElementById('volumeControl');
    if (!volumeControl) return;
    
    const rect = volumeControl.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const percentage = (x / rect.width) * 100;

    volume = percentage / 100;
    updateVolumeDisplay();
}

function animateEQBars() {
    if (isPowered && isPlaying) {
        const eqBars = document.querySelectorAll('.eq-bar');
        eqBars.forEach((bar, index) => {
            const height = Math.random() * 15 + 5;
            bar.style.height = height + 'px';
        });
    }
}

// ===== INITIALIZATION =====
function initializeRadio() {
    console.log('Initializing radio...');
    
    const carRadio = document.getElementById('carRadio');
    const powerBtn = document.getElementById('powerBtn');
    const radioAudio = document.getElementById('radioAudio');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const volumeControl = document.getElementById('volumeControl');
    const liveDot = document.querySelector('.live-dot');

    if (!carRadio || !powerBtn) {
        console.error('Essential radio elements not found');
        return;
    }

    console.log('Radio elements found, setting up...');

    // Initialize radio state
    carRadio.classList.remove('powered-on');
    powerBtn.classList.remove('on');
    if (liveDot) liveDot.style.opacity = '0';

    // Power button functionality
    powerBtn.addEventListener('click', () => {
        console.log('Power button clicked, isPowered:', isPowered);
        
        isPowered = !isPowered;

        if (isPowered) {
            console.log('Powering on radio');
            carRadio.classList.add('powered-on');
            powerBtn.classList.add('on');
            currentStation = 0;
            loadStation(currentStation);
            if (liveDot) liveDot.style.opacity = '1';
        } else {
            console.log('Powering off radio');
            carRadio.classList.remove('powered-on');
            powerBtn.classList.remove('on');
            if (radioAudio) {
                radioAudio.pause();
                radioAudio.currentTime = 0;
            }
            
            const stationName = document.getElementById('stationName');
            const stationInfo = document.getElementById('stationInfo');
            const frequencyDisplay = document.getElementById('frequencyDisplay');
            
            if (stationName) stationName.textContent = 'RADIO OFF';
            if (stationInfo) stationInfo.textContent = 'PRESS POWER TO ACTIVATE';
            if (frequencyDisplay) frequencyDisplay.textContent = '---.-- FM';
            
            presetBtns.forEach(btn => btn.classList.remove('active'));
            if (liveDot) liveDot.style.opacity = '0';
            isPlaying = false;
        }
    });

    // Preset buttons functionality
    presetBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            console.log('Preset button clicked:', index);
            if (isPowered) {
                loadStation(index);
            }
        });
    });

    // Previous/Next buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (isPowered) {
                currentStation = (currentStation - 1 + stations.length) % stations.length;
                loadStation(currentStation);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (isPowered) {
                currentStation = (currentStation + 1) % stations.length;
                loadStation(currentStation);
            }
        });
    }

    // Volume control functionality
    if (volumeControl) {
        volumeControl.addEventListener('mousedown', (e) => {
            isDragging = true;
            updateVolume(e);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                updateVolume(e);
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    // Audio event listeners
    if (radioAudio) {
        radioAudio.addEventListener('play', () => {
            console.log('Audio started playing');
            isPlaying = true;
            if (liveDot) liveDot.style.opacity = '1';
        });

        radioAudio.addEventListener('pause', () => {
            console.log('Audio paused');
            isPlaying = false;
            if (liveDot) liveDot.style.opacity = '0.3';
        });

        radioAudio.addEventListener('error', (e) => {
            console.error('Audio error:', e);
            const stationInfo = document.getElementById('stationInfo');
            if (stationInfo) stationInfo.textContent = 'SIGNAL LOST - TRY ANOTHER STATION';
        });

        radioAudio.addEventListener('loadstart', () => {
            const stationInfo = document.getElementById('stationInfo');
            if (stationInfo) stationInfo.textContent = 'TUNING...';
        });

        // Click display to play/pause
        const displaySection = document.querySelector('.display-section');
        if (displaySection) {
            displaySection.addEventListener('click', () => {
                if (isPowered && radioAudio.src) {
                    if (isPlaying) {
                        radioAudio.pause();
                    } else {
                        radioAudio.play().catch(e => console.log('Play failed:', e));
                    }
                }
            });
        }
    }

    // Initialize volume display
    updateVolumeDisplay();

    // Start EQ animation
    setInterval(animateEQBars, 200);

    console.log('Cyberpunk Radio initialized successfully');
}

// ===== KEYBOARD CONTROLS =====
function initializeKeyboardControls() {
    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'p') {
            const powerBtn = document.getElementById('powerBtn');
            if (powerBtn) powerBtn.click();
            return;
        }

        if (!isPowered) return;

        const radioAudio = document.getElementById('radioAudio');

        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                currentStation = (currentStation - 1 + stations.length) % stations.length;
                loadStation(currentStation);
                break;
            case 'ArrowRight':
                e.preventDefault();
                currentStation = (currentStation + 1) % stations.length;
                loadStation(currentStation);
                break;
            case ' ':
                e.preventDefault();
                if (radioAudio) {
                    if (isPlaying) {
                        radioAudio.pause();
                    } else {
                        radioAudio.play().catch(e => console.log('Play failed:', e));
                    }
                }
                break;
            case 'ArrowUp':
                e.preventDefault();
                volume = Math.min(1, volume + 0.1);
                updateVolumeDisplay();
                break;
            case 'ArrowDown':
                e.preventDefault();
                volume = Math.max(0, volume - 0.1);
                updateVolumeDisplay();
                break;
        }

        // Number keys for presets
        if (e.key >= '1' && e.key <= '3') {
            const presetIndex = parseInt(e.key) - 1;
            if (presetIndex < stations.length) {
                loadStation(presetIndex);
            }
        }
    });
}

// ===== NAVBAR HIDE/SHOW FUNCTIONALITY =====
function initializeNavbar() {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    window.addEventListener("scroll", function () {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            navbar.classList.add("navbar-hidden");
            navbar.classList.remove("navbar-visible");
        } else {
            navbar.classList.remove("navbar-hidden");
            navbar.classList.add("navbar-visible");
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ===== MAIN INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing...');
    initializeRadio();
    initializeKeyboardControls();
    initializeNavbar();
});