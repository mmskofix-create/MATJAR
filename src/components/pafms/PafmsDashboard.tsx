import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  Landmark,
  Scale,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import {
  computeMonthlySummary,
  computePartnerSettlement,
  computeTrialBalance,
  getDashboardKpis,
} from '../../pafms/accountingEngine';
import { formatCurrency } from '../../pafms/exportUtils';
import type { PafmsDict } from '../../pafms/pafmsI18n';
import type {
  PafmsAccount,
  PafmsBusiness,
  PafmsDistribution,
  PafmsJournalEntry,
  PafmsPartner,
} from '../../pafms/types';

interface PafmsDashboardProps {
  business: PafmsBusiness;
  partners: PafmsPartner[];
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  distributions: PafmsDistribution[];
  dict: PafmsDict;
  onNavigateTab: (tab: 'vouchers' | 'partners' | 'reports' | 'settlements') => void;
}

const CHART_COLORS = ['#0B392D', '#C5A45D', '#1D5E4C', '#7D6A3A', '#3D7A66', '#A68846'];

export function PafmsDashboard({
  business,
  partners,
  accounts,
  entries,
  distributions,
  dict,
  onNavigateTab,
}: PafmsDashboardProps) {
  const kpis = getDashboardKpis(accounts, entries, partners);
  const trialBalance = computeTrialBalance(accounts, entries);
  const currentYear = Number(business.financialYearStart?.slice(0, 4)) || new Date().getFullYear();
  const monthly = computeMonthlySummary(accounts, entries, currentYear).filter(
    (m) => m.income > 0 || m.expense > 0 || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].includes(m.month)
  );

  const partnerSummaries = partners.map((p) =>
    computePartnerSettlement(p, accounts, entries, distributions)
  );
  const capitalChartData = partnerSummaries
    .filter((ps) => ps.closingCapital > 0)
    .map((ps) => ({
      name: ps.partner.name,
      value: Math.max(0, ps.closingCapital),
    }));

  const recentEntries = entries.slice(0, 8);
  const cur = business.currency;

  const primaryCards = [
    { label: dict.kpi.totalCapital, value: kpis.totalBusinessCapital, icon: Landmark },
    { label: dict.kpi.totalIncome, value: kpis.totalIncome, icon: TrendingUp },
    { label: dict.kpi.totalExpenses, value: kpis.totalExpenses, icon: TrendingDown },
    {
      label: kpis.netResult >= 0 ? dict.kpi.netProfit : dict.kpi.netLoss,
      value: kpis.netResult >= 0 ? kpis.netProfit : kpis.netLoss,
      icon: Scale,
      emphasis: kpis.netResult >= 0 ? 'profit' : 'loss',
    },
  ];

  const secondaryCards = [
    { label: dict.kpi.availableCash, value: kpis.availableCash, icon: Wallet },
    { label: dict.kpi.bankBalance, value: kpis.bankBalance, icon: Banknote },
    { label: dict.kpi.receivables, value: kpis.receivables, icon: ArrowDownRight },
    { label: dict.kpi.payables, value: kpis.payables, icon: ArrowUpRight },
    { label: dict.kpi.partnerInvestments, value: kpis.totalPartnerInvestments, icon: Users },
  ];

  return (
    <div className="space-y-6">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4">
        <div>
          <h1 className="font-arabic text-2xl sm:text-3xl font-bold text-[#0B392D]">
            {business.name}
          </h1>
          <p className="mt-1 text-sm text-[#5A6054] capitalize">
            {business.partnershipType} · {business.currency} · FY {currentYear}
            {business.registrationNo ? ` · ${business.registrationNo}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
          <span
            className={`px-3 py-1.5 rounded border ${
              trialBalance.isBalanced
                ? 'border-[#0B392D]/20 bg-[#0B392D]/5 text-[#0B392D]'
                : 'border-red-700/30 bg-red-50 text-red-800'
            }`}
          >
            Trial Balance: {trialBalance.isBalanced ? dict.common.balanced : dict.common.unbalanced}
          </span>
          <button
            type="button"
            onClick={() => onNavigateTab('vouchers')}
            className="px-4 py-1.5 rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] transition-colors cursor-pointer"
          >
            + New Entry
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {primaryCards.map((card) => {
          const Icon = card.icon;
          const isLoss = card.emphasis === 'loss';
          const isProfit = card.emphasis === 'profit';
          return (
            <div
              key={card.label}
              className="rounded-lg border border-[#0B392D]/12 bg-white p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[#5A6054]">
                <span className="text-xs font-medium uppercase tracking-wider">{card.label}</span>
                <Icon className={`h-4 w-4 ${isLoss ? 'text-red-700' : 'text-[#C5A45D]'}`} />
              </div>
              <div
                className={`mt-3 text-2xl font-semibold tabular-nums tracking-tight ${
                  isLoss ? 'text-red-800' : isProfit ? 'text-[#0B392D]' : 'text-[#242820]'
                }`}
              >
                {formatCurrency(card.value, cur)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Secondary Liquidity & Balances Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {secondaryCards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-lg border border-[#0B392D]/10 bg-[#FCFBF7] px-4 py-3.5"
            >
              <div className="flex items-center gap-1.5 text-xs text-[#5A6054]">
                <Icon className="h-3.5 w-3.5 text-[#0B392D]/70 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
              <div className="mt-1.5 text-base font-semibold tabular-nums text-[#0B392D]">
                {formatCurrency(item.value, cur)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-lg border border-[#0B392D]/12 bg-white p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
              Income vs Expenses ({currentYear})
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('reports')}
              className="text-xs font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 cursor-pointer"
            >
              Full P&amp;L
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,57,45,0.08)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5A6054' }} />
                <YAxis tick={{ fontSize: 11, fill: '#5A6054' }} width={64} />
                <Tooltip
                  formatter={(value: unknown) => formatCurrency(Number(value) || 0, cur)}
                  contentStyle={{
                    borderColor: 'rgba(11,57,45,0.18)',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="income" name="Income" fill="#0B392D" radius={[3, 3, 0, 0]} />
                <Bar dataKey="expense" name="Expenses" fill="#C5A45D" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-[#0B392D]/12 bg-white p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
              Partner Capital Share
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('partners')}
              className="text-xs font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 cursor-pointer"
            >
              Manage
            </button>
          </div>
          {capitalChartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-sm text-[#5A6054]">
              {dict.common.noData}
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={capitalChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={2}
                  >
                    {capitalChartData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: unknown) => formatCurrency(Number(value) || 0, cur)}
                    contentStyle={{ borderColor: 'rgba(11,57,45,0.18)', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Partner Financial Summaries */}
      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#0B392D]/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
            Partner Financial Summary
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('settlements')}
            className="text-xs font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 cursor-pointer"
          >
            Settlements
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-[#5A6054] text-xs uppercase tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3 font-medium">Partner</th>
                <th className="text-start px-4 py-3 font-medium">Role</th>
                <th className="text-end px-4 py-3 font-medium">Capital %</th>
                <th className="text-end px-4 py-3 font-medium">Profit %</th>
                <th className="text-end px-4 py-3 font-medium">Withdrawals</th>
                <th className="text-end px-4 py-3 font-medium">Loan Bal.</th>
                <th className="text-end px-5 py-3 font-medium">Closing Capital</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {partnerSummaries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-[#5A6054]">
                    {dict.common.noData}
                  </td>
                </tr>
              ) : (
                partnerSummaries.map((ps) => (
                  <tr key={ps.partner.id} className="hover:bg-[#FCFBF7]/70">
                    <td className="px-5 py-3 font-medium text-[#0B392D]">{ps.partner.name}</td>
                    <td className="px-4 py-3 text-[#5A6054] capitalize">
                      {ps.partner.partnerRole.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums">
                      {ps.partner.capitalSharePct.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums">
                      {ps.partner.profitRatioPct.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums">
                      {formatCurrency(ps.withdrawals, cur)}
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums">
                      {formatCurrency(ps.loansBalance, cur)}
                    </td>
                    <td className="px-5 py-3 text-end font-semibold tabular-nums text-[#0B392D]">
                      {formatCurrency(ps.closingCapital, cur)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#0B392D]/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
            Recent Journal Transactions
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('vouchers')}
            className="text-xs font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 cursor-pointer"
          >
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-[#5A6054] text-xs uppercase tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3 font-medium">Voucher</th>
                <th className="text-start px-4 py-3 font-medium">{dict.common.date}</th>
                <th className="text-start px-4 py-3 font-medium">Type</th>
                <th className="text-start px-4 py-3 font-medium">{dict.common.description}</th>
                <th className="text-end px-5 py-3 font-medium">{dict.common.amount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {recentEntries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-[#5A6054]">
                    {dict.common.noData}
                  </td>
                </tr>
              ) : (
                recentEntries.map((je) => (
                  <tr
                    key={je.id}
                    className={`hover:bg-[#FCFBF7]/70 ${je.status === 'reversed' ? 'opacity-55 line-through' : ''}`}
                  >
                    <td className="px-5 py-3 font-mono text-xs text-[#0B392D] whitespace-nowrap">
                      {je.entryNumber}
                    </td>
                    <td className="px-4 py-3 text-[#5A6054] whitespace-nowrap tabular-nums">
                      {je.date}
                    </td>
                    <td className="px-4 py-3 capitalize text-[#5A6054] whitespace-nowrap">
                      {je.type.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3 text-[#242820]">{je.description}</td>
                    <td className="px-5 py-3 text-end font-semibold tabular-nums whitespace-nowrap text-[#0B392D]">
                      {formatCurrency(je.totalDebit, cur)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Double-Entry Note */}
      <p className="text-xs text-[#5A6054] border-t border-[#0B392D]/10 pt-4">
        {dict.rulesNote}
      </p>
    </div>
  );
}
