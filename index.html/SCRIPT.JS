// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за всеми секциями
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});

// Функция кнопки
function showMessage() {
    alert('Спасибо за интерес! Это демо-версия сайта. В реальном проекте здесь была бы форма обратной связи.');
}

// Динамическое обновление года в футере
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.querySelector('footer p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', new Date().getFullYear());
    }
});
// ДОБАВЬ ЭТОТ КОД В КОНЕЦ script.js

// === ПРОСТАЯ ЗМЕЙКА НА САЙТЕ ===
const snakeCanvas = document.getElementById('snakeCanvas');
const snakeCtx = snakeCanvas.getContext('2d');
const snakeScoreElement = document.getElementById('snakeScore');
const snakeHighScoreElement = document.getElementById('snakeHighScore');

// Игровые переменные
let snake = [];
let food = {};
let dx = 20;
let dy = 0;
let snakeScore = 0;
let snakeGameRunning = false;
let snakeGameLoop;

// Инициализация змейки
function snakeInitGame() {
    snake = [{x: 100, y: 100}];
    snakeGenerateFood();
    dx = 20;
    dy = 0;
    snakeScore = 0;
    snakeUpdateScore();
    snakeDrawGame();
}

// Генерация еды
function snakeGenerateFood() {
    food = {
        x: Math.floor(Math.random() * 20) * 20,
        y: Math.floor(Math.random() * 20) * 20
    };
}

// Отрисовка игры
function snakeDrawGame() {
    // Очистка
    snakeCtx.fillStyle = '#0f3460';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    
    // Рисуем змейку
    snakeCtx.fillStyle = '#4ecdc4';
    snake.forEach(segment => {
        snakeCtx.fillRect(segment.x, segment.y, 18, 18);
    });
    
    // Рисуем еду
    snakeCtx.fillStyle = '#ff6b6b';
    snakeCtx.fillRect(food.x, food.y, 18, 18);
}

// Движение змейки
function snakeUpdate() {
    if (!snakeGameRunning) return;
    
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);
    
    // Проверка съедания еды
    if (head.x === food.x && head.y === food.y) {
        snakeScore += 10;
        snakeUpdateScore();
        snakeGenerateFood();
    } else {
        snake.pop();
    }
    
    // Проверка столкновений
    if (snakeCheckCollision()) {
        snakeGameOver();
        return;
    }
    
    snakeDrawGame();
}

// Проверка столкновений
function snakeCheckCollision() {
    const head = snake[0];
    
    // Со стенами
    if (head.x < 0 || head.x >= snakeCanvas.width || 
        head.y < 0 || head.y >= snakeCanvas.height) {
        return true;
    }
    
    // С собой
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    
    return false;
}

// Обновление счёта
function snakeUpdateScore() {
    snakeScoreElement.textContent = snakeScore;
}

// Управление игрой
function snakeStartGame() {
    if (!snakeGameRunning) {
        snakeInitGame();
        snakeGameRunning = true;
        snakeGameLoop = setInterval(snakeUpdate, 150);
    }
}

function snakePauseGame() {
    snakeGameRunning = !snakeGameRunning;
}

function snakeResetGame() {
    clearInterval(snakeGameLoop);
    snakeGameRunning = false;
    snakeInitGame();
}

function snakeGameOver() {
    clearInterval(snakeGameLoop);
    snakeGameRunning = false;
    
    snakeCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    
    snakeCtx.fillStyle = '#ff6b6b';
    snakeCtx.font = 'bold 24px Arial';
    snakeCtx.textAlign = 'center';
    snakeCtx.fillText('ИГРА ОКОНЧЕНА', snakeCanvas.width/2, snakeCanvas.height/2 - 10);
    snakeCtx.fillStyle = 'white';
    snakeCtx.font = '16px Arial';
    snakeCtx.fillText(`Счёт: ${snakeScore}`, snakeCanvas.width/2, snakeCanvas.height/2 + 20);

}
// === ОБРАБОТКА КЛАВИАТУРЫ ===
document.addEventListener('keydown', function(event) {
    if (event.key === ' ') {  // Пробел для паузы
        event.preventDefault(); // Предотвращаем прокрутку страницы
        pauseGame();
    }
    
    // Дополнительные клавиши управления (опционально)
    if (event.key === 'Escape') {
        pauseGame();
    }
});

// === ОБРАБОТЧИКИ КНОПОК === 
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
resetBtn.addEventListener('click', resetGame);

// === ЗАПУСК ПРИ ЗАГРУЗКЕ === 
window.addEventListener('load', function() {  
    console.log("✔️ Страница загружена!");  
    initGame();
});
// Управление с клавиатуры
document.addEventListener('keydown', (e) => {
    if (!snakeGameRunning) return;
    
    const LEFT = 37, UP = 38, RIGHT = 39, DOWN = 40;
    
    if (e.keyCode === UP && dy !== 20) {
        dx = 0; dy = -20;
    } else if (e.keyCode === DOWN && dy !== -20) {
        dx = 0; dy = 20;
    } else if (e.keyCode === LEFT && dx !== 20) {
        dx = -20; dy = 0;
    } else if (e.keyCode === RIGHT && dx !== -20) {
        dx = 20; dy = 0;
    }
});
// Добавьте проверку существования элементов
if (startBtn && pauseBtn && resetBtn) {
    startBtn.addEventListener('click', startGame);
    pauseBtn.addEventListener('click', pauseGame);
    resetBtn.addEventListener('click', resetGame);
} else {
    console.error("Одна или несколько кнопок не найдены!");
}

// Обработка состояния игры
function togglePause() {
    if (isPaused) {
        resumeGame();
    } else {
        pauseGame();
    }
}class GameInput {
    constructor() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Клавиатура
        document.addEventListener('keydown', this.handleKeyPress.bind(this));
        
        // Кнопки интерфейса
        document.getElementById('startBtn')?.addEventListener('click', startGame);
        document.getElementById('pauseBtn')?.addEventListener('click', pauseGame);
        document.getElementById('resetBtn')?.addEventListener('click', resetGame);
    }
    
    handleKeyPress(event) {
        switch(event.key) {
            case ' ':
            case 'Spacebar':
                event.preventDefault();
                pauseGame();
                break;
            case 'r':
            case 'R':
                resetGame();
                break;
            case 'Escape':
                pauseGame();
                break;
        }
    }
}-

// Авто-инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    snakeInitGame();
});