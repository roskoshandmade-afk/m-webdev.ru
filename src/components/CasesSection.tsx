import {ArrowRight, ExternalLink} from 'lucide-react';
import {PalmShadows} from './PalmShadows';

interface CasesSectionProps {
  onWantSimilar: () => void;
}

const CASES_DATA = [
  {
    title: 'Evgenika Club — сайт для премиального клуба',
    url: 'https://evgenika-club.ru',
    description: 'Запуск на РФ-облаке 0 ₽/мес без VPN, полная SEO-оптимизация, подключение Яндекс Метрики и прямые заявки в мессенджеры.',
    tags: ['РФ-облако 0 ₽', 'SEO', 'Метрика', 'Без VPN'],
  },
  {
    title: 'Калькулятор и бриф-система M_WEB',
    url: 'https://m-webdev.ru',
    description: 'Интерактивная архитектурная сметная система с сохранением в localStorage, пакетными скидками и мгновенным формированием брифа.',
    tags: ['Веб-сервис', 'localStorage', 'Пакетные скидки', 'React'],
  },
  {
    title: 'Лид-квиз + упаковка на Яндекс Картах в Крыму',
    url: 'https://m-webdev.ru',
    description: 'Комплексный запуск локального бизнеса в Симферополе и Севастополе: интерактивный опросник с высокой конверсией и карточка на картах.',
    tags: ['Лид-квиз', 'Яндекс Карты', 'Крым', 'Конверсия'],
  },
];

export function CasesSection({onWantSimilar}: CasesSectionProps) {
  return (
    <section id="cases" className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0] scroll-mt-20">
      <PalmShadows variant="services" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2.5 max-w-2xl mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-[#2563EB]">Портфолио и кейсы</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A] text-balance">
            Примеры работ и реализованные кейсы
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Реальные проекты с быстрой загрузкой в Крыму, настроенной аналитикой и стабильным потоком заявок.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CASES_DATA.map((item) => (
            <div
              key={item.title}
              className="floating-card rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-[#F1F5F9] text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>

                {item.url.startsWith('http') && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    <span>Открыть проект</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onWantSimilar}
                className="w-full min-h-[44px] px-4 py-2 rounded-full bg-[#F8FAFC] hover:bg-[#2563EB] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Хочу похожий проект</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
