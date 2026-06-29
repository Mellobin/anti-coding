document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('ideaCard');
    const sparkBtn = document.getElementById('sparkBtn');
    const mainTitle = document.getElementById('mainTitle');
    const subtitle = document.getElementById('subtitle');

    // 1. Mouse movement effect for the glassmorphic card glow
    if (card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    }

    // 2. Background particle creation system
    createParticles(20);

    // 3. Spark button interaction: burst effect and quote changes
    const quotes = [
        "위대한 여정은 언제나 아주 작은 생각으로부터 시작됩니다.",
        "세상을 바꿀 다음 혁신은 당신의 머릿속에 있습니다.",
        "어떤 아이디어든 처음엔 작고 불완전하지만 자라날 가치가 있습니다.",
        "상상력은 지식보다 중요합니다. - 알베르트 아인슈타인",
        "미래를 예측하는 가장 좋은 방법은 미래를 창조하는 것이다. - 피터 드러커",
        "일단 시작해 보세요. 완벽할 필요는 없습니다.",
        "가장 훌륭한 아이디어들은 단순함에서 시작됩니다."
    ];

    let lastQuoteIndex = 0;

    if (sparkBtn) {
        sparkBtn.addEventListener('click', (e) => {
            // Button bounce & ripple animation
            createSparkBurst(e.clientX, e.clientY);

            // Change subtitle with smooth fade transition
            const subtitleEl = document.querySelector('.subtitle');
            if (subtitleEl) {
                subtitleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                subtitleEl.style.opacity = '0';
                subtitleEl.style.transform = 'translateY(10px)';

                setTimeout(() => {
                    let nextIndex = lastQuoteIndex;
                    while (nextIndex === lastQuoteIndex) {
                        nextIndex = Math.floor(Math.random() * quotes.length);
                    }
                    lastQuoteIndex = nextIndex;
                    subtitleEl.textContent = quotes[nextIndex];
                    
                    subtitleEl.style.opacity = '1';
                    subtitleEl.style.transform = 'translateY(0)';
                }, 300);
            }

            // Visual title pop
            if (mainTitle) {
                mainTitle.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    mainTitle.style.transform = 'scale(1)';
                }, 150);
            }
        });
    }
});

// Generate floating background particles
function createParticles(count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random dimensions and layout properties
        const size = Math.random() * 8 + 2;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10 * -1;
        const drift = (Math.random() * 100 - 50) + 'px';
        const maxOpacity = Math.random() * 0.5 + 0.2;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.setProperty('--duration', `${duration}s`);
        particle.style.setProperty('--drift', drift);
        particle.style.setProperty('--max-opacity', maxOpacity);
        particle.style.animationDelay = `${delay}s`;

        // Color variance
        const colors = ['#8a2be2', '#4a00e0', '#ff007f', '#ffffff'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = `radial-gradient(circle, ${randomColor}, transparent 80%)`;

        document.body.appendChild(particle);
    }
}

// Particle burst effect at coordinate
function createSparkBurst(x, y) {
    const burstCount = 15;
    for (let i = 0; i < burstCount; i++) {
        const spark = document.createElement('div');
        spark.style.position = 'fixed';
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        spark.style.width = '8px';
        spark.style.height = '8px';
        spark.style.borderRadius = '50%';
        
        const colors = ['#8a2be2', '#4a00e0', '#ff007f', '#00f2fe', '#ffffff'];
        spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '9999';
        
        document.body.appendChild(spark);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 120 + 40;
        const destinationX = Math.cos(angle) * velocity;
        const destinationY = Math.sin(angle) * velocity;

        spark.animate([
            { transform: 'translate(-50%, -50%) translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(-50%, -50%) translate(${destinationX}px, ${destinationY}px) scale(0)`, opacity: 0 }
        ], {
            duration: Math.random() * 600 + 400,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
            fill: 'forwards'
        }).onfinish = () => {
            spark.remove();
        };
    }
}
