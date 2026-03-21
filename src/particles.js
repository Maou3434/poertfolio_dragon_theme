/* ============================================
   DRAKONIS Particle System
   Canvas-based ember/spark renderer using sprite textures
   ============================================ */

const PARTICLE_SPRITES = [
    '/particles/flame_01.png',
    '/particles/flame_02.png',
    '/particles/flame_03.png',
    '/particles/flame_05.png',
    '/particles/flame_06.png',
    '/particles/spark_05.png',
    '/particles/spark_06.png',
    '/particles/flare_01.png',
];

class Particle {
    constructor(canvas, sprites) {
        this.canvas = canvas;
        this.sprite = sprites[Math.floor(Math.random() * sprites.length)];
        this.reset();
    }

    reset() {
        const w = this.canvas.width;
        const h = this.canvas.height;

        this.x = Math.random() * w;
        this.y = h + Math.random() * 100;
        this.size = 8 + Math.random() * 24;
        this.speedY = -(0.3 + Math.random() * 0.8);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = 0;
        this.targetOpacity = 0.15 + Math.random() * 0.5;
        this.fadeInRate = 0.005 + Math.random() * 0.01;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.wobbleAmplitude = 0.5 + Math.random() * 1.5;
        this.wobbleFrequency = 0.01 + Math.random() * 0.02;
        this.wobblePhase = Math.random() * Math.PI * 2;
        this.life = 0;
        this.maxLife = 400 + Math.random() * 600;
        this.alive = true;
    }

    update(mouseX, mouseY) {
        this.life++;

        // Fade in
        if (this.life < 60) {
            this.opacity = Math.min(this.opacity + this.fadeInRate, this.targetOpacity);
        }

        // Fade out near end of life
        if (this.life > this.maxLife - 100) {
            this.opacity *= 0.97;
        }

        // Movement
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.wobblePhase + this.life * this.wobbleFrequency) * this.wobbleAmplitude * 0.1;
        this.rotation += this.rotationSpeed;

        // Mouse interaction — gentle repel
        if (mouseX !== null && mouseY !== null) {
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                const force = (150 - dist) / 150 * 0.3;
                this.x += (dx / dist) * force;
                this.y += (dy / dist) * force;
            }
        }

        // Kill if off-screen or life exceeded
        if (this.y < -50 || this.life > this.maxLife || this.opacity < 0.01) {
            this.alive = false;
        }
    }

    draw(ctx) {
        if (this.opacity <= 0 || !this.sprite.complete) return;

        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.drawImage(
            this.sprite,
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size
        );
        ctx.restore();
    }
}

export class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.maxParticles = 40;
        this.sprites = [];
        this.mouseX = null;
        this.mouseY = null;
        this.running = false;
        this.spawnTimer = 0;
        this.spawnInterval = 8; // frames between spawns

        this.loadSprites();
        this.resize();
        this.bindEvents();
    }

    loadSprites() {
        PARTICLE_SPRITES.forEach(src => {
            const img = new Image();
            img.src = src;
            this.sprites.push(img);
        });
    }

    resize() {
        if (!this.canvas) return;
        const parent = this.canvas.parentElement;
        this.canvas.width = parent.offsetWidth;
        this.canvas.height = parent.offsetHeight;
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());

        this.canvas.parentElement.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });

        this.canvas.parentElement.addEventListener('mouseleave', () => {
            this.mouseX = null;
            this.mouseY = null;
        });
    }

    spawnParticle() {
        if (this.sprites.length === 0) return;
        const p = new Particle(this.canvas, this.sprites);
        this.particles.push(p);
    }

    update() {
        // Spawn new particles
        this.spawnTimer++;
        if (this.spawnTimer >= this.spawnInterval && this.particles.length < this.maxParticles) {
            this.spawnParticle();
            this.spawnTimer = 0;
        }

        // Update existing particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            this.particles[i].update(this.mouseX, this.mouseY);
            if (!this.particles[i].alive) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        for (const p of this.particles) {
            p.draw(this.ctx);
        }
    }

    loop() {
        if (!this.running) return;
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    }

    start() {
        if (this.running) return;
        this.running = true;
        this.loop();
    }

    stop() {
        this.running = false;
    }
}
