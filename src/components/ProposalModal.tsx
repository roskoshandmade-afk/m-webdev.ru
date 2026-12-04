import {useEffect, useState} from 'react';
import {
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Send,
  Shield,
  UserCheck,
  X,
} from 'lucide-react';
import {
  getSafeHttpsUrl,
  MAX_PROFILE_URL,
  TELEGRAM_USERNAME,
} from '../config/leadConfig';
import {
  calculateEstimate,
  formatAddonPrice,
  formatRub,
  type CalculatorState,
  buildTelegramDirectHref,
} from '../utils/briefFormatter';
import {
  generateContractContent,
  formatContractPlainText,
  loadContractPartyInfo,
  saveContractPartyInfo,
  type ContractPartyInfo,
  type ContractTemplateType,
  type ClientEntityType,
} from '../utils/contractTemplates';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  calcState: CalculatorState;
  onUpdateCalcState: (updater: (prev: CalculatorState) => CalculatorState) => void;
}

type DevModeTab = 'proposal' | 'contract';

export function ProposalModal({
  isOpen,
  onClose,
  calcState,
  onUpdateCalcState,
}: ProposalModalProps) {
  const [activeTab, setActiveTab] = useState<DevModeTab>('proposal');

  // Proposal states
  const [clientName, setClientName] = useState('Алексей / Заказчик');
  const [clientCity, setClientCity] = useState('Симферополь');
  const [clientContact, setClientContact] = useState('+7 (978) 000-00-00');
  const [clientTask, setClientTask] = useState('Разработка сайта / чат-бота и запуск под ключ онлайн по РФ');

  // Contract states
  const [contractInfo, setContractInfo] = useState<ContractPartyInfo>(() => loadContractPartyInfo());
  const [contractType, setContractType] = useState<ContractTemplateType>('development');
  const [copiedProposal, setCopiedProposal] = useState(false);
  const [copiedContract, setCopiedContract] = useState(false);

  const estimate = calculateEstimate(calcState);
  const safeMaxHref =
    getSafeHttpsUrl(MAX_PROFILE_URL) ??
    'https://max.ru/u/f9LHodD0cOI0Lot98NYptOQhSk7YF0raqppODtBQRVk-kXF2B4txMgE0xl0';

  useEffect(() => {
    saveContractPartyInfo(contractInfo);
  }, [contractInfo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Proposal plain text
  const proposalText = [
    'КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ — M_WEB (онлайн по РФ и Крыму)',
    `Дата: ${new Date().toLocaleDateString('ru-RU')}`,
    `Заказчик: ${clientName} (${clientCity})`,
    '',
    `1. Основная услуга: ${estimate.service.title} — ${formatRub(estimate.service.price)} (${estimate.service.turnaround})`,
    estimate.addons.length > 0
      ? `2. Доп. опции и пакеты: ${estimate.addons.map((a) => `${a.title} (+${formatAddonPrice(a.price, a.isMonthly)})`).join(', ')}`
      : '2. Доп. опции: не выбраны',
    estimate.totalSavings > 0 ? `Общая экономия по пакету: ${estimate.formattedSavings}` : '',
    '',
    `ИТОГОВАЯ СМЕТА: ${estimate.formattedCost} (Срок запуска: ${estimate.turnaround})`,
    '',
    'РЕГЛАМЕНТ И УСЛОВИЯ РАБОТЫ:',
    '- 0 ₽ за стартовый прототип первого экрана до предоплаты.',
    '- 100% работа без VPN на защищенных РФ-серверах для клиентов в Крыму.',
    '- Передача полных доступов, исходного кода и прав на проект заказчику.',
    `- Задача: ${clientTask}`,
  ].filter(Boolean).join('\n');

  const contractDoc = generateContractContent(contractType, contractInfo, calcState);
  const contractPlainText = formatContractPlainText(contractType, contractInfo, calcState);

  const handleCopyProposal = async () => {
    try {
      await navigator.clipboard.writeText(proposalText);
      setCopiedProposal(true);
      window.setTimeout(() => setCopiedProposal(false), 2500);
    } catch {
      // fallback
    }
  };

  const handleCopyContract = async () => {
    try {
      await navigator.clipboard.writeText(contractPlainText);
      setCopiedContract(true);
      window.setTimeout(() => setCopiedContract(false), 2500);
    } catch {
      // fallback
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const telegramHref = buildTelegramDirectHref(
    TELEGRAM_USERNAME,
    activeTab === 'proposal' ? proposalText : contractPlainText.slice(0, 800) + '...'
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Режим разработчика — КП и Шаблоны договоров"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/75 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Modal Top Bar (Hidden on print) */}
        <div className="print:hidden px-4 sm:px-6 py-3.5 bg-[#0F172A] text-white flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold leading-tight">
                Режим КП и Договоров (Dev Mode)
              </h3>
              <p className="text-[11px] text-slate-400">
                Автоматическая сборка предложений и шаблонов для самозанятого
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Tab Switcher */}
            <div className="inline-flex rounded-xl bg-slate-800 p-1 border border-slate-700">
              <button
                type="button"
                onClick={() => setActiveTab('proposal')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'proposal'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Коммерческое предложение</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('contract')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'contract'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Шаблоны договоров и актов</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-6 bg-[#F8FAFC] print:bg-white print:p-0 flex-1">
          {/* ===================== TAB 1: PROPOSAL ===================== */}
          {activeTab === 'proposal' && (
            <div className="space-y-6">
              {/* Proposal Controls (Hidden on print) */}
              <div className="print:hidden bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Параметры КП и клиента
                  </h4>
                  <span className="text-xs text-slate-500">
                    Данные автоматически подставлены из калькулятора
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#0F172A]">Имя заказчика</label>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#0F172A]">Город</label>
                    <input
                      type="text"
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#0F172A]">Телефон / Контакт</label>
                    <input
                      type="text"
                      value={clientContact}
                      onChange={(e) => setClientContact(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#0F172A]">Задача проекта</label>
                    <input
                      type="text"
                      value={clientTask}
                      onChange={(e) => setClientTask(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                    />
                  </div>
                  <div className="space-y-1.5 flex items-center gap-4 pt-6">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#0F172A] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(calcState.isPriceFrom)}
                        onChange={(e) =>
                          onUpdateCalcState((prev) => ({
                            ...prev,
                            isPriceFrom: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 rounded text-[#2563EB]"
                      />
                      <span>Формат цены «от … ₽»</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Printable A4 Document Sheet */}
              <div className="print-document bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 shadow-md space-y-6 print:shadow-none print:border-none print:p-0">
                <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-[#E2E8F0]">
                  <div className="space-y-1">
                    <div className="text-xl font-extrabold text-[#0F172A] font-heading tracking-tight">
                      M_WEB · STUDIO
                    </div>
                    <p className="text-xs text-[#475569]">
                      Профессиональная веб-разработка и автоматизация в Крыму и РФ
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-bold text-[#2563EB]">КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ</p>
                    <p className="text-xs text-[#475569]">
                      Дата: {new Date().toLocaleDateString('ru-RU')} · Срок действия: 14 дней
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                  <div className="space-y-1">
                    <p className="text-[#475569]">Заказчик:</p>
                    <p className="font-bold text-[#0F172A] text-sm">{clientName}</p>
                    <p className="text-[#475569]">Город: {clientCity}</p>
                  </div>
                  <div className="space-y-1 sm:text-right">
                    <p className="text-[#475569]">Контакт / Связь:</p>
                    <p className="font-bold text-[#0F172A] text-sm">{clientContact}</p>
                    <p className="text-[#475569]">Студия M_WEB (m-webdev.ru)</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    1. Суть задачи и цели проекта
                  </h4>
                  <p className="text-sm text-[#0F172A] leading-relaxed bg-white border border-[#E2E8F0] rounded-xl p-4">
                    {clientTask}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    2. Смета и состав работ
                  </h4>
                  <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569] font-semibold">
                        <tr>
                          <th className="p-3">Наименование услуги / опции</th>
                          <th className="p-3 text-center">Срок</th>
                          <th className="p-3 text-right">Стоимость</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        <tr>
                          <td className="p-3 font-semibold text-[#0F172A]">
                            {estimate.service.title}
                            <span className="block text-xs font-normal text-[#475569]">Основная услуга под ключ</span>
                          </td>
                          <td className="p-3 text-center text-[#475569]">{estimate.service.turnaround}</td>
                          <td className="p-3 text-right font-bold text-[#0F172A] tabular-nums">
                            {formatRub(estimate.service.price)}
                          </td>
                        </tr>
                        {estimate.addons.map((addon) => (
                          <tr key={addon.id}>
                            <td className="p-3 text-[#0F172A]">
                              {addon.title}
                              {addon.savings && (
                                <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                  пакетная скидка -{formatRub(addon.savings)}
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-center text-[#475569]">{addon.timingNote}</td>
                            <td className="p-3 text-right font-semibold text-[#0F172A] tabular-nums">
                              +{formatAddonPrice(addon.price, addon.isMonthly)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-[#F8FAFC] border-t border-[#E2E8F0] font-bold text-[#0F172A]">
                        <tr>
                          <td colSpan={2} className="p-3 text-right">Итого ориентировочно:</td>
                          <td className="p-3 text-right text-base text-[#2563EB] tabular-nums">
                            {estimate.formattedCost}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <p className="text-xs text-[#475569]">
                    Срок запуска проекта: <span className="font-semibold text-[#0F172A]">{estimate.turnaround}</span>.
                    {estimate.totalSavings > 0 && (
                      <span className="block text-emerald-700 font-semibold mt-1">
                        Общая экономия по пакету: {estimate.formattedSavings}
                      </span>
                    )}
                  </p>
                </div>

                <div className="space-y-2 text-xs text-[#475569] leading-relaxed pt-2 border-t border-[#E2E8F0]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    3. Регламент и гарантии студии M_WEB
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-[#0F172A]">
                    <li><strong>Бесплатный прототип за 0 ₽:</strong> разрабатываем первый экран сайта до подписания договора.</li>
                    <li><strong>Работа без VPN в Крыму:</strong> все проекты размещаются на защищенных серверах в РФ со 100% скоростью загрузки.</li>
                    <li><strong>Права и доступы:</strong> 100% передача исходного кода, доступов от хостинга и панели управления заказчику.</li>
                    <li><strong>Порядок оплаты:</strong> 50% предоплата перед стартом, 50% после проверки и согласования готового сайта.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 2: CONTRACTS & ACTS ===================== */}
          {activeTab === 'contract' && (
            <div className="space-y-6">
              {/* Contract Configuration Controls (Hidden on print) */}
              <div className="print:hidden bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5 shadow-sm">
                {/* 1. Template Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                    1. Выберите тип юридического документа
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setContractType('development')}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        contractType === 'development'
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] shadow-sm'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <FileCheck2 className="w-4 h-4 shrink-0" />
                        <span className="font-bold">Договор подряда</span>
                      </div>
                      <p className="text-[11px] font-normal text-slate-500">
                        Сайты, веб-приложения, боты Telegram/MAX/Авито, дизайн
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setContractType('services')}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        contractType === 'services'
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] shadow-sm'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Briefcase className="w-4 h-4 shrink-0" />
                        <span className="font-bold">Договор оказания услуг</span>
                      </div>
                      <p className="text-[11px] font-normal text-slate-500">
                        Яндекс.Директ, SEO, Метрика, карты, доработки, ведение
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setContractType('offer')}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        contractType === 'offer'
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] shadow-sm'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <UserCheck className="w-4 h-4 shrink-0" />
                        <span className="font-bold">Договор-оферта</span>
                      </div>
                      <p className="text-[11px] font-normal text-slate-500">
                        Быстрые сделки с физлицами без обмена бумагами
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setContractType('act')}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        contractType === 'act'
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] shadow-sm'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Check className="w-4 h-4 shrink-0" />
                        <span className="font-bold">Акт и сдача доступов</span>
                      </div>
                      <p className="text-[11px] font-normal text-slate-500">
                        Передача хостинга, доменов, ботов, исходников и закрытие
                      </p>
                    </button>
                  </div>
                </div>

                {/* 2. Client & Document Info Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#E2E8F0]">
                  {/* Left: Client parameters */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A]">Данные Заказчика</span>
                      <div className="flex items-center gap-1.5 text-xs">
                        {(['individual', 'sole_proprietor', 'company'] as ClientEntityType[]).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setContractInfo((prev) => ({...prev, clientEntityType: type}))}
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                              contractInfo.clientEntityType === type
                                ? 'bg-[#0F172A] text-white'
                                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                            }`}
                          >
                            {type === 'individual' ? 'Физлицо' : type === 'sole_proprietor' ? 'ИП' : 'Юрлицо (ООО)'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="ФИО или Название организации"
                        value={contractInfo.clientName}
                        onChange={(e) => setContractInfo((p) => ({...p, clientName: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        placeholder="ИНН Заказчика"
                        value={contractInfo.clientInn}
                        onChange={(e) => setContractInfo((p) => ({...p, clientInn: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="Город (напр. Симферополь)"
                        value={contractInfo.clientCity}
                        onChange={(e) => setContractInfo((p) => ({...p, clientCity: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        placeholder="Телефон / Контакт"
                        value={contractInfo.clientPhone}
                        onChange={(e) => setContractInfo((p) => ({...p, clientPhone: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                    </div>

                    {contractInfo.clientEntityType !== 'individual' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          placeholder="В лице (напр. Ген. директора Иванова)"
                          value={contractInfo.clientRepresentative || ''}
                          onChange={(e) => setContractInfo((p) => ({...p, clientRepresentative: e.target.value}))}
                          className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                        />
                        <input
                          type="text"
                          placeholder="ОГРН / ОГРНИП"
                          value={contractInfo.clientOgrnOrPassport}
                          onChange={(e) => setContractInfo((p) => ({...p, clientOgrnOrPassport: e.target.value}))}
                          className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Right: Contractor (Self-employed) & Document Settings */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-[#0F172A] block">
                      Параметры договора и Исполнителя (Самозанятый)
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        placeholder="Номер договора"
                        value={contractInfo.documentNumber}
                        onChange={(e) => setContractInfo((p) => ({...p, documentNumber: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        placeholder="Дата договора"
                        value={contractInfo.documentDate}
                        onChange={(e) => setContractInfo((p) => ({...p, documentDate: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                      <select
                        value={contractInfo.paymentSchedule}
                        onChange={(e) => setContractInfo((p) => ({...p, paymentSchedule: e.target.value as any}))}
                        className="w-full min-h-[36px] px-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      >
                        <option value="50_50">50% аванс / 50% сдача</option>
                        <option value="100_pre">100% предоплата</option>
                        <option value="100_post">100% постоплата</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="ФИО самозанятого"
                        value={contractInfo.contractorName}
                        onChange={(e) => setContractInfo((p) => ({...p, contractorName: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        placeholder="ИНН самозанятого"
                        value={contractInfo.contractorInn}
                        onChange={(e) => setContractInfo((p) => ({...p, contractorInn: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="Банк и реквизиты"
                        value={contractInfo.contractorBank}
                        onChange={(e) => setContractInfo((p) => ({...p, contractorBank: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        placeholder="Номер счета / карты"
                        value={contractInfo.contractorAccount}
                        onChange={(e) => setContractInfo((p) => ({...p, contractorAccount: e.target.value}))}
                        className="w-full min-h-[36px] px-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Printable Legal Contract Document */}
              <div className="print-document bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-12 shadow-md space-y-6 print:shadow-none print:border-none print:p-0">
                <div className="text-center space-y-1 pb-4 border-b border-[#E2E8F0]">
                  <h3 className="text-base sm:text-xl font-bold font-heading text-[#0F172A] tracking-tight">
                    {contractDoc.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {contractDoc.subtitle}
                  </p>
                </div>

                <div className="space-y-5 text-xs sm:text-sm text-[#0F172A] leading-relaxed font-sans">
                  {contractDoc.sections.map((section, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <h4 className="font-bold text-[#0F172A] text-xs sm:text-sm">
                        {section.heading}
                      </h4>
                      <p className="whitespace-pre-line text-[#334155] leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions (Hidden on print) */}
        <div className="print:hidden px-4 sm:px-6 py-3.5 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-[#475569]">
            {activeTab === 'proposal' ? 'Коммерческое предложение готово' : 'Юридический договор готов к печати'}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[42px] px-4 py-2 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{activeTab === 'proposal' ? 'Сохранить PDF' : 'Сохранить договор в PDF'}</span>
            </button>

            {activeTab === 'proposal' ? (
              <button
                type="button"
                onClick={() => void handleCopyProposal()}
                className="min-h-[42px] px-4 py-2 rounded-full border border-[#E2E8F0] hover:border-[#2563EB] bg-white text-[#0F172A] hover:text-[#2563EB] font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {copiedProposal ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 shrink-0" />}
                <span>{copiedProposal ? 'КП скопировано' : 'Скопировать КП'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleCopyContract()}
                className="min-h-[42px] px-4 py-2 rounded-full border border-[#E2E8F0] hover:border-[#2563EB] bg-white text-[#0F172A] hover:text-[#2563EB] font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {copiedContract ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 shrink-0" />}
                <span>{copiedContract ? 'Текст договора скопирован' : 'Скопировать текст договора'}</span>
              </button>
            )}

            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>В Telegram</span>
            </a>

            <a
              href={safeMaxHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>В MAX</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
