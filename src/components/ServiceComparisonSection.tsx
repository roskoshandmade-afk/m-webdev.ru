import {ArrowRight, Bot, CheckCircle2} from 'lucide-react';
import type {CopyMode} from '../utils/copyMode';
import {PalmShadows} from './PalmShadows';

interface ServiceComparisonSectionProps {
  copyMode: CopyMode;
  onSelectServiceAndScroll: (primaryId: string) => void;
  onOpenBotsCatalog: () => void;
}

export function ServiceComparisonSection({
  copyMode,
  onSelectServiceAndScroll,
  onOpenBotsCatalog,
}: ServiceComparisonSectionProps) {
  return (
    <section
      id="formats"
      className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0] scroll-mt-20"
    >
      <PalmShadows variant="services" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2.5 max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#2563EB]">Форматы разработки</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A] text-balance">
            Что выбрать под вашу задачу: сайт-визитку, лендинг или чат-бот?
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            {copyMode === 'human'
              ? 'Помогаем подобрать простой и выгодный формат: для клиентов с карт и соцсетей, под рекламу в Яндексе или для автоматических ответов в мессенджерах.'
              : 'Подбираем формат под ваши цели и источники трафика: для клиентов с Яндекс Карт и соцсетей, под рекламный трафик из РСЯ или для автоматизации заявок в чат-ботах.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Сайт-визитка */}
          <div className="floating-card rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20">
                  Цифровой паспорт
                </span>
                <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A] tabular-nums">
                  от 6 000 ₽ · 1–2 дня
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                {copyMode === 'human' ? 'Компактный сайт для старта' : 'Сайт-визитка'}
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed">
                {copyMode === 'human'
                  ? 'Отлично подходит, если клиенты находят вас на картах, во ВКонтакте, на Авито или по рекомендациям. Понятная страница с ценами, контактами и кнопкой обращения в Telegram и MAX.'
                  : 'Идеально для клиентов с Яндекс Карт, ВКонтакте, Авито и сарафанного радио. Быстрый и аккуратный сайт с прайсом, контактами и прямыми кнопками связи в Telegram и MAX.'}
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Презентация услуг, товаров и цен в одном месте</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Быстрая загрузка на любом смартфоне по всей РФ и в Крыму</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Прямые заявки в Telegram и мессенджер MAX без VPN</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectServiceAndScroll('srv-visitka')}
              className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#F8FAFC] hover:bg-[#2563EB] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Выбрать сайт-визитку в калькуляторе</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Card 2: Продающий лендинг */}
          <div className="floating-card rounded-2xl border border-[#2563EB] bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 ring-1 ring-[#2563EB]/20 shadow-[0_16px_32px_-20px_rgba(37,99,235,0.28)]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#2563EB] text-white">
                  Максимум заявок из рекламы
                </span>
                <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#2563EB] tabular-nums">
                  от 15 000 ₽ · 2–3 дня
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                {copyMode === 'human' ? 'Продающий сайт под услугу или товар' : 'Продающий лендинг'}
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed">
                {copyMode === 'human'
                  ? 'Страница, которая убеждает даже незнакомых людей из рекламы и поиска: понятное предложение, ответы на частые вопросы, расчёт цены и быстрая отправка заявки.'
                  : 'Инструмент продаж под холодный трафик из РСЯ, рекламы и поиска Яндекса. Сильный оффер, снятие возражений, кейсы, калькулятор и подключённая аналитика.'}
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Проработка структуры и предложения под ваш бизнес</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Подключение Яндекс Метрики и готовность к Яндекс Директу</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Бесплатный прототип первого экрана за 24 часа</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectServiceAndScroll('srv-landing')}
              className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_20px_-8px_rgba(37,99,235,0.45)]"
            >
              <span>Выбрать лендинг в калькуляторе</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Compact Chatbot Strip for RSYA Bot Traffic */}
        <div className="floating-card rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#2563EB]/20 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                {copyMode === 'human'
                  ? 'Нужен автоответчик в Telegram, MAX или на Авито?'
                  : 'Разработка чат-ботов для Telegram, мессенджера MAX и Авито'}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                От 7 000 ₽ за 1–2 дня (а в пакете с сайтом дешевле на 2 000 ₽). Автоответы 24/7, сбор контактов и передача заявки менеджеру без VPN.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBotsCatalog}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Выбрать чат-бот</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
