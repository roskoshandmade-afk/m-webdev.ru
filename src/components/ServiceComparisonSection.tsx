import {ArrowRight, CheckCircle2} from 'lucide-react';
import type {CalculatorState} from '../utils/briefFormatter';
import {PalmShadows} from './PalmShadows';

interface ServiceComparisonSectionProps {
  onSelectServiceAndScroll: (primaryId: string) => void;
}

export function ServiceComparisonSection({onSelectServiceAndScroll}: ServiceComparisonSectionProps) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0]">
      <PalmShadows variant="services" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2.5 max-w-2xl mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-[#2563EB]">Форматы разработки</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A] text-balance">
            Что выбрать под вашу задачу: сайт-визитку или лендинг?
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Подбираем формат под ваши цели и источники трафика: для клиентов с Яндекс Карт и соцсетей или под холодный рекламный трафик.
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
                Сайт-визитка
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed">
                Идеально для клиентов с Яндекс Карт, ВКонтакте, Авито и сарафанного радио. Быстрый и аккуратный сайт с прайсом, контактами и кнопкой связи в Telegram.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Презентация услуг, товаров и цен в одном месте</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Быстрая загрузка на любом смартфоне в Крыму</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Прямые заявки в Telegram и мессенджер MAX</span>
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
                  Максимальная конверсия
                </span>
                <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#2563EB] tabular-nums">
                  от 15 000 ₽ · 2–3 дня
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                Продающий лендинг
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed">
                Инструмент продаж под холодный трафик из рекламы и поиска Яндекса. Убедительный оффер, снятие возражений, кейсы, калькулятор и встроенная аналитика.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Глубокая проработка структуры и оффера под ваш бизнес</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />
                  <span>Интеграция с Яндекс Директом и Метрикой (цели 114694435)</span>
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
      </div>
    </section>
  );
}
