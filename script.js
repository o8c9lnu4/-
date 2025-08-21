// Дополнительные интерактивные эффекты
document.addEventListener('DOMContentLoaded', function() {
    
    // Создание дополнительных сердечек при клике
    document.addEventListener('click', function(e) {
        createHeart(e.clientX, e.clientY);
    });
    
    // Создание случайных сердечек
    setInterval(createRandomHeart, 2000);
    
    // Эффект параллакса для мыши
    document.addEventListener('mousemove', function(e) {
        const hearts = document.querySelectorAll('.heart');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        hearts.forEach((heart, index) => {
            const speed = (index + 1) * 0.5;
            heart.style.transform = `rotate(-45deg) translate(${x * speed}px, ${y * speed}px)`;
        });
    });
    
    // Звуковой эффект (опционально)
    addSoundEffect();
    
    // Запускаем конфетти после сборки сердца
    setTimeout(() => {
        createConfetti();
    }, 5000);
    
    // Периодическое конфетти
    setInterval(createConfetti, 15000);
});

// Функция создания сердечка при клике
function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.style.cssText = `
        position: fixed;
        left: ${x - 10}px;
        top: ${y - 10}px;
        width: 20px;
        height: 20px;
        background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
        transform: rotate(-45deg);
        pointer-events: none;
        z-index: 1000;
        animation: clickHeart 1s ease-out forwards;
    `;
    
    heart.style.setProperty('--x', x + 'px');
    heart.style.setProperty('--y', y + 'px');
    
    // Добавляем псевдоэлементы для формы сердечка
    heart.innerHTML = `
        <style>
            .click-heart::before,
            .click-heart::after {
                content: '';
                width: 20px;
                height: 20px;
                background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
                border-radius: 50%;
                position: absolute;
            }
            .click-heart::before {
                top: -10px;
                left: 0;
            }
            .click-heart::after {
                top: 0;
                left: 10px;
            }
            @keyframes clickHeart {
                0% {
                    transform: rotate(-45deg) scale(0);
                    opacity: 1;
                }
                50% {
                    transform: rotate(-45deg) scale(1.5);
                    opacity: 1;
                }
                100% {
                    transform: rotate(-45deg) scale(0) translateY(-100px);
                    opacity: 0;
                }
            }
        </style>
    `;
    
    document.body.appendChild(heart);
    
    // Удаляем сердечко после анимации
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 1000);
}

// Функция создания случайных сердечек
function createRandomHeart() {
    const x = Math.random() * window.innerWidth;
    const y = window.innerHeight + 50;
    
    const heart = document.createElement('div');
    heart.className = 'random-heart';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 15px;
        height: 15px;
        background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
        transform: rotate(-45deg);
        pointer-events: none;
        z-index: 999;
        animation: randomHeartFloat 8s linear forwards;
    `;
    
    // Добавляем псевдоэлементы
    heart.innerHTML = `
        <style>
            .random-heart::before,
            .random-heart::after {
                content: '';
                width: 15px;
                height: 15px;
                background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
                border-radius: 50%;
                position: absolute;
            }
            .random-heart::before {
                top: -7.5px;
                left: 0;
            }
            .random-heart::after {
                top: 0;
                left: 7.5px;
            }
            @keyframes randomHeartFloat {
                0% {
                    transform: rotate(-45deg) translateY(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: rotate(-45deg) translateY(-${window.innerHeight + 100}px);
                    opacity: 0;
                }
            }
        </style>
    `;
    
    document.body.appendChild(heart);
    
    // Удаляем сердечко после анимации
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 8000);
}

// Звуковой эффект (опционально)
function addSoundEffect() {
    // Создаем простой звуковой эффект с помощью Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        document.addEventListener('click', function() {
            playHeartbeatSound(audioContext);
        });
    } catch (e) {
        console.log('Web Audio API не поддерживается');
    }
}

// Функция воспроизведения звука сердцебиения
function playHeartbeatSound(audioContext) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.1);
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Эффект дрожания экрана при загрузке
window.addEventListener('load', function() {
    setTimeout(() => {
        document.body.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);
    }, 1000);
});

// Добавляем CSS для эффекта дрожания
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// Эффект конфетти
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: -10px;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                pointer-events: none;
                z-index: 1000;
                animation: confettiFall 3s linear forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }, i * 50);
    }
}

// Добавляем CSS для конфетти
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(${window.innerHeight + 10}px) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Эффект при наведении на собранное сердце
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const heartCenter = document.querySelector('.heart-center');
        
        if (heartCenter) {
            heartCenter.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.2)';
                this.style.boxShadow = '0 0 50px rgba(255, 107, 107, 0.8)';
            });
            
            heartCenter.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '0 0 30px rgba(255, 107, 107, 0.5)';
            });
        }
    }, 4000); // Ждем пока сердце соберется
});

// Дополнительная анимация для букв имени
document.addEventListener('DOMContentLoaded', function() {
    const letters = document.querySelectorAll('.letter');
    
    letters.forEach((letter, index) => {
        letter.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(5deg) scale(1.2)';
            this.style.color = '#ff6b6b';
            this.style.textShadow = '0 0 20px rgba(255, 107, 107, 0.8)';
        });
        
        letter.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg) scale(1)';
            this.style.color = '#ffeaa7';
            this.style.textShadow = '1px 1px 2px rgba(0, 0, 0, 0.3)';
        });
    });
}); 

document.addEventListener('DOMContentLoaded', function() {
    const stage = document.querySelector('.stage');
    const partLeft = document.querySelector('.part-left');
    const partRight = document.querySelector('.part-right');
    const hb = document.querySelector('.hb');
    const nm = document.querySelector('.nm');
    const clickCounter = document.getElementById('clicks');
    
    let clickCount = 0;
    const totalSteps = 10;
    
    function nextStep() {
        clickCount++;
        clickCounter.textContent = clickCount;
        
        if (clickCount <= totalSteps) {
            // Первые 10 кликов - постепенно рисуем сердце
            const progress = clickCount / totalSteps;
            
            // Левая часть заполняется в первой половине
            if (progress <= 0.5) {
                const leftProgress = progress * 2; // 0-1 для левой части
                partLeft.style.strokeDashoffset = 100 - (leftProgress * 100);
                if (leftProgress > 0.1) {
                    partLeft.classList.add('animate');
                }
            }
            
            // Правая часть заполняется во второй половине
            if (progress > 0.5) {
                const rightProgress = (progress - 0.5) * 2; // 0-1 для правой части
                partRight.style.strokeDashoffset = 100 - (rightProgress * 100);
                if (rightProgress > 0.1) {
                    partRight.classList.add('animate');
                }
            }
            
            // Показываем текст на 10-м клике
            if (clickCount === totalSteps) {
                setTimeout(() => {
                    hb.classList.add('show');
                }, 200);
            }
        } else if (clickCount === 11) {
            // 11-й клик - красивая анимация имени Lisa с розовыми цветами
            nm.classList.add('final');
            
            // Убираем курсор и счетчик
            setTimeout(() => {
                stage.style.cursor = 'default';
                document.querySelector('.click-counter').style.opacity = '0';
            }, 500);
            
            // Убираем обработчики событий
            stage.removeEventListener('click', nextStep);
            stage.removeEventListener('touchstart', handleTouch);
        }
    }
    
    function handleTouch(e) {
        e.preventDefault();
        nextStep();
    }
    
    // Обработчики для клика и тапа
    stage.addEventListener('click', nextStep);
    stage.addEventListener('touchstart', handleTouch);
    
    // Добавляем подсказку при наведении (только до завершения)
    stage.addEventListener('mouseenter', function() {
        if (clickCount < 11) {
            stage.style.cursor = 'pointer';
        }
    });
}); 