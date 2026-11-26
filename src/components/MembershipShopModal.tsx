import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MembershipPlan } from '../types';
import {
  CreditCard,
  CheckCircle2,
  Lock,
  Sparkles,
  ShieldCheck,
  X,
  FileText,
  Clock,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const MembershipShopModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { t, plans, purchaseMembership, membership } = useApp();

  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan>(plans[1]);
  const [isCheckout, setIsCheckout] = useState(false);
  const [cardNumber, setCardNumber] = useState('4276 •••• •••• 8821');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('742');
  const [cardHolder, setCardHolder] = useState('ALEKSEI SMIRNOV');
  const [autoRenew, setAutoRenew] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paidSuccess, setPaidSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      setPaidSuccess(true);
      purchaseMembership(selectedPlan.id, {
        cardNumber,
        autoRenew,
      });

      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06b6d4', '#14b8a6', '#0284c7'],
        });
      } catch (e) {
        console.error(e);
      }
    }, 1200);
  };

  const handleDownloadReceipt = () => {
    const text = `КВИТАНЦИЯ ОБ ОПЛАТЕ АБОНЕМЕНТА\nШкола плавания «Плыви в удовольствие»\n\nТариф: ${selectedPlan.title}\nКоличество занятий: ${selectedPlan.sessionsCount === 0 ? 'Безлимит' : selectedPlan.sessionsCount}\nСумма к оплате: ${selectedPlan.price} ${selectedPlan.currency}\nСтатус: ОПЛАЧЕНО\nДата: ${new Date().toLocaleString()}\nПлательщик: ${cardHolder}\nЭлектронный фискальный чек: #SWIM-${Date.now()}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt_SwimFlow_${selectedPlan.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-cyan-100 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.memberships.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.memberships.subtitle}
            </p>
          </div>
        </div>

        {paidSuccess ? (
          <div className="my-8 text-center py-6 space-y-4 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.memberships.paySuccess}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Тариф «{selectedPlan.title}» активирован. Вы можете сразу переходить к бронированию тренировок в любом бассейне нашей сети!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={handleDownloadReceipt}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs"
              >
                <FileText className="w-4 h-4" />
                <span>{t.memberships.receiptDownload}</span>
              </button>

              <button
                onClick={() => {
                  setPaidSuccess(false);
                  setIsCheckout(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20"
              >
                К расписанию тренировок
              </button>
            </div>
          </div>
        ) : isCheckout ? (
          /* Checkout View */
          <form onSubmit={handlePay} className="mt-6 space-y-5 animate-in fade-in">
            <div className="p-4 rounded-2xl bg-cyan-50/60 dark:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/40 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 uppercase font-bold">Выбранный абонемент:</span>
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {selectedPlan.title}
                </h4>
                <span className="text-xs text-cyan-700 dark:text-cyan-400">
                  {selectedPlan.sessionsCount === 0 ? 'Безлимит' : `${selectedPlan.sessionsCount} занятий`} на {selectedPlan.validDays} дней
                </span>
              </div>
              <div className="text-xl font-black text-cyan-600 dark:text-cyan-400">
                {selectedPlan.price} {selectedPlan.currency}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  {t.memberships.cardNumber}
                </label>
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="0000 0000 0000 0000"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    {t.memberships.cardExp}
                  </label>
                  <input
                    type="text"
                    required
                    value={cardExp}
                    onChange={(e) => setCardExp(e.target.value)}
                    placeholder="MM/YY"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    {t.memberships.cardCvv}
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    required
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="•••"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  {t.memberships.cardHolder}
                </label>
                <input
                  type="text"
                  required
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  placeholder="NAME SURNAME"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs uppercase"
                />
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRenew}
                  onChange={(e) => setAutoRenew(e.target.checked)}
                  className="w-4 h-4 text-cyan-600 rounded-md focus:ring-cyan-500"
                />
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {t.memberships.autoRenewNotice}
                </span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsCheckout(false)}
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                ← Вернуться к тарифам
              </button>

              <button
                type="submit"
                disabled={processing}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-extrabold text-sm transition-all shadow-md shadow-cyan-600/20 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {processing ? 'Обработка платежа...' : `${t.memberships.payAmount} ${selectedPlan.price} ${selectedPlan.currency}`}
                </span>
              </button>
            </div>
          </form>
        ) : (
          /* Plans Catalog View */
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plans.map((p) => {
                const isSelected = selectedPlan.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPlan(p)}
                    className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between relative ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-50/40 dark:bg-cyan-950/20 shadow-md ring-2 ring-cyan-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-2.5 right-4 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs">
                        {t.memberships.mostPopular}
                      </span>
                    )}

                    <div>
                      <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {p.title}
                      </h3>
                      <div className="text-2xl font-black text-cyan-600 dark:text-cyan-400 mt-2">
                        {p.price} {p.currency}
                      </div>

                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-500" />
                        <span>Срок: {p.validDays} {t.memberships.days}</span>
                      </div>

                      {/* Features */}
                      <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                        {p.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlan(p);
                          setIsCheckout(true);
                        }}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-xs'
                            : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span>{t.memberships.buyNow}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
