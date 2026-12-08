// 1. Orqa fon uchun neon zarrachalar (Canvas animatsiyasi)
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 65; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 1
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0, 240, 255, 0.5)';

    particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < 120) {
                ctx.strokeStyle = `rgba(139, 92, 246, ${1 - dist / 120})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// 2. Terminalda jonli kod yozish animatsiyasi
const codeSnippet = `const student = {
  name: "Sizning Ismingiz",
  goal: "Senior Developer",
  academy: "CodePulse"
};

function startJourney(user) {
  return \`🚀 \${user.name}, IT olamiga xush kelibsiz!\`;
}

console.log(startJourney(student));`;

const typewriterEl = document.getElementById('typewriter');
const terminalOutput = document.getElementById('terminalOutput');
const runCodeBtn = document.getElementById('runCodeBtn');

let charIndex = 0;
function typeCode() {
    if (charIndex < codeSnippet.length) {
        typewriterEl.textContent += codeSnippet.charAt(charIndex);
        charIndex++;
        setTimeout(typeCode, 25);
    } else {
        terminalOutput.textContent = "> 🚀 Sizning Ismingiz, IT olamiga xush kelibsiz!";
    }
}
typeCode();

runCodeBtn.addEventListener('click', () => {
    typewriterEl.textContent = '';
    terminalOutput.textContent = '';
    charIndex = 0;
    typeCode();
});

// 3. Sahifa aylantirilganda elementlarni chiqarish va raqamlarni sanash
const reveals = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');
let countersStarted = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            if (entry.target.classList.contains('stat-card') && !countersStarted) {
                countersStarted = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    let count = 0;
                    const step = Math.ceil(target / 60);
                    const timer = setInterval(() => {
                        count += step;
                        if (count >= target) {
                            counter.textContent = target + (target === 87 ? '%' : '+');
                            clearInterval(timer);
                        } else {
                            counter.textContent = count;
                        }
                    }, 25);
                });
            }
        }
    });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// 4. Kurslarni filtrlash
const tabBtns = document.querySelectorAll('.tab-btn');
const courseCards = document.querySelectorAll('.course-card');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        courseCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 5. FAQ Akkordeon
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('active');
        btn.querySelector('span').textContent = item.classList.contains('active') ? '−' : '+';
    });
});

// 6. Modal va Ariza yuborish
const modal = document.getElementById('registerModal');
const closeModal = document.getElementById('closeModal');
const courseSelect = document.getElementById('courseSelect');
const toast = document.getElementById('toast');

document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-course');
        if (selected) courseSelect.value = selected;
        modal.classList.add('active');
    });
});

closeModal.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    modal.classList.remove('active');
    toast.classList.add('show');
    e.target.reset();
    setTimeout(() => toast.classList.remove('show'), 3500);
});

// 7. Mobil menyu
document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
});
