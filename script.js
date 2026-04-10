// Конфигурация
const BOT_USERNAME = 'ypravlenie12_bot'; // Имя твоего бота

// Открыть Telegram
function openTelegram() {
    if (BOT_USERNAME === 'YOUR_BOT_USERNAME') {
        showNotification('⚠️ Настрой имя бота в script.js', 'warning');
        return;
    }
    window.open(`https://t.me/${BOT_USERNAME}`, '_blank');
}

// Скролл к секции
function scrollToFeatures() {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
}

// Показать документацию
function showDocs(type) {
    const docs = {
        readme: 'README.md',
        commands: 'COMMANDS.md',
        guide: 'FULL_GUIDE.md'
    };
    showNotification(`📚 Открой файл docs/${docs[type]}`, 'info');
}

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;

    const icons = {
        info: 'ℹ️',
        success: '✅',
        warning: '⚠️',
        error: '❌'
    };

    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type]}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;

    // Добавляем стили
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: rgba(26, 26, 26, 0.95);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 12px;
                padding: 1rem 1.5rem;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
                z-index: 10000;
                animation: slideIn 0.3s ease;
                backdrop-filter: blur(20px);
            }

            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }

            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                color: white;
            }

            .notification-icon {
                font-size: 1.25rem;
            }

            .notification-message {
                font-size: 0.9rem;
            }

            .notification-warning {
                border-color: #f59e0b;
            }

            .notification-success {
                border-color: #10b981;
            }

            .notification-error {
                border-color: #ef4444;
            }

            @media (max-width: 768px) {
                .notification {
                    left: 20px;
                    right: 20px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Параллакс эффект для orbs
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const xMove = (x - 0.5) * speed;
        const yMove = (y - 0.5) * speed;

        orb.style.transform = `translate(${xMove}px, ${yMove}px)`;
    });
});

// Анимация при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем анимацию к элементам
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .step, .cta-content');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Приветственное сообщение
    setTimeout(() => {
        showNotification('👋 Добро пожаловать в PC Control!', 'success');
    }, 1000);
});

// Горячие клавиши
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K - открыть Telegram
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openTelegram();
    }
});

console.log('⚡ PC Control загружен');
console.log('💡 Нажми Ctrl+K для быстрого открытия Telegram');
