export type ServiceCategoryId =
  | 'sites'
  | 'webapps'
  | 'design-dev'
  | 'bots'
  | 'marketing-seo';

export type AddonId =
  | 'yandex-direct'
  | 'basic-seo'
  | 'domain-hosting-rf'
  | 'layout-content'
  | 'monthly-support'
  | 'webapp-maintenance'
  | 'webapp-retainer'
  | 'yandex-maps'
  | 'geo-package'
  | 'vk-group'
  | 'tg-channel'
  | 'presentation-pdf'
  | 'qr-menu'
  | 'digital-card';

export interface ServiceOption {
  id: string;
  category: ServiceCategoryId;
  title: string;
  subtitle?: string;
  price: number;
  priceLabel: string;
  packagePriceLabel?: string;
  minDays: number;
  maxDays: number;
  turnaround: string;
  kind: 'primary' | 'addon';
  addonId?: AddonId;
  alsoAddAddonId?: AddonId;
}

export interface AddonOption {
  id: AddonId;
  title: string;
  price: number;
  basePrice?: number;
  savings?: number;
  extraDays: number;
  timingNote: string;
  isMonthly?: boolean;
}

export const CRIMEA_CITIES = [
  'Саки',
  'Симферополь',
  'Севастополь',
  'Ялта',
  'Евпатория',
  'Другой город Крыма',
] as const;

export const SERVICE_TABS: {id: ServiceCategoryId; label: string}[] = [
  {id: 'sites', label: 'Сайты под ключ'},
  {id: 'webapps', label: 'Веб-приложения'},
  {id: 'design-dev', label: 'Дизайн, упаковка и презентации'},
  {id: 'bots', label: 'Telegram-боты'},
  {id: 'marketing-seo', label: 'Продвижение, Карты и соцсети'},
];

export const SERVICE_CATALOG: ServiceOption[] = [
  // Сайты под ключ
  {
    id: 'srv-visitka',
    category: 'sites',
    title: 'Сайт-визитка',
    subtitle: 'Компактный сайт для быстрого старта и презентации услуг',
    price: 6000,
    priceLabel: 'от 6 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'primary',
  },
  {
    id: 'srv-quiz',
    category: 'sites',
    title: 'Квиз-сайт',
    subtitle: 'Интерактивный опросник с высокой конверсией и заявками в Telegram',
    price: 7000,
    priceLabel: 'от 7 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'primary',
  },
  {
    id: 'srv-landing',
    category: 'sites',
    title: 'Лендинг',
    subtitle: 'Продающий одностраничный сайт под товар или услугу',
    price: 15000,
    priceLabel: 'от 15 000 ₽',
    minDays: 2,
    maxDays: 3,
    turnaround: '2–3 дня',
    kind: 'primary',
  },
  {
    id: 'srv-onepage',
    category: 'sites',
    title: 'Одностраничный сайт',
    subtitle: 'Современный одностраничный сайт с адаптивным дизайном',
    price: 15000,
    priceLabel: 'от 15 000 ₽',
    minDays: 2,
    maxDays: 3,
    turnaround: '2–3 дня',
    kind: 'primary',
  },
  {
    id: 'srv-turnkey',
    category: 'sites',
    title: 'Разработка сайта под ключ',
    subtitle: 'Комплексный запуск с доменом и настройкой приёма заявок',
    price: 15000,
    priceLabel: 'от 15 000 ₽',
    minDays: 2,
    maxDays: 4,
    turnaround: '2–4 дня',
    kind: 'primary',
    alsoAddAddonId: 'domain-hosting-rf',
  },
  {
    id: 'srv-corporate',
    category: 'sites',
    title: 'Корпоративный сайт',
    subtitle: 'Многостраничный сайт компании с каталогом и контактами',
    price: 22000,
    priceLabel: 'от 22 000 ₽',
    minDays: 3,
    maxDays: 5,
    turnaround: '3–5 дней',
    kind: 'primary',
  },
  {
    id: 'srv-shop',
    category: 'sites',
    title: 'Интернет-магазин / каталог',
    subtitle: 'Интернет-магазин с корзиной, каталогом и оформлением заказа',
    price: 25000,
    priceLabel: 'от 25 000 ₽',
    minDays: 4,
    maxDays: 7,
    turnaround: '4–7 дней',
    kind: 'primary',
  },

  // Веб-приложения и содержание
  {
    id: 'srv-webapp-pwa',
    category: 'webapps',
    title: 'PWA / калькулятор-сервис',
    subtitle: 'Онлайн-калькулятор, запись или интерактивный веб-сервис',
    price: 18000,
    priceLabel: 'от 18 000 ₽',
    minDays: 3,
    maxDays: 5,
    turnaround: '3–5 дней',
    kind: 'primary',
  },
  {
    id: 'srv-webapp-dashboard',
    category: 'webapps',
    title: 'Веб-приложение / дашборд',
    subtitle: 'Личный кабинет, учёт заявок, панель управления и аналитика',
    price: 25000,
    priceLabel: 'от 25 000 ₽',
    minDays: 4,
    maxDays: 7,
    turnaround: '4–7 дней',
    kind: 'primary',
  },
  {
    id: 'srv-webapp-maintenance',
    category: 'webapps',
    title: 'Содержание веб-приложения (1 мес)',
    subtitle: 'Обновления, правки, мониторинг и резервные копии',
    price: 4500,
    priceLabel: 'от 4 500 ₽/мес',
    minDays: 1,
    maxDays: 1,
    turnaround: 'ежемесячно',
    kind: 'addon',
    addonId: 'webapp-maintenance',
  },
  {
    id: 'srv-webapp-retainer',
    category: 'webapps',
    title: 'Регламентное сопровождение и доработки',
    subtitle: 'Развитие функций, приоритетные правки и резервное копирование',
    price: 8000,
    priceLabel: 'от 8 000 ₽/мес',
    minDays: 1,
    maxDays: 1,
    turnaround: 'ежемесячно',
    kind: 'addon',
    addonId: 'webapp-retainer',
  },

  // Дизайн, упаковка и презентации
  {
    id: 'srv-presentations',
    category: 'design-dev',
    title: 'Создание презентаций и КП (PDF / веб)',
    subtitle: 'Продающие презентации и КП для отправки в Telegram/MAX (в пакете с сайтом — 3 500 ₽)',
    price: 5500,
    priceLabel: 'от 5 500 ₽',
    packagePriceLabel: 'В пакете с сайтом: 3 500 ₽ (выгода 2 000 ₽)',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'presentation-pdf',
  },
  {
    id: 'srv-qr-menu',
    category: 'design-dev',
    title: 'Онлайн-прайс / QR-меню для Крыма',
    subtitle: 'Мобильный каталог или меню по QR-коду для кафе, отелей и мастеров (в пакете с сайтом — 4 500 ₽)',
    price: 6500,
    priceLabel: 'от 6 500 ₽',
    packagePriceLabel: 'В пакете с сайтом: 4 500 ₽ (выгода 2 000 ₽)',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'qr-menu',
  },
  {
    id: 'srv-digital-card',
    category: 'design-dev',
    title: 'Цифровая визитка / мультиссылка (0 ₽/мес)',
    subtitle: 'Аналог Taplink без абонентской платы (в пакете с сайтом — 2 500 ₽)',
    price: 4500,
    priceLabel: 'от 4 500 ₽',
    packagePriceLabel: 'В пакете с сайтом: 2 500 ₽ (выгода 2 000 ₽)',
    minDays: 1,
    maxDays: 1,
    turnaround: '1 день',
    kind: 'addon',
    addonId: 'digital-card',
  },
  {
    id: 'srv-figma',
    category: 'design-dev',
    title: 'Дизайн в Figma',
    subtitle: 'Индивидуальный макет интерфейса с адаптацией под мобайл',
    price: 5000,
    priceLabel: 'от 5 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'primary',
  },
  {
    id: 'srv-webdesign',
    category: 'design-dev',
    title: 'Создание дизайна сайта',
    subtitle: 'Современный визуальный стиль и продуманный UX для высокой конверсии',
    price: 5000,
    priceLabel: 'от 5 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'primary',
  },
  {
    id: 'srv-redesign',
    category: 'design-dev',
    title: 'Редизайн сайта',
    subtitle: 'Модернизация устаревшего сайта под актуальные стандарты веб-дизайна',
    price: 5000,
    priceLabel: 'от 5 000 ₽',
    minDays: 1,
    maxDays: 3,
    turnaround: '1–3 дня',
    kind: 'primary',
  },
  {
    id: 'srv-layout',
    category: 'design-dev',
    title: 'Адаптивная вёрстка',
    subtitle: 'Чистая вёрстка макетов из Figma без багов и с идеальной мобильной версией',
    price: 8000,
    priceLabel: 'от 8 000 ₽',
    minDays: 1,
    maxDays: 3,
    turnaround: '1–3 дня',
    kind: 'primary',
  },
  {
    id: 'srv-fix',
    category: 'design-dev',
    title: 'Доработка сайта',
    subtitle: 'Быстрое исправление ошибок, верстки, форм и добавление разделов',
    price: 2500,
    priceLabel: 'от 2 500 ₽',
    minDays: 1,
    maxDays: 1,
    turnaround: 'в день обращения',
    kind: 'primary',
  },
  {
    id: 'srv-content',
    category: 'design-dev',
    title: 'Наполнение сайта',
    subtitle: 'Подготовка и размещение текстов, фото, прайсов и карточек товаров',
    price: 2500,
    priceLabel: 'от 2 500 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'layout-content',
  },

  // Telegram-боты
  {
    id: 'srv-tgbot',
    category: 'bots',
    title: 'Telegram-бот под ключ',
    subtitle: 'Автоматизация заказов, приёма заявок и консультаций клиентов 24/7',
    price: 7000,
    priceLabel: 'от 7 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'primary',
  },

  // Продвижение, Карты и соцсети
  {
    id: 'srv-yandex-maps',
    category: 'marketing-seo',
    title: 'Яндекс Бизнес и Яндекс Карты под ключ',
    subtitle: 'Создание и настройка карточки, рубрики, прайс, SEO-описание и вывод на Яндекс Карты (в пакете с сайтом — 4 000 ₽)',
    price: 6000,
    priceLabel: 'от 6 000 ₽',
    packagePriceLabel: 'В пакете с сайтом: 4 000 ₽ (выгода 2 000 ₽)',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'yandex-maps',
  },
  {
    id: 'srv-geo-maps',
    category: 'marketing-seo',
    title: 'Гео-пакет: Яндекс Карты + 2ГИС',
    subtitle: 'Упаковка компании на двух главных картах Крыма для локальных заявок (в пакете с сайтом — 6 500 ₽)',
    price: 9000,
    priceLabel: 'от 9 000 ₽',
    packagePriceLabel: 'В пакете с сайтом: 6 500 ₽ (выгода 2 500 ₽)',
    minDays: 2,
    maxDays: 3,
    turnaround: '2–3 дня',
    kind: 'addon',
    addonId: 'geo-package',
  },
  {
    id: 'srv-vk-group',
    category: 'marketing-seo',
    title: 'Создание и оформление группы ВКонтакте',
    subtitle: 'Обложки ПК/мобайл, меню, витрина услуг, форма заявки и базовая настройка ВК (в пакете с сайтом — 4 500 ₽)',
    price: 6000,
    priceLabel: 'от 6 000 ₽',
    packagePriceLabel: 'В пакете с сайтом: 4 500 ₽ (выгода 1 500 ₽)',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'vk-group',
  },
  {
    id: 'srv-tg-channel',
    category: 'marketing-seo',
    title: 'Упаковка Telegram-канала под заявки',
    subtitle: 'Оформление канала, закреп-навигация и кнопки связи (в пакете с сайтом — 3 500 ₽)',
    price: 5500,
    priceLabel: 'от 5 500 ₽',
    packagePriceLabel: 'В пакете с сайтом: 3 500 ₽ (выгода 2 000 ₽)',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'tg-channel',
  },
  {
    id: 'srv-seo-audit',
    category: 'marketing-seo',
    title: 'SEO- и UX-аудит действующего сайта',
    subtitle: 'Разбор ошибок скорости, мета-тегов, индексации и конверсии',
    price: 4500,
    priceLabel: 'от 4 500 ₽',
    minDays: 1,
    maxDays: 1,
    turnaround: '1 день',
    kind: 'primary',
  },
  {
    id: 'srv-direct',
    category: 'marketing-seo',
    title: 'Настройка Яндекс Директ',
    subtitle: 'Точечная настройка контекстной рекламы на горячих клиентов',
    price: 6000,
    priceLabel: 'от 6 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'yandex-direct',
  },
  {
    id: 'srv-context',
    category: 'marketing-seo',
    title: 'Настройка контекста (РСЯ)',
    subtitle: 'Запуск рекламных баннеров и объявлений в сетях Яндекса',
    price: 6000,
    priceLabel: 'от 6 000 ₽',
    minDays: 1,
    maxDays: 2,
    turnaround: '1–2 дня',
    kind: 'addon',
    addonId: 'yandex-direct',
  },
  {
    id: 'srv-seo',
    category: 'marketing-seo',
    title: 'SEO продвижение сайтов',
    subtitle: 'Внутренняя оптимизация, метатеги и ускорение для Яндекса и Google',
    price: 7000,
    priceLabel: 'от 7 000 ₽',
    minDays: 2,
    maxDays: 3,
    turnaround: '2–3 дня',
    kind: 'addon',
    addonId: 'basic-seo',
  },
  {
    id: 'srv-domain',
    category: 'marketing-seo',
    title: 'Домен (.ru / .рф)',
    subtitle: 'Подбор, регистрация и привязка доменного имени к сайту',
    price: 1000,
    priceLabel: 'от 1 000 ₽',
    minDays: 1,
    maxDays: 1,
    turnaround: '1 час',
    kind: 'addon',
    addonId: 'domain-hosting-rf',
  },
  {
    id: 'srv-hosting',
    category: 'marketing-seo',
    title: 'Хостинг РФ без VPN',
    subtitle: 'Быстрый хостинг на защищённых серверах в РФ со 100% доступом в Крыму',
    price: 1500,
    priceLabel: 'от 1 500 ₽',
    minDays: 1,
    maxDays: 1,
    turnaround: '1 час',
    kind: 'addon',
    addonId: 'domain-hosting-rf',
  },
  {
    id: 'srv-support',
    category: 'marketing-seo',
    title: 'Сопровождение сайта',
    subtitle: 'Регулярный мониторинг, резервные копии и правки контента',
    price: 3000,
    priceLabel: 'от 3 000 ₽/мес',
    minDays: 1,
    maxDays: 1,
    turnaround: 'постоянно',
    kind: 'addon',
    addonId: 'monthly-support',
  },
];

export const ADDON_OPTIONS: AddonOption[] = [
  // Пакетные опции с выгодой
  {
    id: 'yandex-maps',
    title: 'Яндекс Бизнес + Карты',
    basePrice: 6000,
    price: 4000,
    savings: 2000,
    extraDays: 1,
    timingNote: '+1–2 дня',
  },
  {
    id: 'geo-package',
    title: 'Гео-пакет Карты + 2ГИС',
    basePrice: 9000,
    price: 6500,
    savings: 2500,
    extraDays: 2,
    timingNote: '+2–3 дня',
  },
  {
    id: 'vk-group',
    title: 'Оформление группы ВК',
    basePrice: 6000,
    price: 4500,
    savings: 1500,
    extraDays: 1,
    timingNote: '+1–2 дня',
  },
  {
    id: 'tg-channel',
    title: 'Упаковка Telegram-канала',
    basePrice: 5500,
    price: 3500,
    savings: 2000,
    extraDays: 1,
    timingNote: '+1–2 дня',
  },
  {
    id: 'presentation-pdf',
    title: 'Презентация / КП в PDF',
    basePrice: 5500,
    price: 3500,
    savings: 2000,
    extraDays: 1,
    timingNote: '+1–2 дня',
  },
  {
    id: 'qr-menu',
    title: 'Онлайн-прайс / QR-меню',
    basePrice: 6500,
    price: 4500,
    savings: 2000,
    extraDays: 1,
    timingNote: '+1–2 дня',
  },
  {
    id: 'digital-card',
    title: 'Цифровая визитка / мультиссылка',
    basePrice: 4500,
    price: 2500,
    savings: 2000,
    extraDays: 1,
    timingNote: '+1 день',
  },
  // Базовые опции к сайту
  {
    id: 'yandex-direct',
    title: 'Настройка Яндекс Директ',
    price: 6000,
    extraDays: 1,
    timingNote: '+1 день',
  },
  {
    id: 'basic-seo',
    title: 'Базовое SEO',
    price: 7000,
    extraDays: 1,
    timingNote: '+1 день',
  },
  {
    id: 'domain-hosting-rf',
    title: 'Домен + РФ-хостинг',
    price: 2500,
    extraDays: 0,
    timingNote: 'в день старта',
  },
  {
    id: 'layout-content',
    title: 'Наполнение контентом',
    price: 2500,
    extraDays: 1,
    timingNote: '+1 день',
  },
  {
    id: 'monthly-support',
    title: 'Сопровождение сайта (1 мес)',
    price: 3000,
    extraDays: 0,
    timingNote: '1 месяц',
    isMonthly: true,
  },
  {
    id: 'webapp-maintenance',
    title: 'Содержание веб-приложения (1 мес)',
    price: 4500,
    extraDays: 0,
    timingNote: '1 месяц',
    isMonthly: true,
  },
  {
    id: 'webapp-retainer',
    title: 'Регламентное сопровождение и доработки',
    price: 8000,
    extraDays: 0,
    timingNote: '1 месяц',
    isMonthly: true,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Задача за 15 минут',
    description: 'Обсуждаем ваш бизнес в Telegram или мессенджере MAX.',
  },
  {
    number: '02.',
    title: 'Бесплатный прототип за 24 часа (0 ₽)',
    description: 'Показываем готовый первый экран до предоплаты.',
  },
  {
    number: '03.',
    title: 'Запуск под ключ за 1–3 дня',
    description: 'Подключаем приём заявок, домен/хостинг РФ и передаём все доступы.',
  },
] as const;
