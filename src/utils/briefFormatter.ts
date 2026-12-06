import {
  ADDON_OPTIONS,
  SERVICE_CATALOG,
  SERVICE_TABS,
  type AddonId,
  type ServiceCategoryId,
  type ServiceOption,
} from '../data/studioData';

export const CALCULATOR_STORAGE_KEY = 'm_web_calculator_v1';
export const DRAFT_STORAGE_KEY = 'mweb_brief_draft_v1';
export const ACTIVE_TAB_STORAGE_KEY = 'm_web_active_tab_v1';

export interface CalculatorState {
  primaryServiceId: string;
  addonIds: AddonId[];
  isPriceFrom?: boolean;
}

export interface BriefDraft {
  name: string;
  contact: string;
  city: string;
  comment: string;
}

export const DEFAULT_BRIEF_DRAFT: BriefDraft = {
  name: '',
  contact: '',
  city: '',
  comment: '',
};

export const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  primaryServiceId: 'srv-landing',
  addonIds: ['domain-hosting-rf'],
  isPriceFrom: false,
};

const PRIMARY_SERVICES = SERVICE_CATALOG.filter((item) => item.kind === 'primary');
const VALID_TAB_IDS = new Set<ServiceCategoryId>(SERVICE_TABS.map((t) => t.id));

export function isChatbotService(serviceId: string): boolean {
  return serviceId === 'srv-tgbot' || serviceId === 'srv-maxbot' || serviceId === 'srv-avitobot';
}

export function loadActiveTab(): ServiceCategoryId {
  if (typeof window === 'undefined') {
    return 'sites';
  }
  try {
    const raw = window.localStorage.getItem(ACTIVE_TAB_STORAGE_KEY) as ServiceCategoryId | null;
    if (raw && VALID_TAB_IDS.has(raw)) {
      return raw;
    }
    return 'sites';
  } catch {
    return 'sites';
  }
}

export function saveActiveTab(tab: ServiceCategoryId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, tab);
  } catch {
    // ignore
  }
}

export function loadBriefDraft(): BriefDraft {
  if (typeof window === 'undefined') {
    return DEFAULT_BRIEF_DRAFT;
  }
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_BRIEF_DRAFT;
    }
    const parsed = JSON.parse(raw) as Partial<BriefDraft>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      contact: typeof parsed.contact === 'string' ? parsed.contact : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
      comment: typeof parsed.comment === 'string' ? parsed.comment : '',
    };
  } catch {
    return DEFAULT_BRIEF_DRAFT;
  }
}

export function saveBriefDraft(draft: BriefDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore quota or private mode errors
  }
}

export function loadCalculatorState(): CalculatorState {
  if (typeof window === 'undefined') {
    return DEFAULT_CALCULATOR_STATE;
  }
  try {
    const raw = window.localStorage.getItem(CALCULATOR_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_CALCULATOR_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<CalculatorState>;
    const validPrimaryIds = new Set(PRIMARY_SERVICES.map((s) => s.id));
    const validAddonIds = new Set(ADDON_OPTIONS.map((a) => a.id));

    const primaryServiceId =
      parsed.primaryServiceId && validPrimaryIds.has(parsed.primaryServiceId)
        ? parsed.primaryServiceId
        : DEFAULT_CALCULATOR_STATE.primaryServiceId;

    let addonIds = Array.isArray(parsed.addonIds)
      ? Array.from(new Set(parsed.addonIds.filter((id): id is AddonId => validAddonIds.has(id))))
      : DEFAULT_CALCULATOR_STATE.addonIds;

    // Mutually exclusive: keep only one of yandex-maps or geo-package
    if (addonIds.includes('yandex-maps') && addonIds.includes('geo-package')) {
      addonIds = addonIds.filter((id) => id !== 'geo-package');
    }

    // Avoid duplicate bot add-on when bot is already selected as standalone primary service
    if (primaryServiceId === 'srv-maxbot') {
      addonIds = addonIds.filter((id) => id !== 'max-bot');
    } else if (primaryServiceId === 'srv-avitobot') {
      addonIds = addonIds.filter((id) => id !== 'avito-bot');
    }

    const isPriceFrom = Boolean(parsed.isPriceFrom);

    return {primaryServiceId, addonIds, isPriceFrom};
  } catch {
    return DEFAULT_CALCULATOR_STATE;
  }
}

export function saveCalculatorState(state: CalculatorState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(CALCULATOR_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}

function pluralizeDays(days: number): string {
  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return 'день';
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return 'дня';
  }
  return 'дней';
}

export function formatDaysRange(minDays: number, maxDays: number): string {
  if (minDays === maxDays) {
    return `${minDays} ${pluralizeDays(minDays)}`;
  }
  return `${minDays}–${maxDays} ${pluralizeDays(maxDays)}`;
}

export function calculateEstimate(state: CalculatorState) {
  const service: ServiceOption =
    PRIMARY_SERVICES.find((item) => item.id === state.primaryServiceId) ??
    PRIMARY_SERVICES[2] ??
    SERVICE_CATALOG[0];

  const addons = ADDON_OPTIONS.filter((item) => {
    if (!state.addonIds.includes(item.id)) return false;
    if (service.id === 'srv-maxbot' && item.id === 'max-bot') return false;
    if (service.id === 'srv-avitobot' && item.id === 'avito-bot') return false;
    return true;
  });

  const addonsCost = addons.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = addons.reduce((sum, item) => sum + (item.savings ?? 0), 0);
  const extraDays = addons.reduce((sum, item) => sum + item.extraDays, 0);
  const totalCost = service.price + addonsCost;

  let turnaround: string;
  if (extraDays === 0) {
    turnaround = service.turnaround;
  } else {
    const minDays = service.minDays + 1;
    const maxDays = service.maxDays + extraDays;
    turnaround = formatDaysRange(minDays, maxDays);
  }

  const formattedCost = (state.isPriceFrom ? 'от ' : '') + formatRub(totalCost);

  return {
    service,
    addons,
    totalCost,
    totalSavings,
    formattedSavings: formatRub(totalSavings),
    formattedCost,
    turnaround,
  };
}

export interface LeadBriefInput {
  name: string;
  contact: string;
  city: string;
  comment: string;
  calcState: CalculatorState;
}

export function formatAddonPrice(price: number, isMonthly?: boolean): string {
  return isMonthly ? `${formatRub(price)}/мес` : formatRub(price);
}

export function buildFormattedBrief(input: LeadBriefInput): string {
  const estimate = calculateEstimate(input.calcState);
  const addonNames =
    estimate.addons.length > 0
      ? estimate.addons
          .map((a) => {
            const priceStr = formatAddonPrice(a.price, a.isMonthly);
            const savingsStr = a.savings ? ` (выгода ${formatRub(a.savings)})` : '';
            return `${a.title} (+${priceStr}${savingsStr})`;
          })
          .join(', ')
      : 'Без доп. опций';

  const isBot = isChatbotService(estimate.service.id);
  const headerLine = isBot
    ? 'Заявка на разработку чат-бота — M_WEB (онлайн по РФ и Крыму)'
    : 'Заявка на сайт и бесплатный прототип — M_WEB (онлайн по РФ и Крыму)';

  const lines: string[] = [
    headerLine,
    '',
    `Направление: ${isBot ? 'Чат-бот / автоответчик' : 'Сайт / веб-проект'}`,
    `Услуга: ${estimate.service.title}`,
  ];

  if (estimate.addons.length > 0) {
    lines.push(`Доп. опции: ${addonNames}`);
  }

  if (estimate.totalSavings > 0) {
    lines.push(`Ваша экономия в пакете: ${estimate.formattedSavings}`);
  }

  lines.push(`Ориентир по смете: ${estimate.formattedCost} (срок: ${estimate.turnaround})`);

  if (input.city.trim()) {
    lines.push(`Город / регион: ${input.city.trim()}`);
  }
  if (input.name.trim()) {
    lines.push(`Имя: ${input.name.trim()}`);
  }
  if (input.contact.trim()) {
    lines.push(`Контакт: ${input.contact.trim()}`);
  }
  if (input.comment.trim()) {
    lines.push(`Задача: ${input.comment.trim()}`);
  }

  return lines.join('\n');
}

export function buildTelegramDirectHref(username: string, briefText?: string): string {
  const cleanHandle = username.replace(/^@/, '').trim() || 'M_Web_production';
  const baseUrl = `https://t.me/${encodeURIComponent(cleanHandle)}`;
  if (!briefText || !briefText.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(briefText)}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.className = 'fixed opacity-0 pointer-events-none';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    return true;
  } catch {
    return false;
  }
}
