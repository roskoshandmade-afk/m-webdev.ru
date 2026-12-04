import {useState} from 'react';
import {ChevronDown, Globe, MapPin, ShieldCheck} from 'lucide-react';
import {PalmShadows} from './PalmShadows';

const GEO_HIGHLIGHTS = [
  {
    icon: Globe,
    title: 'Онлайн по всей России',
    description:
      'Дистанционно запускаем сайты, лендинги, квизы и чат-боты для бизнеса в любом регионе РФ. Вся коммуникация, прототип и сдача — в Telegram и MAX без личных встреч и VPN.',
  },
  {
    icon: MapPin,
    title: 'Крым — родной регион и локальная экспертиза',
    description:
      'Хорошо знаем особенности мобильного интернета, карт и локального спроса на полуострове, поэтому наши проекты стабильно и быстро работают и в Крыму, и по всей России.',
  },
  {
    icon: ShieldCheck,
    title: 'Официально и без привязки к конструкторам',
    description:
      'Работаем по договору с самозанятым (чек «Мой налог»), без абонентской платы за закрытые платформы и с 100% передачей всех доступов и исходного кода.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Как происходит разработка и запуск сайта или бота дистанционно по РФ?',
    answer:
      'Вся работа ведётся онлайн по всей России через Telegram или MAX — без личных встреч и бумажной волокиты. Мы фиксируем задачу за 15 минут, делаем бесплатный прототип первого экрана за 24 часа и запускаем проект за 1–3 дня.',
  },
  {
    question: 'Что входит в бесплатный прототип первого экрана за 0 ₽?',
    answer:
      'Мы разрабатываем структуру и первый экран вашего будущего сайта или сценарий чат-бота до заключения договора и внесения предоплаты. Вы заранее оцениваете подачу и понятность предложения.',
  },
  {
    question: 'Нужен ли VPN для работы сайта и чат-ботов в РФ и Крыму?',
    answer:
      'Нет. Мы не используем внешние сервисы, которые тормозят или блокируются в РФ и Крыму. Сайты и боты размещаются на быстрых серверах с мгновенной загрузкой на любом мобильном интернете по всей России и на полуострове.',
  },
  {
    question: 'Передаются ли исходный код и доступы клиенту после завершения?',
    answer:
      'Да, на 100%. Вы получаете полный комплект доступов к хостингу, домену, ботам, аналитике и исходному коду. Никакой привязки к закрытым конструкторам и скрытым подпискам.',
  },
  {
    question: 'Как работают пакетные скидки и расчёт сметы в калькуляторе?',
    answer:
      'Выбирая основную услугу (сайт, лендинг или чат-бот) и добавляя пакетные опции (боты MAX/Авито, Яндекс Карты, ВК, Telegram-канал), вы сразу видите сниженную пакетную цену и экономию до 2 500 ₽.',
  },
];

export function CrimeaAndFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((curr) => (curr === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0] scroll-mt-20"
    >
      <PalmShadows variant="services" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Geography & Positioning Block (Russia-wide online + Crimea as native region, without city stuffing) */}
        <div
          id="geography"
          className="floating-card rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 space-y-8 scroll-mt-24"
        >
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>География работы</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0F172A] text-balance">
              Работаем онлайн по всей России · родной регион — Крым
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Запускаем сайты, веб-приложения и чат-боты для предпринимателей из любого региона РФ с удобной связью в Telegram и MAX без VPN.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GEO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion Block */}
        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="space-y-2.5 text-center">
            <p className="text-sm font-semibold text-[#2563EB]">Ответы на вопросы</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
              Частые вопросы (FAQ)
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Всё, что важно знать о сроках, оплате, гарантиях и запуске сайтов и чат-ботов онлайн по РФ и в Крыму.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="floating-card rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 sm:py-5 text-left font-bold text-base sm:text-lg text-[#0F172A] flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={`px-6 pb-5 text-sm sm:text-base text-[#475569] leading-relaxed transition-all ${
                      isOpen ? 'block' : 'hidden'
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
