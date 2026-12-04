import {ArrowRight, Bot, Calculator, Globe} from 'lucide-react';
import developerCrimeaPhoto from '../assets/images/male_developer_crimea_1795595394890.jpg';
import developerCrimeaWebp from '../assets/images/male_developer_crimea_opt.webp';
import type {ServiceCategoryId} from '../data/studioData';
import type {CopyMode} from '../utils/copyMode';
import {PalmShadows} from './PalmShadows';

interface HeroSectionProps {
  copyMode: CopyMode;
  onRequestPrototype: () => void;
  onJumpToCalculator: () => void;
  onJumpToCategory: (category: ServiceCategoryId, presetServiceId?: string) => void;
}

const HERO_METRICS = [
  {value: '1–3 дня', label: 'Запуск под ключ'},
  {value: '0 ₽', label: 'Первый экран до оплаты'},
  {value: 'Без VPN', label: 'Быстро по всей РФ и Крыму'},
  {value: 'Вся РФ и Крым', label: 'Онлайн в Telegram и MAX'},
];

export function HeroSection({
  copyMode,
  onRequestPrototype,
  onJumpToCalculator,
  onJumpToCategory,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-transparent pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0]"
    >
      <PalmShadows variant="hero" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Location Pill, H1, Business Subheadline, Two Clean Pill CTAs + Quick Direction Links */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0F172A]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#0EA5E9] opacity-65 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0EA5E9]" />
                </span>
                <span>Онлайн по всей России · родной регион — Крым</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-[2.65rem] lg:text-[3.05rem] font-extrabold text-[#0F172A] leading-[1.08] tracking-[-0.03em] text-balance">
                Создание сайтов, лендингов и чат-ботов по всей России и Крыму{' '}
                <span className="text-[#2563EB]">под ключ за 1–3 дня</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#475569] max-w-xl">
                {copyMode === 'human'
                  ? 'Делаем понятные сайты, квизы и автоответчики в Telegram, MAX и на Авито, которые приводят заявки без платных конструкторов и VPN. Работаем онлайн по всей России, наш родной регион — Крым. Покажем первый экран за 0 ₽ уже через 24 часа.'
                  : 'Разработка сайтов, лендингов, квизов, веб-приложений и чат-ботов для Telegram, MAX и Авито без конструкторов и VPN. Работаем дистанционно по всей РФ с локальной экспертизой в Крыму. Бесплатный прототип первого экрана за 24 часа.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestPrototype}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer shadow-[0_12px_26px_-10px_rgba(37,99,235,0.45)]"
              >
                <span>Получить прототип за 0 ₽</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToCalculator}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calculator className="w-4 h-4 shrink-0 text-[#475569]" aria-hidden="true" />
                <span>Рассчитать смету со скидкой</span>
              </button>
            </div>

            {/* Quick RSYA direction switcher (Sites / Quizzes / Chatbots) */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-[#475569] font-medium">Быстрый выбор:</span>
              <button
                type="button"
                onClick={() => onJumpToCategory('sites', 'srv-landing')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-[#2563EB] font-semibold transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>Сайты и лендинги</span>
              </button>
              <button
                type="button"
                onClick={() => onJumpToCategory('sites', 'srv-quiz')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-[#2563EB] font-semibold transition-colors cursor-pointer"
              >
                <span>Квиз-сайты</span>
              </button>
              <button
                type="button"
                onClick={() => onJumpToCategory('bots', 'srv-tgbot')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-[#2563EB] font-semibold transition-colors cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>Чат-боты: Telegram, MAX, Авито</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Editorial Developer Photo Card */}
          <div className="lg:col-span-6">
            <figure className="bg-white rounded-2xl p-2 border border-[#E2E8F0] shadow-sm">
              <div className="relative overflow-hidden rounded-xl bg-[#F1F5F9]">
                <picture>
                  <source srcSet={developerCrimeaWebp} type="image/webp" />
                  <img
                    src={developerCrimeaPhoto}
                    alt="Веб-разработчик студии M_WEB за работой — онлайн по всей России, родной регион Крым"
                    width={1080}
                    height={806}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                </picture>
                <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/88 backdrop-blur-md border border-white/70 text-xs font-semibold text-[#0F172A] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#0EA5E9] shrink-0" aria-hidden="true" />
                  <span>M_WEB · Онлайн по РФ · родной регион Крым</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* 2x2 on Mobile / 4-Column Desktop Metrics Bar */}
        <div className="mt-10 sm:mt-16 bg-[#E2E8F0] border border-[#E2E8F0] rounded-2xl grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden shadow-sm">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="bg-white p-3.5 sm:p-5 flex flex-col justify-between gap-1"
            >
              <div className="font-heading text-base sm:text-xl lg:text-2xl font-extrabold text-[#0F172A] tabular-nums tracking-[-0.02em] leading-tight">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm font-normal text-[#475569] leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
