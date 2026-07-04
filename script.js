/**
 * CYBER DODGE - Script Engine
 * Architect: Devicyt © 2026
 * 
 * High performance canvas-based cybersecurity avoidance game with custom particles,
 * multi-layered threats, power-ups, direct drag and D-pad touch controls,
 * local storage preservation, and procedurally synthesized soundtracks.
 */

// --- WEB AUDIO SYNTHESIZER ---
class CyberSoundSynth {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.synthInterval = null;
        this.bassStep = 0;
        this.tempo = 280; // ms per step
    }

    init() {
        if (this.ctx) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContextClass();
        } catch (e) {
            console.warn("Web Audio not supported in this browser:", e);
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        if (this.muted) {
            this.stopMusic();
        } else {
            this.init();
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
            this.startMusic();
        }
        return this.muted;
    }

    playClick() {
        this.init();
        if (!this.ctx || this.muted) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.08);
        } catch (e) {}
    }

    playExplosion() {
        if (!this.ctx || this.muted) return;
        try {
            const duration = 0.6;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.exponentialRampToValueAtTime(10, now + duration);
            
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(now + duration);
        } catch (e) {}
    }

    playPowerup() {
        if (!this.ctx || this.muted) return;
        try {
            const duration = 0.4;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(440, now + 0.1);
            osc.frequency.linearRampToValueAtTime(880, now + 0.25);
            osc.frequency.linearRampToValueAtTime(1760, now + 0.4);
            
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(now + duration);
        } catch (e) {}
    }

    playShieldDown() {
        if (!this.ctx || this.muted) return;
        try {
            const duration = 0.5;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(100, now + duration);
            
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(now + duration);
        } catch (e) {}
    }

    playEmpPulse() {
        if (!this.ctx || this.muted) return;
        try {
            const duration = 0.7;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(900, now);
            osc.frequency.linearRampToValueAtTime(50, now + duration);
            
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(now + duration);
        } catch (e) {}
    }

    startMusic() {
        this.stopMusic();
        this.init();
        if (this.muted) return;

        const playBeat = () => {
            if (this.muted || !this.ctx || this.ctx.state === 'suspended') return;
            try {
                const now = this.ctx.currentTime;
                // E-minor cyber electro pattern (frequencies: E1, G1, A1, B1)
                const scale = [41.20, 41.20, 48.99, 41.20, 55.00, 41.20, 48.99, 36.71];
                const freq = scale[this.bassStep % scale.length];
                
                // Synth Bass Note
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, now);
                osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.05); // dynamic pluck
                
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
                
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start();
                osc.stop(now + 0.24);

                // Synth hi-hat on odd beats
                if (this.bassStep % 2 === 1) {
                    const noise = this.ctx.createOscillator();
                    const noiseGain = this.ctx.createGain();
                    
                    noise.type = 'sine';
                    noise.frequency.setValueAtTime(9000, now);
                    noise.frequency.exponentialRampToValueAtTime(3000, now + 0.04);
                    
                    noiseGain.gain.setValueAtTime(0.01, now);
                    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
                    
                    noise.connect(noiseGain);
                    noiseGain.connect(this.ctx.destination);
                    noise.start();
                    noise.stop(now + 0.045);
                }
                
                this.bassStep++;
            } catch (e) {}
        };

        // Rhythmic loop using setInterval
        this.synthInterval = setInterval(playBeat, this.tempo);
    }

    stopMusic() {
        if (this.synthInterval) {
            clearInterval(this.synthInterval);
            this.synthInterval = null;
        }
    }

    setSpeed(speedMultiplier) {
        // Dynamically accelerate the music beat matching danger intensity
        const newTempo = Math.max(140, Math.floor(280 / speedMultiplier));
        if (Math.abs(this.tempo - newTempo) > 10) {
            this.tempo = newTempo;
            if (this.synthInterval && !this.muted) {
                this.startMusic();
            }
        }
    }

    playBeep(freq = 800, type = 'sine', duration = 0.15) {
        this.init();
        if (!this.ctx || this.muted) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {}
    }
}

// --- INITIALIZE SOUND SYNTH ---
const sound = new CyberSoundSynth();

// --- GAME CORE ENGINE ---
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// System DOM States
const startScreen = document.getElementById("start-screen");
const pauseScreen = document.getElementById("pause-screen");
const gameoverScreen = document.getElementById("gameover-screen");
const scoreVal = document.getElementById("score-val");
const highscoreVal = document.getElementById("highscore-val");
const speedVal = document.getElementById("speed-val");
const finalScore = document.getElementById("final-score");
const finalHighscore = document.getElementById("final-highscore");
const newHighBadge = document.getElementById("new-high-badge");
const pauseThreatLevel = document.getElementById("pause-threat-level");

// Buttons & Toggles
const btnStart = document.getElementById("btn-start");
const btnResume = document.getElementById("btn-resume");
const btnRestart = document.getElementById("btn-restart");
const btnPause = document.getElementById("btn-pause");
const btnAudio = document.getElementById("btn-audio");
const iconSoundOn = document.getElementById("icon-sound-on");
const iconSoundOff = document.getElementById("icon-sound-off");

// Game Constants
const STATE = { START: 0, PLAYING: 1, PAUSED: 2, GAMEOVER: 3 };
let gameState = STATE.START;

let score = 0;
let highScore = parseInt(localStorage.getItem("cyberdodge_highscore")) || 0;
let speedMultiplier = 1.0;
let lastTime = 0;
let scoreTimer = 0;
let speedTimer = 0;

// Set highscore readout initially
highscoreVal.textContent = String(highScore).padStart(5, '0');

// Key Bindings State
const keys = {
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false
};

// --- DYNAMIC VIEWPORT RESIZING ---
function resizeCanvas() {
    const viewport = canvas.parentElement;
    const rect = viewport.getBoundingClientRect();
    console.log("resizeCanvas: parent rect width =", rect.width, "height =", rect.height);
    canvas.width = rect.width;
    canvas.height = rect.height;
    console.log("resizeCanvas: canvas size set to", canvas.width, "x", canvas.height);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// --- PLAYER AGENT DEFINITION ---
const player = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: 24, // width/height
    speed: 800, // max speed pixels per sec
    friction: 0.15, // velocity damping
    shieldActive: false,
    slowMoTimer: 0,
    empShockwave: null,
    trail: [],
    maxTrailLen: 8,

    init() {
        this.x = canvas.width / 2;
        this.y = canvas.height * 0.75;
        this.vx = 0;
        this.vy = 0;
        this.shieldActive = false;
        this.slowMoTimer = 0;
        this.empShockwave = null;
        this.trail = [];
    },

    update(dt) {
        // Slow Mo depletion
        if (this.slowMoTimer > 0) {
            this.slowMoTimer -= dt;
        }

        // Emp depletion
        if (this.empShockwave) {
            this.empShockwave.radius += 800 * dt;
            this.empShockwave.alpha -= 1.8 * dt;
            if (this.empShockwave.alpha <= 0) {
                this.empShockwave = null;
            }
        }

        // Apply Keyboard Inputs
        let dx = 0;
        let dy = 0;
        if (keys.a || keys.ArrowLeft) dx = -1;
        if (keys.d || keys.ArrowRight) dx = 1;
        if (keys.w || keys.ArrowUp) dy = -1;
        if (keys.s || keys.ArrowDown) dy = 1;

        // Apply Dpad Touch Inputs
        if (dpadDirections.left) dx = -1;
        if (dpadDirections.right) dx = 1;
        if (dpadDirections.up) dy = -1;
        if (dpadDirections.down) dy = 1;

        // Direct Touch Drag interpolation overrides inputs if dragging is active
        if (touchDrag.active) {
            const targetX = touchDrag.x;
            const targetY = touchDrag.y;
            // Smoothly ease towards the target coordinate
            this.x += (targetX - this.x) * 0.25;
            this.y += (targetY - this.y) * 0.25;
            this.vx = 0;
            this.vy = 0;
        } else {
            // Apply velocities with damping for smooth deceleration feeling
            if (dx !== 0 && dy !== 0) {
                // Normalize diagonals
                dx *= 0.7071;
                dy *= 0.7071;
            }

            this.vx += dx * this.speed * dt * 5;
            this.vy += dy * this.speed * dt * 5;

            // Apply friction stasis
            this.vx *= (1 - this.friction);
            this.vy *= (1 - this.friction);

            this.x += this.vx * dt;
            this.y += this.vy * dt;
        }

        // Screen Boundary Constraints
        if (this.x < this.size) { this.x = this.size; this.vx = 0; }
        if (this.x > canvas.width - this.size) { this.x = canvas.width - this.size; this.vx = 0; }
        if (this.y < this.size) { this.y = this.size; this.vy = 0; }
        if (this.y > canvas.height - this.size) { this.y = canvas.height - this.size; this.vy = 0; }

        // Trail updates
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.maxTrailLen) {
            this.trail.shift();
        }
    },

    draw() {
        // 1. Draw Player trail lines
        for (let i = 0; i < this.trail.length; i++) {
            const ratio = i / this.trail.length;
            ctx.strokeStyle = `rgba(0, 240, 255, ${ratio * 0.35})`;
            ctx.lineWidth = this.size * ratio * 0.8;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            
            ctx.beginPath();
            if (i === 0) {
                ctx.moveTo(this.trail[i].x, this.trail[i].y);
            } else {
                ctx.moveTo(this.trail[i - 1].x, this.trail[i - 1].y);
                ctx.lineTo(this.trail[i].x, this.trail[i].y);
            }
            ctx.stroke();
        }

        // 2. Draw active EMP shockwave pulse
        if (this.empShockwave) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${this.empShockwave.alpha})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(this.empShockwave.x, this.empShockwave.y, this.empShockwave.radius, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = `rgba(0, 240, 255, ${this.empShockwave.alpha * 0.5})`;
            ctx.lineWidth = 15;
            ctx.beginPath();
            ctx.arc(this.empShockwave.x, this.empShockwave.y, this.empShockwave.radius, 0, Math.PI * 2);
            ctx.stroke();
        }

        // 3. Draw Player Box (Glowing blue digital node)
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#00f0ff";
        
        ctx.fillStyle = "#00f0ff";
        ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);

        // Core cyan accent highlight
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(this.x - this.size / 4, this.y - this.size / 4, this.size / 2, this.size / 2);
        
        // 4. Draw active protective neon Shield Ring
        if (this.shieldActive) {
            ctx.shadowBlur = 18;
            ctx.shadowColor = "#00f0ff";
            ctx.strokeStyle = "#00f0ff";
            ctx.lineWidth = 3;
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 1.25, 0, Math.PI * 2);
            ctx.stroke();

            // Tech nodes inside shield
            ctx.strokeStyle = "rgba(0, 240, 255, 0.4)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 0.95, 0, Math.PI * 2);
            ctx.stroke();
        }

        // 5. Draw active Slow-Mo aura bubble
        if (this.slowMoTimer > 0) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#39ff14";
            ctx.strokeStyle = "rgba(57, 255, 20, 0.25)";
            ctx.lineWidth = 2;
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 1.6, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.shadowBlur = 0; // Restore context default shadow stasis
    }
};

// --- OBJECT CLASSIFICATIONS (VIRUSES, POWERUPS, SPARK PARTICLES, ALERTS) ---
let threats = [];
let powerups = [];
let particles = [];
let alerts = [];

class Threat {
    constructor(x, type) {
        this.x = x;
        this.y = -40;
        this.type = type; // 'normal', 'fast', 'zigzag', 'splitter'
        this.baseSpeed = 0;
        this.vy = 0;
        this.vx = 0;
        this.size = 0;
        this.angle = 0;
        this.rotSpeed = (Math.random() - 0.5) * 3;
        this.pulse = 0;
        this.glitchTimer = 0;

        switch (type) {
            case 'fast':
                this.size = 14;
                this.baseSpeed = 380;
                ctx.fillStyle = "#ffaa00";
                break;
            case 'zigzag':
                this.size = 20;
                this.baseSpeed = 200;
                this.vx = Math.random() > 0.5 ? 180 : -180;
                break;
            case 'splitter':
                this.size = 42;
                this.baseSpeed = 100;
                break;
            case 'normal':
            default:
                this.size = 22;
                this.baseSpeed = 220;
                break;
        }
    }

    update(dt, speedMult, slowMoActive) {
        const timeScale = slowMoActive ? 0.35 : 1.0;
        
        // Speed scaling based on level/time
        this.vy = this.baseSpeed * speedMult * timeScale;
        this.y += this.vy * dt;

        if (this.type === 'zigzag') {
            this.x += this.vx * timeScale * dt;
            if (this.x < this.size || this.x > canvas.width - this.size) {
                this.vx *= -1; // Bounce horizontally
            }
        }

        this.angle += this.rotSpeed * timeScale * dt;
        this.pulse += 10 * dt;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.shadowBlur = 10;

        if (this.type === 'normal') {
            ctx.shadowColor = "#ff0055";
            ctx.fillStyle = "#ff0055";
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            // Glitch warning line inside
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(-this.size/6, -this.size/2, this.size/3, this.size);
        } else if (this.type === 'fast') {
            ctx.shadowColor = "#ffea00";
            ctx.fillStyle = "#ffea00";
            // Draw speed triangle block
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.lineTo(this.size, this.size);
            ctx.lineTo(-this.size, this.size);
            ctx.closePath();
            ctx.fill();
        } else if (this.type === 'zigzag') {
            ctx.shadowColor = "#e000ff";
            ctx.fillStyle = "#e000ff";
            // Draw diamond block
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.lineTo(this.size, 0);
            ctx.moveTo(this.size, 0);
            ctx.lineTo(0, this.size);
            ctx.lineTo(-this.size, 0);
            ctx.closePath();
            ctx.fill();
        } else if (this.type === 'splitter') {
            ctx.shadowColor = "#ff00aa";
            ctx.fillStyle = "#ff00aa";
            // Rotating large cyber octagon/spiked wheel
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(0, 0, this.size * 0.3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
        ctx.shadowBlur = 0;
    }
}

class Powerup {
    constructor(x, type) {
        this.x = x;
        this.y = -30;
        this.type = type; // 'shield', 'slowmo', 'emp'
        this.size = 20;
        this.speed = 130;
        this.sineTime = Math.random() * 100;
    }

    update(dt, slowMoActive) {
        const timeScale = slowMoActive ? 0.35 : 1.0;
        this.y += this.speed * timeScale * dt;
        
        // Sine wave horizontal wiggle
        this.sineTime += 5 * dt;
        this.x += Math.sin(this.sineTime) * 80 * dt;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.shadowBlur = 12;

        if (this.type === 'shield') {
            ctx.shadowColor = "#00f0ff";
            ctx.strokeStyle = "#00f0ff";
            ctx.fillStyle = "rgba(0, 240, 255, 0.2)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // inner shield letter 'S'
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 10px Orbitron";
            ctx.fillText("S", -4, 4);
        } else if (this.type === 'slowmo') {
            ctx.shadowColor = "#39ff14";
            ctx.strokeStyle = "#39ff14";
            ctx.fillStyle = "rgba(57, 255, 20, 0.2)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // Timer letter 'T'
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 10px Orbitron";
            ctx.fillText("T", -4, 4);
        } else if (this.type === 'emp') {
            ctx.shadowColor = "#ffea00";
            ctx.strokeStyle = "#ffea00";
            ctx.fillStyle = "rgba(255, 234, 0, 0.2)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // EMP letter 'E'
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 10px Orbitron";
            ctx.fillText("E", -4, 4);
        }

        ctx.restore();
        ctx.shadowBlur = 0;
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 350;
        this.vy = (Math.random() - 0.5) * 350;
        this.color = color;
        this.size = Math.random() * 4 + 2;
        this.life = 0;
        this.maxLife = Math.random() * 0.4 + 0.3; // duration
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vx *= 0.95; // air friction
        this.vy *= 0.95;
        this.life += dt;
    }

    draw() {
        const ratio = 1 - (this.life / this.maxLife);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = ratio;
        ctx.fillRect(this.x - this.size/2, this.y - this.size/2, this.size, this.size);
        ctx.globalAlpha = 1.0;
    }
}

class AlertIndicator {
    constructor(x, y, text, color) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.vy = -60; // moves up
        this.life = 0;
        this.maxLife = 1.2; // seconds
    }

    update(dt) {
        this.y += this.vy * dt;
        this.life += dt;
    }

    draw() {
        const ratio = 1 - (this.life / this.maxLife);
        ctx.save();
        ctx.globalAlpha = ratio;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.font = "bold 14px Orbitron";
        ctx.textAlign = "center";
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
}

// --- AMBIENT NEON DRIFTING BACKGROUND PARTICLES ---
let ambientParticles = [];
function spawnAmbientParticles() {
    for (let i = 0; i < 40; i++) {
        ambientParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 50 + 20,
            color: Math.random() > 0.6 ? "rgba(0, 240, 255, 0.15)" : "rgba(255, 0, 85, 0.1)"
        });
    }
}

function updateAmbientParticles(dt) {
    ambientParticles.forEach(p => {
        p.y += p.speed * dt;
        if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
        }
    });
}

function drawAmbientBackground() {
    ambientParticles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });
}

// --- GAME LOGIC CONTROLLERS ---
let threatSpawnTimer = 0;
let powerupSpawnTimer = 0;

function triggerExplosion(x, y, color, count = 20) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function triggerEmp() {
    sound.playEmpPulse();
    player.empShockwave = {
        x: player.x,
        y: player.y,
        radius: 0,
        alpha: 1.0
    };

    alerts.push(new AlertIndicator(player.x, player.y - 40, "EMP SYSTEM DISCHARGE!", "#ffea00"));

    // Eliminate all active threats
    threats.forEach(t => {
        triggerExplosion(t.x, t.y, "#ffea00", 12);
        score += 150;
    });
    threats = [];
}

function checkCollision(r1, r2) {
    // Simple box-circle collision approximation (efficient and highly gameplay responsive)
    const dist = Math.hypot(r1.x - r2.x, r1.y - r2.y);
    return dist < (r1.size/2 + r2.size/2);
}

function spawnThreatNode() {
    const x = Math.random() * (canvas.width - 50) + 25;
    
    // Choose threat node classification based on progression/speed multipliers
    let r = Math.random();
    let type = 'normal';

    if (speedMultiplier > 2.2) {
        if (r < 0.25) type = 'normal';
        else if (r < 0.50) type = 'fast';
        else if (r < 0.75) type = 'zigzag';
        else type = 'splitter';
    } else if (speedMultiplier > 1.6) {
        if (r < 0.4) type = 'normal';
        else if (r < 0.7) type = 'fast';
        else type = 'zigzag';
    } else if (speedMultiplier > 1.2) {
        if (r < 0.6) type = 'normal';
        else type = 'fast';
    }
    
    threats.push(new Threat(x, type));
}

function spawnPowerupCapsule() {
    const x = Math.random() * (canvas.width - 50) + 25;
    const r = Math.random();
    let type = 'shield';
    if (r < 0.33) type = 'slowmo';
    else if (r < 0.66) type = 'emp';
    
    powerups.push(new Powerup(x, type));
}

// --- SCORE RECORD PRESERVATION ---
function saveHighScore() {
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("cyberdodge_highscore", highScore);
        highscoreVal.textContent = String(highScore).padStart(5, '0');
        return true;
    }
    return false;
}

// --- MAIN ENGINE SIMULATION LOOP ---
function updateGame(dt) {
    if (gameState !== STATE.PLAYING) return;

    // 1. Uptime Timer ticking score incrementation
    scoreTimer += dt;
    if (scoreTimer >= 1.0) {
        scoreTimer = 0;
        score += Math.floor(10 * speedMultiplier);
        scoreVal.textContent = String(score).padStart(5, '0');
    }

    // 2. Incremental threat speed / level system
    speedTimer += dt;
    if (speedTimer >= 10.0) { // Every 10 seconds, increase difficulty
        speedTimer = 0;
        speedMultiplier += 0.15;
        speedVal.textContent = speedMultiplier.toFixed(1) + "x";
        
        // Speed up synthesized music tempo!
        sound.setSpeed(speedMultiplier);

        alerts.push(new AlertIndicator(
            canvas.width / 2, 
            canvas.height / 3, 
            `SECURITY GAP DETECTED: CPU SPEED SPEED ${speedMultiplier.toFixed(1)}x`, 
            "#ffea00"
        ));
        sound.playBeep(800, 'sine', 0.15);
    }

    // 3. Player entity operations
    player.update(dt);

    // 4. Ambient particles updates
    updateAmbientParticles(dt);

    // 5. Threat spawn frequency ticking
    threatSpawnTimer += dt;
    const currentSpawnRate = Math.max(0.28, 0.95 / speedMultiplier);
    if (threatSpawnTimer >= currentSpawnRate) {
        threatSpawnTimer = 0;
        spawnThreatNode();
    }

    // 6. Power-ups spawn ticking
    powerupSpawnTimer += dt;
    if (powerupSpawnTimer >= 12.0) { // spawn item every 12 seconds
        powerupSpawnTimer = 0;
        spawnPowerupCapsule();
    }

    // 7. Threat Nodes Updates & Collisions
    const slowMoActive = player.slowMoTimer > 0;
    for (let i = threats.length - 1; i >= 0; i--) {
        const t = threats[i];
        t.update(dt, speedMultiplier, slowMoActive);

        // Check EMP boundaries collisions
        if (player.empShockwave) {
            const distToShockwave = Math.hypot(t.x - player.empShockwave.x, t.y - player.empShockwave.y);
            if (distToShockwave < player.empShockwave.radius) {
                triggerExplosion(t.x, t.y, "#ffea00", 10);
                score += 50;
                threats.splice(i, 1);
                continue;
            }
        }

        // Check direct player collision
        if (checkCollision(player, t)) {
            // Check Shield stasis
            if (player.shieldActive) {
                player.shieldActive = false;
                triggerExplosion(t.x, t.y, "#00f0ff", 15);
                sound.playShieldDown();
                alerts.push(new AlertIndicator(player.x, player.y - 45, "CORE SHIELD BROKEN", "#00f0ff"));
                threats.splice(i, 1);
                continue;
            } else {
                // Game Over Trigger
                endGameFlow();
                return;
            }
        }

        // Clean out of bounds elements
        if (t.y > canvas.height + 40) {
            threats.splice(i, 1);
        }
    }

    // 8. Power-Ups Updates & Collisions
    for (let i = powerups.length - 1; i >= 0; i--) {
        const p = powerups[i];
        p.update(dt, slowMoActive);

        if (checkCollision(player, p)) {
            sound.playPowerup();
            
            if (p.type === 'shield') {
                player.shieldActive = true;
                alerts.push(new AlertIndicator(p.x, p.y, "CORE SHIELD DEPLOYED!", "#00f0ff"));
                triggerExplosion(p.x, p.y, "#00f0ff", 15);
            } else if (p.type === 'slowmo') {
                player.slowMoTimer = 5.0; // 5 seconds duration
                alerts.push(new AlertIndicator(p.x, p.y, "TIME DILATION INITIATED", "#39ff14"));
                triggerExplosion(p.x, p.y, "#39ff14", 15);
            } else if (p.type === 'emp') {
                triggerEmp();
            }

            powerups.splice(i, 1);
            continue;
        }

        if (p.y > canvas.height + 40) {
            powerups.splice(i, 1);
        }
    }

    // 9. Particle arrays operations
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update(dt);
        if (particles[i].life >= particles[i].maxLife) {
            particles.splice(i, 1);
        }
    }

    // 10. Alert messages operations
    for (let i = alerts.length - 1; i >= 0; i--) {
        alerts[i].update(dt);
        if (alerts[i].life >= alerts[i].maxLife) {
            alerts.splice(i, 1);
        }
    }
}

function drawGame() {
    // Clear viewport with deep neon-cyber trail opacity (creates beautiful glow smear)
    ctx.fillStyle = "rgba(6, 7, 13, 0.28)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render elements
    drawAmbientBackground();

    // Render power-up capsules
    powerups.forEach(p => p.draw());

    // Render threat nodes
    threats.forEach(t => t.draw());

    // Render particles explosion splashes
    particles.forEach(p => p.draw());

    // Render active HUD floating indicators
    alerts.forEach(a => a.draw());

    // Render main player box
    player.draw();
}

function gameLoop(time) {
    if (!window.loggedGameLoop) {
        window.loggedGameLoop = true;
        console.log("gameLoop: first run, gameState =", gameState);
    }
    if (lastTime === 0) lastTime = time;
    let dt = (time - lastTime) / 1000;
    
    // Prevent massive lag leaps on tab suspensions
    if (dt > 0.1) dt = 0.1;
    
    lastTime = time;

    updateGame(dt);
    drawGame();

    if (gameState === STATE.PLAYING) {
        requestAnimationFrame(gameLoop);
    }
}

// --- STATE MANAGEMENT FLOWS ---
function startGameFlow() {
    console.log("startGameFlow: entered");
    sound.playClick();
    sound.init();
    if (sound.ctx && sound.ctx.state === 'suspended') {
        sound.ctx.resume();
    }

    // Setup HUD UI
    startScreen.classList.remove("active");
    pauseScreen.classList.remove("active");
    gameoverScreen.classList.remove("active");
    btnPause.classList.remove("hidden");

    // Initialize game specs
    score = 0;
    speedMultiplier = 1.0;
    scoreTimer = 0;
    speedTimer = 0;
    threatSpawnTimer = 0;
    powerupSpawnTimer = 0;

    scoreVal.textContent = "00000";
    speedVal.textContent = "1.0x";

    threats = [];
    powerups = [];
    particles = [];
    alerts = [];
    ambientParticles = [];
    
    spawnAmbientParticles();
    player.init();

    // Start Synthesizer beats
    sound.tempo = 280;
    sound.startMusic();

    gameState = STATE.PLAYING;
    lastTime = 0;
    requestAnimationFrame(gameLoop);
}

function pauseGameFlow() {
    if (gameState !== STATE.PLAYING) return;
    
    sound.playClick();
    gameState = STATE.PAUSED;
    sound.stopMusic();

    // Toggle overlay
    pauseScreen.classList.add("active");
    btnPause.classList.add("hidden");

    // Display status based on current threat density
    if (speedMultiplier > 2.0) {
        pauseThreatLevel.textContent = "CRITICAL BREACH";
        pauseThreatLevel.className = "text-pink";
    } else if (speedMultiplier > 1.4) {
        pauseThreatLevel.textContent = "STRESSED SECTOR";
        pauseThreatLevel.className = "text-yellow";
    } else {
        pauseThreatLevel.textContent = "MODERATE LOAD";
        pauseThreatLevel.className = "text-blue";
    }
}

function resumeGameFlow() {
    if (gameState !== STATE.PAUSED) return;
    
    sound.playClick();
    pauseScreen.classList.remove("active");
    btnPause.classList.remove("hidden");
    
    gameState = STATE.PLAYING;
    sound.startMusic();
    lastTime = 0;
    requestAnimationFrame(gameLoop);
}

function endGameFlow() {
    gameState = STATE.GAMEOVER;
    sound.stopMusic();
    sound.playExplosion();

    // Spawn massive beautiful spark explosion at collision coordinate
    triggerExplosion(player.x, player.y, "#ff0055", 40);
    triggerExplosion(player.x, player.y, "#ffffff", 25);
    triggerExplosion(player.x, player.y, "#00f0ff", 20);

    // Hide Pause elements
    btnPause.classList.add("hidden");

    // Save Score & high score check
    const isNewHigh = saveHighScore();
    finalScore.textContent = score;
    finalHighscore.textContent = highScore;

    if (isNewHigh) {
        newHighBadge.classList.add("pulse-active");
    } else {
        newHighBadge.classList.remove("pulse-active");
    }

    // Toggle Gameover Overlay screen active
    gameoverScreen.classList.add("active");
}

// --- BROWSER BINDINGS & KEYBOARD LISTENERS ---
window.addEventListener("keydown", (e) => {
    // Prevent scrolling default page movements when playing
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key) && gameState === STATE.PLAYING) {
        e.preventDefault();
    }
    
    const key = e.key.toLowerCase();
    if (keys.hasOwnProperty(key)) keys[key] = true;
    if (keys.hasOwnProperty(e.key)) keys[e.key] = true;

    // Handle Escape button as Pause trigger
    if (e.key === "Escape" || key === "p") {
        if (gameState === STATE.PLAYING) {
            pauseGameFlow();
        } else if (gameState === STATE.PAUSED) {
            resumeGameFlow();
        }
    }
});

window.addEventListener("keyup", (e) => {
    const key = e.key.toLowerCase();
    if (keys.hasOwnProperty(key)) keys[key] = false;
    if (keys.hasOwnProperty(e.key)) keys[e.key] = false;
});

// Click handlers
btnStart.addEventListener("click", startGameFlow);
btnResume.addEventListener("click", resumeGameFlow);
btnRestart.addEventListener("click", startGameFlow);

btnPause.addEventListener("click", () => {
    if (gameState === STATE.PLAYING) {
        pauseGameFlow();
    }
});

btnAudio.addEventListener("click", () => {
    const isMuted = sound.toggleMute();
    if (isMuted) {
        iconSoundOn.classList.add("hidden");
        iconSoundOff.classList.remove("hidden");
    } else {
        iconSoundOn.classList.remove("hidden");
        iconSoundOff.classList.add("hidden");
    }
});

// --- D-PAD / VIRTUAL BUTTON CONTROLS ---
const dpadDirections = { up: false, down: false, left: false, right: false };

function bindDpad(elementId, direction) {
    const btn = document.getElementById(elementId);
    if (!btn) return;

    const startAction = (e) => {
        e.preventDefault();
        dpadDirections[direction] = true;
    };

    const endAction = (e) => {
        e.preventDefault();
        dpadDirections[direction] = false;
    };

    btn.addEventListener("touchstart", startAction);
    btn.addEventListener("touchend", endAction);
    btn.addEventListener("touchcancel", endAction);
    
    // Also bind standard mouse clicks for virtual joystick testing on desktop
    btn.addEventListener("mousedown", () => { dpadDirections[direction] = true; });
    btn.addEventListener("mouseup", () => { dpadDirections[direction] = false; });
    btn.addEventListener("mouseleave", () => { dpadDirections[direction] = false; });
}

bindDpad("ctrl-up", "up");
bindDpad("ctrl-down", "down");
bindDpad("ctrl-left", "left");
bindDpad("ctrl-right", "right");

// --- MOBILE TOUCH DRAG SYSTEM (Direct Screen Dodge Control) ---
const touchDrag = { active: false, x: 0, y: 0 };

canvas.addEventListener("touchstart", (e) => {
    if (gameState !== STATE.PLAYING) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    touchDrag.active = true;
    // Map screen coordinate to canvas boundary ratios
    touchDrag.x = ((touch.clientX - rect.left) / rect.width) * canvas.width;
    touchDrag.y = ((touch.clientY - rect.top) / rect.height) * canvas.height;
});

canvas.addEventListener("touchmove", (e) => {
    if (gameState !== STATE.PLAYING || !touchDrag.active) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    touchDrag.x = ((touch.clientX - rect.left) / rect.width) * canvas.width;
    touchDrag.y = ((touch.clientY - rect.top) / rect.height) * canvas.height;
});

canvas.addEventListener("touchend", (e) => {
    touchDrag.active = false;
});

canvas.addEventListener("touchcancel", (e) => {
    touchDrag.active = false;
});

// Setup terminal startup line print triggers
const termLogs = document.querySelector(".terminal-logs");
if (termLogs) {
    // Automatically auto-scroll logs to bottom as lines generate
    const observer = new MutationObserver(() => {
        termLogs.scrollTop = termLogs.scrollHeight;
    });
    observer.observe(termLogs, { childList: true });
}
