document.addEventListener('DOMContentLoaded', function() {
    // Artifact Navigation
    const artifactCards = document.querySelectorAll('.artifact-card');
    artifactCards.forEach(card => {
        card.addEventListener('click', function() {
            const id = this.getAttribute('data-artifact');
            window.location.href = `artifact${id}.html`;
        });
    });

    // Code Tabs
    const tabs = document.querySelectorAll('.code-tab');
    const contents = document.querySelectorAll('.code-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.getAttribute('data-code');
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.querySelector(`.code-content[data-code="${target}"]`).classList.add('active');
        });
    });

    createMatrixRain();
});

function createMatrixRain() {
    const canvas = document.createElement('canvas');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    canvas.style.cssText = "position:fixed;top:0;left:0;pointer-events:none;opacity:0.1;z-index:0;";

    const chars = "0123456789ABCDEFHIJKLMNOPQRSTUVWXYZ";
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#00ff00";
        ctx.font = fontSize + "px monospace";

        drops.forEach((y, i) => {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, y * fontSize);
            if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        });
    }
    setInterval(draw, 35);
}