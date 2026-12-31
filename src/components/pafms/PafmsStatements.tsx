import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Printer,
  Shield,
} from 'lucide-react';
import {
  allocateWithResidual,
  computeBalanceSheet,
  computeCashFlow,
  computeGeneralLedger,
  computeMonthlySummary,
  computePartnerSettlement,
  computeProfitAndLoss,
  computeTrialBalance,
  roundMoney,
  validateIslamicDistribution,
} from '../../pafms/accountingEngine';
import {
  exportSheetToExcel,
  exportTableToPdf,
  formatCurrency,
} from '../../pafms/exportUtils';
import type { PafmsDict } from '../../pafms/pafmsI18n';
import type {
  DistributionRule,
  JournalLine,
  PafmsAccount,
  PafmsAuditLog,
  PafmsBusiness,
  PafmsDistribution,
  PafmsJournalEntry,
  PafmsPartner,
} from '../../pafms/types';

/* -------------------------------------------------------------------------- */
/*                       PROFIT & LOSS DISTRIBUTION VIEW                      */
/* -------------------------------------------------------------------------- */

interface ProfitLossDistViewProps {
  business: PafmsBusiness;
  partners: PafmsPartner[];
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  distributions: PafmsDistribution[];
  onRecordDistribution: (
    dist: Omit<PafmsDistribution, 'id' | 'createdAt' | 'createdByUid'>,
    journalPayload: Omit<
      PafmsJournalEntry,
      'id' | 'status' | 'createdAt' | 'createdByUid' | 'createdByEmail'
    >
  ) => Promise<void>;
  dict: PafmsDict;
}

export function ProfitLossDistView({
  business,
  partners,
  accounts,
  entries,
  distributions,
  onRecordDistribution,
}: ProfitLossDistViewProps) {
  const year = business.financialYearStart?.slice(0, 4) || String(new Date().getFullYear());
  const [fromDate, setFromDate] = useState(`${year}-01-01`);
  const [toDate, setToDate] = useState(`${year}-12-31`);
  const [periodKey, setPeriodKey] = useState(`${year}-FY`);
  const [method, setMethod] = useState<DistributionRule>(business.profitRule);
  const [retainAmount, setRetainAmount] = useState('0');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const pnl = computeProfitAndLoss(accounts, entries, fromDate, toDate);
  const kind: 'profit' | 'loss' = pnl.netResult >= 0 ? 'profit' : 'loss';
  const netAbs = kind === 'profit' ? pnl.netProfit : pnl.netLoss;
  const retain = kind === 'profit' ? Math.min(netAbs, Math.max(0, roundMoney(Number(retainAmount) || 0))) : 0;
  const distributable = roundMoney(Math.max(0, netAbs - retain));

  const effectiveMethod =
    business.partnershipType === 'musharakah' && kind === 'loss' ? 'capital_ratio' : method;

  const alreadyDistributed = distributions.some((d) => d.periodKey === periodKey.trim());
  const ruleCheck = validateIslamicDistribution(business, kind, effectiveMethod, partners);
  const previewShares = ruleCheck.ok ? allocateWithResidual(distributable, ruleCheck.ratios) : [];

  const handleDistribute = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (alreadyDistributed) {
      setFeedback({
        kind: 'err',
        text: `Period "${periodKey}" has already been distributed. Duplicate distribution is blocked.`,
      });
      return;
    }
    if (!ruleCheck.ok) {
      setFeedback({ kind: 'err', text: ruleCheck.error || 'Distribution rule invalid.' });
      return;
    }
    if (netAbs <= 0) {
      setFeedback({ kind: 'err', text: 'There is zero net profit/loss to distribute for this period.' });
      return;
    }

    const retainedAcc = accounts.find((a) => a.subType === 'retained_earnings');
    if (!retainedAcc) {
      setFeedback({ kind: 'err', text: 'Retained/Undistributed Profit account (3900) not found.' });
      return;
    }

    const lines: JournalLine[] = [];
    if (kind === 'profit') {
      // Dr Retained/Undistributed Profit (distributable) -> Cr Each Partner Current Account
      if (distributable > 0) {
        lines.push({
          accountId: retainedAcc.id,
          accountCode: retainedAcc.code,
          accountName: retainedAcc.name,
          debit: distributable,
          credit: 0,
          memo: `Profit distribution ${periodKey}`,
        });
        for (const s of previewShares) {
          const curAcc = accounts.find(
            (a) => a.subType === 'partner_current' && a.partnerId === s.partnerId
          );
          if (!curAcc || s.amount <= 0) continue;
          lines.push({
            accountId: curAcc.id,
            accountCode: curAcc.code,
            accountName: curAcc.name,
            debit: 0,
            credit: s.amount,
            memo: `${s.partnerName} profit share (${s.ratioPct}%)`,
          });
        }
      }
    } else {
      // Loss allocation: Dr Each Partner Current Account -> Cr Retained/Undistributed Profit
      for (const s of previewShares) {
        const curAcc = accounts.find(
          (a) => a.subType === 'partner_current' && a.partnerId === s.partnerId
        );
        if (!curAcc || s.amount <= 0) continue;
        lines.push({
          accountId: curAcc.id,
          accountCode: curAcc.code,
          accountName: curAcc.name,
          debit: s.amount,
          credit: 0,
          memo: `${s.partnerName} loss share (${s.ratioPct}%)`,
        });
      }
      lines.push({
        accountId: retainedAcc.id,
        accountCode: retainedAcc.code,
        accountName: retainedAcc.name,
        debit: 0,
        credit: distributable,
        memo: `Loss allocation ${periodKey}`,
      });
    }

    const totalDr = roundMoney(lines.reduce((s, l) => s + l.debit, 0));
    const totalCr = roundMoney(lines.reduce((s, l) => s + l.credit, 0));
    const entryNumber = `JV-${String(entries.length + 1).padStart(4, '0')}`;

    setBusy(true);
    try {
      await onRecordDistribution(
        {
          periodKey: periodKey.trim(),
          fromDate,
          toDate,
          kind,
          netAmount: netAbs,
          distributedAmount: distributable,
          retainedAmount: retain,
          method: effectiveMethod,
          allocations: previewShares,
          journalEntryId: '',
        },
        {
          entryNumber,
          date: toDate,
          periodKey: toDate.slice(0, 7),
          type: kind === 'profit' ? 'profit_allocation' : 'loss_allocation',
          description: `${kind === 'profit' ? 'Profit' : 'Loss'} distribution for ${periodKey.trim()} (${effectiveMethod.replace('_', ' ')})`,
          reference: periodKey.trim(),
          lines,
          totalDebit: totalDr,
          totalCredit: totalCr,
        }
      );
      setFeedback({
        kind: 'ok',
        text: `Distributed ${formatCurrency(distributable, business.currency)} (${kind}) for period ${periodKey}.`,
      });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Unable to record distribution.',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#0B392D]/12 pb-4">
        <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">
          Profit &amp; Loss Distribution
        </h1>
        <p className="text-sm text-[#5A6054]">
          Islamic partnership allocation engine with Musharakah capital-ratio loss enforcement,
          Mudarabah Rabb al-Mal loss rules, residual rounding, and duplicate-period protection.
        </p>
      </div>

      {/* Period Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-lg border border-[#0B392D]/12 bg-white p-4">
          <div className="text-xs uppercase text-[#5A6054]">Period Income</div>
          <div className="mt-1.5 text-xl font-semibold tabular-nums text-[#0B392D]">
            {formatCurrency(pnl.totalIncome, business.currency)}
          </div>
        </div>
        <div className="rounded-lg border border-[#0B392D]/12 bg-white p-4">
          <div className="text-xs uppercase text-[#5A6054]">Period Expenses</div>
          <div className="mt-1.5 text-xl font-semibold tabular-nums text-[#242820]">
            {formatCurrency(pnl.totalExpenses, business.currency)}
          </div>
        </div>
        <div className="rounded-lg border border-[#0B392D]/12 bg-white p-4">
          <div className="text-xs uppercase text-[#5A6054]">
            {kind === 'profit' ? 'Net Profit' : 'Net Loss'}
          </div>
          <div
            className={`mt-1.5 text-xl font-semibold tabular-nums ${
              kind === 'profit' ? 'text-[#0B392D]' : 'text-red-800'
            }`}
          >
            {formatCurrency(netAbs, business.currency)}
          </div>
        </div>
        <div className="rounded-lg border border-[#0B392D]/12 bg-[#FCFBF7] p-4">
          <div className="text-xs uppercase text-[#5A6054]">Distributable</div>
          <div className="mt-1.5 text-xl font-semibold tabular-nums text-[#0B392D]">
            {formatCurrency(distributable, business.currency)}
          </div>
        </div>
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

      <form
        onSubmit={handleDistribute}
        className="rounded-lg border border-[#0B392D]/15 bg-white p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <label className="text-xs font-medium text-[#5A6054] block">
            Period Key (unique)
            <input
              required
              value={periodKey}
              onChange={(e) => setPeriodKey(e.target.value)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            From Date
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            To Date
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            Allocation Method
            <select
              value={effectiveMethod}
              disabled={business.partnershipType === 'musharakah' && kind === 'loss'}
              onChange={(e) => setMethod(e.target.value as DistributionRule)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white disabled:bg-[#F7F3E9]"
            >
              <option value="custom_ratio">Custom Agreed Ratio</option>
              <option value="capital_ratio">Capital Ratio</option>
              <option value="equal">Equal Split</option>
            </select>
          </label>
          {kind === 'profit' && (
            <label className="text-xs font-medium text-[#5A6054] block">
              Retained Profit ({business.currency})
              <input
                type="number"
                step="0.01"
                min="0"
                max={netAbs}
                value={retainAmount}
                onChange={(e) => setRetainAmount(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm tabular-nums"
              />
            </label>
          )}
        </div>

        {alreadyDistributed && (
          <div className="flex items-center gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-600/30 rounded px-3 py-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            This period key ({periodKey}) is already distributed. Change period key to allocate a new
            period.
          </div>
        )}

        {!ruleCheck.ok && (
          <div className="flex items-center gap-2 text-xs text-red-900 bg-red-50 border border-red-700/25 rounded px-3 py-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {ruleCheck.error}
          </div>
        )}

        {previewShares.length > 0 && (
          <div className="overflow-x-auto border border-[#0B392D]/10 rounded">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#FCFBF7] text-xs uppercase text-[#5A6054] border-b border-[#0B392D]/10">
                  <th className="text-start px-4 py-2.5">Partner</th>
                  <th className="text-end px-4 py-2.5">Ratio %</th>
                  <th className="text-end px-4 py-2.5">Share ({business.currency})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B392D]/8">
                {previewShares.map((s) => (
                  <tr key={s.partnerId}>
                    <td className="px-4 py-2 font-medium text-[#0B392D]">{s.partnerName}</td>
                    <td className="px-4 py-2 text-end tabular-nums">{s.ratioPct.toFixed(2)}%</td>
                    <td className="px-4 py-2 text-end font-semibold tabular-nums">
                      {formatCurrency(s.amount, business.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={busy || alreadyDistributed || !ruleCheck.ok || distributable <= 0}
            className="px-5 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] disabled:opacity-50 cursor-pointer"
          >
            {busy ? 'Posting...' : `Post ${kind === 'profit' ? 'Profit' : 'Loss'} Distribution`}
          </button>
        </div>
      </form>

      {/* Distribution History */}
      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#0B392D]/10 text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
          Distribution History ({distributions.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-xs uppercase text-[#5A6054] border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3">Period</th>
                <th className="text-start px-4 py-3">Kind</th>
                <th className="text-start px-4 py-3">Method</th>
                <th className="text-end px-4 py-3">Distributed</th>
                <th className="text-end px-4 py-3">Retained</th>
                <th className="text-start px-5 py-3">Allocations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {distributions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-[#5A6054]">
                    No distributions posted yet.
                  </td>
                </tr>
              ) : (
                distributions.map((d) => (
                  <tr key={d.id}>
                    <td className="px-5 py-3 font-medium text-[#0B392D]">{d.periodKey}</td>
                    <td className="px-4 py-3 capitalize">{d.kind}</td>
                    <td className="px-4 py-3 capitalize text-[#5A6054]">
                      {d.method.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums font-medium">
                      {formatCurrency(d.distributedAmount, business.currency)}
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums text-[#5A6054]">
                      {formatCurrency(d.retainedAmount, business.currency)}
                    </td>
                    <td className="px-5 py-3 text-xs text-[#5A6054]">
                      {d.allocations
                        .map((a) => `${a.partnerName}: ${formatCurrency(a.amount, business.currency)}`)
                        .join(' · ')}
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

/* -------------------------------------------------------------------------- */
/*                              SETTLEMENTS VIEW                              */
/* -------------------------------------------------------------------------- */

interface SettlementsViewProps {
  business: PafmsBusiness;
  partners: PafmsPartner[];
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  distributions: PafmsDistribution[];
  onPostSettlement: (partnerId: string, partnerName: string, amount: number, bankAccountId: string) => Promise<void>;
  dict: PafmsDict;
}

export function SettlementsView({
  business,
  partners,
  accounts,
  entries,
  distributions,
  onPostSettlement,
}: SettlementsViewProps) {
  const summaries = partners.map((p) =>
    computePartnerSettlement(p, accounts, entries, distributions)
  );
  const cashBank = accounts.filter((a) => a.subType === 'cash' || a.subType === 'bank');
  const [selectedBank, setSelectedBank] = useState(cashBank[0]?.id || '');
  const [msg, setMsg] = useState('');

  const handleExportExcel = () => {
    exportSheetToExcel(
      `${business.name}-settlements`.replace(/\s+/g, '-'),
      'Partner Settlements',
      [
        'Partner',
        'Opening Capital',
        'Additional Inv.',
        'Allocated Profits',
        'Allocated Losses',
        'Withdrawals',
        'Partner Loans',
        'Payable/Receivable',
        'Closing Capital',
      ],
      summaries.map((s) => [
        s.partner.name,
        s.openingCapital,
        s.additionalInvestments,
        s.allocatedProfits,
        s.allocatedLosses,
        s.withdrawals,
        s.loansBalance,
        s.amountPayableOrReceivable,
        s.closingCapital,
      ])
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4">
        <div>
          <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">Partner Settlements</h1>
          <p className="text-sm text-[#5A6054]">
            Individual capital, profit/loss allocation, drawings, loans, and net payable/receivable
            statements.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 no-print">
          <select
            value={selectedBank}
            onChange={(e) => setSelectedBank(e.target.value)}
            className="rounded border border-[#0B392D]/20 px-3 py-1.5 text-xs bg-white"
          >
            {cashBank.map((a) => (
              <option key={a.id} value={a.id}>
                Pay via {a.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded border border-[#0B392D]/20 text-[#0B392D] cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" /> Excel
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" /> Print
          </button>
        </div>
      </div>

      {msg && (
        <div className="rounded border border-[#C5A45D]/50 bg-[#FCFBF7] px-4 py-2 text-sm text-[#0B392D]">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {summaries.map((s) => (
          <div key={s.partner.id} className="rounded-lg border border-[#0B392D]/12 bg-white p-5">
            <div className="flex items-start justify-between border-b border-[#0B392D]/10 pb-3 mb-3">
              <div>
                <h2 className="font-arabic text-xl font-bold text-[#0B392D]">{s.partner.name}</h2>
                <p className="text-xs text-[#5A6054] capitalize">
                  {s.partner.partnerRole.replace('_', ' ')} · Capital {s.partner.capitalSharePct}% ·
                  Profit {s.partner.profitRatioPct}%
                </p>
              </div>
              <div className="text-end">
                <div className="text-[11px] uppercase text-[#5A6054]">Closing Capital</div>
                <div className="text-lg font-bold tabular-nums text-[#0B392D]">
                  {formatCurrency(s.closingCapital, business.currency)}
                </div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#5A6054]">Opening Capital</dt>
                <dd className="tabular-nums">{formatCurrency(s.openingCapital, business.currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5A6054]">Additional Inv.</dt>
                <dd className="tabular-nums">
                  {formatCurrency(s.additionalInvestments, business.currency)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5A6054]">Allocated Profits</dt>
                <dd className="tabular-nums text-[#0B392D]">
                  {formatCurrency(s.allocatedProfits, business.currency)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5A6054]">Allocated Losses</dt>
                <dd className="tabular-nums text-red-800">
                  {formatCurrency(s.allocatedLosses, business.currency)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5A6054]">Withdrawals</dt>
                <dd className="tabular-nums">{formatCurrency(s.withdrawals, business.currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5A6054]">Partner Loans</dt>
                <dd className="tabular-nums">{formatCurrency(s.loansBalance, business.currency)}</dd>
              </div>
            </dl>
            <div className="mt-4 pt-3 border-t border-[#0B392D]/10 flex items-center justify-between gap-3">
              <div className="text-sm">
                <span className="text-[#5A6054] me-2">
                  {s.amountPayableOrReceivable >= 0 ? 'Payable to Partner:' : 'Receivable from Partner:'}
                </span>
                <strong className="tabular-nums text-[#0B392D]">
                  {formatCurrency(Math.abs(s.amountPayableOrReceivable), business.currency)}
                </strong>
              </div>
              {s.currentAccountBalance > 0 && selectedBank && (
                <button
                  type="button"
                  onClick={async () => {
                    await onPostSettlement(
                      s.partner.id,
                      s.partner.name,
                      s.currentAccountBalance,
                      selectedBank
                    );
                    setMsg(
                      `Recorded settlement payout of ${formatCurrency(s.currentAccountBalance, business.currency)} to ${s.partner.name}.`
                    );
                  }}
                  className="no-print px-3 py-1.5 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
                >
                  Settle Payout
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                          FINANCIAL REPORTS & EXPORT                        */
/* -------------------------------------------------------------------------- */

type ReportKey =
  | 'summary'
  | 'partner_statement'
  | 'capital'
  | 'profit_dist'
  | 'loss_dist'
  | 'pnl'
  | 'balance_sheet'
  | 'cash_flow'
  | 'trial_balance'
  | 'general_ledger';

const REPORT_LIST: { id: ReportKey; label: string }[] = [
  { id: 'summary', label: 'Business Financial Summary' },
  { id: 'pnl', label: 'Profit & Loss (Monthly & Annual)' },
  { id: 'balance_sheet', label: 'Balance Sheet' },
  { id: 'cash_flow', label: 'Cash Flow Statement' },
  { id: 'trial_balance', label: 'Trial Balance' },
  { id: 'partner_statement', label: 'Partner-wise Statement' },
  { id: 'capital', label: 'Capital Contribution Report' },
  { id: 'profit_dist', label: 'Profit Distribution Report' },
  { id: 'loss_dist', label: 'Loss Distribution Report' },
  { id: 'general_ledger', label: 'General Ledger Summary' },
];

interface ReportsViewProps {
  business: PafmsBusiness;
  partners: PafmsPartner[];
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  distributions: PafmsDistribution[];
  dict: PafmsDict;
}

export function ReportsView({
  business,
  partners,
  accounts,
  entries,
  distributions,
}: ReportsViewProps) {
  const [report, setReport] = useState<ReportKey>('pnl');
  const cur = business.currency;
  const year = Number(business.financialYearStart?.slice(0, 4)) || new Date().getFullYear();

  const buildReportData = (): {
    title: string;
    subtitle: string;
    headers: string[];
    rows: (string | number)[][];
    badge?: { ok: boolean; text: string };
  } => {
    if (report === 'trial_balance') {
      const tb = computeTrialBalance(accounts, entries);
      return {
        title: 'Trial Balance',
        subtitle: `${business.name} · ${cur}`,
        headers: ['Code', 'Account', 'Type', 'Debit', 'Credit'],
        rows: [
          ...tb.rows.map((r) => [
            r.account.code,
            r.account.name,
            r.account.type,
            formatCurrency(r.tbDebit, cur),
            formatCurrency(r.tbCredit, cur),
          ]),
          ['', 'TOTAL', '', formatCurrency(tb.totalDebit, cur), formatCurrency(tb.totalCredit, cur)],
        ],
        badge: {
          ok: tb.isBalanced,
          text: tb.isBalanced ? 'Trial Balance Verified (Dr = Cr)' : 'Unbalanced!',
        },
      };
    }

    if (report === 'balance_sheet') {
      const bs = computeBalanceSheet(accounts, entries);
      return {
        title: 'Balance Sheet',
        subtitle: `${business.name} · Assets = Liabilities + Equity`,
        headers: ['Section', 'Code', 'Account', 'Amount'],
        rows: [
          ...bs.assets.map((r) => ['Asset', r.account.code, r.account.name, formatCurrency(r.netBalance, cur)]),
          ['Total Assets', '', '', formatCurrency(bs.totalAssets, cur)],
          ...bs.liabilities.map((r) => ['Liability', r.account.code, r.account.name, formatCurrency(r.netBalance, cur)]),
          ['Total Liabilities', '', '', formatCurrency(bs.totalLiabilities, cur)],
          ...bs.equityAccounts.map((r) => ['Equity', r.account.code, r.account.name, formatCurrency(r.netBalance, cur)]),
          ['Equity', '3999', 'Current Period Earnings', formatCurrency(bs.currentPeriodEarnings, cur)],
          ['Total L + E', '', '', formatCurrency(bs.totalLiabilitiesAndEquity, cur)],
        ],
        badge: {
          ok: bs.isBalanced,
          text: bs.isBalanced ? 'Balanced (A = L + E)' : 'Out of Balance!',
        },
      };
    }

    if (report === 'pnl') {
      const pnl = computeProfitAndLoss(accounts, entries);
      const monthly = computeMonthlySummary(accounts, entries, year).filter(
        (m) => m.income > 0 || m.expense > 0
      );
      return {
        title: `Profit & Loss Statement (${year})`,
        subtitle: `${business.name} · Operational P&L`,
        headers: ['Section / Month', 'Income', 'Expenses', 'Net'],
        rows: [
          ...pnl.incomeRows.map((r) => [`Income: ${r.account.name}`, formatCurrency(r.netBalance, cur), '—', '—']),
          ...pnl.expenseRows.map((r) => [`Expense: ${r.account.name}`, '—', formatCurrency(r.netBalance, cur), '—']),
          ['ANNUAL TOTAL', formatCurrency(pnl.totalIncome, cur), formatCurrency(pnl.totalExpenses, cur), formatCurrency(pnl.netResult, cur)],
          ...monthly.map((m) => [`Month: ${m.month}`, formatCurrency(m.income, cur), formatCurrency(m.expense, cur), formatCurrency(m.net, cur)]),
        ],
      };
    }

    if (report === 'cash_flow') {
      const cf = computeCashFlow(accounts, entries);
      return {
        title: 'Cash Flow Statement',
        subtitle: `${business.name} · Direct Cash & Bank Movements`,
        headers: ['Activity', 'Net Cash Flow'],
        rows: [
          ['Operating Activities', formatCurrency(cf.operating, cur)],
          ['Investing Activities', formatCurrency(cf.investing, cur)],
          ['Financing Activities', formatCurrency(cf.financing, cur)],
          ['Net Change in Cash & Bank', formatCurrency(cf.netCashChange, cur)],
        ],
      };
    }

    if (report === 'partner_statement' || report === 'capital') {
      const list = partners.map((p) => computePartnerSettlement(p, accounts, entries, distributions));
      return {
        title: report === 'capital' ? 'Capital Contribution Report' : 'Partner-wise Financial Statement',
        subtitle: `${business.name} · ${cur}`,
        headers: ['Partner', 'Role', 'Opening Cap.', 'Additional', 'Profit', 'Drawings', 'Loans', 'Closing Cap.'],
        rows: list.map((s) => [
          s.partner.name,
          s.partner.partnerRole.replace('_', ' '),
          formatCurrency(s.openingCapital, cur),
          formatCurrency(s.additionalInvestments, cur),
          formatCurrency(s.allocatedProfits, cur),
          formatCurrency(s.withdrawals, cur),
          formatCurrency(s.loansBalance, cur),
          formatCurrency(s.closingCapital, cur),
        ]),
      };
    }

    if (report === 'profit_dist' || report === 'loss_dist') {
      const targetKind = report === 'profit_dist' ? 'profit' : 'loss';
      const filtered = distributions.filter((d) => d.kind === targetKind);
      return {
        title: targetKind === 'profit' ? 'Profit Distribution Report' : 'Loss Distribution Report',
        subtitle: `${business.name} · ${cur}`,
        headers: ['Period', 'Method', 'Distributed', 'Retained', 'Partner Breakdown'],
        rows: filtered.map((d) => [
          d.periodKey,
          d.method.replace('_', ' '),
          formatCurrency(d.distributedAmount, cur),
          formatCurrency(d.retainedAmount, cur),
          d.allocations.map((a) => `${a.partnerName}: ${formatCurrency(a.amount, cur)}`).join('; '),
        ]),
      };
    }

    if (report === 'general_ledger') {
      const rows: (string | number)[][] = [];
      for (const acc of accounts) {
        const ledger = computeGeneralLedger(acc, entries);
        if (ledger.length === 0) continue;
        const last = ledger[ledger.length - 1];
        rows.push([
          acc.code,
          acc.name,
          acc.type,
          ledger.length,
          formatCurrency(last.balance, cur),
        ]);
      }
      return {
        title: 'General Ledger Summary',
        subtitle: `${business.name} · Active Posted Accounts`,
        headers: ['Code', 'Account', 'Type', 'Postings', 'Closing Balance'],
        rows,
      };
    }

    // Business summary
    const pnl = computeProfitAndLoss(accounts, entries);
    const bs = computeBalanceSheet(accounts, entries);
    const cf = computeCashFlow(accounts, entries);
    return {
      title: 'Business Financial Summary',
      subtitle: `${business.name} (${business.partnershipType}) · ${cur}`,
      headers: ['Metric', 'Value'],
      rows: [
        ['Total Income', formatCurrency(pnl.totalIncome, cur)],
        ['Total Expenses', formatCurrency(pnl.totalExpenses, cur)],
        ['Net Profit / (Loss)', formatCurrency(pnl.netResult, cur)],
        ['Total Assets', formatCurrency(bs.totalAssets, cur)],
        ['Total Liabilities', formatCurrency(bs.totalLiabilities, cur)],
        ['Total Equity', formatCurrency(bs.totalEquity, cur)],
        ['Net Cash Change', formatCurrency(cf.netCashChange, cur)],
        ['Active Partners', partners.filter((p) => p.status === 'active').length],
        ['Journal Entries Posted', entries.filter((e) => e.status === 'posted' && !e.reversesEntryId).length],
      ],
    };
  };

  const data = buildReportData();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4 no-print">
        <div>
          <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">Financial Reports</h1>
          <p className="text-sm text-[#5A6054]">
            Export any audited report to PDF, Excel, or clean print layout.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              exportSheetToExcel(
                `${business.name}-${report}`.replace(/\s+/g, '-'),
                data.title,
                data.headers,
                data.rows
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded border border-[#0B392D]/20 text-[#0B392D] hover:bg-[#0B392D]/5 cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" /> Export Excel
          </button>
          <button
            type="button"
            onClick={() =>
              exportTableToPdf(
                data.title,
                data.subtitle,
                data.headers,
                data.rows,
                `${business.name}-${report}`.replace(/\s+/g, '-')
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded border border-[#C5A45D] text-[#0B392D] hover:bg-[#C5A45D]/15 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" /> Print
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="flex flex-wrap gap-1.5 no-print">
        {REPORT_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setReport(item.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
              report === item.id
                ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                : 'bg-white text-[#5A6054] border-[#0B392D]/15 hover:border-[#0B392D]/40'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Printable Report Sheet */}
      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="px-6 py-5 border-b border-[#0B392D]/12 flex flex-wrap items-center justify-between gap-3 bg-[#FCFBF7]">
          <div>
            <h2 className="font-arabic text-2xl font-bold text-[#0B392D]">{data.title}</h2>
            <p className="text-xs text-[#5A6054] mt-0.5">{data.subtitle}</p>
          </div>
          {data.badge && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border ${
                data.badge.ok
                  ? 'border-[#0B392D]/25 bg-[#0B392D]/5 text-[#0B392D]'
                  : 'border-red-700/30 bg-red-50 text-red-900'
              }`}
            >
              {data.badge.ok ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5" />
              )}
              {data.badge.text}
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white text-xs uppercase text-[#5A6054] tracking-wider border-b border-[#0B392D]/10">
                {data.headers.map((h, i) => (
                  <th
                    key={h}
                    className={`px-5 py-3 font-medium ${i >= data.headers.length - 1 ? 'text-end' : 'text-start'}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {data.rows.length === 0 ? (
                <tr>
                  <td colSpan={data.headers.length} className="px-5 py-8 text-center text-[#5A6054]">
                    No records available for this report.
                  </td>
                </tr>
              ) : (
                data.rows.map((row, idx) => {
                  const isTotal = String(row[0] || '').toUpperCase().includes('TOTAL') ||
                    String(row[1] || '').toUpperCase().includes('TOTAL');
                  return (
                    <tr key={idx} className={isTotal ? 'bg-[#FCFBF7] font-semibold text-[#0B392D]' : ''}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-5 py-2.5 tabular-nums ${
                            ci >= row.length - 1 ? 'text-end whitespace-nowrap' : 'text-start'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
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
/*                               AUDIT LOG VIEW                               */
/* -------------------------------------------------------------------------- */

export function AuditLogView({ logs }: { logs: PafmsAuditLog[] }) {
  return (
    <div className="space-y-6">
      <div className="border-b border-[#0B392D]/12 pb-4">
        <h1 className="font-arabic text-2xl font-bold text-[#0B392D] flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#C5A45D]" />
          Immutable Audit Log
        </h1>
        <p className="text-sm text-[#5A6054]">
          Permanent record of business configuration updates, partner changes, journal postings, and
          reversals.
        </p>
      </div>
      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-xs uppercase text-[#5A6054] tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3">Action</th>
                <th className="text-start px-4 py-3">Entity</th>
                <th className="text-start px-4 py-3">Summary</th>
                <th className="text-start px-5 py-3">Actor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-[#5A6054]">
                    No audit events logged yet.
                  </td>
                </tr>
              ) : (
                logs.map((l) => (
                  <tr key={l.id}>
                    <td className="px-5 py-2.5 font-mono text-xs text-[#0B392D] whitespace-nowrap">
                      {l.action}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-[#5A6054] capitalize">
                      {l.entityType.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-2.5 text-[#242820]">{l.summary}</td>
                    <td className="px-5 py-2.5 text-xs text-[#5A6054]">
                      {l.actorEmail} ({l.actorRole})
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
