/* ========== КОМПЛИМЕНТЫ ========== */
const compliments = [
    "ти няшкинс😋",
    "ти обладатель уникального мурмажона🦭",
    "ти утипутечный🍬",
    "утя самые сексе баночке🦐",
    "ти самый сексуальный мужчина в мире🤩",
    "ти самый красиви☀️",
    "любими мои🐰",
    "фазер оф май фьючер кидс🍒",
    "ти наиумнейший🍀",
    "ти обладатель знания нндзкувво🤑",
    "маненький сладенький китайский пупся🍕",
    "хорошик мои💮",
    "лапотуличек🐾",
    "лев пупсович ти риаально пупсович🐋",
    "ты заставляешь меня улыбаться🐡",
    "ментально хорошникаваю тебя в данный момент времени🌟",
    "заяс попрыгаяс🐇",
    "браза ты герой моих снов🪼",
    "ти жмакательный🌱",
    "неповторимый амбасадор бипок🍩"
];

/* ========== ЭЛЕМЕНТЫ ========== */
const messageEl = document.getElementById('message');
const btn = document.getElementById('btn');
const counterEl = document.getElementById('counter');
const heartsBg = document.getElementById('heartsBg');

let count = 0;
let lastIndex = -1;

/* ========== СМЕНА КОМПЛИМЕНТА ========== */
function showNewCompliment() {
    // выбираем случайный, но не тот же, что был
    let index;
    do {
        index = Math.floor(Math.random() * compliments.length);
    } while (index === lastIndex && compliments.length > 1);

    lastIndex = index;

    // плавно прячем старый текст
    messageEl.classList.add('fade-out');

    setTimeout(() => {
        messageEl.textContent = compliments[index];
        messageEl.classList.remove('fade-out');
    }, 300);

    // счётчик
    count++;
    counterEl.textContent = `Комплиментов сегодня: ${count}`;

    // конфетти-сердечки из кнопки
    spawnHeartBurst();
}

/* ========== СЕРДЕЧКИ НА ФОНЕ ========== */
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-float');

    const emojis = ['💕', '💖', '💗', '💓', '💞', '🌸', '✨'];
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // случайная позиция по горизонтали
    heart.style.left = Math.random() * 100 + 'vw';

    // случайный размер
    const size = 16 + Math.random() * 20;
    heart.style.fontSize = size + 'px';

    // случайная длительность полёта
    const duration = 6 + Math.random() * 6;
    heart.style.animationDuration = duration + 's';

    heartsBg.appendChild(heart);

    // удаляем после завершения анимации
    setTimeout(() => heart.remove(), duration * 1000);
}

/* ========== ВЗРЫВ СЕРДЕЧЕК ПРИ КЛИКЕ ========== */
function spawnHeartBurst() {
    const btnRect = btn.getBoundingClientRect();
    const centerX = btnRect.left + btnRect.width / 2;
    const centerY = btnRect.top + btnRect.height / 2;

    for (let i = 0; i < 6; i++) {
        const heart = document.createElement('div');
        heart.textContent = ['💕', '💖', '✨', '🧚'][Math.floor(Math.random() * 4)];
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = (14 + Math.random() * 10) + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.transition = 'all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        document.body.appendChild(heart);

        // запускаем анимацию в следующем кадре
        requestAnimationFrame(() => {
            const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
            const distance = 60 + Math.random() * 60;
            heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 40}px) scale(0.3)`;
            heart.style.opacity = '0';
        });

        setTimeout(() => heart.remove(), 900);
    }
}

/* ========== ЗАПУСК ========== */
// сердечки на фоне каждые ~700мс
setInterval(createFloatingHeart, 700);

// первый комплимент сразу при загрузке
messageEl.textContent = compliments[0];

// клик по кнопке
btn.addEventListener('click', showNewCompliment);