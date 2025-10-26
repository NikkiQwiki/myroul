// --- 1. Настройки ---

// Наш список "друзей" для примера.
// Ты можешь добавить сюда сколько угодно имен.
const participants = ['Аня', 'Вася', 'Петя', 'Оля', 'Макс', 'Катя', 'Игорь', 'Юля'];

// Цвета для секторов (будут повторяться, если участников больше)
const segmentColors = [
    '#E74C3C', // Красный
    '#3498DB', // Синий
    '#2ECC71', // Зеленый
    '#F1C40F', // Желтый
    '#9B59B6', // Фиолетовый
    '#E67E22', // Оранжевый
];

// --- 2. Получаем элементы со страницы ---
const wheel = document.getElementById('roulette-wheel');
const spinButton = document.getElementById('spin-button');

// --- 3. Переменные для логики ---
const segmentCount = participants.length;
const segmentAngle = 360 / segmentCount; // Угол одного сектора
let currentRotation = 0; // Текущий поворот колеса
let isSpinning = false; // Флаг, чтобы не крутить дважды

// --- 4. Функция: Создание секторов на колесе ---
function setupWheel() {
    // Очищаем колесо, если там что-то было
    wheel.innerHTML = ''; 

    for (let i = 0; i < segmentCount; i++) {
        const segment = document.createElement('div');
        segment.className = 'wheel-segment';
        
        const segmentText = document.createElement('span');
        segmentText.textContent = participants[i];

        // Устанавливаем цвет фона
        const color = segmentColors[i % segmentColors.length];
        segment.style.backgroundColor = color;

        // Магия CSS: поворачиваем сектор на нужный угол
        // и "обрезаем" его, чтобы он выглядел как клин
        const rotateAngle = segmentAngle * i;
        segment.style.transform = `rotate(${rotateAngle}deg) skewY(${-(90 - segmentAngle)}deg)`;
        
        // Поворачиваем текст обратно, чтобы он был читаемым
        segmentText.style.transform = `skewY(${90 - segmentAngle}deg) rotate(${segmentAngle / 2}deg)`;
        
        segment.appendChild(segmentText);
        wheel.appendChild(segment);
    }
}

// --- 5. Функция: Запуск вращения ---
function spinWheel() {
    if (isSpinning) return; // Если уже крутится, ничего не делаем

    isSpinning = true;
    spinButton.disabled = true; // Выключаем кнопку
    spinButton.textContent = 'Крутится...';

    // Считаем случайный угол:
    // 1. Минимум 5 полных оборотов (5 * 360)
    // 2. Плюс случайный угол (Math.random() * 360)
    const randomSpin = (Math.random() * 360) + (360 * 5);
    
    // Добавляем к текущему повороту, чтобы вращение продолжалось
    currentRotation += randomSpin;

    // Применяем поворот к CSS (анимация из style.css сработает сама)
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    // Ждем 6 секунд (пока анимация не закончится), чтобы объявить победителя
    setTimeout(getWinner, 6000); 
}

// --- 6. Функция: Определение победителя ---
function getWinner() {
    // Узнаем итоговый угол (остаток от деления на 360)
    const finalRotation = currentRotation % 360;

    // Считаем индекс победителя.
    // (360 - finalRotation) - потому что колесо крутится по часовой, а углы - против.
    // Мы "нормализуем" угол к нашей стрелке (которая вверху)
    const winnerIndex = Math.floor((360 - finalRotation) / segmentAngle);
    
    // Находим имя победителя в нашем массиве
    const winner = participants[winnerIndex];

    // Объявляем! (В реальном TWA можно использовать Telegram-вибрацию)
    alert(`🎉 Выпал сектор: ${winner}!`);

    // Включаем кнопку обратно
    isSpinning = false;
    spinButton.disabled = false;
    spinButton.textContent = 'КРУТИТЬ ЕЩЕ!';
}

// --- 7. Запуск ---
// Создаем колесо при загрузке страницы
setupWheel();
// Назначаем "клик" на кнопку
spinButton.addEventListener('click', spinWheel);