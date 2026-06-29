/**
 * LUSID GAMES - Scripts de tienda premium
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Cambio de Tema
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        themeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Modo Claro' : 'Modo Oscuro';
    });

    // 2. Lógica de Revelar Juego y Confeti
    const revealBtn = document.getElementById('reveal-btn');
    const revealBox = document.getElementById('game-reveal-box');

    revealBtn.addEventListener('click', () => {
        // Mostrar el contenido
        revealBox.style.display = 'block';
        
        // Lanzar Confeti
        createConfetti();

        // Desactivar botón después del primer clic (opcional)
        revealBtn.textContent = "¡MIRÁ EL TABLERO!";
        revealBtn.style.backgroundColor = "#ccc";
        revealBtn.disabled = true;
    });

    /**
     * Función para crear confeti sin librerías externas
     */
    function createConfetti() {
        const container = document.getElementById('confetti-container');
        const colors = ['#00d4ff', '#ffffff', '#0046ad', '#48bbff'];

        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Posición inicial aleatoria
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            
            // Color y forma aleatoria
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

            container.appendChild(confetti);

            // Animación manual con JS
            let velocityY = Math.random() * 5 + 2;
            let velocityX = (Math.random() - 0.5) * 4;
            let posTop = -10;
            let posLeft = parseFloat(confetti.style.left);

            const fall = setInterval(() => {
                posTop += velocityY;
                posLeft += velocityX;
                confetti.style.top = posTop + 'px';
                confetti.style.left = posLeft + 'vw';

                if (posTop > window.innerHeight) {
                    clearInterval(fall);
                    confetti.remove();
                }
            }, 16);
        }
    }
});