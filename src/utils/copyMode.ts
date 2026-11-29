export type CopyMode = 'standard' | 'human';

export const COPY_MODE_STORAGE_KEY = 'mweb_copy_mode_v1';

export function loadCopyMode(): CopyMode {
  if (typeof window === 'undefined') return 'standard';
  try {
    const val = window.localStorage.getItem(COPY_MODE_STORAGE_KEY);
    return val === 'human' ? 'human' : 'standard';
  } catch {
    return 'standard';
  }
}

export function saveCopyMode(mode: CopyMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COPY_MODE_STORAGE_KEY, mode);
  } catch {
    // ignore
  }
}

/**
 * Maps category tab labels in human mode
 */
export function getHumanTabLabel(categoryId: string, defaultLabel: string): string {
  if (categoryId === 'sites') return 'Сайты, которые приводят заявки';
  if (categoryId === 'webapps') return 'Программы и калькуляторы';
  if (categoryId === 'design-dev') return 'Оформление, правки и КП';
  if (categoryId === 'bots') return 'Автоответчики и боты';
  if (categoryId === 'marketing-seo') return 'Поток клиентов и поиск';
  return defaultLabel;
}

/**
 * Maps service titles in human mode
 */
export function getHumanServiceTitle(serviceId: string, defaultTitle: string): string {
  const map: Record<string, string> = {
    'srv-visitka': 'Сайт для быстрого старта (Визитка)',
    'srv-quiz': 'Интерактивный опросник (Квиз)',
    'srv-landing': 'Продающий лендинг под ключ',
    'srv-onepage': 'Одностраничный сайт с адаптивным дизайном',
    'srv-turnkey': 'Сайт под ключ с домом и приёмом заявок',
    'srv-corporate': 'Многостраничный сайт компании',
    'srv-shop': 'Интернет-магазин с каталогом и корзиной',
    'srv-webapp-pwa': 'Свой онлайн-калькулятор или веб-сервис',
    'srv-webapp-dashboard': 'Личный кабинет и учет заявок',
    'srv-webapp-maintenance': 'Спокойная поддержка сервиса (1 мес)',
    'srv-webapp-retainer': 'Регулярные правки и развитие сервиса',
    'srv-presentations': 'Продающие презентации и КП в PDF',
    'srv-qr-menu': 'Мобильное меню или прайс по QR',
    'srv-digital-card': 'Мультиссылка (без абонплаты)',
    'srv-figma': 'Дизайн макета в Figma',
    'srv-webdesign': 'Дизайн и оформление страниц',
    'srv-redesign': 'Обновление внешнего вида сайта',
    'srv-layout': 'Аккуратная вёрстка под телефоны',
    'srv-fix': 'Срочные правки и исправление ошибок',
    'srv-content': 'Заполнение текстами, фото и ценами',
    'srv-tgbot': 'Telegram-бот для заказов 24/7',
    'srv-maxbot': 'Чат-бот для мессенджера MAX (без VPN)',
    'srv-avitobot': 'Автоответчик и помощник для Авито',
    'srv-yandex-maps': 'Настройка Яндекс Бизнес и Карт',
    'srv-geo-maps': 'Пакет на картах: Яндекс + 2ГИС',
    'srv-vk-group': 'Оформление группы ВКонтакте',
    'srv-tg-channel': 'Упаковка Telegram-канала',
    'srv-seo-audit': 'Разбор ошибок сайта и аудиты',
    'srv-direct': 'Настройка контекстной рекламы',
    'srv-context': 'Баннеры в рекламной сети Яндекса',
    'srv-seo': 'Продвижение сайта в поиске Яндекса',
    'srv-domain': 'Подбор и подключение домена',
    'srv-hosting': 'Размещение на серверах в РФ',
    'srv-support': 'Поддержка сайта и бэкапы',
  };
  return map[serviceId] || defaultTitle;
}

/**
 * Maps service subtitles in human mode
 */
export function getHumanServiceSubtitle(serviceId: string, defaultSubtitle?: string): string {
  const map: Record<string, string> = {
    'srv-visitka': 'Понятная страница для презентации услуг и быстрого старта',
    'srv-quiz': 'Удобный опросник для сбора контактов и заявок в Telegram',
    'srv-landing': 'Продающая страница под товар или услугу с высокой конверсией',
    'srv-turnkey': 'Полный запуск с подключением имени сайта и приёмом заявок',
    'srv-shop': 'Полноценный каталог товаров, корзина и приём заказов',
    'srv-webapp-pwa': 'Удобный инструмент для расчётов, смет или записи прямо в браузере',
    'srv-webapp-dashboard': 'Панель управления, список клиентов и учёт обращений',
    'srv-maxbot': 'Бот отвечает на частые вопросы и передаёт лиды в чат без VPN',
    'srv-avitobot': 'Автоматические ответы в чатах Авито, сбор контактов и передача менеджеру',
    'srv-yandex-maps': 'Создание карточки, прайса и отзывы для клиентов из карт',
  };
  return map[serviceId] || (defaultSubtitle ?? '');
}
