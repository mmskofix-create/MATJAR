import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpenCheck,
  Building2,
  ClipboardList,
  FileBarChart2,
  Handshake,
  LayoutDashboard,
  ListTree,
  LogIn,
  LogOut,
  Menu,
  PieChart,
  ReceiptText,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PafmsDashboard } from '../components/pafms/PafmsDashboard';
import {
  AccountsView,
  BusinessesView,
  PartnersView,
} from '../components/pafms/PafmsSetupViews';
import {
  AuditLogView,
  ProfitLossDistView,
  ReportsView,
  SettlementsView,
} from '../components/pafms/PafmsStatements';
import { LedgerView, VouchersView } from '../components/pafms/PafmsTransactions';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  buildDefaultChartOfAccounts,
  buildPartnerAccounts,
  roundMoney,
} from '../pafms/accountingEngine';
import { pafmsI18n } from '../pafms/pafmsI18n';
import {
  addBusinessMember,
  createPafmsBusiness,
  fetchBusinessBundle,
  fetchOwnedBusinesses,
  postJournalEntry,
  recordDistribution,
  reverseJournalEntry,
  savePafmsAccount,
  savePafmsPartner,
  seedSampleBusinessToFirestore,
  updatePafmsBusiness,
} from '../pafms/pafmsService';
import { buildSampleWorkspace } from '../pafms/sampleData';
import type {
  PafmsAccount,
  PafmsAuditLog,
  PafmsBusiness,
  PafmsDistribution,
  PafmsJournalEntry,
  PafmsMember,
  PafmsPartner,
} from '../pafms/types';
import type { Language } from '../types/matjar';

type TabKey =
  | 'dashboard'
  | 'businesses'
  | 'partners'
  | 'vouchers'
  | 'accounts'
  | 'ledger'
  | 'profitLoss'
  | 'settlements'
  | 'reports'
  | 'audit';

const DEMO_STORAGE_KEY = 'matjar_pafms_demo_v1';

interface DemoStore {
  businesses: PafmsBusiness[];
  partnersByBiz: Record<string, PafmsPartner[]>;
  accountsByBiz: Record<string, PafmsAccount[]>;
  entriesByBiz: Record<string, PafmsJournalEntry[]>;
  distributionsByBiz: Record<string, PafmsDistribution[]>;
  auditByBiz: Record<string, PafmsAuditLog[]>;
  membersByBiz: Record<string, PafmsMember[]>;
}

function loadInitialDemo(): DemoStore {
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoStore;
      if (Array.isArray(parsed.businesses) && parsed.businesses.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  const sample = buildSampleWorkspace();
  return {
    businesses: [sample.business],
    partnersByBiz: { [sample.business.id]: sample.partners },
    accountsByBiz: { [sample.business.id]: sample.accounts },
    entriesByBiz: { [sample.business.id]: sample.entries },
    distributionsByBiz: { [sample.business.id]: sample.distributions },
    auditByBiz: { [sample.business.id]: sample.auditLogs },
    membersByBiz: {
      [sample.business.id]: [
        {
          id: 'demo-user',
          uid: 'demo-user',
          email: 'demo@matjar.local',
          displayName: 'Demo Owner',
          role: 'owner',
        },
      ],
    },
  };
}

export function PafmsPage() {
  const { lang, setLang } = useLanguage();
  const { user, authReady, signInWithGoogle, logOut } = useAuth();
  const dict = pafmsI18n[lang];

  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Mode: live Firestore when authenticated with email_verified, otherwise local sample sandbox
  const isDemoMode = !user;

  const [demoStore, setDemoStore] = useState<DemoStore>(() => loadInitialDemo());
  const [cloudBusinesses, setCloudBusinesses] = useState<PafmsBusiness[]>([]);
  const [activeBizId, setActiveBizId] = useState<string>('');
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);

  // Active business loaded collections (used for cloud mode)
  const [cloudPartners, setCloudPartners] = useState<PafmsPartner[]>([]);
  const [cloudAccounts, setCloudAccounts] = useState<PafmsAccount[]>([]);
  const [cloudEntries, setCloudEntries] = useState<PafmsJournalEntry[]>([]);
  const [cloudDistributions, setCloudDistributions] = useState<PafmsDistribution[]>([]);
  const [cloudAuditLogs, setCloudAuditLogs] = useState<PafmsAuditLog[]>([]);
  const [cloudMembers, setCloudMembers] = useState<PafmsMember[]>([]);

  // Persist demo store
  useEffect(() => {
    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoStore));
    } catch {
      // ignore quota issues
    }
  }, [demoStore]);

  const loadCloudBundle = useCallback(async (bizId: string) => {
    if (!bizId) return;
    setLoadingCloud(true);
    setCloudError(null);
    try {
      const bundle = await fetchBusinessBundle(bizId);
      setCloudPartners(bundle.partners);
      setCloudAccounts(bundle.accounts);
      setCloudEntries(bundle.entries);
      setCloudDistributions(bundle.distributions);
      setCloudAuditLogs(bundle.auditLogs);
      setCloudMembers(bundle.members);
    } catch (err) {
      setCloudError(err instanceof Error ? err.message : 'Unable to load business records.');
    } finally {
      setLoadingCloud(false);
    }
  }, []);

  const refreshCloudBusinesses = useCallback(
    async (selectId?: string) => {
      if (!user) return;
      setLoadingCloud(true);
      setCloudError(null);
      try {
        const list = await fetchOwnedBusinesses(user.uid);
        setCloudBusinesses(list);
        const target = selectId || (list.some((b) => b.id === activeBizId) ? activeBizId : list[0]?.id || '');
        setActiveBizId(target);
        if (target) {
          await loadCloudBundle(target);
        }
      } catch (err) {
        setCloudError(err instanceof Error ? err.message : 'Unable to load businesses.');
      } finally {
        setLoadingCloud(false);
      }
    },
    [user, activeBizId, loadCloudBundle]
  );

  useEffect(() => {
    if (authReady && user) {
      refreshCloudBusinesses();
    } else if (authReady && !user) {
      setActiveBizId((prev) =>
        demoStore.businesses.some((b) => b.id === prev) ? prev : demoStore.businesses[0]?.id || ''
      );
    }
  }, [authReady, user]); // eslint-disable-line react-hooks/exhaustive-deps

  const businesses = isDemoMode ? demoStore.businesses : cloudBusinesses;
  const activeBusiness =
    businesses.find((b) => b.id === activeBizId) || businesses[0] || null;
  const currentBizId = activeBusiness?.id || '';

  const partners = isDemoMode ? demoStore.partnersByBiz[currentBizId] || [] : cloudPartners;
  const accounts = isDemoMode ? demoStore.accountsByBiz[currentBizId] || [] : cloudAccounts;
  const entries = isDemoMode ? demoStore.entriesByBiz[currentBizId] || [] : cloudEntries;
  const distributions = isDemoMode
    ? demoStore.distributionsByBiz[currentBizId] || []
    : cloudDistributions;
  const auditLogs = isDemoMode ? demoStore.auditByBiz[currentBizId] || [] : cloudAuditLogs;
  const members = isDemoMode ? demoStore.membersByBiz[currentBizId] || [] : cloudMembers;

  const actor = {
    uid: user?.uid || 'demo-user',
    email: user?.email || 'demo@matjar.local',
    role: 'owner',
  };

  const appendDemoLog = (
    store: DemoStore,
    bizId: string,
    action: string,
    entityType: string,
    entityId: string,
    summary: string
  ): DemoStore => ({
    ...store,
    auditByBiz: {
      ...store.auditByBiz,
      [bizId]: [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          action,
          entityType,
          entityId,
          summary,
          actorUid: actor.uid,
          actorEmail: actor.email,
          actorRole: actor.role,
        },
        ...(store.auditByBiz[bizId] || []),
      ],
    },
  });

  // Action handlers (dual Firestore / Demo)
  const handleSelectBusiness = async (id: string) => {
    setActiveBizId(id);
    if (!isDemoMode) {
      await loadCloudBundle(id);
    }
  };

  const handleCreateBusiness = async (
    payload: Omit<PafmsBusiness, 'id' | 'ownerUid' | 'createdAt' | 'updatedAt'>
  ) => {
    if (isDemoMode) {
      const id = `biz-${Date.now()}`;
      const newBiz: PafmsBusiness = { ...payload, id, ownerUid: actor.uid };
      const defaultAccs = buildDefaultChartOfAccounts().map((a) => ({ ...a }));
      setDemoStore((prev) =>
        appendDemoLog(
          {
            ...prev,
            businesses: [...prev.businesses, newBiz],
            partnersByBiz: { ...prev.partnersByBiz, [id]: [] },
            accountsByBiz: { ...prev.accountsByBiz, [id]: defaultAccs },
            entriesByBiz: { ...prev.entriesByBiz, [id]: [] },
            distributionsByBiz: { ...prev.distributionsByBiz, [id]: [] },
            membersByBiz: {
              ...prev.membersByBiz,
              [id]: [
                {
                  id: actor.uid,
                  uid: actor.uid,
                  email: actor.email,
                  displayName: 'Demo Owner',
                  role: 'owner',
                },
              ],
            },
          },
          id,
          'CREATE_BUSINESS',
          'business',
          id,
          `Created ${payload.name} (${payload.partnershipType}, ${payload.currency})`
        )
      );
      setActiveBizId(id);
      return;
    }
    const id = await createPafmsBusiness(
      actor.uid,
      actor.email,
      user?.displayName || 'Owner',
      payload
    );
    await refreshCloudBusinesses(id);
  };

  const handleUpdateBusiness = async (
    patch: Partial<
      Pick<
        PafmsBusiness,
        | 'name'
        | 'registrationNo'
        | 'partnershipType'
        | 'currency'
        | 'startDate'
        | 'financialYearStart'
        | 'profitRule'
        | 'lossRule'
        | 'lockedThroughDate'
        | 'allowNegativeCash'
      >
    >
  ) => {
    if (!currentBizId) return;
    if (isDemoMode) {
      setDemoStore((prev) =>
        appendDemoLog(
          {
            ...prev,
            businesses: prev.businesses.map((b) => (b.id === currentBizId ? { ...b, ...patch } : b)),
          },
          currentBizId,
          'UPDATE_BUSINESS',
          'business',
          currentBizId,
          'Updated business controls / period lock settings'
        )
      );
      return;
    }
    await updatePafmsBusiness(currentBizId, patch, actor);
    await refreshCloudBusinesses(currentBizId);
  };

  const handleSavePartner = async (
    partner: Omit<PafmsPartner, 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => {
    if (!currentBizId) return;
    if (isDemoMode) {
      const id = isNew ? `ptr-${Date.now()}` : partner.id;
      const saved: PafmsPartner = { ...partner, id };
      const idx = partners.length;
      const extraAccs = isNew
        ? buildPartnerAccounts(id, partner.name, idx).map((a) => ({ ...a }))
        : [];
      setDemoStore((prev) =>
        appendDemoLog(
          {
            ...prev,
            partnersByBiz: {
              ...prev.partnersByBiz,
              [currentBizId]: isNew
                ? [...(prev.partnersByBiz[currentBizId] || []), saved]
                : (prev.partnersByBiz[currentBizId] || []).map((p) => (p.id === id ? saved : p)),
            },
            accountsByBiz: isNew
              ? {
                  ...prev.accountsByBiz,
                  [currentBizId]: [...(prev.accountsByBiz[currentBizId] || []), ...extraAccs],
                }
              : prev.accountsByBiz,
          },
          currentBizId,
          isNew ? 'ADD_PARTNER' : 'UPDATE_PARTNER',
          'partner',
          id,
          `${isNew ? 'Added' : 'Updated'} partner ${partner.name}`
        )
      );
      return;
    }
    await savePafmsPartner(currentBizId, partner, partners.length, isNew, actor);
    await loadCloudBundle(currentBizId);
  };

  const handleSaveAccount = async (acc: Omit<PafmsAccount, 'createdAt'>) => {
    if (!currentBizId) return;
    if (isDemoMode) {
      setDemoStore((prev) => ({
        ...prev,
        accountsByBiz: {
          ...prev.accountsByBiz,
          [currentBizId]: [...(prev.accountsByBiz[currentBizId] || []), { ...acc }].sort((a, b) =>
            a.code.localeCompare(b.code)
          ),
        },
      }));
      return;
    }
    await savePafmsAccount(currentBizId, acc);
    await loadCloudBundle(currentBizId);
  };

  const handlePostEntry = async (
    payload: Omit<
      PafmsJournalEntry,
      'id' | 'status' | 'createdAt' | 'createdByUid' | 'createdByEmail'
    >
  ) => {
    if (!currentBizId) return;
    if (isDemoMode) {
      const id = `je-${Date.now()}`;
      const newEntry: PafmsJournalEntry = {
        ...payload,
        id,
        status: 'posted',
        createdByUid: actor.uid,
        createdByEmail: actor.email,
      };
      setDemoStore((prev) =>
        appendDemoLog(
          {
            ...prev,
            entriesByBiz: {
              ...prev.entriesByBiz,
              [currentBizId]: [newEntry, ...(prev.entriesByBiz[currentBizId] || [])],
            },
          },
          currentBizId,
          'POST_JOURNAL',
          'journal_entry',
          id,
          `${payload.entryNumber}: ${payload.description}`
        )
      );
      return;
    }
    await postJournalEntry(currentBizId, payload, actor);
    await loadCloudBundle(currentBizId);
  };

  const handleReverseEntry = async (original: PafmsJournalEntry) => {
    if (!currentBizId) return;
    const nextNum = `JV-${String(entries.length + 1).padStart(4, '0')}`;
    if (isDemoMode) {
      const revId = `je-rev-${Date.now()}`;
      const revEntry: PafmsJournalEntry = {
        id: revId,
        entryNumber: nextNum,
        date: new Date().toISOString().slice(0, 10),
        periodKey: original.periodKey,
        type: 'manual',
        description: `Reversal of ${original.entryNumber}: ${original.description}`,
        reference: original.entryNumber,
        reversesEntryId: original.id,
        status: 'posted',
        lines: original.lines.map((l) => ({
          ...l,
          debit: l.credit,
          credit: l.debit,
          memo: `Reversal of ${original.entryNumber}`,
        })),
        totalDebit: original.totalCredit,
        totalCredit: original.totalDebit,
        createdByUid: actor.uid,
        createdByEmail: actor.email,
      };
      setDemoStore((prev) =>
        appendDemoLog(
          {
            ...prev,
            entriesByBiz: {
              ...prev.entriesByBiz,
              [currentBizId]: [
                revEntry,
                ...(prev.entriesByBiz[currentBizId] || []).map((e) =>
                  e.id === original.id ? { ...e, status: 'reversed' as const } : e
                ),
              ],
            },
          },
          currentBizId,
          'REVERSE_JOURNAL',
          'journal_entry',
          original.id,
          `Reversed ${original.entryNumber} with ${nextNum}`
        )
      );
      return;
    }
    await reverseJournalEntry(currentBizId, original, nextNum, actor);
    await loadCloudBundle(currentBizId);
  };

  const handleRecordDistribution = async (
    dist: Omit<PafmsDistribution, 'id' | 'createdAt' | 'createdByUid'>,
    journalPayload: Omit<
      PafmsJournalEntry,
      'id' | 'status' | 'createdAt' | 'createdByUid' | 'createdByEmail'
    >
  ) => {
    if (!currentBizId) return;
    if (isDemoMode) {
      const jeId = `je-dist-${Date.now()}`;
      const distId = `dist-${Date.now()}`;
      const je: PafmsJournalEntry = {
        ...journalPayload,
        id: jeId,
        status: 'posted',
        createdByUid: actor.uid,
        createdByEmail: actor.email,
      };
      const newDist: PafmsDistribution = {
        ...dist,
        id: distId,
        journalEntryId: jeId,
        createdByUid: actor.uid,
      };
      setDemoStore((prev) =>
        appendDemoLog(
          {
            ...prev,
            entriesByBiz: {
              ...prev.entriesByBiz,
              [currentBizId]: [je, ...(prev.entriesByBiz[currentBizId] || [])],
            },
            distributionsByBiz: {
              ...prev.distributionsByBiz,
              [currentBizId]: [newDist, ...(prev.distributionsByBiz[currentBizId] || [])],
            },
          },
          currentBizId,
          'RECORD_DISTRIBUTION',
          'distribution',
          distId,
          `Recorded ${dist.kind} distribution for ${dist.periodKey}`
        )
      );
      return;
    }
    const jeId = await postJournalEntry(currentBizId, journalPayload, actor);
    await recordDistribution(currentBizId, { ...dist, journalEntryId: jeId }, actor);
    await loadCloudBundle(currentBizId);
  };

  const handlePostSettlement = async (
    partnerId: string,
    partnerName: string,
    amount: number,
    bankAccountId: string
  ) => {
    const curAcc = accounts.find(
      (a) => a.subType === 'partner_current' && a.partnerId === partnerId
    );
    const bankAcc = accounts.find((a) => a.id === bankAccountId);
    if (!curAcc || !bankAcc || amount <= 0) return;
    const amt = roundMoney(amount);
    const today = new Date().toISOString().slice(0, 10);
    await handlePostEntry({
      entryNumber: `JV-${String(entries.length + 1).padStart(4, '0')}`,
      date: today,
      periodKey: today.slice(0, 7),
      type: 'settlement',
      description: `Partner settlement payout — ${partnerName}`,
      partnerId,
      lines: [
        {
          accountId: curAcc.id,
          accountCode: curAcc.code,
          accountName: curAcc.name,
          debit: amt,
          credit: 0,
        },
        {
          accountId: bankAcc.id,
          accountCode: bankAcc.code,
          accountName: bankAcc.name,
          debit: 0,
          credit: amt,
        },
      ],
      totalDebit: amt,
      totalCredit: amt,
    });
  };

  const handleAddMember = async (member: Omit<PafmsMember, 'id' | 'createdAt'>) => {
    if (!currentBizId) return;
    if (isDemoMode) {
      setDemoStore((prev) => ({
        ...prev,
        membersByBiz: {
          ...prev.membersByBiz,
          [currentBizId]: [
            ...(prev.membersByBiz[currentBizId] || []).filter((m) => m.uid !== member.uid),
            { ...member, id: member.uid },
          ],
        },
      }));
      return;
    }
    await addBusinessMember(currentBizId, member, actor);
    await loadCloudBundle(currentBizId);
  };

  const handleLoadSampleToCloud = async () => {
    if (!user) return;
    setLoadingCloud(true);
    try {
      const bizId = await seedSampleBusinessToFirestore(
        user.uid,
        user.email || '',
        user.displayName || 'Owner'
      );
      await refreshCloudBusinesses(bizId);
    } catch (err) {
      setCloudError(err instanceof Error ? err.message : 'Unable to seed sample business.');
      setLoadingCloud(false);
    }
  };

  const navItems: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'dashboard', label: dict.tabs.dashboard, icon: LayoutDashboard },
    { key: 'businesses', label: dict.tabs.businesses, icon: Building2 },
    { key: 'partners', label: dict.tabs.partners, icon: Users },
    { key: 'vouchers', label: dict.tabs.vouchers, icon: ReceiptText },
    { key: 'accounts', label: dict.tabs.accounts, icon: ListTree },
    { key: 'ledger', label: dict.tabs.ledger, icon: BookOpenCheck },
    { key: 'profitLoss', label: dict.tabs.profitLoss, icon: PieChart },
    { key: 'settlements', label: dict.tabs.settlements, icon: Handshake },
    { key: 'reports', label: dict.tabs.reports, icon: FileBarChart2 },
    { key: 'audit', label: dict.tabs.audit, icon: Shield },
  ];

  const langChoices: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'ع' },
    { code: 'ml', label: 'മ' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3E9] text-[#242820] flex flex-col lg:flex-row">
      <SeoHead
        title="PAFMS — Partnership Accounting & Financial Management | MATJAR"
        description="Complete double-entry Islamic partnership accounting system for Musharakah, Mudarabah, and general partnerships inside MATJAR."
      />

      {/* Mobile Header */}
      <header className="lg:hidden no-print sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-[#0B392D] text-[#F7F3E9]">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="p-1.5 rounded hover:bg-white/10"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-arabic font-bold tracking-wider">PAFMS</span>
        </div>
        <div className="flex items-center gap-2">
          {langChoices.map((lc) => (
            <button
              key={lc.code}
              type="button"
              onClick={() => setLang(lc.code)}
              className={`px-2 py-0.5 text-xs rounded ${
                lang === lc.code ? 'bg-[#C5A45D] text-[#0B392D] font-semibold' : 'text-[#F7F3E9]/80'
              }`}
            >
              {lc.label}
            </button>
          ))}
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/45" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-50 w-72 max-w-[85vw] bg-[#0B392D] text-[#F7F3E9] flex flex-col h-full overflow-y-auto p-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <div>
                <div className="font-arabic text-xl font-bold tracking-wider text-[#C5A45D]">
                  MATJAR
                </div>
                <div className="text-[11px] uppercase tracking-widest opacity-80">PAFMS Suite</div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-4 flex-1 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.key);
                      setDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm text-start transition-colors ${
                      active
                        ? 'bg-[#C5A45D] text-[#0B392D] font-semibold'
                        : 'text-[#F7F3E9]/85 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-white/15 space-y-2">
              <Link
                to="/portal"
                className="flex items-center gap-2 px-3 py-2 rounded text-xs text-[#F7F3E9]/85 hover:bg-white/10"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> {dict.backToPortal}
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => logOut()}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded text-xs text-[#F7F3E9]/85 hover:bg-white/10"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => signInWithGoogle()}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded text-xs bg-[#C5A45D] text-[#0B392D] font-semibold"
                >
                  <LogIn className="h-3.5 w-3.5" /> {dict.signInToSave}
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex no-print w-64 shrink-0 bg-[#0B392D] text-[#F7F3E9] flex-col sticky top-0 h-screen">
        <div className="px-5 pt-6 pb-4 border-b border-white/12">
          <Link to="/portal" className="inline-flex items-center gap-1.5 text-[11px] text-[#C5A45D] hover:underline">
            <ArrowLeft className="h-3 w-3" /> {dict.backToPortal}
          </Link>
          <div className="mt-2 font-arabic text-2xl font-bold tracking-wider">PAFMS</div>
          <p className="text-[11px] text-[#F7F3E9]/70 leading-snug mt-0.5">{dict.subtitle}</p>
        </div>

        {/* Business Switcher */}
        {businesses.length > 0 && (
          <div className="px-4 py-3 border-b border-white/12">
            <label className="block text-[10px] uppercase tracking-wider text-[#C5A45D] mb-1">
              Active Business
            </label>
            <select
              value={currentBizId}
              onChange={(e) => handleSelectBusiness(e.target.value)}
              className="w-full rounded bg-[#07261E] border border-white/15 px-2.5 py-1.5 text-xs text-[#F7F3E9]"
            >
              {businesses.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.currency})
                </option>
              ))}
            </select>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded text-sm text-start transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C5A45D] text-[#0B392D] font-semibold'
                    : 'text-[#F7F3E9]/82 hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-white/12 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-[#F7F3E9]/60">Language</span>
            <div className="flex gap-1">
              {langChoices.map((lc) => (
                <button
                  key={lc.code}
                  type="button"
                  onClick={() => setLang(lc.code)}
                  className={`px-2 py-0.5 text-[11px] rounded cursor-pointer ${
                    lang === lc.code
                      ? 'bg-[#C5A45D] text-[#0B392D] font-semibold'
                      : 'text-[#F7F3E9]/75 hover:bg-white/10'
                  }`}
                >
                  {lc.label}
                </button>
              ))}
            </div>
          </div>
          {user ? (
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="truncate text-[#F7F3E9]/80">{user.email}</span>
              <button
                type="button"
                onClick={() => logOut()}
                className="p-1.5 rounded hover:bg-white/10 text-[#C5A45D] cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded text-xs font-semibold bg-[#C5A45D] text-[#0B392D] hover:bg-[#d3b46f] transition-colors cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5" />
              {dict.signInToSave}
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-5">
        {/* Local Demo Banner */}
        {isDemoMode && (
          <div className="no-print rounded-lg border border-[#C5A45D]/50 bg-[#FCFBF7] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#242820]">
            <span>{dict.demoBanner}</span>
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="px-3.5 py-1.5 rounded bg-[#0B392D] text-[#F7F3E9] font-medium hover:bg-[#134E3E] cursor-pointer whitespace-nowrap"
            >
              {dict.signInToSave}
            </button>
          </div>
        )}

        {cloudError && (
          <div className="rounded border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900">
            {cloudError}
          </div>
        )}

        {/* Cloud Empty State (signed in with zero businesses yet) */}
        {!isDemoMode && !loadingCloud && businesses.length === 0 ? (
          <div className="max-w-xl mx-auto mt-12 rounded-xl border border-[#0B392D]/15 bg-white p-8 text-center space-y-5">
            <ClipboardList className="h-10 w-10 mx-auto text-[#C5A45D]" />
            <h1 className="font-arabic text-3xl font-bold text-[#0B392D]">
              Welcome to PAFMS
            </h1>
            <p className="text-sm text-[#5A6054]">
              You don&apos;t have any partnership businesses saved in Firestore yet. Load the
              sample Musharakah dataset (<em>Al-Barakah Trading Co.</em>, INR) or create a blank
              business.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleLoadSampleToCloud}
                className="px-5 py-2.5 rounded bg-[#0B392D] text-[#F7F3E9] text-sm font-medium hover:bg-[#134E3E] cursor-pointer"
              >
                {dict.loadSampleBtn}
              </button>
              <button
                type="button"
                onClick={() =>
                  handleCreateBusiness({
                    name: 'My Partnership Venture',
                    partnershipType: 'musharakah',
                    currency: 'INR',
                    startDate: new Date().toISOString().slice(0, 10),
                    financialYearStart: `${new Date().getFullYear()}-01-01`,
                    profitRule: 'custom_ratio',
                    lossRule: 'capital_ratio',
                    lockedThroughDate: '',
                    allowNegativeCash: false,
                    active: true,
                  })
                }
                className="px-5 py-2.5 rounded border border-[#0B392D]/25 text-[#0B392D] text-sm font-medium hover:bg-[#0B392D]/5 cursor-pointer"
              >
                {dict.createBusinessBtn}
              </button>
            </div>
          </div>
        ) : loadingCloud && !activeBusiness ? (
          <div className="py-20 text-center text-sm text-[#5A6054]">
            Loading accounting workspace...
          </div>
        ) : activeBusiness ? (
          <>
            {activeTab === 'dashboard' && (
              <PafmsDashboard
                business={activeBusiness}
                partners={partners}
                accounts={accounts}
                entries={entries}
                distributions={distributions}
                dict={dict}
                onNavigateTab={(t) => setActiveTab(t)}
              />
            )}
            {activeTab === 'businesses' && (
              <BusinessesView
                key={activeBusiness.id}
                businesses={businesses}
                activeBusiness={activeBusiness}
                members={members}
                partners={partners}
                isDemoMode={isDemoMode}
                onSelectBusiness={handleSelectBusiness}
                onCreateBusiness={handleCreateBusiness}
                onUpdateBusiness={handleUpdateBusiness}
                onAddMember={handleAddMember}
                onLoadSample={handleLoadSampleToCloud}
                dict={dict}
              />
            )}
            {activeTab === 'partners' && (
              <PartnersView
                key={activeBusiness.id}
                business={activeBusiness}
                partners={partners}
                onSavePartner={handleSavePartner}
                dict={dict}
              />
            )}
            {activeTab === 'vouchers' && (
              <VouchersView
                key={activeBusiness.id}
                business={activeBusiness}
                partners={partners}
                accounts={accounts}
                entries={entries}
                onPostEntry={handlePostEntry}
                onReverseEntry={handleReverseEntry}
                dict={dict}
              />
            )}
            {activeTab === 'accounts' && (
              <AccountsView
                key={activeBusiness.id}
                business={activeBusiness}
                accounts={accounts}
                entries={entries}
                onSaveAccount={handleSaveAccount}
                dict={dict}
              />
            )}
            {activeTab === 'ledger' && (
              <LedgerView
                key={activeBusiness.id}
                business={activeBusiness}
                accounts={accounts}
                entries={entries}
                dict={dict}
              />
            )}
            {activeTab === 'profitLoss' && (
              <ProfitLossDistView
                key={activeBusiness.id}
                business={activeBusiness}
                partners={partners}
                accounts={accounts}
                entries={entries}
                distributions={distributions}
                onRecordDistribution={handleRecordDistribution}
                dict={dict}
              />
            )}
            {activeTab === 'settlements' && (
              <SettlementsView
                key={activeBusiness.id}
                business={activeBusiness}
                partners={partners}
                accounts={accounts}
                entries={entries}
                distributions={distributions}
                onPostSettlement={handlePostSettlement}
                dict={dict}
              />
            )}
            {activeTab === 'reports' && (
              <ReportsView
                key={activeBusiness.id}
                business={activeBusiness}
                partners={partners}
                accounts={accounts}
                entries={entries}
                distributions={distributions}
                dict={dict}
              />
            )}
            {activeTab === 'audit' && <AuditLogView logs={auditLogs} />}
          </>
        ) : null}
      </main>
    </div>
  );
}
