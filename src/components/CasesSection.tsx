import {ArrowRight, ExternalLink, Globe, LayoutDashboard, Smartphone, Stethoscope} from 'lucide-react';
import {PalmShadows} from './PalmShadows';

interface CasesSectionProps {
  onSelectCase: (caseId: 'evgenika' | 'mweb-calc' | 'body-tuning' | 'studio-pulse') => void;
}

const CASES_DATA = [
  {
    id: 'evgenika' as const,
    title: 'Evgenika Club — сайт для премиального клуба',
    url: 'https://evgenika-club.ru',
    description: 'Запуск на РФ-облаке 0 ₽/мес без VPN, полная SEO-оптимизация, подключение Яндекс Метрики и прямые заявки в мессенджеры.',
    tags: ['РФ-облако 0 ₽', 'SEO', 'Метрика', 'Без VPN'],
    icon: Globe,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    imageSlot: '/cases/evgenika.jpg',
  },
  {
    id: 'mweb-calc' as const,
    title: 'Калькулятор и бриф-система M_WEB',
    url: 'https://m-webdev.ru',
    description: 'Интерактивная архитектурная сметная система с сохранением в localStorage, пакетными скидками и мгновенным формированием брифа.',
    tags: ['Веб-сервис', 'localStorage', 'Пакетные скидки', 'React'],
    icon: LayoutDashboard,
    badgeColor: 'bg-blue-50 text-[#2563EB] border-blue-200',
    imageSlot: '/cases/mweb-calc.jpg',
  },
  {
    id: 'body-tuning' as const,
    title: '«Настройка тела» — веб-приложение студии',
    url: '',
    description: 'Приложение для студии массажа и кинезиологии: онлайн-анкета, приём и анамнез, ММТ, тейпирование, дневник приёмов, реабилитация и конструктор ЛФК/АФК с офлайн-готовностью.',
    tags: ['Веб-приложение', 'Кинезиология', 'ЛФК', 'Офлайн'],
    icon: Stethoscope,
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    imageSlot: '/cases/body-tuning.jpg',
  },
  {
    id: 'studio-pulse' as const,
    title: '«Пульс студии» — аналитический дашборд',
    url: '',
    description: 'Учёт проектов для студии дизайна интерьеров: выручка по КП, контроль ФОТ и лимитов, маржинальность объектов, риски и отклонения, экспорт/бэкап JSON.',
    tags: ['Дашборд', 'Финансы', 'Аналитика', 'JSON Бэкап'],
    icon: Smartphone,
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    imageSlot: '/cases/studio-pulse.jpg',
  },
];

export function CasesSection({onSelectCase}: CasesSectionProps) {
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
            Реальные сайты и веб-приложения для бизнеса с быстрой загрузкой в Крыму, настроенной аналитикой и стабильным потоком заявок.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {CASES_DATA.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="floating-card rounded-2xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Icon Badge & Image Preview Slot */}
                  <div className="relative h-28 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden flex items-center justify-center">
                    <img
                      src={item.imageSlot}
                      alt={item.title}
                      onError={(e) => {
                        (e.currentTarget as HTMLElement).style.display = 'none';
                      }}
                      className="absolute inset-0 w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-300"
                    />
                    <div className={`relative z-10 w-12 h-12 rounded-xl border flex items-center justify-center shadow-sm ${item.badgeColor} bg-white/90 backdrop-blur-sm`}>
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                  </div>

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

                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#475569] leading-relaxed">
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
                  onClick={() => onSelectCase(item.id)}
                  className="w-full min-h-[44px] px-4 py-2 rounded-full bg-[#F8FAFC] hover:bg-[#2563EB] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Хочу похожий проект</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
