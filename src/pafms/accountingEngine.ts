import type {
  AccountType,
  AllocationShare,
  DistributionRule,
  JournalLine,
  PafmsAccount,
  PafmsBusiness,
  PafmsDistribution,
  PafmsJournalEntry,
  PafmsPartner,
} from './types';

export function roundMoney(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

/**
 * Largest-remainder residual allocation ensuring distributed shares sum
 * strictly to `total` with zero rounding drift.
 */
export function allocateWithResidual(
  total: number,
  items: { partnerId: string; partnerName: string; ratioPct: number }[]
): AllocationShare[] {
  const safeTotal = roundMoney(Math.max(0, total));
  const totalPct = items.reduce((s, i) => s + i.ratioPct, 0);
  if (items.length === 0 || totalPct <= 0 || safeTotal === 0) {
    return items.map((i) => ({ ...i, amount: 0 }));
  }

  const totalCents = Math.round(safeTotal * 100);
  const raw = items.map((item, idx) => {
    const exact = (totalCents * item.ratioPct) / totalPct;
    const floor = Math.floor(exact);
    return { item, idx, floor, remainder: exact - floor };
  });

  const used = raw.reduce((s, r) => s + r.floor, 0);
  let left = totalCents - used;
  const sorted = [...raw].sort((a, b) => b.remainder - a.remainder);
  for (let i = 0; i < sorted.length && left > 0; i += 1) {
    sorted[i].floor += 1;
    left -= 1;
  }

  return raw.map((r) => ({
    partnerId: r.item.partnerId,
    partnerName: r.item.partnerName,
    ratioPct: roundMoney(r.item.ratioPct),
    amount: roundMoney(r.floor / 100),
  }));
}

export function validateBalancedLines(lines: JournalLine[]): {
  valid: boolean;
  totalDebit: number;
  totalCredit: number;
  error?: string;
} {
  if (lines.length < 2) {
    return { valid: false, totalDebit: 0, totalCredit: 0, error: 'At least two journal lines (debit and credit) are required.' };
  }
  let dr = 0;
  let cr = 0;
  for (const line of lines) {
    const d = roundMoney(Number(line.debit) || 0);
    const c = roundMoney(Number(line.credit) || 0);
    if (d < 0 || c < 0) {
      return { valid: false, totalDebit: 0, totalCredit: 0, error: 'Debit and credit amounts cannot be negative.' };
    }
    if (d > 0 && c > 0) {
      return { valid: false, totalDebit: 0, totalCredit: 0, error: 'A single line cannot contain both debit and credit.' };
    }
    if (!line.accountId) {
      return { valid: false, totalDebit: 0, totalCredit: 0, error: 'Every line must reference a valid account.' };
    }
    dr = roundMoney(dr + d);
    cr = roundMoney(cr + c);
  }
  if (dr <= 0 || cr <= 0) {
    return { valid: false, totalDebit: dr, totalCredit: cr, error: 'Entry total must be greater than zero.' };
  }
  if (Math.abs(dr - cr) > 0.005) {
    return { valid: false, totalDebit: dr, totalCredit: cr, error: `Entry is unbalanced: Dr ${dr.toFixed(2)} ≠ Cr ${cr.toFixed(2)}.` };
  }
  return { valid: true, totalDebit: dr, totalCredit: cr };
}

export function buildDefaultChartOfAccounts(): Omit<PafmsAccount, 'createdAt'>[] {
  return [
    { id: 'acc-1010', code: '1010', name: 'Cash on Hand', type: 'asset', subType: 'cash', normalBalance: 'debit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-1020', code: '1020', name: 'Bank Account', type: 'asset', subType: 'bank', normalBalance: 'debit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-1100', code: '1100', name: 'Accounts Receivable', type: 'asset', subType: 'receivable', normalBalance: 'debit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-1200', code: '1200', name: 'Inventory / Merchandise', type: 'asset', subType: 'other', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-1500', code: '1500', name: 'Equipment & Fixed Assets', type: 'asset', subType: 'other', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-2010', code: '2010', name: 'Accounts Payable', type: 'liability', subType: 'payable', normalBalance: 'credit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-2100', code: '2100', name: 'Accrued Expenses Payable', type: 'liability', subType: 'payable', normalBalance: 'credit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-3900', code: '3900', name: 'Retained / Undistributed Profit', type: 'equity', subType: 'retained_earnings', normalBalance: 'credit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-4010', code: '4010', name: 'Sales Revenue', type: 'income', subType: 'operating', normalBalance: 'credit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-4020', code: '4020', name: 'Service & Commission Income', type: 'income', subType: 'operating', normalBalance: 'credit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-4090', code: '4090', name: 'Other Business Income', type: 'income', subType: 'other', normalBalance: 'credit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-5010', code: '5010', name: 'Cost of Goods Sold', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: true, active: true },
    { id: 'acc-5100', code: '5100', name: 'Salaries & Wages', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-5200', code: '5200', name: 'Rent & Premises', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-5300', code: '5300', name: 'Utilities & Communications', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-5400', code: '5400', name: 'Logistics & Delivery', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-5500', code: '5500', name: 'Marketing & Promotion', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: false, active: true },
    { id: 'acc-5900', code: '5900', name: 'General Operating Expense', type: 'expense', subType: 'operating', normalBalance: 'debit', openingBalance: 0, isSystem: true, active: true },
  ];
}

export function buildPartnerAccounts(partnerId: string, partnerName: string, index: number): Omit<PafmsAccount, 'createdAt'>[] {
  const suffix = String(index + 1).padStart(2, '0');
  const safeId = partnerId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
  return [
    {
      id: `acc-cap-${safeId}`,
      code: `31${suffix}`,
      name: `${partnerName} — Capital Account`,
      type: 'equity',
      subType: 'partner_capital',
      normalBalance: 'credit',
      partnerId,
      openingBalance: 0,
      isSystem: true,
      active: true,
    },
    {
      id: `acc-cur-${safeId}`,
      code: `32${suffix}`,
      name: `${partnerName} — Current / Drawings Account`,
      type: 'equity',
      subType: 'partner_current',
      normalBalance: 'credit',
      partnerId,
      openingBalance: 0,
      isSystem: true,
      active: true,
    },
    {
      id: `acc-loan-${safeId}`,
      code: `22${suffix}`,
      name: `${partnerName} — Partner Loan Account`,
      type: 'liability',
      subType: 'partner_loan',
      normalBalance: 'credit',
      partnerId,
      openingBalance: 0,
      isSystem: true,
      active: true,
    },
  ];
}

export interface AccountBalance {
  account: PafmsAccount;
  debitTotal: number;
  creditTotal: number;
  /** Positive in account's normal direction */
  netBalance: number;
  /** Standard accounting trial balance side */
  tbDebit: number;
  tbCredit: number;
}

export function filterActiveEntries(
  entries: PafmsJournalEntry[],
  fromDate?: string,
  toDate?: string
): PafmsJournalEntry[] {
  return entries.filter((e) => {
    if (e.status === 'reversed' || e.reversesEntryId) return false;
    if (fromDate && e.date < fromDate) return false;
    if (toDate && e.date > toDate) return false;
    return true;
  });
}

export function computeAccountBalances(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  fromDate?: string,
  toDate?: string
): AccountBalance[] {
  const active = filterActiveEntries(entries, fromDate, toDate);
  const map = new Map<string, { dr: number; cr: number }>();

  for (const acc of accounts) {
    const ob = roundMoney(acc.openingBalance || 0);
    if (!fromDate && ob !== 0) {
      map.set(acc.id, {
        dr: acc.normalBalance === 'debit' ? Math.max(ob, 0) : Math.max(-ob, 0),
        cr: acc.normalBalance === 'credit' ? Math.max(ob, 0) : Math.max(-ob, 0),
      });
    } else {
      map.set(acc.id, { dr: 0, cr: 0 });
    }
  }

  for (const entry of active) {
    for (const line of entry.lines) {
      const prev = map.get(line.accountId) || { dr: 0, cr: 0 };
      prev.dr = roundMoney(prev.dr + (Number(line.debit) || 0));
      prev.cr = roundMoney(prev.cr + (Number(line.credit) || 0));
      map.set(line.accountId, prev);
    }
  }

  return accounts
    .map((account) => {
      const sums = map.get(account.id) || { dr: 0, cr: 0 };
      const diff = roundMoney(sums.dr - sums.cr);
      const netBalance = account.normalBalance === 'debit' ? diff : roundMoney(-diff);
      return {
        account,
        debitTotal: sums.dr,
        creditTotal: sums.cr,
        netBalance,
        tbDebit: diff > 0 ? diff : 0,
        tbCredit: diff < 0 ? roundMoney(-diff) : 0,
      };
    })
    .sort((a, b) => a.account.code.localeCompare(b.account.code));
}

export function computeTrialBalance(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  toDate?: string
) {
  const rows = computeAccountBalances(accounts, entries, undefined, toDate).filter(
    (r) => r.tbDebit > 0 || r.tbCredit > 0 || r.debitTotal > 0 || r.creditTotal > 0
  );
  const totalDebit = roundMoney(rows.reduce((s, r) => s + r.tbDebit, 0));
  const totalCredit = roundMoney(rows.reduce((s, r) => s + r.tbCredit, 0));
  return {
    rows,
    totalDebit,
    totalCredit,
    isBalanced: Math.abs(totalDebit - totalCredit) < 0.01,
  };
}

export function computeProfitAndLoss(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  fromDate?: string,
  toDate?: string
) {
  // Exclude profit/loss allocation closing entries so operational P&L remains pure
  const operationalEntries = entries.filter(
    (e) => e.type !== 'profit_allocation' && e.type !== 'loss_allocation'
  );
  const balances = computeAccountBalances(accounts, operationalEntries, fromDate, toDate);
  const incomeRows = balances.filter((b) => b.account.type === 'income' && b.netBalance !== 0);
  const expenseRows = balances.filter((b) => b.account.type === 'expense' && b.netBalance !== 0);
  const totalIncome = roundMoney(incomeRows.reduce((s, r) => s + r.netBalance, 0));
  const totalExpenses = roundMoney(expenseRows.reduce((s, r) => s + r.netBalance, 0));
  const netResult = roundMoney(totalIncome - totalExpenses);
  return {
    incomeRows,
    expenseRows,
    totalIncome,
    totalExpenses,
    netProfit: netResult > 0 ? netResult : 0,
    netLoss: netResult < 0 ? roundMoney(-netResult) : 0,
    netResult,
  };
}

export function computeBalanceSheet(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  asOfDate?: string
) {
  const allBalances = computeAccountBalances(accounts, entries, undefined, asOfDate);
  const assets = allBalances.filter((b) => b.account.type === 'asset' && b.netBalance !== 0);
  const liabilities = allBalances.filter((b) => b.account.type === 'liability' && b.netBalance !== 0);
  const equityAccounts = allBalances.filter((b) => b.account.type === 'equity' && b.netBalance !== 0);

  // Include undistributed current income/expense net into Equity so A = L + E balances strictly
  const incomeSum = roundMoney(
    allBalances.filter((b) => b.account.type === 'income').reduce((s, r) => s + r.netBalance, 0)
  );
  const expenseSum = roundMoney(
    allBalances.filter((b) => b.account.type === 'expense').reduce((s, r) => s + r.netBalance, 0)
  );
  const currentPeriodEarnings = roundMoney(incomeSum - expenseSum);

  const totalAssets = roundMoney(assets.reduce((s, r) => s + r.netBalance, 0));
  const totalLiabilities = roundMoney(liabilities.reduce((s, r) => s + r.netBalance, 0));
  const totalEquityAccounts = roundMoney(equityAccounts.reduce((s, r) => s + r.netBalance, 0));
  const totalEquity = roundMoney(totalEquityAccounts + currentPeriodEarnings);
  const totalLiabilitiesAndEquity = roundMoney(totalLiabilities + totalEquity);

  return {
    assets,
    liabilities,
    equityAccounts,
    currentPeriodEarnings,
    totalAssets,
    totalLiabilities,
    totalEquity,
    totalLiabilitiesAndEquity,
    isBalanced: Math.abs(totalAssets - totalLiabilitiesAndEquity) < 0.01,
  };
}

export interface LedgerRow {
  entryId: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  type: string;
  debit: number;
  credit: number;
  balance: number;
}

export function computeGeneralLedger(account: PafmsAccount, entries: PafmsJournalEntry[]): LedgerRow[] {
  const active = filterActiveEntries(entries).sort((a, b) =>
    a.date === b.date ? a.entryNumber.localeCompare(b.entryNumber) : a.date.localeCompare(b.date)
  );
  let running = roundMoney(account.openingBalance || 0);
  const rows: LedgerRow[] = [];

  for (const entry of active) {
    for (const line of entry.lines) {
      if (line.accountId !== account.id) continue;
      const dr = roundMoney(Number(line.debit) || 0);
      const cr = roundMoney(Number(line.credit) || 0);
      const delta = account.normalBalance === 'debit' ? dr - cr : cr - dr;
      running = roundMoney(running + delta);
      rows.push({
        entryId: entry.id,
        entryNumber: entry.entryNumber,
        date: entry.date,
        description: line.memo ? `${entry.description} — ${line.memo}` : entry.description,
        reference: entry.reference || '',
        type: entry.type,
        debit: dr,
        credit: cr,
        balance: running,
      });
    }
  }
  return rows;
}

export function computeCashFlow(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  fromDate?: string,
  toDate?: string
) {
  const cashIds = new Set(
    accounts.filter((a) => a.subType === 'cash' || a.subType === 'bank').map((a) => a.id)
  );
  const active = filterActiveEntries(entries, fromDate, toDate);
  let operating = 0;
  let investing = 0;
  let financing = 0;

  for (const entry of active) {
    if (entry.type === 'transfer') continue; // Internal cash <-> bank transfer has zero net cash flow
    const netCashDelta = entry.lines
      .filter((l) => cashIds.has(l.accountId))
      .reduce((s, l) => s + (Number(l.debit) || 0) - (Number(l.credit) || 0), 0);
    if (Math.abs(netCashDelta) < 0.005) continue;

    if (
      entry.type === 'opening' ||
      entry.type === 'capital' ||
      entry.type === 'withdrawal' ||
      entry.type === 'partner_loan' ||
      entry.type === 'loan_repayment' ||
      entry.type === 'settlement'
    ) {
      financing = roundMoney(financing + netCashDelta);
    } else if (entry.lines.some((l) => l.accountCode.startsWith('15'))) {
      investing = roundMoney(investing + netCashDelta);
    } else {
      operating = roundMoney(operating + netCashDelta);
    }
  }

  return {
    operating: roundMoney(operating),
    investing: roundMoney(investing),
    financing: roundMoney(financing),
    netCashChange: roundMoney(operating + investing + financing),
  };
}

export interface PartnerSettlementSummary {
  partner: PafmsPartner;
  openingCapital: number;
  additionalInvestments: number;
  allocatedProfits: number;
  allocatedLosses: number;
  withdrawals: number;
  loansBalance: number;
  currentAccountBalance: number;
  closingCapital: number;
  amountPayableOrReceivable: number;
}

export function computePartnerSettlement(
  partner: PafmsPartner,
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  distributions: PafmsDistribution[]
): PartnerSettlementSummary {
  const active = filterActiveEntries(entries);
  const capAcc = accounts.find((a) => a.subType === 'partner_capital' && a.partnerId === partner.id);
  const curAcc = accounts.find((a) => a.subType === 'partner_current' && a.partnerId === partner.id);
  const loanAcc = accounts.find((a) => a.subType === 'partner_loan' && a.partnerId === partner.id);

  let additionalInvestments = 0;
  let withdrawals = 0;
  let loansBalance = roundMoney(loanAcc?.openingBalance || 0);

  for (const entry of active) {
    for (const line of entry.lines) {
      const dr = Number(line.debit) || 0;
      const cr = Number(line.credit) || 0;
      if (capAcc && line.accountId === capAcc.id) {
        if (entry.type === 'capital') additionalInvestments = roundMoney(additionalInvestments + cr - dr);
      }
      if (curAcc && line.accountId === curAcc.id) {
        if (entry.type === 'withdrawal') withdrawals = roundMoney(withdrawals + dr - cr);
      }
      if (loanAcc && line.accountId === loanAcc.id) {
        loansBalance = roundMoney(loansBalance + cr - dr);
      }
    }
  }

  let allocatedProfits = 0;
  let allocatedLosses = 0;
  for (const dist of distributions) {
    const share = dist.allocations.find((a) => a.partnerId === partner.id);
    if (!share) continue;
    if (dist.kind === 'profit') allocatedProfits = roundMoney(allocatedProfits + share.amount);
    else allocatedLosses = roundMoney(allocatedLosses + share.amount);
  }

  const openingCapital = roundMoney(partner.openingCapital || 0);
  const currentAccountBalance = roundMoney(allocatedProfits - allocatedLosses - withdrawals);
  const closingCapital = roundMoney(openingCapital + additionalInvestments + currentAccountBalance);
  const amountPayableOrReceivable = roundMoney(currentAccountBalance + loansBalance);

  return {
    partner,
    openingCapital,
    additionalInvestments,
    allocatedProfits,
    allocatedLosses,
    withdrawals,
    loansBalance,
    currentAccountBalance,
    closingCapital,
    amountPayableOrReceivable,
  };
}

export function computeMonthlySummary(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  year: number
) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const active = filterActiveEntries(entries).filter(
    (e) => e.date.startsWith(String(year)) && e.type !== 'profit_allocation' && e.type !== 'loss_allocation'
  );
  const typeById = new Map<string, AccountType>(accounts.map((a) => [a.id, a.type]));

  return months.map((label, idx) => {
    const prefix = `${year}-${String(idx + 1).padStart(2, '0')}`;
    let income = 0;
    let expense = 0;
    for (const entry of active) {
      if (!entry.date.startsWith(prefix)) continue;
      for (const line of entry.lines) {
        const type = typeById.get(line.accountId);
        if (type === 'income') income = roundMoney(income + (line.credit || 0) - (line.debit || 0));
        if (type === 'expense') expense = roundMoney(expense + (line.debit || 0) - (line.credit || 0));
      }
    }
    return { month: label, income, expense, net: roundMoney(income - expense) };
  });
}

export function validateIslamicDistribution(
  business: PafmsBusiness,
  kind: 'profit' | 'loss',
  method: DistributionRule,
  partners: PafmsPartner[]
): { ok: boolean; ratios: { partnerId: string; partnerName: string; ratioPct: number }[]; error?: string } {
  const activePartners = partners.filter((p) => p.status === 'active');
  if (activePartners.length === 0) {
    return { ok: false, ratios: [], error: 'Add at least one active partner before distributing.' };
  }

  // Islamic Jurisprudence Rule Enforcement
  if (business.partnershipType === 'musharakah' && kind === 'loss' && method !== 'capital_ratio') {
    return {
      ok: false,
      ratios: [],
      error: 'Under Musharakah rules, financial losses must be shared strictly in proportion to capital contribution ratio.',
    };
  }

  if (business.partnershipType === 'mudarabah' && kind === 'loss') {
    const capitalProviders = activePartners.filter((p) => p.partnerRole !== 'mudarib');
    const totalCap = capitalProviders.reduce((s, p) => s + p.capitalSharePct, 0);
    if (capitalProviders.length === 0 || totalCap <= 0) {
      return { ok: false, ratios: [], error: 'Mudarabah requires at least one capital provider (Rabb al-Mal) to absorb financial loss.' };
    }
    return {
      ok: true,
      ratios: capitalProviders.map((p) => ({
        partnerId: p.id,
        partnerName: p.name,
        ratioPct: roundMoney((p.capitalSharePct / totalCap) * 100),
      })),
    };
  }

  let rawRatios: { partnerId: string; partnerName: string; ratioPct: number }[] = [];
  if (method === 'equal') {
    const each = 100 / activePartners.length;
    rawRatios = activePartners.map((p) => ({ partnerId: p.id, partnerName: p.name, ratioPct: each }));
  } else if (method === 'capital_ratio') {
    rawRatios = activePartners.map((p) => ({
      partnerId: p.id,
      partnerName: p.name,
      ratioPct: p.capitalSharePct,
    }));
  } else {
    rawRatios = activePartners.map((p) => ({
      partnerId: p.id,
      partnerName: p.name,
      ratioPct: kind === 'profit' ? p.profitRatioPct : p.lossRatioPct,
    }));
  }

  const sum = roundMoney(rawRatios.reduce((s, r) => s + r.ratioPct, 0));
  if (Math.abs(sum - 100) > 0.05) {
    return {
      ok: false,
      ratios: rawRatios,
      error: `Distribution percentages must total 100% (currently ${sum.toFixed(2)}%).`,
    };
  }

  return { ok: true, ratios: rawRatios };
}

export function getDashboardKpis(
  accounts: PafmsAccount[],
  entries: PafmsJournalEntry[],
  partners: PafmsPartner[]
) {
  const balances = computeAccountBalances(accounts, entries);
  const pnl = computeProfitAndLoss(accounts, entries);
  const availableCash = roundMoney(
    balances.filter((b) => b.account.subType === 'cash').reduce((s, r) => s + r.netBalance, 0)
  );
  const bankBalance = roundMoney(
    balances.filter((b) => b.account.subType === 'bank').reduce((s, r) => s + r.netBalance, 0)
  );
  const receivables = roundMoney(
    balances.filter((b) => b.account.subType === 'receivable').reduce((s, r) => s + r.netBalance, 0)
  );
  const payables = roundMoney(
    balances.filter((b) => b.account.subType === 'payable').reduce((s, r) => s + r.netBalance, 0)
  );
  const partnerCapital = roundMoney(
    balances.filter((b) => b.account.subType === 'partner_capital').reduce((s, r) => s + r.netBalance, 0)
  );
  const openingSum = roundMoney(partners.reduce((s, p) => s + (p.openingCapital || 0), 0));

  return {
    totalBusinessCapital: partnerCapital > 0 ? partnerCapital : openingSum,
    totalPartnerInvestments: partnerCapital,
    totalIncome: pnl.totalIncome,
    totalExpenses: pnl.totalExpenses,
    netProfit: pnl.netProfit,
    netLoss: pnl.netLoss,
    netResult: pnl.netResult,
    availableCash,
    bankBalance,
    receivables,
    payables,
  };
}
