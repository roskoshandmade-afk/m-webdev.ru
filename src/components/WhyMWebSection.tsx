import {CheckCircle2, CloudLightning, Key, ShieldCheck} from 'lucide-react';
import {PalmShadows} from './PalmShadows';

const WHY_CARDS = [
  {
    icon: CloudLightning,
    title: 'Хостинг от 0 ₽/мес',
    description: 'Никакой ежемесячной аренды закрытых конструкторов. Размещаем сайты на надежных РФ-серверах со 100% доступом в Крыму.',
  },
  {
    icon: ShieldCheck,
    title: 'Без VPN в Крыму и РФ',
    description: 'Мгновенная загрузка страниц у ваших клиентов на любом мобильном интернете и провайдере полуострова.',
  },
  {
    icon: Key,
    title: 'Полные доступы и код у вас',
    description: 'Вы владеете сайтом на 100%. Передаем все исходники, доступы от хостинга и панели управления.',
  },
  {
    icon: CheckCircle2,
    title: 'Готовая SEO-база под Яндекс',
    description: 'Каждый проект изначально оптимизирован под поисковые алгоритмы Яндекса, регион Крым и мобильный трафик.',
  },
];

export function WhyMWebSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0]">
      <PalmShadows variant="hero" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2.5 max-w-2xl mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-[#2563EB]">02. Преимущества студии</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A] text-balance">
            Почему бизнес в Крыму выбирает M_WEB вместо конструкторов
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Создаем современные сайты и веб-системы под ключ без ограничений облачных платформ и переплат за подписки.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="floating-card rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between gap-5 bg-white"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#2563EB]/20 text-[#2563EB] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
