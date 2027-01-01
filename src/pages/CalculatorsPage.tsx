import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Coins,
  Handshake,
  Plus,
  ReceiptText,
  Scale,
  Trash2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { calculatorsI18n } from '../data/calculatorsI18n';
import { allocateWithResidual, roundMoney } from '../pafms/accountingEngine';
import { formatCurrency } from '../pafms/exportUtils';
import type { Language } from '../types/matjar';

type CalcTab = 'zakat' | 'mudaraba' | 'musharaka' | 'debt';

interface MusharakaPartner {
  id: string;
  name: string;
  capital: string;
  profitPct: string;
}

interface DebtItem {
  id: string;
  person: string;
  kind: 'payable' | 'receivable';
  total: number;
  paid: number;
  installment: number;
  dueDate: string;
  note: string;
}

const LANGS: { code: Language; label: string }[] = [
  { code: 'ml', label: 'മ' },
  { code: 'ar', label: 'ع' },
  { code: 'en', label: 'EN' },
];

const DEBT_STORAGE_KEY = 'islamic_kachavadam_debts_v1';
const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;

function loadDebts(): DebtItem[] {
  try {
    const raw = window.localStorage.getItem(DEBT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DebtItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function fmtINR(value: number): string {
  return formatCurrency(roundMoney(value), 'INR');
}

export function CalculatorsPage() {
  const { lang, setLang, dir } = useLanguage();
  const t = calculatorsI18n[lang];
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const [tab, setTab] = useState<CalcTab>('zakat');

  // 1. Zakat state
  const [cash, setCash] = useState('');
  const [stock, setStock] = useState('');
  const [receivables, setReceivables] = useState('');
  const [debtsDue, setDebtsDue] = useState('');
  const [nisabMetal, setNisabMetal] = useState<'gold' | 'silver'>('silver');
  const [goldPricePerGram, setGoldPricePerGram] = useState('');
  const [silverPricePerGram, setSilverPricePerGram] = useState('');
  const [lunarYearDone, setLunarYearDone] = useState(true);

  const zakatCalc = useMemo(() => {
    const totalAssets = roundMoney(
      Math.max(0, Number(cash) || 0) +
        Math.max(0, Number(stock) || 0) +
        Math.max(0, Number(receivables) || 0)
    );
    const dueNow = roundMoney(Math.max(0, Number(debtsDue) || 0));
    const netZakatable = roundMoney(Math.max(0, totalAssets - dueNow));

    const unitPrice =
      nisabMetal === 'gold'
        ? Math.max(0, Number(goldPricePerGram) || 0)
        : Math.max(0, Number(silverPricePerGram) || 0);
    const grams = nisabMetal === 'gold' ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS;
    const nisabValue = roundMoney(unitPrice * grams);
    const hasPrice = unitPrice > 0;
    const eligible = hasPrice && lunarYearDone && netZakatable >= nisabValue;
    const zakatDue = eligible ? roundMoney(netZakatable * 0.025) : 0;

    return { totalAssets, dueNow, netZakatable, grams, nisabValue, hasPrice, eligible, zakatDue };
  }, [cash, stock, receivables, debtsDue, nisabMetal, goldPricePerGram, silverPricePerGram, lunarYearDone]);

  // 2. Mudaraba state
  const [mudCapital, setMudCapital] = useState('');
  const [mudMode, setMudMode] = useState<'profit' | 'loss'>('profit');
  const [mudAmount, setMudAmount] = useState('');
  const [mudInvestorPct, setMudInvestorPct] = useState('60');
  const [mudNegligent, setMudNegligent] = useState(false);

  const mudCalc = useMemo(() => {
    const cap = Math.max(0, Number(mudCapital) || 0);
    const amt = Math.max(0, Number(mudAmount) || 0);
    const invPct = Math.min(100, Math.max(0, Number(mudInvestorPct) || 0));
    const mgrPct = roundMoney(100 - invPct);

    if (mudMode === 'profit') {
      const shares = allocateWithResidual(amt, [
        { partnerId: 'inv', partnerName: t.mudaraba.investorTitle, ratioPct: invPct },
        { partnerId: 'mgr', partnerName: t.mudaraba.managerTitle, ratioPct: mgrPct },
      ]);
      return {
        cap,
        amt,
        invPct,
        mgrPct,
        investorAmount: shares[0]?.amount || 0,
        managerAmount: shares[1]?.amount || 0,
        remainingCapital: cap,
      };
    }

    // Loss rule: Investor bears financial loss unless manager was negligent / broke terms
    if (mudNegligent) {
      return {
        cap,
        amt,
        invPct,
        mgrPct,
        investorAmount: 0,
        managerAmount: amt,
        remainingCapital: cap,
      };
    }
    return {
      cap,
      amt,
      invPct,
      mgrPct,
      investorAmount: amt,
      managerAmount: 0,
      remainingCapital: roundMoney(Math.max(0, cap - amt)),
    };
  }, [mudCapital, mudMode, mudAmount, mudInvestorPct, mudNegligent, t.mudaraba.investorTitle, t.mudaraba.managerTitle]);

  // 3. Musharaka state (empty name falls back to localized default label)
  const [mushPartners, setMushPartners] = useState<MusharakaPartner[]>([
    { id: 'mp-1', name: '', capital: '300000', profitPct: '50' },
    { id: 'mp-2', name: '', capital: '200000', profitPct: '50' },
  ]);
  const [mushMode, setMushMode] = useState<'profit' | 'loss'>('profit');
  const [mushAmount, setMushAmount] = useState('');

  const mushCalc = useMemo(() => {
    const totalCap = roundMoney(
      mushPartners.reduce((s, p) => s + Math.max(0, Number(p.capital) || 0), 0)
    );
    const totalProfPct = roundMoney(
      mushPartners.reduce((s, p) => s + Math.max(0, Number(p.profitPct) || 0), 0)
    );
    const amt = Math.max(0, Number(mushAmount) || 0);

    const rows = mushPartners.map((p, idx) => {
      const cap = Math.max(0, Number(p.capital) || 0);
      const capPct = totalCap > 0 ? roundMoney((cap / totalCap) * 100) : 0;
      const profPct = Math.max(0, Number(p.profitPct) || 0);
      return {
        id: p.id,
        name: p.name.trim() || t.musharaka.partnerDefault(idx + 1),
        cap,
        capPct,
        profPct,
      };
    });

    const profPctOk = Math.abs(totalProfPct - 100) < 0.1;
    const activeRatios =
      mushMode === 'profit'
        ? rows.map((r) => ({ partnerId: r.id, partnerName: r.name, ratioPct: r.profPct }))
        : rows.map((r) => ({ partnerId: r.id, partnerName: r.name, ratioPct: r.capPct }));

    const shares = amt > 0 ? allocateWithResidual(amt, activeRatios) : [];

    return { totalCap, totalProfPct, profPctOk, rows, shares, amt };
  }, [mushPartners, mushMode, mushAmount, t.musharaka]);

  const addMushPartner = () => {
    setMushPartners((prev) => [
      ...prev,
      { id: `mp-${Date.now()}`, name: '', capital: '0', profitPct: '0' },
    ]);
  };

  // 4. Debt & Installment Tracker state
  const [debts, setDebts] = useState<DebtItem[]>(() => loadDebts());
  const [dPerson, setDPerson] = useState('');
  const [dKind, setDKind] = useState<'payable' | 'receivable'>('payable');
  const [dTotal, setDTotal] = useState('');
  const [dPaid, setDPaid] = useState('');
  const [dInstallment, setDInstallment] = useState('');
  const [dDueDate, setDDueDate] = useState('');
  const [dNote, setDNote] = useState('');
  const [customPayId, setCustomPayId] = useState<string | null>(null);
  const [customPayAmount, setCustomPayAmount] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(DEBT_STORAGE_KEY, JSON.stringify(debts));
    } catch {
      // ignore storage errors
    }
  }, [debts]);

  const debtTotals = useMemo(() => {
    let payableRemaining = 0;
    let receivableRemaining = 0;
    for (const d of debts) {
      const rem = roundMoney(Math.max(0, d.total - d.paid));
      if (d.kind === 'payable') payableRemaining = roundMoney(payableRemaining + rem);
      else receivableRemaining = roundMoney(receivableRemaining + rem);
    }
    return { payableRemaining, receivableRemaining };
  }, [debts]);

  const handleAddDebt = (e: FormEvent) => {
    e.preventDefault();
    const total = roundMoney(Number(dTotal) || 0);
    if (!dPerson.trim() || total <= 0) return;
    const paid = roundMoney(Math.min(total, Math.max(0, Number(dPaid) || 0)));
    const installment = roundMoney(Math.max(0, Number(dInstallment) || 0));
    setDebts((prev) => [
      {
        id: `dt-${Date.now()}`,
        person: dPerson.trim(),
        kind: dKind,
        total,
        paid,
        installment,
        dueDate: dDueDate,
        note: dNote.trim(),
      },
      ...prev,
    ]);
    setDPerson('');
    setDTotal('');
    setDPaid('');
    setDInstallment('');
    setDDueDate('');
    setDNote('');
  };

  const recordPayment = (id: string, payAmount: number) => {
    if (payAmount <= 0) return;
    setDebts((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, paid: roundMoney(Math.min(d.total, d.paid + payAmount)) } : d
      )
    );
    setCustomPayId(null);
    setCustomPayAmount('');
  };

  const tabs: { id: CalcTab; label: string; icon: typeof Calculator }[] = [
    { id: 'zakat', label: t.tabs.zakat, icon: Coins },
    { id: 'mudaraba', label: t.tabs.mudaraba, icon: Handshake },
    { id: 'musharaka', label: t.tabs.musharaka, icon: Scale },
    { id: 'debt', label: t.tabs.debt, icon: ReceiptText },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3E9] text-[#242820] flex flex-col">
      <SeoHead
        title={`${t.pageTitle} | MATJAR`}
        description={t.scholarBanner}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0B392D] text-[#F7F3E9] border-b border-[#C5A45D]/25">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
          <Link
            to="/portal"
            className="inline-flex items-center gap-1.5 text-xs text-[#C5A45D] hover:text-white shrink-0"
          >
            <BackIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.backToHub}</span>
          </Link>

          <div className="text-sm sm:text-base font-bold truncate text-center">
            {t.pageTitle}
          </div>

          <div className="flex items-center border border-[#C5A45D]/30 rounded-lg p-0.5 bg-[#07261E]/60 shrink-0">
            {LANGS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2 py-0.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  lang === opt.code ? 'bg-[#C5A45D] text-[#07261E]' : 'text-[#F7F3E9]/75 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto px-4 py-5 sm:py-7 space-y-5 flex-1">
        {/* Scholar Reminder */}
        <div className="rounded-lg border border-[#C5A45D]/45 bg-[#FCFBF7] px-4 py-3 text-xs sm:text-sm text-[#0B392D] flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-[#A0823E] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t.scholarBanner}</p>
        </div>

        {/* Tab Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                    : 'bg-white text-[#242820] border-[#0B392D]/15 hover:border-[#C5A45D]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#C5A45D]' : 'text-[#0B392D]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* --------------------- 1. BUSINESS ZAKAT --------------------- */}
        {tab === 'zakat' && (
          <section className="space-y-4">
            <div className="rounded-lg border border-[#0B392D]/12 bg-white p-5 space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B392D]">
                  {t.zakat.heading}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A6054] mt-1 leading-relaxed">
                  {t.zakat.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.zakat.cash}
                  <input
                    type="number"
                    min="0"
                    value={cash}
                    onChange={(e) => setCash(e.target.value)}
                    placeholder="0"
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums text-[#242820]"
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.zakat.stock}
                  <input
                    type="number"
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="0"
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums text-[#242820]"
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.zakat.receivables}
                  <input
                    type="number"
                    min="0"
                    value={receivables}
                    onChange={(e) => setReceivables(e.target.value)}
                    placeholder="0"
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums text-[#242820]"
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.zakat.debtsDue}
                  <input
                    type="number"
                    min="0"
                    value={debtsDue}
                    onChange={(e) => setDebtsDue(e.target.value)}
                    placeholder="0"
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums text-[#242820]"
                  />
                </label>
              </div>

              {/* Nisab Selector */}
              <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/12 p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                  <span className="text-[#0B392D]">{t.zakat.nisabStandard}</span>
                  <button
                    type="button"
                    onClick={() => setNisabMetal('silver')}
                    className={`px-3 py-1 rounded border cursor-pointer ${
                      nisabMetal === 'silver'
                        ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                        : 'bg-white text-[#5A6054] border-[#0B392D]/20'
                    }`}
                  >
                    {t.zakat.silverLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNisabMetal('gold')}
                    className={`px-3 py-1 rounded border cursor-pointer ${
                      nisabMetal === 'gold'
                        ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                        : 'bg-white text-[#5A6054] border-[#0B392D]/20'
                    }`}
                  >
                    {t.zakat.goldLabel}
                  </button>
                </div>

                {nisabMetal === 'silver' ? (
                  <label className="text-xs text-[#5A6054] block max-w-xs">
                    {t.zakat.silverPrice}
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={silverPricePerGram}
                      onChange={(e) => setSilverPricePerGram(e.target.value)}
                      placeholder={t.zakat.silverPlaceholder}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </label>
                ) : (
                  <label className="text-xs text-[#5A6054] block max-w-xs">
                    {t.zakat.goldPrice}
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={goldPricePerGram}
                      onChange={(e) => setGoldPricePerGram(e.target.value)}
                      placeholder={t.zakat.goldPlaceholder}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </label>
                )}

                <label className="flex items-center gap-2 text-xs sm:text-sm text-[#242820] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={lunarYearDone}
                    onChange={(e) => setLunarYearDone(e.target.checked)}
                    className="accent-[#0B392D] h-4 w-4"
                  />
                  {t.zakat.hawlCheck}
                </label>
              </div>

              {/* Result Box */}
              <div className="rounded-lg bg-[#0B392D] text-[#F7F3E9] p-5 space-y-2.5">
                <div className="flex justify-between text-xs sm:text-sm opacity-85">
                  <span>{t.zakat.totalAssets}</span>
                  <span className="tabular-nums">{fmtINR(zakatCalc.totalAssets)}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm opacity-85">
                  <span>{t.zakat.lessDebts}</span>
                  <span className="tabular-nums">− {fmtINR(zakatCalc.dueNow)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold border-t border-white/15 pt-2">
                  <span>{t.zakat.netZakatable}</span>
                  <span className="tabular-nums">{fmtINR(zakatCalc.netZakatable)}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm opacity-85">
                  <span>
                    {t.zakat.nisabLimit} ({zakatCalc.grams}g)
                  </span>
                  <span className="tabular-nums">
                    {zakatCalc.hasPrice ? fmtINR(zakatCalc.nisabValue) : t.zakat.enterPriceFirst}
                  </span>
                </div>
                <div className="border-t border-[#C5A45D]/40 pt-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#C5A45D]">{t.zakat.zakatDueLabel}</div>
                    <div className="text-[11px] opacity-80">
                      {!zakatCalc.hasPrice
                        ? t.zakat.statusNeedPrice
                        : !lunarYearDone
                        ? t.zakat.statusNoHawl
                        : zakatCalc.eligible
                        ? t.zakat.statusEligible
                        : t.zakat.statusBelow}
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[#C5A45D]">
                    {fmtINR(zakatCalc.zakatDue)}
                  </div>
                </div>
              </div>

              {/* Example */}
              <div className="rounded-lg bg-[#F7F3E9] p-4 text-xs text-[#242820] leading-relaxed">
                <strong className="text-[#0B392D]">{t.zakat.exampleLabel}</strong>{' '}
                {t.zakat.exampleText}
              </div>
            </div>
          </section>
        )}

        {/* --------------------- 2. MUDARABA --------------------- */}
        {tab === 'mudaraba' && (
          <section className="rounded-lg border border-[#0B392D]/12 bg-white p-5 space-y-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B392D]">
                {t.mudaraba.heading}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A6054] mt-1 leading-relaxed">
                {t.mudaraba.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="text-xs font-medium text-[#5A6054] block">
                {t.mudaraba.capital}
                <input
                  type="number"
                  min="0"
                  value={mudCapital}
                  onChange={(e) => setMudCapital(e.target.value)}
                  placeholder="500000"
                  className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums"
                />
              </label>
              <label className="text-xs font-medium text-[#5A6054] block">
                {t.mudaraba.investorPctLabel(mudCalc.mgrPct)}
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={mudInvestorPct}
                  onChange={(e) => setMudInvestorPct(e.target.value)}
                  className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-[#F7F3E9] p-1 rounded-lg max-w-sm">
              <button
                type="button"
                onClick={() => setMudMode('profit')}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-md cursor-pointer ${
                  mudMode === 'profit' ? 'bg-[#0B392D] text-[#F7F3E9]' : 'text-[#5A6054]'
                }`}
              >
                {t.mudaraba.profit}
              </button>
              <button
                type="button"
                onClick={() => setMudMode('loss')}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-md cursor-pointer ${
                  mudMode === 'loss' ? 'bg-red-800 text-white' : 'text-[#5A6054]'
                }`}
              >
                {t.mudaraba.loss}
              </button>
            </div>

            <label className="text-xs font-medium text-[#5A6054] block max-w-sm">
              {mudMode === 'profit' ? t.mudaraba.totalProfit : t.mudaraba.totalLoss}
              <input
                type="number"
                min="0"
                value={mudAmount}
                onChange={(e) => setMudAmount(e.target.value)}
                placeholder="0"
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-base font-semibold tabular-nums"
              />
            </label>

            {mudMode === 'loss' && (
              <label className="flex items-start gap-2 text-xs sm:text-sm text-[#242820] bg-[#FCFBF7] border border-[#C5A45D]/40 rounded-lg p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mudNegligent}
                  onChange={(e) => setMudNegligent(e.target.checked)}
                  className="accent-red-800 h-4 w-4 mt-0.5"
                />
                <span>
                  {t.mudaraba.negligenceCheck}
                  <span className="block text-[11px] text-[#5A6054] mt-0.5">
                    {t.mudaraba.negligenceSub}
                  </span>
                </span>
              </label>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/15 p-4">
                <div className="text-xs text-[#5A6054]">{t.mudaraba.investorTitle}</div>
                <div
                  className={`mt-1 text-2xl font-bold tabular-nums ${
                    mudMode === 'profit' ? 'text-[#0B392D]' : 'text-red-800'
                  }`}
                >
                  {mudMode === 'profit' ? '+' : '−'} {fmtINR(mudCalc.investorAmount)}
                </div>
                <div className="text-[11px] text-[#5A6054] mt-1">
                  {mudMode === 'profit'
                    ? t.mudaraba.agreedShare(mudCalc.invPct)
                    : mudNegligent
                    ? t.mudaraba.breachNote
                    : `${t.mudaraba.remainingCapital}: ${fmtINR(mudCalc.remainingCapital)}`}
                </div>
              </div>
              <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/15 p-4">
                <div className="text-xs text-[#5A6054]">{t.mudaraba.managerTitle}</div>
                <div
                  className={`mt-1 text-2xl font-bold tabular-nums ${
                    mudMode === 'profit' ? 'text-[#0B392D]' : mudNegligent ? 'text-red-800' : 'text-[#5A6054]'
                  }`}
                >
                  {mudMode === 'profit' ? '+' : '−'} {fmtINR(mudCalc.managerAmount)}
                </div>
                <div className="text-[11px] text-[#5A6054] mt-1">
                  {mudMode === 'profit'
                    ? t.mudaraba.agreedShare(mudCalc.mgrPct)
                    : mudNegligent
                    ? t.mudaraba.managerBreachNote
                    : t.mudaraba.managerNoCashLoss}
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-[#F7F3E9] p-4 text-xs text-[#242820] leading-relaxed">
              <strong className="text-[#0B392D]">{t.mudaraba.exampleLabel}</strong>{' '}
              {t.mudaraba.exampleText}
            </div>
          </section>
        )}

        {/* --------------------- 3. MUSHARAKA --------------------- */}
        {tab === 'musharaka' && (
          <section className="rounded-lg border border-[#0B392D]/12 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B392D]">
                  {t.musharaka.heading}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A6054] mt-1 leading-relaxed">
                  {t.musharaka.intro}
                </p>
              </div>
              <button
                type="button"
                onClick={addMushPartner}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> {t.musharaka.addPartner}
              </button>
            </div>

            <div className="space-y-2.5">
              {mushPartners.map((p, idx) => {
                const capPct = mushCalc.rows[idx]?.capPct || 0;
                return (
                  <div
                    key={p.id}
                    className="grid grid-cols-12 gap-2 items-end rounded-lg bg-[#FCFBF7] border border-[#0B392D]/12 p-3"
                  >
                    <label className="col-span-12 sm:col-span-4 text-xs text-[#5A6054]">
                      {t.musharaka.name}
                      <input
                        value={p.name}
                        placeholder={t.musharaka.partnerDefault(idx + 1)}
                        onChange={(e) =>
                          setMushPartners((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, name: e.target.value } : x))
                          )
                        }
                        className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm text-[#242820]"
                      />
                    </label>
                    <label className="col-span-5 sm:col-span-4 text-xs text-[#5A6054]">
                      {t.musharaka.invested} · {capPct.toFixed(1)}%
                      <input
                        type="number"
                        min="0"
                        value={p.capital}
                        onChange={(e) =>
                          setMushPartners((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, capital: e.target.value } : x))
                          )
                        }
                        className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm tabular-nums text-[#242820]"
                      />
                    </label>
                    <label className="col-span-5 sm:col-span-3 text-xs text-[#5A6054]">
                      {t.musharaka.profitPct}
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={p.profitPct}
                        onChange={(e) =>
                          setMushPartners((prev) =>
                            prev.map((x) => (x.id === p.id ? { ...x, profitPct: e.target.value } : x))
                          )
                        }
                        className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm tabular-nums text-[#242820]"
                      />
                    </label>
                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        disabled={mushPartners.length <= 2}
                        onClick={() => setMushPartners((prev) => prev.filter((x) => x.id !== p.id))}
                        className="p-2 text-[#5A6054] hover:text-red-800 disabled:opacity-30 cursor-pointer"
                        aria-label={t.musharaka.removePartner}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {mushMode === 'profit' && !mushCalc.profPctOk && (
              <div className="text-xs text-amber-900 bg-amber-50 border border-amber-500/30 rounded px-3 py-2">
                {t.musharaka.ratioWarning(mushCalc.totalProfPct)}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <div className="grid grid-cols-2 gap-1.5 bg-[#F7F3E9] p-1 rounded-lg w-48">
                <button
                  type="button"
                  onClick={() => setMushMode('profit')}
                  className={`py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    mushMode === 'profit' ? 'bg-[#0B392D] text-[#F7F3E9]' : 'text-[#5A6054]'
                  }`}
                >
                  {t.musharaka.profit}
                </button>
                <button
                  type="button"
                  onClick={() => setMushMode('loss')}
                  className={`py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    mushMode === 'loss' ? 'bg-red-800 text-white' : 'text-[#5A6054]'
                  }`}
                >
                  {t.musharaka.loss}
                </button>
              </div>
              <input
                type="number"
                min="0"
                value={mushAmount}
                onChange={(e) => setMushAmount(e.target.value)}
                placeholder={
                  mushMode === 'profit'
                    ? t.musharaka.totalProfitPlaceholder
                    : t.musharaka.totalLossPlaceholder
                }
                className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm font-semibold tabular-nums w-52"
              />
            </div>

            {mushCalc.shares.length > 0 && (
              <div className="rounded-lg border border-[#0B392D]/15 overflow-hidden">
                <div className="px-4 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-xs font-semibold flex justify-between">
                  <span>
                    {mushMode === 'profit'
                      ? t.musharaka.resultProfitHeader
                      : t.musharaka.resultLossHeader}
                  </span>
                  <span className="tabular-nums">
                    {t.musharaka.totalLabel}: {fmtINR(mushCalc.amt)}
                  </span>
                </div>
                <div className="divide-y divide-[#0B392D]/8">
                  {mushCalc.shares.map((s) => (
                    <div key={s.partnerId} className="px-4 py-3 flex justify-between text-sm">
                      <span>
                        <strong className="text-[#0B392D]">{s.partnerName}</strong>{' '}
                        <span className="text-xs text-[#5A6054]">({s.ratioPct.toFixed(1)}%)</span>
                      </span>
                      <span
                        className={`font-bold tabular-nums ${
                          mushMode === 'profit' ? 'text-[#0B392D]' : 'text-red-800'
                        }`}
                      >
                        {mushMode === 'profit' ? '+' : '−'} {fmtINR(s.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg bg-[#F7F3E9] p-4 text-xs text-[#242820] leading-relaxed">
              <strong className="text-[#0B392D]">{t.musharaka.exampleLabel}</strong>{' '}
              {t.musharaka.exampleText}
            </div>
          </section>
        )}

        {/* --------------------- 4. DEBT & INSTALLMENT TRACKER --------------------- */}
        {tab === 'debt' && (
          <section className="space-y-4">
            <div className="rounded-lg border border-[#0B392D]/12 bg-white p-5 space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B392D]">
                  {t.debt.heading}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A6054] mt-1 leading-relaxed">
                  {t.debt.intro}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/12 p-3.5">
                  <div className="text-xs text-[#5A6054]">{t.debt.payableTotal}</div>
                  <div className="text-lg sm:text-xl font-bold tabular-nums text-red-800 mt-0.5">
                    {fmtINR(debtTotals.payableRemaining)}
                  </div>
                </div>
                <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/12 p-3.5">
                  <div className="text-xs text-[#5A6054]">{t.debt.receivableTotal}</div>
                  <div className="text-lg sm:text-xl font-bold tabular-nums text-[#0B392D] mt-0.5">
                    {fmtINR(debtTotals.receivableRemaining)}
                  </div>
                </div>
              </div>

              <form onSubmit={handleAddDebt} className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/12 p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <label className="text-xs text-[#5A6054] block">
                    {t.debt.personLabel}
                    <input
                      required
                      value={dPerson}
                      onChange={(e) => setDPerson(e.target.value)}
                      placeholder={t.debt.personPlaceholder}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm text-[#242820]"
                    />
                  </label>
                  <label className="text-xs text-[#5A6054] block">
                    {t.debt.typeLabel}
                    <select
                      value={dKind}
                      onChange={(e) => setDKind(e.target.value as 'payable' | 'receivable')}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm"
                    >
                      <option value="payable">{t.debt.payable}</option>
                      <option value="receivable">{t.debt.receivable}</option>
                    </select>
                  </label>
                  <label className="text-xs text-[#5A6054] block">
                    {t.debt.totalAmount}
                    <input
                      required
                      type="number"
                      min="1"
                      step="0.01"
                      value={dTotal}
                      onChange={(e) => setDTotal(e.target.value)}
                      placeholder="0"
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </label>
                  <label className="text-xs text-[#5A6054] block">
                    {t.debt.paidSoFar}
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={dPaid}
                      onChange={(e) => setDPaid(e.target.value)}
                      placeholder="0"
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </label>
                  <label className="text-xs text-[#5A6054] block">
                    {t.debt.installmentAmount}
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={dInstallment}
                      onChange={(e) => setDInstallment(e.target.value)}
                      placeholder="5000"
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </label>
                  <label className="text-xs text-[#5A6054] block">
                    {t.debt.dueDate}
                    <input
                      type="date"
                      value={dDueDate}
                      onChange={(e) => setDDueDate(e.target.value)}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap gap-2 items-center justify-between">
                  <input
                    value={dNote}
                    onChange={(e) => setDNote(e.target.value)}
                    placeholder={t.debt.notePlaceholder}
                    className="rounded border border-[#0B392D]/20 bg-white px-3 py-1.5 text-sm flex-1 min-w-[180px]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold rounded bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
                  >
                    {t.debt.addBtn}
                  </button>
                </div>
              </form>

              {/* Debt List */}
              <div className="space-y-3">
                {debts.length === 0 ? (
                  <p className="text-center text-sm text-[#5A6054] py-6">
                    {t.debt.empty}
                  </p>
                ) : (
                  debts.map((item) => {
                    const remaining = roundMoney(Math.max(0, item.total - item.paid));
                    const pct = item.total > 0 ? Math.min(100, (item.paid / item.total) * 100) : 0;
                    const done = remaining <= 0.01;
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg border border-[#0B392D]/12 p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-[#0B392D]">{item.person}</span>
                              {done && <CheckCircle2 className="h-4 w-4 text-[#0B392D]" />}
                            </div>
                            <div className="text-xs text-[#5A6054]">
                              {item.kind === 'payable' ? t.debt.payable : t.debt.receivable}
                              {item.dueDate ? ` · ${t.debt.duePrefix}: ${item.dueDate}` : ''}
                              {item.note ? ` · ${item.note}` : ''}
                            </div>
                          </div>
                          <div className="text-end">
                            <div className="text-xs text-[#5A6054]">{t.debt.remainingLabel}</div>
                            <div
                              className={`text-base font-bold tabular-nums ${
                                done
                                  ? 'text-[#0B392D]'
                                  : item.kind === 'payable'
                                  ? 'text-red-800'
                                  : 'text-[#0B392D]'
                              }`}
                            >
                              {fmtINR(remaining)}
                            </div>
                          </div>
                        </div>

                        <div className="h-2 rounded-full bg-[#F7F3E9] overflow-hidden">
                          <div
                            className="h-full bg-[#0B392D] transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-[#5A6054] tabular-nums">
                            {t.debt.paidLabel}: {fmtINR(item.paid)} / {fmtINR(item.total)}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {!done && item.installment > 0 && (
                              <button
                                type="button"
                                onClick={() => recordPayment(item.id, item.installment)}
                                className="px-2.5 py-1 rounded bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
                              >
                                {t.debt.payInstallment} ({fmtINR(item.installment)})
                              </button>
                            )}
                            {!done && (
                              <button
                                type="button"
                                onClick={() => {
                                  setCustomPayId(customPayId === item.id ? null : item.id);
                                  setCustomPayAmount('');
                                }}
                                className="px-2.5 py-1 rounded border border-[#0B392D]/20 text-[#0B392D] cursor-pointer"
                              >
                                {t.debt.recordAmount}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setDebts((prev) => prev.filter((x) => x.id !== item.id))}
                              className="p-1.5 text-[#5A6054] hover:text-red-800 cursor-pointer"
                              aria-label={t.debt.remove}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {customPayId === item.id && (
                          <div className="flex gap-2 pt-1">
                            <input
                              type="number"
                              min="1"
                              step="0.01"
                              placeholder={t.debt.amountPlaceholder}
                              value={customPayAmount}
                              onChange={(e) => setCustomPayAmount(e.target.value)}
                              className="rounded border border-[#0B392D]/20 px-2.5 py-1 text-xs tabular-nums w-40"
                            />
                            <button
                              type="button"
                              onClick={() => recordPayment(item.id, Number(customPayAmount) || 0)}
                              className="px-3 py-1 rounded bg-[#0B392D] text-[#F7F3E9] text-xs cursor-pointer"
                            >
                              {t.debt.save}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <div className="rounded-lg bg-[#F7F3E9] p-4 text-xs text-[#242820] leading-relaxed">
                <strong className="text-[#0B392D]">{t.debt.exampleLabel}</strong>{' '}
                {t.debt.exampleText}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
