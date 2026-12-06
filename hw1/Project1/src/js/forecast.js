import { api } from './api.js';

const forecastData = {
    date: new Date(),
    personalIndex: 7.8,
    mainFactor: 'Берёза',
    weather: { temperature: '+21°C', condition: 'сухо', wind: 'Ветер западный, 6 м/с (разносит пыльцу)' },
    allergens: [{ name: 'Берёза', level: 'peak', label: 'Пик' }, { name: 'Злаки', level: 'mid', label: 'Средне' }],
    community: ['Ваш последний симптом: легкое першение (вчера в 21:00)', '72% пользователей в вашем районе отмечают зуд и заложенность носа сегодня.'],
    expertAdvice: ['Воздержитесь от утренних прогулок с 6:00 до 11:00.', 'Держите окна закрытыми, используйте кондиционер с HEPA-фильтром.', 'Примите назначенное антигистаминное средство в 9:00.'],
};

function formatDate(date) {
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}

async function loadWeatherFromAPI() {
    const weatherText = document.querySelector('.risk-card__text');
    if (weatherText) weatherText.innerHTML = '<span style="opacity: 0.6;">Загружаем погоду…</span>';

    try {
        const data = await api.getWeather();
        const temp = Math.round(data.current.temperature_2m);
        const wind = Math.round(data.current.wind_speed_10m);
        const humidity = data.current.relative_humidity_2m;

        let condition = 'умеренно';
        if (humidity < 40) condition = 'сухо';
        else if (humidity > 70) condition = 'влажно';

        forecastData.weather = {
            temperature: `${temp > 0 ? '+' : ''}${temp}°C`,
            condition: condition,
            wind: `Ветер ${wind >= 5 ? 'сильный' : 'слабый'}, ${wind} м/с${wind >= 5 ? ' (разносит пыльцу)' : ''}`,
        };
    } catch (error) {
        console.warn('Не удалось загрузить погоду, используем fallback:', error);
    }
}

export async function initForecast() {
    if (!document.querySelector('.forecast-intro')) return;
    
    document.querySelector('.forecast-intro__date').textContent = formatDate(forecastData.date);
    
    const infoBtn = document.querySelector('.personal-index__info-btn');
    const tooltip = document.querySelector('.personal-index__tooltip');
    if (infoBtn && tooltip) {
        const show = () => { tooltip.style.opacity = '1'; tooltip.style.visibility = 'visible'; tooltip.style.transform = 'translateY(0)'; };
        const hide = () => { tooltip.style.opacity = '0'; tooltip.style.visibility = 'hidden'; tooltip.style.transform = 'translateY(-8px)'; };
        infoBtn.addEventListener('mouseenter', show);
        infoBtn.addEventListener('mouseleave', hide);
    }

    document.querySelector('.report__card')?.addEventListener('click', (e) => {
         e.preventDefault();
    showForecastReportModal();  
    });

    await loadWeatherFromAPI();
    updateForecastData();
}

function updateForecastData() {
    const indexValue = document.querySelector('.personal-index__score-value');
    if (indexValue) indexValue.textContent = forecastData.personalIndex;

    const mainFactor = document.querySelector('.personal-index__factor-text');
    if (mainFactor) mainFactor.textContent = `Рассчитано на основе вашей чувствительности к ${forecastData.mainFactor.toLowerCase()} и текущей розы ветров.`;

    // ИСПРАВЛЕНО: ВСЕГДА перезаписываем, без проверки на пустоту
    const weatherText = document.querySelector('.risk-card__text');
   if (weatherText && forecastData.weather) {
    weatherText.innerHTML = `${forecastData.weather.temperature}, ${forecastData.weather.condition}<br>${forecastData.weather.wind}`;
}

    document.querySelectorAll('.allergen').forEach((el, i) => {
        if (forecastData.allergens[i]) {
            el.querySelector('.allergen__name').textContent = forecastData.allergens[i].name;
            const badge = el.querySelector('.allergen__badge');
            badge.textContent = forecastData.allergens[i].label;
            badge.className = `allergen__badge allergen__badge--${forecastData.allergens[i].level}`;
        }
    });

    document.querySelectorAll('.community__text').forEach((el, i) => { if (forecastData.community[i]) el.textContent = forecastData.community[i]; });
    document.querySelectorAll('.expert__text').forEach((el, i) => { if (forecastData.expertAdvice[i]) el.textContent = forecastData.expertAdvice[i]; });
}

// ========================================
// МОДАЛЬНОЕ ОКНО "ОТЧЁТ С ПРОГНОЗОМ"
// ========================================
function showForecastReportModal() {
    return new Promise((resolve) => {
        const oldOverlay = document.querySelector('.forecast-report-modal-overlay');
        if (oldOverlay) oldOverlay.remove();

        const overlay = document.createElement('div');
        overlay.className = 'forecast-report-modal-overlay';
        overlay.innerHTML = `
            <div class="forecast-report-modal">
                <button class="forecast-report-modal__close" type="button" aria-label="Закрыть">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="forecast-report-modal__body">
                    <div class="forecast-report-modal__icon">📊</div>
                    <h3 class="forecast-report-modal__title">Отчёт с прогнозом в разработке</h3>
                    <p class="forecast-report-modal__message">
                        Приносим свои извинения — функция скачивания отчёта с прогнозом скоро будет доступна.
                        Мы работаем над тем, чтобы вы могли получать подробный прогноз аллергической активности на неделю вперёд.
                    </p>
                </div>
                <div class="forecast-report-modal__buttons">
                    <button class="forecast-report-modal__btn forecast-report-modal__btn--confirm" data-action="confirm">
                        Понятно
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            overlay.classList.add('forecast-report-modal-overlay--active');
        });

        const close = () => {
            overlay.classList.remove('forecast-report-modal-overlay--active');
            setTimeout(() => {
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
            resolve(true);
        };

        overlay.querySelector('.forecast-report-modal__close').addEventListener('click', close);
        overlay.querySelector('[data-action="confirm"]').addEventListener('click', close);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                close();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
}