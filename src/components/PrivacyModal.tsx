import {useEffect} from 'react';
import {X} from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({isOpen, onClose}: PrivacyModalProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Политика конфиденциальности"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">152-ФЗ РФ</p>
            <h3 className="text-xl font-extrabold text-[#0F172A]">
              Политика конфиденциальности и обработки персональных данных
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть модальное окно"
            className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-[#475569] leading-relaxed">
          <p>
            Настоящая Политика конфиденциальности персональных данных (далее — Политика) действует в отношении всей информации, которую студия M_WEB может получить о Пользователе во время использования сайта <a href="https://m-webdev.ru" className="text-[#2563EB] underline">https://m-webdev.ru</a>.
          </p>

          <h4 className="font-bold text-[#0F172A] text-base pt-2">1. Общие положения</h4>
          <p>
            Использование сайта означает безоговорочное согласие Пользователя с настоящей Политикой и условиями обработки его персональных данных. В случае несогласия с этими условиями Пользователь должен воздержаться от использования сайта.
          </p>

          <h4 className="font-bold text-[#0F172A] text-base pt-2">2. Персональные данные</h4>
          <p>
            Мы собираем только минимально необходимые данные, добровольно предоставляемые Пользователем при заполнении контактной формы или формировании брифа (имя, контактный номер телефона или ник в Telegram / MAX, название или тематика бизнеса).
          </p>

          <h4 className="font-bold text-[#0F172A] text-base pt-2">3. Цели сбора информации</h4>
          <p>
            Персональные данные Пользователя используются исключительно для связи по поводу заказа бесплатенного прототипа, расчета сметы проекта и обсуждения деталей веб-разработки в мессенджерах Telegram и MAX. Данные не передаются третьим лицам.
          </p>

          <h4 className="font-bold text-[#0F172A] text-base pt-2">4. Защита информации</h4>
          <p>
            Студия M_WEB принимает необходимые организационные и технические меры для защиты персональной информации Пользователя от неправомерного или случайного доступа.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
