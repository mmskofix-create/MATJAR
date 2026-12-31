export type PartnershipType = 'musharakah' | 'mudarabah' | 'general';
export type DistributionRule = 'capital_ratio' | 'equal' | 'custom_ratio';
export type CurrencyCode = 'INR' | 'AED' | 'SAR' | 'USD' | 'EUR' | 'GBP' | 'QAR' | 'KWD' | 'OMR';
export type MemberRole = 'owner' | 'accountant' | 'partner';
export type PartnerRole = 'active_partner' | 'capital_provider' | 'mudarib';
export type AccountType = 'asset' | 'liability' | 'equity' | 'income' | 'expense';
export type AccountSubType =
  | 'cash'
  | 'bank'
  | 'receivable'
  | 'payable'
  | 'partner_capital'
  | 'partner_current'
  | 'partner_loan'
  | 'retained_earnings'
  | 'operating'
  | 'other';
export type NormalBalance = 'debit' | 'credit';

export type JournalEntryType =
  | 'capital'
  | 'income'
  | 'expense'
  | 'withdrawal'
  | 'partner_loan'
  | 'loan_repayment'
  | 'profit_allocation'
  | 'loss_allocation'
  | 'settlement'
  | 'transfer'
  | 'opening'
  | 'manual';

export interface PafmsBusiness {
  id: string;
  ownerUid: string;
  name: string;
  registrationNo?: string;
  partnershipType: PartnershipType;
  currency: CurrencyCode;
  startDate: string;
  financialYearStart: string;
  profitRule: DistributionRule;
  lossRule: DistributionRule;
  lockedThroughDate?: string;
  allowNegativeCash: boolean;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PafmsMember {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: MemberRole;
  partnerId?: string;
  createdAt?: unknown;
}

export interface PafmsPartner {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  partnerRole: PartnerRole;
  capitalSharePct: number;
  profitRatioPct: number;
  lossRatioPct: number;
  openingCapital: number;
  joinedDate: string;
  status: 'active' | 'inactive';
  notes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PafmsAccount {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  subType: AccountSubType;
  normalBalance: NormalBalance;
  partnerId?: string;
  openingBalance: number;
  isSystem: boolean;
  active: boolean;
  createdAt?: unknown;
}

export interface JournalLine {
  accountId: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  memo?: string;
}

export interface PafmsJournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  periodKey: string;
  type: JournalEntryType;
  description: string;
  reference?: string;
  paymentMethod?: string;
  category?: string;
  partnerId?: string;
  receiptNote?: string;
  receiptUrl?: string;
  status: 'posted' | 'reversed';
  reversesEntryId?: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  createdByUid: string;
  createdByEmail: string;
  createdAt?: unknown;
}

export interface AllocationShare {
  partnerId: string;
  partnerName: string;
  ratioPct: number;
  amount: number;
}

export interface PafmsDistribution {
  id: string;
  periodKey: string;
  fromDate: string;
  toDate: string;
  kind: 'profit' | 'loss';
  netAmount: number;
  distributedAmount: number;
  retainedAmount: number;
  method: DistributionRule;
  allocations: AllocationShare[];
  journalEntryId: string;
  createdByUid: string;
  createdAt?: unknown;
}

export interface PafmsAuditLog {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  actorUid: string;
  actorEmail: string;
  actorRole: string;
  createdAt?: unknown;
}

export const CURRENCIES: CurrencyCode[] = ['INR', 'AED', 'SAR', 'USD', 'EUR', 'GBP', 'QAR', 'KWD', 'OMR'];
