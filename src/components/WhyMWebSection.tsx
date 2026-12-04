import {CheckCircle2, CloudLightning, Key, ShieldCheck} from 'lucide-react';
import type {CopyMode} from '../utils/copyMode';
import {PalmShadows} from './PalmShadows';

interface WhyMWebSectionProps {
  copyMode: CopyMode;
}

const WHY_CARDS_STANDARD = [
  {
    icon: CloudLightning,
    title: 'Хостинг от 0 ₽/мес',
    description:
      'Никакой ежемесячной аренды закрытых конструкторов. Размещаем сайты на быстрых серверах с мгновенным откликом по всей России и в Крыму.',
  },
  {
    icon: ShieldCheck,
    title: 'Без VPN по всей РФ и Крыму',
    description:
      'Без внешних сервисов, которые тормозят или блокируются. Быстрая загрузка на любом мобильном интернете и удобная связь в Telegram и MAX.',
  },
  {
    icon: Key,
    title: 'Полные доступы и код у вас',
    description:
      'Вы владеете проектом на 100%. Передаём все исходники, доступы от домена, хостинга, чат-ботов и аналитики без привязки к платформе.',
  },
  {
    icon: CheckCircle2,
    title: 'Готовая SEO-база под Яндекс',
    description:
      'Каждый проект изначально подготовлен под поисковые алгоритмы Яндекса и рекламный трафик из РСЯ по всей России с локальной экспертизой в Крыму.',
  },
];

const WHY_CARDS_HUMAN = [
  {
    icon: CloudLightning,
    title: 'Без лишних ежемесячных платежей',
    description:
      'Вам не нужно каждый месяц платить за аренду конструктора — сайт работает быстро и может размещаться вообще за 0 ₽/мес.',
  },
  {
    icon: ShieldCheck,
    title: 'Открывается быстро и без VPN',
    description:
      'Страницы и боты мгновенно загружаются у ваших клиентов в любом городе России и в Крыму с любого мобильного интернета.',
  },
  {
    icon: Key,
    title: 'Сайт и все ключи принадлежат вам',
    description:
      'После запуска вы получаете все пароли, имя сайта, файлы и права на ботов — никто не сможет отключить ваш проект.',
  },
  {
    icon: CheckCircle2,
    title: 'Сразу готов к клиентам из Яндекса',
    description:
      'С первого дня настроена понятная структура для поиска и рекламы, чтобы вложения в продвижение приводили реальные заявки.',
  },
];

export function WhyMWebSection({copyMode}: WhyMWebSectionProps) {
  const cards = copyMode === 'human' ? WHY_CARDS_HUMAN : WHY_CARDS_STANDARD;

  return (
    <section
      id="benefits"
      className="relative overflow-hidden py-16 sm:py-24 bg-transparent border-b border-[#E2E8F0] scroll-mt-20"
    >
      <PalmShadows variant="hero" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2.5 max-w-2xl mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-[#2563EB]">Преимущества студии</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A] text-balance">
            Почему бизнес по всей России и в Крыму выбирает M_WEB вместо конструкторов
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            {copyMode === 'human'
              ? 'Делаем быстрые сайты и чат-боты онлайн для предпринимателей из любого региона РФ, с опорой на наш опыт работы в Крыму — без переплат за подписки и сложных терминов.'
              : 'Создаём современные сайты, веб-приложения и чат-боты дистанционно по всей РФ с локальной экспертизой в Крыму — без ограничений облачных платформ и VPN.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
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
