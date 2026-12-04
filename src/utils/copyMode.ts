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
  if (categoryId === 'webapps') return 'Свои программы и калькуляторы';
  if (categoryId === 'design-dev') return 'Оформление, правки и КП';
  if (categoryId === 'bots') return 'Автоответчики: Telegram, MAX, Авито';
  if (categoryId === 'marketing-seo') return 'Поток клиентов из поиска и карт';
  return defaultLabel;
}

/**
 * Maps service titles in human mode
 */
export function getHumanServiceTitle(serviceId: string, defaultTitle: string): string {
  const map: Record<string, string> = {
    'srv-visitka': 'Компактный сайт для быстрого старта',
    'srv-quiz': 'Сайт-опросник для сбора заявок',
    'srv-landing': 'Продающий сайт под услугу или товар',
    'srv-onepage': 'Одностраничный сайт с удобным видом на телефоне',
    'srv-turnkey': 'Сайт под ключ с адресом и приёмом заявок',
    'srv-corporate': 'Многостраничный сайт компании',
    'srv-shop': 'Интернет-магазин с каталогом и заказами',
    'srv-webapp-pwa': 'Свой онлайн-калькулятор или запись в браузере',
    'srv-webapp-dashboard': 'Личный кабинет и учёт заявок в браузере',
    'srv-webapp-maintenance': 'Спокойная поддержка сервиса (1 мес)',
    'srv-webapp-retainer': 'Регулярные правки и развитие программы',
    'srv-presentations': 'Продающие презентации и КП в PDF',
    'srv-qr-menu': 'Мобильное меню или прайс по QR-коду',
    'srv-digital-card': 'Мультиссылка для соцсетей (0 ₽/мес)',
    'srv-figma': 'Макет и оформление будущего сайта',
    'srv-webdesign': 'Оформление страниц под ваши задачи',
    'srv-redesign': 'Обновление внешнего вида старого сайта',
    'srv-layout': 'Аккуратная сборка сайта под телефоны',
    'srv-fix': 'Срочные правки и исправление ошибок',
    'srv-content': 'Заполнение текстами, фото и ценами',
    'srv-tgbot': 'Помощник и приём заказов в Telegram 24/7',
    'srv-maxbot': 'Автоответчик и бот в мессенджере MAX',
    'srv-avitobot': 'Автоответчик и помощник в чатах Авито',
    'srv-yandex-maps': 'Привлечение клиентов с Яндекс Карт',
    'srv-geo-maps': 'Упаковка компании в Яндекс Картах и 2ГИС',
    'srv-vk-group': 'Оформление группы ВКонтакте под заявки',
    'srv-tg-channel': 'Оформление Telegram-канала под заявки',
    'srv-seo-audit': 'Проверка сайта: почему мало заявок',
    'srv-direct': 'Реклама в поиске Яндекса на горячих клиентов',
    'srv-context': 'Показ объявлений заинтересованным людям в Яндексе',
    'srv-seo': 'Настройка сайта, чтобы его находили в Яндексе',
    'srv-domain': 'Подбор и подключение имени сайта',
    'srv-hosting': 'Размещение сайта в РФ без VPN',
    'srv-support': 'Спокойная поддержка и сохранность сайта',
  };
  return map[serviceId] || defaultTitle;
}

/**
 * Maps service subtitles in human mode
 */
export function getHumanServiceSubtitle(serviceId: string, defaultSubtitle?: string): string {
  const map: Record<string, string> = {
    'srv-visitka': 'Понятная страница, красиво открывается на телефоне и ведёт клиента к обращению в Telegram или MAX',
    'srv-quiz': 'Клиент отвечает на 3–5 простых вопросов, а заявка с контактами сразу приходит вам в мессенджер',
    'srv-landing': 'Чёткая подача ваших услуг, ответы на сомнения клиента и удобная кнопка связи в Telegram или MAX',
    'srv-onepage': 'Современная страница, которая одинаково удобно читается со смартфона и компьютера',
    'srv-turnkey': 'Подключаем имя сайта, размещаем без лишних ежемесячных трат и настраиваем приём обращений',
    'srv-corporate': 'Удобная структура с разделами, перечнем услуг, ценами и контактами вашей компании',
    'srv-shop': 'Полноценный каталог товаров, корзина и простое оформление заказов без лишних подписок',
    'srv-webapp-pwa': 'Удобный инструмент для расчётов, смет, учёта или записи прямо в браузере, без скачивания',
    'srv-webapp-dashboard': 'Понятная рабочая панель для учёта клиентов, заказов и финансов без платных подписок',
    'srv-webapp-maintenance': 'Следим за стабильной работой, вносим нужные правки и сохраняем резервные копии',
    'srv-webapp-retainer': 'Добавляем новые возможности по мере роста бизнеса и оперативно помогаем по задачам',
    'srv-presentations': 'Красивое коммерческое предложение или презентация, которую удобно переслать клиенту в чат',
    'srv-qr-menu': 'Гость наводит камеру на QR-код и сразу видит актуальные цены, фото и контакты на телефоне',
    'srv-digital-card': 'Одна ссылка со всеми контактами, услугами и мессенджерами — без ежемесячной абонплаты',
    'srv-figma': 'Продумываем внешний вид и логику каждой секции под телефоны и компьютеры до запуска',
    'srv-webdesign': 'Понятное оформление, которое вызывает доверие и помогает клиенту решиться на обращение',
    'srv-redesign': 'Освежаем устаревший сайт, чтобы он выглядел современно и приносил больше обращений',
    'srv-layout': 'Переносим готовый макет в рабочий сайт, который быстро открывается на любом телефоне',
    'srv-fix': 'Точечно чиним сломанные блоки, формы обратной связи и добавляем новые разделы',
    'srv-content': 'Аккуратно размещаем ваши тексты, фотографии, прайсы и карточки товаров',
    'srv-tgbot': 'Бот сам отвечает на частые вопросы, уточняет детали заказа и передаёт контакты вам в чат',
    'srv-maxbot': 'Бот отвечает клиентам в мессенджере MAX, собирает контакты и передаёт заявки вам без VPN',
    'srv-avitobot': 'Автоответчик мгновенно отвечает в чатах Авито, собирает контакты и передаёт диалог менеджеру',
    'srv-yandex-maps': 'Заполняем карточку компании, услуги и прайс, чтобы клиенты рядом находили вас первыми',
    'srv-geo-maps': 'Оформляем компанию сразу на двух главных картах, чтобы получать обращения от клиентов поблизости',
    'srv-vk-group': 'Оформляем обложки, меню, витрину услуг и кнопку обращения, чтобы группа приносила заявки',
    'srv-tg-channel': 'Упаковываем канал, делаем понятную навигацию и закреплённый пост с кнопками связи',
    'srv-seo-audit': 'Показываем простым языком, что мешает сайту загружаться быстрее и приводить больше клиентов',
    'srv-direct': 'Приводим людей, которым услуга нужна прямо сейчас, отсекаем пустые клики и считаем заявки',
    'srv-context': 'Показываем понятные объявления тем, кто уже интересовался вашими услугами в Яндексе',
    'srv-seo': 'Приводим страницы в порядок, чтобы Яндекс лучше понимал ваш сайт и показывал его выше',
    'srv-domain': 'Помогаем выбрать красивое имя сайта и полностью подключаем его на ваше имя',
    'srv-hosting': 'Размещаем сайт на быстрых серверах в РФ — открывается мгновенно без VPN и лишних трат',
    'srv-support': 'Бережно следим за работой сайта, обновляем цены и тексты по вашему запросу',
  };
  return map[serviceId] || (defaultSubtitle ?? '');
}

/**
 * Maps add-on titles in human mode
 */
export function getHumanAddonTitle(addonId: string, defaultTitle: string): string {
  const map: Record<string, string> = {
    'max-bot': 'Автоответчик для MAX',
    'avito-bot': 'Автоответчик для Авито',
    'yandex-maps': 'Карточка в Яндекс Картах',
    'geo-package': 'Яндекс Карты + 2ГИС',
    'vk-group': 'Оформление группы ВК',
    'tg-channel': 'Упаковка Telegram-канала',
    'presentation-pdf': 'Презентация / КП в PDF',
    'qr-menu': 'Онлайн-прайс / QR-меню',
    'digital-card': 'Мультиссылка (0 ₽/мес)',
    'yandex-direct': 'Реклама в Яндексе',
    'basic-seo': 'Настройка под поиск Яндекса',
    'domain-hosting-rf': 'Имя сайта + запуск в РФ',
    'layout-content': 'Заполнение текстами и фото',
    'monthly-support': 'Спокойная поддержка (1 мес)',
    'webapp-maintenance': 'Поддержка сервиса (1 мес)',
    'webapp-retainer': 'Развитие и правки сервиса',
  };
  return map[addonId] || defaultTitle;
}
