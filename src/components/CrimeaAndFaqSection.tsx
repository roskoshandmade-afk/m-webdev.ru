import {useState} from 'react';
import {ChevronDown, MapPin} from 'lucide-react';
import {CRIMEA_CITIES} from '../data/studioData';
import {PalmShadows} from './PalmShadows';

const EXTRA_CITIES = ['Феодосия', 'Керчь', 'Алушта'];
const ALL_CITIES = [...CRIMEA_CITIES.filter((c) => c !== 'Другой город Крыма'), ...EXTRA_CITIES];

const FAQ_ITEMS = [
  {
    question: 'Как происходит разработка и запуск сайта без личных встреч в Крыму?',
    answer: 'Вся работа ведется онлайн через Telegram или MAX. Мы утверждаем структуру, делаем бесплатный прототип за 24 часа и настраиваем допуск к РФ-хостингу. Вам не нужно никуда ехать.',
  },
  {
    question: 'Что входит в бесплатный прототип первого экрана за 0 ₽?',
    answer: 'Мы разрабатываем дизайн первого экрана вашей будущей услуги или сайта до заключения договора и внесения предоплаты. Вы оцениваете качество визуального решения и конверсионность оффера бесплатно.',
  },
  {
    question: 'Нужен ли VPN для работы сайта и управления им в Крыму?',
    answer: 'Нет. Все наши сайты и веб-приложения размещаются на надежных серверах в РФ, что гарантирует мгновенную загрузку по любому мобильному интернету в Крыму и Севастополе без использования VPN.',
  },
  {
    question: 'Передаются ли исходный код и доступы клиенту после завершения?',
    answer: 'Да, на 100%. Вы получаете полный комплект доступов к хостингу, домену, исходному коду и панели управления. Никакой привязки к закрытым конструкторам.',
  },
  {
    question: 'Как работают пакетные скидки и расчет сметы в калькуляторе?',
    answer: 'Выбирая основную услугу (например, лендинг) и добавляя пакетные опции (Яндекс Карты, ВК, Telegram-канал), вы получаете специальную сниженную цену и экономите до 2 500 ₽ по сравнению с заказом по отдельности.',
  },
];

export function CrimeaAndFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((curr) => (curr === idx ? null : idx));
  };

  return (
    <section id="faq" className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0] scroll-mt-20">
      <PalmShadows variant="services" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Crimea Geography Block */}
        <div className="floating-card rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 space-y-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>География работы</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0F172A]">
              Работаем онлайн по всему Крыму и РФ
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Оперативно запускаем проекты для предпринимателей и компаний из любого уголка полуострова без задержек и ограничений:
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {ALL_CITIES.map((city) => (
              <div
                key={city}
                className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-semibold text-[#0F172A] inline-flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>{city}</span>
              </div>
            ))}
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
              Всё, что важно знать о сроках, оплате, гарантиях и запуске сайтов в Крыму.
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
