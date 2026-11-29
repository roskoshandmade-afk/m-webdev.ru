import {formatRub, type CalculatorState, calculateEstimate, formatAddonPrice} from './briefFormatter';

export type ContractTemplateType =
  | 'development' // Договор подряда на разработку
  | 'services'    // Договор оказания услуг
  | 'offer'       // Договор-оферта / упрощенный договор
  | 'act';        // Акт сдачи-приемки и передачи доступов

export type ClientEntityType = 'individual' | 'sole_proprietor' | 'company';

export interface ContractPartyInfo {
  // Contractor (Самозанятый / Плательщик НПД)
  contractorName: string;
  contractorInn: string;
  contractorStatus: string;
  contractorPhone: string;
  contractorEmail: string;
  contractorTelegram: string;
  contractorBank: string;
  contractorAccount: string;
  contractorBik: string;
  contractorCorAccount: string;

  // Client
  clientEntityType: ClientEntityType;
  clientName: string; // ФИО или Наименование юрлица
  clientRepresentative?: string; // Генеральный директор / на основании чего
  clientInn: string;
  clientOgrnOrPassport: string;
  clientAddress: string;
  clientCity: string;
  clientPhone: string;
  clientEmail: string;

  // Document meta
  documentNumber: string;
  documentDate: string;
  paymentSchedule: '50_50' | '100_pre' | '100_post';
  warrantyDays: number;
}

export const CONTRACT_STORAGE_KEY = 'mweb_contract_draft_v1';

export const DEFAULT_CONTRACT_INFO: ContractPartyInfo = {
  contractorName: 'Исполнитель M_WEB (Плательщик НПД)',
  contractorInn: '910000000000',
  contractorStatus: 'Плательщик налога на профессиональный доход (самозанятый)',
  contractorPhone: '+7 (978) 000-00-00',
  contractorEmail: 'info@m-webdev.ru',
  contractorTelegram: '@M_Web_production',
  contractorBank: 'РНКБ Банк (ПАО) / Т-Банк',
  contractorAccount: '40817810000000000000',
  contractorBik: '043510607',
  contractorCorAccount: '30101810335100000607',

  clientEntityType: 'individual',
  clientName: 'Алексей / Заказчик',
  clientRepresentative: '',
  clientInn: '',
  clientOgrnOrPassport: '',
  clientAddress: 'Республика Крым',
  clientCity: 'Симферополь',
  clientPhone: '+7 (978) 000-00-00',
  clientEmail: '',

  documentNumber: 'MW-01/26',
  documentDate: new Date().toLocaleDateString('ru-RU'),
  paymentSchedule: '50_50',
  warrantyDays: 30,
};

export function loadContractPartyInfo(): ContractPartyInfo {
  if (typeof window === 'undefined') return DEFAULT_CONTRACT_INFO;
  try {
    const raw = window.localStorage.getItem(CONTRACT_STORAGE_KEY);
    if (!raw) return DEFAULT_CONTRACT_INFO;
    const parsed = JSON.parse(raw);
    return {...DEFAULT_CONTRACT_INFO, ...parsed};
  } catch {
    return DEFAULT_CONTRACT_INFO;
  }
}

export function saveContractPartyInfo(info: ContractPartyInfo): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONTRACT_STORAGE_KEY, JSON.stringify(info));
  } catch {
    // Ignore quota issues
  }
}

/**
 * Builds full legal text for a selected contract template based on estimate and parties
 */
export function generateContractContent(
  templateType: ContractTemplateType,
  info: ContractPartyInfo,
  calcState: CalculatorState
): {title: string; subtitle: string; sections: {heading: string; content: string}[]} {
  const estimate = calculateEstimate(calcState);

  const pricePrefix = calcState.isPriceFrom ? 'от ' : '';
  const priceText = `${pricePrefix}${estimate.formattedCost} (НДС не облагается на основании Федерального закона от 27.11.2018 № 422-ФЗ)`;
  const primaryTitle = estimate.service.title;
  const addonsTitles = estimate.addons.map((a) => `${a.title} (+${formatAddonPrice(a.price, a.isMonthly)})`);
  const addonsSummary = addonsTitles.length > 0 ? addonsTitles.join(', ') : 'Дополнительные опции не подключены';

  const clientHeader =
    info.clientEntityType === 'company'
      ? `${info.clientName}, в лице ${info.clientRepresentative || 'руководителя'}, именуемое в дальнейшем «Заказчик»`
      : info.clientEntityType === 'sole_proprietor'
      ? `Индивидуальный предприниматель ${info.clientName}, именуемый в дальнейшем «Заказчик»`
      : `Гражданин(ка) ${info.clientName}, именуемый(ая) в дальнейшем «Заказчик»`;

  const contractorHeader = `${info.contractorName}, применяющий специальный налоговый режим «Налог на профессиональный доход» (самозанятый), именуемый в дальнейшем «Исполнитель» (или «Подрядчик»)`;

  // 1. Договор подряда на разработку
  if (templateType === 'development') {
    return {
      title: `ДОГОВОР ПОДРЯДА НА ВЕБ-РАЗРАБОТКУ № ${info.documentNumber}`,
      subtitle: `г. ${info.clientCity} · ${info.documentDate}`,
      sections: [
        {
          heading: 'Преамбула',
          content: `${contractorHeader}, с одной стороны, и ${clientHeader}, с другой стороны, вместе именуемые «Стороны», заключили настоящий Договор о нижеследующем:`,
        },
        {
          heading: '1. Предмет Договора',
          content: `1.1. Заказчик поручает, а Подрядчик обязуется выполнить комплекс работ по разработке программного обеспечения / веб-продукта:\n— Основная услуга: ${primaryTitle} (${estimate.service.turnaround}).\n— Включённые опции и модули: ${addonsSummary}.\n1.2. Работы выполняются на основе согласованных требований в онлайн-формате без привязки к иностранным облачным сервисам, требующим VPN, с развертыванием на защищенных серверах Российской Федерации.`,
        },
        {
          heading: '2. Сроки и порядок выполнения работ',
          content: `2.1. Ориентировочный срок выполнения работ: ${estimate.turnaround} с момента внесения аванса и предоставления исходных материалов.\n2.2. Этапы выполнения:\n1) Разработка и согласование прототипа / структуры первого экрана (0 ₽ в рамках акции);\n2) Финальная вёрстка, интеграция интерфейса и программирование логики;\n3) Тестирование на мобильных и десктопных устройствах, подключение аналитики и форм связи;\n4) Сдача проекта и передача полных доступов Заказчику.`,
        },
        {
          heading: '3. Стоимость работ и порядок расчетов',
          content: `3.1. Стоимость работ по настоящему Договору составляет ${priceText}.\n3.2. Порядок оплаты: ${
            info.paymentSchedule === '50_50'
              ? 'Предоплата в размере 50% от стоимости перед стартом основных работ, окончательный расчет 50% — после завершения разработки и демонстрации работоспособности до передачи полных доступов.'
              : info.paymentSchedule === '100_pre'
              ? '100% авансовый платеж до начала работ.'
              : 'Оплата 100% стоимости после полного завершения работ и подписания Акта.'
          }\n3.3. После каждой оплаты Подрядчик формирует и направляет Заказчику фискальный чек самозанятого из приложения «Мой налог» в электронном виде (через Telegram/MAX или email).`,
        },
        {
          heading: '4. Передача прав и доступов',
          content: `4.1. С момента полной оплаты стоимости работ Заказчику передаются исключительные права на исходный код и дизайн, созданные в рамках настоящего Договора.\n4.2. Подрядчик передает Заказчику логины и пароли от панели управления, домена, хостинга, API-ключи чат-ботов и подключенных систем.`,
        },
        {
          heading: '5. Гарантийные обязательства',
          content: `5.1. Подрядчик предоставляет гарантию на функционирование разработанного функционала сроком ${info.warrantyDays} календарных дней со дня сдачи проекта.\n5.2. Ошибки и сбои, возникшие по вине Подрядчика в гарантийный период, устраняются без дополнительной оплаты.`,
        },
        {
          heading: '6. Реквизиты и подписи Сторон',
          content: `ПОДРЯДЧИК:\n${info.contractorName}\nИНН: ${info.contractorInn}\nБанк: ${info.contractorBank}\nР/с: ${info.contractorAccount}\nБИК: ${info.contractorBik}\nТел/мессенджер: ${info.contractorPhone} (${info.contractorTelegram})\n\nЗАКАЗЧИК:\n${info.clientName}\nИНН: ${info.clientInn || 'не указан'}\n${info.clientOgrnOrPassport ? `ОГРН / Паспорт: ${info.clientOgrnOrPassport}\n` : ''}Адрес/Город: ${info.clientCity}, ${info.clientAddress}\nКонтакт: ${info.clientPhone} ${info.clientEmail ? `· ${info.clientEmail}` : ''}`,
        },
      ],
    };
  }

  // 2. Договор оказания услуг (маркетинг, SEO, Директ, боты, сопровождение)
  if (templateType === 'services') {
    return {
      title: `ДОГОВОР ВОЗМЕЗДНОГО ОКАЗАНИЯ УСЛУГ № ${info.documentNumber}`,
      subtitle: `г. ${info.clientCity} · ${info.documentDate}`,
      sections: [
        {
          heading: 'Преамбула',
          content: `${contractorHeader}, с одной стороны, и ${clientHeader}, с другой стороны, заключили настоящий Договор о нижеследующем:`,
        },
        {
          heading: '1. Предмет Договора',
          content: `1.1. Заказчик поручает, а Исполнитель принимает на себя обязательства по оказанию digital-услуг:\n— Основной комплекс: ${primaryTitle}.\n— Дополнительные опции: ${addonsSummary}.\n1.2. Услуги оказываются дистанционно через каналы связи Telegram и MAX без необходимости личного присутствия Сторон.`,
        },
        {
          heading: '2. Порядок оказания и сдачи услуг',
          content: `2.1. Исполнитель приступает к оказанию услуг в течение 24 часов с момента внесения оплаты и предоставления необходимых доступов.\n2.2. Срок оказания услуг: ${estimate.turnaround}.\n2.3. По завершении оказания услуг Исполнитель предоставляет Заказчику отчет о проделанной работе и чек плательщика НПД. При отсутствии мотивированных письменных возражений в течение 3 рабочих дней услуги считаются оказанными надлежащим образом.`,
        },
        {
          heading: '3. Стоимость услуг и расчеты',
          content: `3.1. Стоимость услуг составляет ${priceText}.\n3.2. Оплата производится безналичным расчетом по реквизитам Исполнителя с выдачей электронного чека самозанятого.\n3.3. При заказе услуг в пакете Заказчику предоставлена скидка в размере: ${estimate.formattedSavings}.`,
        },
        {
          heading: '4. Ответственность и конфиденциальность',
          content: `4.1. Стороны обязуются не разглашать конфиденциальные данные, доступы от рекламных кабинетов, чат-ботов и сервисов аналитики.\n4.2. Исполнитель не несет ответственности за перебои в работе сторонних сервисов (Яндекс, Авито, Telegram, MAX), вызванные техническими работами или блокировками на стороне площадок.`,
        },
        {
          heading: '5. Реквизиты и подписи Сторон',
          content: `ИСПОЛНИТЕЛЬ:\n${info.contractorName}\nИНН: ${info.contractorInn}\nБанк: ${info.contractorBank}\nСчет: ${info.contractorAccount}\nБИК: ${info.contractorBik}\nСвязь: ${info.contractorPhone} / ${info.contractorTelegram}\n\nЗАКАЗЧИК:\n${info.clientName}\nИНН: ${info.clientInn || 'не указан'}\nГород: ${info.clientCity}\nКонтакт: ${info.clientPhone}`,
        },
      ],
    };
  }

  // 3. Договор-оферта / упрощенный договор
  if (templateType === 'offer') {
    return {
      title: `ПУБЛИЧНАЯ ОФЕРТА (УПРОЩЕННЫЙ ДОГОВОР) № ${info.documentNumber}`,
      subtitle: `г. ${info.clientCity} · Редакция от ${info.documentDate}`,
      sections: [
        {
          heading: '1. Общие положения и акцепт',
          content: `1.1. Настоящий документ является публичной офертой Исполнителя (${info.contractorName}, ИНН ${info.contractorInn}) в соответствии со ст. 437 Гражданского кодекса РФ.\n1.2. Акцептом (полным и безоговорочным принятием условий оферты) признается перечисление предоплаты Заказчиком либо согласование параметров брифа и прототипа в мессенджере Telegram / MAX.`,
        },
        {
          heading: '2. Предмет оферты',
          content: `2.1. Исполнитель обязуется оказать Заказчику комплекс услуг по разработке и настройке:\n— Услуга: ${primaryTitle};\n— Пакетные модули: ${addonsSummary}.\n2.2. Срок реализации: ориентировочно ${estimate.turnaround}.`,
        },
        {
          heading: '3. Финансовые условия',
          content: `3.1. Стоимость услуг составляет ${priceText}.\n3.2. Оплата подтверждается электронным фискальным чеком, формируемым Исполнителем в государственной системе «Мой налог».`,
        },
        {
          heading: '4. Формат взаимодействия и сдача',
          content: `4.1. Все согласования, макеты и доступы передаются в электронном виде через мессенджер Telegram (${info.contractorTelegram}) или MAX.\n4.2. Проект сдается Заказчику в готовом виде, с инструкцией и полным доступом к управлению.`,
        },
        {
          heading: '5. Реквизиты Исполнителя',
          content: `Исполнитель: ${info.contractorName}\nИНН: ${info.contractorInn}\nБанк: ${info.contractorBank}\nСчет: ${info.contractorAccount}\nБИК: ${info.contractorBik}\nКонтакты: ${info.contractorPhone} · ${info.contractorTelegram}`,
        },
      ],
    };
  }

  // 4. Акт сдачи-приемки и передачи доступов
  return {
    title: `АКТ СДАЧИ-ПРИЕМКИ РАБОТ И ПЕРЕДАЧИ ДОСТУПОВ № ${info.documentNumber}-А`,
    subtitle: `к Договору № ${info.documentNumber} от ${info.documentDate} · г. ${info.clientCity}`,
    sections: [
      {
        heading: 'Преамбула',
        content: `${contractorHeader}, и ${clientHeader}, составили настоящий Акт о нижеследующем:`,
      },
      {
        heading: '1. Объем выполненных работ',
        content: `1.1. Подрядчик выполнил в полном объеме, в установленный срок и с надлежащим качеством следующие работы:\n— ${primaryTitle} — выполнено под ключ;\n— ${addonsSummary} — подключено и настроено.\n1.2. Заказчик претензий по объему, качеству и срокам выполнения работ не имеет.`,
      },
      {
        heading: '2. Финансовый расчет',
        content: `2.1. Общая стоимость фактически выполненных работ составила ${priceText}.\n2.2. Работы оплачены Заказчиком в полном объеме. Стороны финансовых претензий друг к другу не имеют. Чек плательщика НПД передан Заказчику.`,
      },
      {
        heading: '3. Фиксация передачи доступов и прав',
        content: `3.1. Подрядчик передал, а Заказчик принял все необходимые доступы к программному продукту и инфраструктуре:\n— Доменное имя и учетная запись регистратора;\n— Доступ к хостингу / облачному серверу РФ (без потребности в VPN);\n— Доступ к панели управления сайтом / веб-приложением;\n— Доступ к чат-ботам Telegram / MAX / Авито (API-токены и права создателя);\n— Доступ к счетчику Яндекс.Метрики и рекламному кабинету (где применимо);\n— Полный архив исходного кода проекта.\n3.2. С момента подписания настоящего Акта ответственность за сохранность переданных паролей и администрирование несет Заказчик.`,
      },
      {
        heading: '4. Подписи Сторон',
        content: `СДАЛ (Подрядчик):\n${info.contractorName} ______________ (подпись)\n\nПРИНЯЛ (Заказчик):\n${info.clientName} ______________ (подпись)`,
      },
    ],
  };
}

export function formatContractPlainText(
  templateType: ContractTemplateType,
  info: ContractPartyInfo,
  calcState: CalculatorState
): string {
  const data = generateContractContent(templateType, info, calcState);
  const lines: string[] = [data.title, data.subtitle, ''];

  for (const s of data.sections) {
    lines.push(`=== ${s.heading} ===`);
    lines.push(s.content);
    lines.push('');
  }

  return lines.join('\n');
}
