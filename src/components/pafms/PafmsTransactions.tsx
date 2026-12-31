import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeftRight,
  Download,
  FileSpreadsheet,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  computeAccountBalances,
  computeGeneralLedger,
  roundMoney,
  validateBalancedLines,
} from '../../pafms/accountingEngine';
import {
  exportSheetToExcel,
  exportTableToPdf,
  formatCurrency,
} from '../../pafms/exportUtils';
import type { PafmsDict } from '../../pafms/pafmsI18n';
import type {
  JournalEntryType,
  JournalLine,
  PafmsAccount,
  PafmsBusiness,
  PafmsJournalEntry,
  PafmsPartner,
} from '../../pafms/types';

/* -------------------------------------------------------------------------- */
/*                                VOUCHERS VIEW                               */
/* -------------------------------------------------------------------------- */

type VoucherMode =
  | 'income'
  | 'expense'
  | 'capital'
  | 'withdrawal'
  | 'partner_loan'
  | 'loan_repayment'
  | 'transfer'
  | 'manual';

interface VouchersViewProps {
  business: PafmsBusiness;
  partners: PafmsPartner[];
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  onPostEntry: (
    payload: Omit<
      PafmsJournalEntry,
      'id' | 'status' | 'createdAt' | 'createdByUid' | 'createdByEmail'
    >
  ) => Promise<void>;
  onReverseEntry: (entry: PafmsJournalEntry) => Promise<void>;
  dict: PafmsDict;
}

const MODE_OPTIONS: { id: VoucherMode; label: string }[] = [
  { id: 'income', label: 'Income' },
  { id: 'expense', label: 'Expense' },
  { id: 'capital', label: 'Capital' },
  { id: 'withdrawal', label: 'Withdrawal' },
  { id: 'partner_loan', label: 'Partner Loan' },
  { id: 'loan_repayment', label: 'Loan Repayment' },
  { id: 'transfer', label: 'Cash/Bank Transfer' },
  { id: 'manual', label: 'Manual Journal' },
];

export function VouchersView({
  business,
  partners,
  accounts,
  entries,
  onPostEntry,
  onReverseEntry,
  dict,
}: VouchersViewProps) {
  const today = new Date().toISOString().slice(0, 10);
  const [mode, setMode] = useState<VoucherMode>('income');
  const [date, setDate] = useState(today);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [reference, setReference] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [category, setCategory] = useState('');
  const [receiptNote, setReceiptNote] = useState('');
  const [receiptUrl, setReceiptUrl] = useState('');
  const [partnerId, setPartnerId] = useState(partners[0]?.id || '');

  // Accounts subsets
  const cashBankAccounts = useMemo(
    () => accounts.filter((a) => a.subType === 'cash' || a.subType === 'bank'),
    [accounts]
  );
  const settleAccounts = useMemo(
    () =>
      accounts.filter(
        (a) =>
          a.subType === 'cash' ||
          a.subType === 'bank' ||
          a.subType === 'receivable' ||
          a.subType === 'payable'
      ),
    [accounts]
  );
  const incomeAccounts = useMemo(
    () => accounts.filter((a) => a.type === 'income'),
    [accounts]
  );
  const expenseAccounts = useMemo(
    () => accounts.filter((a) => a.type === 'expense'),
    [accounts]
  );

  const [cashAccountId, setCashAccountId] = useState(
    cashBankAccounts.find((a) => a.subType === 'bank')?.id || cashBankAccounts[0]?.id || ''
  );
  const [toAccountId, setToAccountId] = useState(
    cashBankAccounts.find((a) => a.subType === 'cash')?.id || cashBankAccounts[0]?.id || ''
  );
  const [targetAccountId, setTargetAccountId] = useState('');

  // Manual journal lines
  const [manualLines, setManualLines] = useState<
    { accountId: string; debit: string; credit: string; memo: string }[]
  >([
    { accountId: accounts[0]?.id || '', debit: '', credit: '', memo: '' },
    { accountId: accounts[1]?.id || '', debit: '', credit: '', memo: '' },
  ]);

  const [filterMonth, setFilterMonth] = useState('');
  const [filterType, setFilterType] = useState<'all' | JournalEntryType>('all');
  const [searchText, setSearchText] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const nextEntryNumber = `JV-${String(entries.length + 1).padStart(4, '0')}`;
  const balances = useMemo(() => computeAccountBalances(accounts, entries), [accounts, entries]);
  const balanceById = useMemo(
    () => new Map(balances.map((b) => [b.account.id, b.netBalance])),
    [balances]
  );

  const getAcc = (id: string) => accounts.find((a) => a.id === id);

  const buildLinesForMode = (): JournalLine[] | { error: string } => {
    const amt = roundMoney(Number(amount) || 0);

    if (mode === 'manual') {
      const built: JournalLine[] = [];
      for (const row of manualLines) {
        const acc = getAcc(row.accountId);
        if (!acc) continue;
        const dr = roundMoney(Number(row.debit) || 0);
        const cr = roundMoney(Number(row.credit) || 0);
        if (dr === 0 && cr === 0) continue;
        built.push({
          accountId: acc.id,
          accountCode: acc.code,
          accountName: acc.name,
          debit: dr,
          credit: cr,
          memo: row.memo.trim(),
        });
      }
      return built;
    }

    if (amt <= 0) return { error: 'Enter a positive amount.' };

    const payAcc = getAcc(cashAccountId) || cashBankAccounts[0];
    if (!payAcc) return { error: 'No Cash/Bank account configured.' };

    if (mode === 'income') {
      const incAcc = getAcc(targetAccountId) || incomeAccounts[0];
      if (!incAcc) return { error: 'No Income account available.' };
      return [
        { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: amt, credit: 0 },
        { accountId: incAcc.id, accountCode: incAcc.code, accountName: incAcc.name, debit: 0, credit: amt },
      ];
    }

    if (mode === 'expense') {
      const expAcc = getAcc(targetAccountId) || expenseAccounts[0];
      if (!expAcc) return { error: 'No Expense account available.' };
      return [
        { accountId: expAcc.id, accountCode: expAcc.code, accountName: expAcc.name, debit: amt, credit: 0 },
        { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: 0, credit: amt },
      ];
    }

    if (mode === 'capital') {
      const pid = partnerId || partners[0]?.id;
      const capAcc = accounts.find((a) => a.subType === 'partner_capital' && a.partnerId === pid);
      if (!capAcc) return { error: 'Select a valid partner with a Capital Account.' };
      // Capital strictly posts Dr Cash/Bank -> Cr Partner Capital (NEVER income)
      return [
        { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: amt, credit: 0 },
        { accountId: capAcc.id, accountCode: capAcc.code, accountName: capAcc.name, debit: 0, credit: amt },
      ];
    }

    if (mode === 'withdrawal') {
      const pid = partnerId || partners[0]?.id;
      const curAcc = accounts.find((a) => a.subType === 'partner_current' && a.partnerId === pid);
      if (!curAcc) return { error: 'Select a valid partner with a Drawings/Current Account.' };
      // Withdrawal strictly posts Dr Partner Current -> Cr Cash/Bank (NEVER operating expense)
      return [
        { accountId: curAcc.id, accountCode: curAcc.code, accountName: curAcc.name, debit: amt, credit: 0 },
        { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: 0, credit: amt },
      ];
    }

    if (mode === 'partner_loan') {
      const pid = partnerId || partners[0]?.id;
      const loanAcc = accounts.find((a) => a.subType === 'partner_loan' && a.partnerId === pid);
      if (!loanAcc) return { error: 'Select a valid partner with a Loan Account.' };
      return [
        { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: amt, credit: 0 },
        { accountId: loanAcc.id, accountCode: loanAcc.code, accountName: loanAcc.name, debit: 0, credit: amt },
      ];
    }

    if (mode === 'loan_repayment') {
      const pid = partnerId || partners[0]?.id;
      const loanAcc = accounts.find((a) => a.subType === 'partner_loan' && a.partnerId === pid);
      if (!loanAcc) return { error: 'Select a valid partner with a Loan Account.' };
      return [
        { accountId: loanAcc.id, accountCode: loanAcc.code, accountName: loanAcc.name, debit: amt, credit: 0 },
        { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: 0, credit: amt },
      ];
    }

    // transfer
    const destAcc = getAcc(toAccountId);
    if (!destAcc || destAcc.id === payAcc.id) {
      return { error: 'Choose two distinct Cash/Bank accounts for transfer.' };
    }
    return [
      { accountId: destAcc.id, accountCode: destAcc.code, accountName: destAcc.name, debit: amt, credit: 0 },
      { accountId: payAcc.id, accountCode: payAcc.code, accountName: payAcc.name, debit: 0, credit: amt },
    ];
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (business.lockedThroughDate && date <= business.lockedThroughDate) {
      setFeedback({
        kind: 'err',
        text: `Period is locked through ${business.lockedThroughDate}. Choose a later date or adjust period lock in Business settings.`,
      });
      return;
    }

    const linesOrErr = buildLinesForMode();
    if ('error' in linesOrErr) {
      setFeedback({ kind: 'err', text: linesOrErr.error });
      return;
    }

    const check = validateBalancedLines(linesOrErr);
    if (!check.valid) {
      setFeedback({ kind: 'err', text: check.error || 'Journal entry is not balanced.' });
      return;
    }

    // Negative cash check
    if (!business.allowNegativeCash) {
      for (const line of linesOrErr) {
        const acc = getAcc(line.accountId);
        if (acc?.subType === 'cash' && line.credit > 0) {
          const current = balanceById.get(acc.id) || 0;
          if (current + line.debit - line.credit < -0.005) {
            setFeedback({
              kind: 'err',
              text: `Insufficient balance in ${acc.name} (${formatCurrency(current, business.currency)} available).`,
            });
            return;
          }
        }
      }
    }

    setBusy(true);
    try {
      await onPostEntry({
        entryNumber: nextEntryNumber,
        date,
        periodKey: date.slice(0, 7),
        type: mode,
        description:
          description.trim() || `${MODE_OPTIONS.find((m) => m.id === mode)?.label} voucher`,
        reference: reference.trim(),
        paymentMethod,
        category: category.trim(),
        partnerId: ['capital', 'withdrawal', 'partner_loan', 'loan_repayment'].includes(mode)
          ? partnerId || partners[0]?.id || ''
          : '',
        receiptNote: receiptNote.trim(),
        receiptUrl: receiptUrl.trim(),
        lines: linesOrErr,
        totalDebit: check.totalDebit,
        totalCredit: check.totalCredit,
      });
      setAmount('');
      setDescription('');
      setReference('');
      setReceiptNote('');
      setReceiptUrl('');
      setFeedback({
        kind: 'ok',
        text: `Posted balanced entry ${nextEntryNumber} (${formatCurrency(check.totalDebit, business.currency)}).`,
      });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Unable to post voucher.',
      });
    } finally {
      setBusy(false);
    }
  };

  const manualDr = roundMoney(manualLines.reduce((s, r) => s + (Number(r.debit) || 0), 0));
  const manualCr = roundMoney(manualLines.reduce((s, r) => s + (Number(r.credit) || 0), 0));

  const filteredEntries = entries.filter((je) => {
    if (filterType !== 'all' && je.type !== filterType) return false;
    if (filterMonth && !je.date.startsWith(filterMonth)) return false;
    if (searchText.trim()) {
      const q = searchText.trim().toLowerCase();
      return (
        je.description.toLowerCase().includes(q) ||
        je.entryNumber.toLowerCase().includes(q) ||
        (je.reference || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const needsPartner = ['capital', 'withdrawal', 'partner_loan', 'loan_repayment'].includes(mode);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#0B392D]/12 pb-4">
        <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">
          Income, Expenses &amp; Double-Entry Journal
        </h1>
        <p className="text-sm text-[#5A6054]">
          Every transaction generates balanced debit and credit lines automatically. Finalized entries
          are immutable and can only be reversed.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {MODE_OPTIONS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setTargetAccountId('');
              setFeedback(null);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer transition-colors ${
              mode === m.id
                ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                : 'bg-white text-[#5A6054] border-[#0B392D]/15 hover:border-[#0B392D]/40'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div
          className={`rounded border px-4 py-2.5 text-sm ${
            feedback.kind === 'ok'
              ? 'border-[#0B392D]/25 bg-[#0B392D]/5 text-[#0B392D]'
              : 'border-red-700/30 bg-red-50 text-red-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Entry Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-[#0B392D]/15 bg-white p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
            New {MODE_OPTIONS.find((m) => m.id === mode)?.label} Voucher ({nextEntryNumber})
          </h2>
          {business.lockedThroughDate && (
            <span className="text-xs text-[#5A6054]">
              Locked through {business.lockedThroughDate}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="text-xs font-medium text-[#5A6054] block">
            {dict.common.date} *
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
            />
          </label>

          {mode !== 'manual' && (
            <label className="text-xs font-medium text-[#5A6054] block">
              {dict.common.amount} ({business.currency}) *
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] tabular-nums"
              />
            </label>
          )}

          {mode !== 'manual' && mode !== 'transfer' && (
            <label className="text-xs font-medium text-[#5A6054] block">
              {mode === 'income' || mode === 'expense'
                ? 'Settlement Account (Cash/Bank/AR/AP)'
                : 'Cash / Bank Account'}
              <select
                value={cashAccountId}
                onChange={(e) => setCashAccountId(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
              >
                {(mode === 'income' || mode === 'expense' ? settleAccounts : cashBankAccounts).map(
                  (a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  )
                )}
              </select>
            </label>
          )}

          {mode === 'transfer' && (
            <>
              <label className="text-xs font-medium text-[#5A6054] block">
                From Account
                <select
                  value={cashAccountId}
                  onChange={(e) => setCashAccountId(e.target.value)}
                  className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
                >
                  {cashBankAccounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-medium text-[#5A6054] block">
                To Account
                <select
                  value={toAccountId}
                  onChange={(e) => setToAccountId(e.target.value)}
                  className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
                >
                  {cashBankAccounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}

          {mode === 'income' && (
            <label className="text-xs font-medium text-[#5A6054] block">
              Income Category Account
              <select
                value={targetAccountId || incomeAccounts[0]?.id || ''}
                onChange={(e) => setTargetAccountId(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
              >
                {incomeAccounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code} — {a.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          {mode === 'expense' && (
            <label className="text-xs font-medium text-[#5A6054] block">
              Expense Category Account
              <select
                value={targetAccountId || expenseAccounts[0]?.id || ''}
                onChange={(e) => setTargetAccountId(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
              >
                {expenseAccounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code} — {a.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          {needsPartner && (
            <label className="text-xs font-medium text-[#5A6054] block">
              Partner
              <select
                value={partnerId || partners[0]?.id || ''}
                onChange={(e) => setPartnerId(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
              >
                {partners.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="text-xs font-medium text-[#5A6054] block sm:col-span-2">
            {dict.common.description} *
            <input
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Clear description of business transaction"
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            {dict.common.reference} / Invoice #
            <input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="INV-004 / REC-12"
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            Payment Method
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
            >
              <option>Bank Transfer</option>
              <option>Cash</option>
              <option>UPI / Instant Pay</option>
              <option>Cheque</option>
              <option>Credit / On Account</option>
            </select>
          </label>
          <label className="text-xs font-medium text-[#5A6054] block sm:col-span-2">
            Receipt Note
            <input
              value={receiptNote}
              onChange={(e) => setReceiptNote(e.target.value)}
              placeholder="Optional receipt verification note"
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block sm:col-span-2">
            Receipt / Attachment URL
            <input
              type="url"
              value={receiptUrl}
              onChange={(e) => setReceiptUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
            />
          </label>
        </div>

        {/* Manual Multi-line Editor */}
        {mode === 'manual' && (
          <div className="space-y-3 border-t border-[#0B392D]/10 pt-4">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-[#0B392D] uppercase tracking-wider">Journal Lines</span>
              <span
                className={`tabular-nums ${
                  Math.abs(manualDr - manualCr) < 0.01 && manualDr > 0
                    ? 'text-[#0B392D]'
                    : 'text-red-800'
                }`}
              >
                Dr {formatCurrency(manualDr, business.currency)} | Cr{' '}
                {formatCurrency(manualCr, business.currency)}
              </span>
            </div>
            {manualLines.map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                <select
                  value={row.accountId}
                  onChange={(e) =>
                    setManualLines((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, accountId: e.target.value } : item))
                    )
                  }
                  className="md:col-span-5 rounded border border-[#0B392D]/20 px-2.5 py-2 text-sm bg-white"
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Debit"
                  value={row.debit}
                  onChange={(e) =>
                    setManualLines((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, debit: e.target.value, credit: e.target.value ? '' : item.credit } : item
                      )
                    )
                  }
                  className="md:col-span-2 rounded border border-[#0B392D]/20 px-2.5 py-2 text-sm tabular-nums"
                />
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Credit"
                  value={row.credit}
                  onChange={(e) =>
                    setManualLines((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, credit: e.target.value, debit: e.target.value ? '' : item.debit } : item
                      )
                    )
                  }
                  className="md:col-span-2 rounded border border-[#0B392D]/20 px-2.5 py-2 text-sm tabular-nums"
                />
                <input
                  placeholder="Memo"
                  value={row.memo}
                  onChange={(e) =>
                    setManualLines((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, memo: e.target.value } : item))
                    )
                  }
                  className="md:col-span-2 rounded border border-[#0B392D]/20 px-2.5 py-2 text-sm"
                />
                <button
                  type="button"
                  disabled={manualLines.length <= 2}
                  onClick={() => setManualLines((prev) => prev.filter((_, i) => i !== idx))}
                  className="md:col-span-1 p-2 text-[#5A6054] hover:text-red-700 disabled:opacity-30 cursor-pointer"
                  aria-label="Remove line"
                >
                  <Trash2 className="h-4 w-4 mx-auto" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setManualLines((prev) => [
                  ...prev,
                  { accountId: accounts[0]?.id || '', debit: '', credit: '', memo: '' },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0B392D] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add Line
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#0B392D]/10">
          <div className="text-xs text-[#5A6054]">
            {mode === 'capital' && 'Posts: Dr Cash/Bank → Cr Partner Capital Account (never Income).'}
            {mode === 'withdrawal' &&
              'Posts: Dr Partner Drawings/Current → Cr Cash/Bank (never Operating Expense).'}
            {mode === 'transfer' && (
              <span className="inline-flex items-center gap-1">
                <ArrowLeftRight className="h-3 w-3" /> Internal transfer has zero net P&amp;L impact.
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={busy}
            className="px-5 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] disabled:opacity-60 cursor-pointer"
          >
            {busy ? 'Posting...' : `Post Entry ${nextEntryNumber}`}
          </button>
        </div>
      </form>

      {/* Filters & Journal History */}
      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="p-4 border-b border-[#0B392D]/10 flex flex-wrap gap-3 items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
            Journal Register ({filteredEntries.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            <input
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="rounded border border-[#0B392D]/20 px-3 py-1.5 text-xs"
            />
            <input
              type="month"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="rounded border border-[#0B392D]/20 px-2.5 py-1.5 text-xs"
            />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | JournalEntryType)}
              className="rounded border border-[#0B392D]/20 px-2.5 py-1.5 text-xs bg-white capitalize"
            >
              <option value="all">All Types</option>
              <option value="opening">Opening</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
              <option value="capital">Capital</option>
              <option value="withdrawal">Withdrawal</option>
              <option value="partner_loan">Partner Loan</option>
              <option value="loan_repayment">Loan Repayment</option>
              <option value="transfer">Transfer</option>
              <option value="profit_allocation">Profit Allocation</option>
              <option value="loss_allocation">Loss Allocation</option>
              <option value="settlement">Settlement</option>
              <option value="manual">Manual</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-[#5A6054] text-xs uppercase tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-4 py-3 font-medium">Voucher</th>
                <th className="text-start px-4 py-3 font-medium">{dict.common.date}</th>
                <th className="text-start px-4 py-3 font-medium">Type</th>
                <th className="text-start px-4 py-3 font-medium">Description &amp; Lines</th>
                <th className="text-end px-4 py-3 font-medium">{dict.common.debit}</th>
                <th className="text-end px-4 py-3 font-medium">{dict.common.credit}</th>
                <th className="text-end px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[#5A6054]">
                    {dict.common.noData}
                  </td>
                </tr>
              ) : (
                filteredEntries.map((je) => {
                  const isReversed = je.status === 'reversed';
                  const isReversal = Boolean(je.reversesEntryId);
                  return (
                    <tr
                      key={je.id}
                      className={`align-top ${isReversed ? 'opacity-55 bg-neutral-50' : ''}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-[#0B392D] whitespace-nowrap">
                        {je.entryNumber}
                        {isReversed && (
                          <span className="block text-[10px] text-red-700 font-sans mt-0.5">
                            Reversed
                          </span>
                        )}
                        {isReversal && (
                          <span className="block text-[10px] text-amber-800 font-sans mt-0.5">
                            Reversal
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[#5A6054] whitespace-nowrap tabular-nums">
                        {je.date}
                      </td>
                      <td className="px-4 py-3 capitalize text-[#5A6054] whitespace-nowrap text-xs">
                        {je.type.replace('_', ' ')}
                      </td>
                      <td className="px-4 py-3">
                        <div className={`font-medium text-[#242820] ${isReversed ? 'line-through' : ''}`}>
                          {je.description}
                        </div>
                        <div className="mt-1 space-y-0.5 text-xs text-[#5A6054]">
                          {je.lines.map((l, i) => (
                            <div key={i} className="flex justify-between gap-4">
                              <span>
                                {l.accountCode} {l.accountName}
                              </span>
                              <span className="tabular-nums whitespace-nowrap">
                                {l.debit > 0 ? `Dr ${formatCurrency(l.debit, business.currency)}` : ''}
                                {l.credit > 0 ? `Cr ${formatCurrency(l.credit, business.currency)}` : ''}
                              </span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-end tabular-nums whitespace-nowrap font-medium">
                        {formatCurrency(je.totalDebit, business.currency)}
                      </td>
                      <td className="px-4 py-3 text-end tabular-nums whitespace-nowrap font-medium">
                        {formatCurrency(je.totalCredit, business.currency)}
                      </td>
                      <td className="px-4 py-3 text-end whitespace-nowrap">
                        {!isReversed && !isReversal && (
                          <button
                            type="button"
                            onClick={() => onReverseEntry(je)}
                            className="inline-flex items-center gap-1 text-xs text-[#0B392D] hover:text-red-800 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            {dict.common.reverse}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     GENERAL LEDGER / CASH / BANK / AR / AP                 */
/* -------------------------------------------------------------------------- */

interface LedgerViewProps {
  business: PafmsBusiness;
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  dict: PafmsDict;
}

type BookTab = 'general' | 'cash' | 'bank' | 'receivable' | 'payable';

export function LedgerView({ business, accounts, entries, dict }: LedgerViewProps) {
  const [book, setBook] = useState<BookTab>('general');
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0]?.id || '');

  const activeAccount = useMemo(() => {
    if (book === 'cash') return accounts.find((a) => a.subType === 'cash') || accounts[0];
    if (book === 'bank') return accounts.find((a) => a.subType === 'bank') || accounts[0];
    if (book === 'receivable')
      return accounts.find((a) => a.subType === 'receivable') || accounts[0];
    if (book === 'payable') return accounts.find((a) => a.subType === 'payable') || accounts[0];
    return accounts.find((a) => a.id === selectedAccountId) || accounts[0];
  }, [book, accounts, selectedAccountId]);

  const rows = activeAccount ? computeGeneralLedger(activeAccount, entries) : [];
  const closingBalance = rows.length > 0 ? rows[rows.length - 1].balance : activeAccount?.openingBalance || 0;

  const bookTabs: { id: BookTab; label: string }[] = [
    { id: 'general', label: 'General Ledger' },
    { id: 'cash', label: 'Cash Book' },
    { id: 'bank', label: 'Bank Book' },
    { id: 'receivable', label: 'Accounts Receivable' },
    { id: 'payable', label: 'Accounts Payable' },
  ];

  const handleExcel = () => {
    if (!activeAccount) return;
    exportSheetToExcel(
      `${business.name}-${activeAccount.code}-ledger`.replace(/\s+/g, '-'),
      activeAccount.name,
      ['Date', 'Voucher', 'Type', 'Description', 'Reference', 'Debit', 'Credit', 'Balance'],
      rows.map((r) => [r.date, r.entryNumber, r.type, r.description, r.reference, r.debit, r.credit, r.balance])
    );
  };

  const handlePdf = () => {
    if (!activeAccount) return;
    exportTableToPdf(
      `${activeAccount.code} — ${activeAccount.name}`,
      `${business.name} · Closing Balance: ${formatCurrency(closingBalance, business.currency)}`,
      ['Date', 'Voucher', 'Description', 'Debit', 'Credit', 'Balance'],
      rows.map((r) => [
        r.date,
        r.entryNumber,
        r.description,
        formatCurrency(r.debit, business.currency),
        formatCurrency(r.credit, business.currency),
        formatCurrency(r.balance, business.currency),
      ]),
      `${business.name}-${activeAccount.code}-ledger`.replace(/\s+/g, '-')
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4">
        <div>
          <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">
            General Ledger &amp; Sub-Books
          </h1>
          <p className="text-sm text-[#5A6054]">
            Running balances across Cash Book, Bank Book, Receivables, Payables, and every account.
          </p>
        </div>
        <div className="flex gap-2 no-print">
          <button
            type="button"
            onClick={handleExcel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[#0B392D]/20 text-[#0B392D] hover:bg-[#0B392D]/5 cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" /> Excel
          </button>
          <button
            type="button"
            onClick={handlePdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> PDF
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {bookTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setBook(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                book === t.id
                  ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                  : 'bg-white text-[#5A6054] border-[#0B392D]/15 hover:border-[#0B392D]/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {book === 'general' && (
          <select
            value={activeAccount?.id || ''}
            onChange={(e) => setSelectedAccountId(e.target.value)}
            className="rounded border border-[#0B392D]/20 px-3 py-1.5 text-sm bg-white"
          >
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.code} — {a.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="px-5 py-4 bg-[#FCFBF7] border-b border-[#0B392D]/10 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-[#5A6054] me-2">{activeAccount?.code}</span>
            <span className="font-semibold text-[#0B392D]">{activeAccount?.name}</span>
          </div>
          <div className="text-sm font-semibold text-[#0B392D] tabular-nums">
            Closing Balance: {formatCurrency(closingBalance, business.currency)}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white text-[#5A6054] text-xs uppercase tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3 font-medium">{dict.common.date}</th>
                <th className="text-start px-4 py-3 font-medium">Voucher</th>
                <th className="text-start px-4 py-3 font-medium">{dict.common.description}</th>
                <th className="text-end px-4 py-3 font-medium">{dict.common.debit}</th>
                <th className="text-end px-4 py-3 font-medium">{dict.common.credit}</th>
                <th className="text-end px-5 py-3 font-medium">{dict.common.balance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-[#5A6054]">
                    {dict.common.noData}
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr key={`${r.entryId}-${i}`} className="hover:bg-[#FCFBF7]/70">
                    <td className="px-5 py-2.5 text-[#5A6054] tabular-nums whitespace-nowrap">
                      {r.date}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#0B392D] whitespace-nowrap">
                      {r.entryNumber}
                    </td>
                    <td className="px-4 py-2.5 text-[#242820]">{r.description}</td>
                    <td className="px-4 py-2.5 text-end tabular-nums whitespace-nowrap">
                      {r.debit > 0 ? formatCurrency(r.debit, business.currency) : '—'}
                    </td>
                    <td className="px-4 py-2.5 text-end tabular-nums whitespace-nowrap">
                      {r.credit > 0 ? formatCurrency(r.credit, business.currency) : '—'}
                    </td>
                    <td className="px-5 py-2.5 text-end font-semibold tabular-nums whitespace-nowrap text-[#0B392D]">
                      {formatCurrency(r.balance, business.currency)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
