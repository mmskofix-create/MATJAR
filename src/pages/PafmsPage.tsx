import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Download,
  FileSpreadsheet,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { allocateWithResidual, roundMoney } from '../pafms/accountingEngine';
import {
  exportSheetToExcel,
  exportTableToPdf,
  formatCurrency,
} from '../pafms/exportUtils';
import { simplePafmsI18n } from '../pafms/pafmsI18n';
import {
  createPafmsBusiness,
  fetchBusinessBundle,
  fetchOwnedBusinesses,
  postJournalEntry,
  recordDistribution,
  reverseJournalEntry,
  savePafmsPartner,
  updatePafmsBusiness,
} from '../pafms/pafmsService';
import {
  CURRENCIES,
  type CurrencyCode,
  type DistributionRule,
  type PafmsAccount,
  type PafmsBusiness,
  type PafmsDistribution,
  type PafmsJournalEntry,
  type PafmsPartner,
  type PartnerRole,
  type PartnershipType,
} from '../pafms/types';
import type { Language } from '../types/matjar';

const LOCAL_STORAGE_KEY = 'matjar_simple_partnerships_v1';

interface LocalStore {
  companies: PafmsBusiness[];
  partnersByBiz: Record<string, PafmsPartner[]>;
  recordsByBiz: Record<string, PafmsDistribution[]>;
  notesByRecordId: Record<string, string>;
}

/**
 * Recompute capital share % from invested amounts and enforce Islamic loss rules:
 * - Musharakah: loss ratio strictly equals capital share %
 * - Mudarabah: financial loss borne only by capital providers (mudarib = 0%)
 */
function recalcPartnerRatios(
  partnershipType: PartnershipType,
  partners: PafmsPartner[]
): PafmsPartner[] {
  const active = partners.filter((p) => p.status === 'active');
  const totalCap = active.reduce(
    (s, p) => s + (partnershipType === 'mudarabah' && p.partnerRole === 'mudarib' ? 0 : Math.max(0, p.openingCapital)),
    0
  );

  return partners.map((p) => {
    if (p.status !== 'active') return p;
    const effCap =
      partnershipType === 'mudarabah' && p.partnerRole === 'mudarib'
        ? 0
        : Math.max(0, p.openingCapital);
    const capPct = totalCap > 0 ? roundMoney((effCap / totalCap) * 100) : 0;

    let lossPct = capPct;
    if (partnershipType === 'mudarabah') {
      lossPct = p.partnerRole === 'mudarib' ? 0 : capPct;
    }

    return {
      ...p,
      openingCapital: effCap,
      capitalSharePct: capPct,
      lossRatioPct: lossPct,
    };
  });
}

function buildSimpleSample(): LocalStore {
  const year = new Date().getFullYear();
  const bizId = 'co-al-barakah-simple';
  const company: PafmsBusiness = {
    id: bizId,
    ownerUid: 'local',
    name: 'Al-Barakah Trading',
    partnershipType: 'musharakah',
    currency: 'INR',
    startDate: `${year}-01-01`,
    financialYearStart: `${year}-01-01`,
    profitRule: 'custom_ratio',
    lossRule: 'capital_ratio',
    allowNegativeCash: false,
    active: true,
  };

  const partners = recalcPartnerRatios('musharakah', [
    {
      id: 'p-rana',
      name: 'Rana',
      partnerRole: 'active_partner',
      capitalSharePct: 50,
      profitRatioPct: 50,
      lossRatioPct: 50,
      openingCapital: 500000,
      joinedDate: `${year}-01-01`,
      status: 'active',
    },
    {
      id: 'p-thasli',
      name: 'Thasli',
      partnerRole: 'active_partner',
      capitalSharePct: 30,
      profitRatioPct: 35,
      lossRatioPct: 30,
      openingCapital: 300000,
      joinedDate: `${year}-01-01`,
      status: 'active',
    },
    {
      id: 'p-faisal',
      name: 'Faisal',
      partnerRole: 'capital_provider',
      capitalSharePct: 20,
      profitRatioPct: 15,
      lossRatioPct: 20,
      openingCapital: 200000,
      joinedDate: `${year}-01-01`,
      status: 'active',
    },
  ]);

  const records: PafmsDistribution[] = [
    {
      id: 'rec-2',
      periodKey: `${year}-02`,
      fromDate: `${year}-02-20`,
      toDate: `${year}-02-20`,
      kind: 'loss',
      netAmount: 20000,
      distributedAmount: 20000,
      retainedAmount: 0,
      method: 'capital_ratio',
      allocations: allocateWithResidual(
        20000,
        partners.map((p) => ({
          partnerId: p.id,
          partnerName: p.name,
          ratioPct: p.lossRatioPct,
        }))
      ),
      journalEntryId: 'local-je-2',
      createdByUid: 'local',
    },
    {
      id: 'rec-1',
      periodKey: `${year}-01`,
      fromDate: `${year}-01-31`,
      toDate: `${year}-01-31`,
      kind: 'profit',
      netAmount: 100000,
      distributedAmount: 100000,
      retainedAmount: 0,
      method: 'custom_ratio',
      allocations: allocateWithResidual(
        100000,
        partners.map((p) => ({
          partnerId: p.id,
          partnerName: p.name,
          ratioPct: p.profitRatioPct,
        }))
      ),
      journalEntryId: 'local-je-1',
      createdByUid: 'local',
    },
  ];

  return {
    companies: [company],
    partnersByBiz: { [bizId]: partners },
    recordsByBiz: { [bizId]: records },
    notesByRecordId: {
      'rec-1': 'January sales profit',
      'rec-2': 'Damaged stock loss',
    },
  };
}

function loadLocalStore(): LocalStore {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LocalStore;
      if (parsed && Array.isArray(parsed.companies)) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return buildSimpleSample();
}

export function PafmsPage() {
  const { lang, setLang, dir } = useLanguage();
  const { user, authReady, signInWithGoogle, logOut } = useAuth();
  const t = simplePafmsI18n[lang];
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const isLocalMode = !user;

  const [localStore, setLocalStore] = useState<LocalStore>(() => loadLocalStore());
  const [cloudCompanies, setCloudCompanies] = useState<PafmsBusiness[]>([]);
  const [cloudPartners, setCloudPartners] = useState<PafmsPartner[]>([]);
  const [cloudAccounts, setCloudAccounts] = useState<PafmsAccount[]>([]);
  const [cloudEntries, setCloudEntries] = useState<PafmsJournalEntry[]>([]);
  const [cloudRecords, setCloudRecords] = useState<PafmsDistribution[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(false);

  const [activeBizId, setActiveBizId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');
  const [okMsg, setOkMsg] = useState('');

  // Company form
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [newCoName, setNewCoName] = useState('');
  const [newCoType, setNewCoType] = useState<PartnershipType>('musharakah');
  const [newCoCurrency, setNewCoCurrency] = useState<CurrencyCode>('INR');

  // Partner form
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pRole, setPRole] = useState<PartnerRole>('active_partner');
  const [pInvested, setPInvested] = useState('');
  const [pProfitPct, setPProfitPct] = useState('');

  // Profit / Loss entry form
  const [entryKind, setEntryKind] = useState<'profit' | 'loss'>('profit');
  const [entryAmount, setEntryAmount] = useState('');
  const [entryDate, setEntryDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [entryNote, setEntryNote] = useState('');
  const [saving, setSaving] = useState(false);

  // Delete company confirmation modal
  const [confirmDeleteCo, setConfirmDeleteCo] = useState<PafmsBusiness | null>(null);
  const [deletingCo, setDeletingCo] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localStore));
    } catch {
      // ignore quota
    }
  }, [localStore]);

  const loadCloudBundle = useCallback(async (bizId: string) => {
    if (!bizId) return;
    setLoadingCloud(true);
    setErrorMsg('');
    try {
      const bundle = await fetchBusinessBundle(bizId);
      setCloudPartners(bundle.partners);
      setCloudAccounts(bundle.accounts);
      setCloudEntries(bundle.entries);
      setCloudRecords(bundle.distributions);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load company records.');
    } finally {
      setLoadingCloud(false);
    }
  }, []);

  const refreshCloudCompanies = useCallback(
    async (selectId?: string) => {
      if (!user) return;
      setLoadingCloud(true);
      setErrorMsg('');
      try {
        const list = await fetchOwnedBusinesses(user.uid);
        setCloudCompanies(list);
        const target =
          selectId !== undefined
            ? selectId
            : activeBizId && list.some((b) => b.id === activeBizId)
            ? activeBizId
            : '';
        setActiveBizId(target);
        if (target) await loadCloudBundle(target);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Unable to load companies.');
      } finally {
        setLoadingCloud(false);
      }
    },
    [user, activeBizId, loadCloudBundle]
  );

  useEffect(() => {
    if (authReady && user) {
      refreshCloudCompanies();
    } else if (authReady && !user) {
      setActiveBizId((prev) =>
        prev && localStore.companies.some((c) => c.id === prev) ? prev : ''
      );
    }
  }, [authReady, user]); // eslint-disable-line react-hooks/exhaustive-deps

  const companies = isLocalMode ? localStore.companies : cloudCompanies;
  const activeCompany = activeBizId ? companies.find((c) => c.id === activeBizId) || null : null;
  const currentBizId = activeCompany?.id || '';

  const rawPartners = isLocalMode ? localStore.partnersByBiz[currentBizId] || [] : cloudPartners;
  const partners = useMemo(
    () =>
      activeCompany
        ? recalcPartnerRatios(activeCompany.partnershipType, rawPartners)
        : rawPartners,
    [activeCompany, rawPartners]
  );
  const activePartners = useMemo(() => partners.filter((p) => p.status === 'active'), [partners]);

  const rawRecords = isLocalMode ? localStore.recordsByBiz[currentBizId] || [] : cloudRecords;
  const reversedEntryIds = useMemo(
    () => new Set(cloudEntries.filter((e) => e.status === 'reversed').map((e) => e.id)),
    [cloudEntries]
  );
  const entryNoteById = useMemo(() => {
    const map = new Map<string, string>();
    for (const e of cloudEntries) {
      map.set(e.id, e.description);
    }
    return map;
  }, [cloudEntries]);

  const records = useMemo(
    () =>
      rawRecords.map((r) => ({
        ...r,
        isReversed: !isLocalMode && reversedEntryIds.has(r.journalEntryId),
        note: isLocalMode
          ? localStore.notesByRecordId[r.id] || r.periodKey
          : entryNoteById.get(r.journalEntryId) || r.periodKey,
      })),
    [rawRecords, isLocalMode, reversedEntryIds, entryNoteById, localStore.notesByRecordId]
  );

  const activeRecords = useMemo(() => records.filter((r) => !r.isReversed), [records]);

  const totalInvestment = useMemo(
    () => roundMoney(activePartners.reduce((s, p) => s + Math.max(0, p.openingCapital), 0)),
    [activePartners]
  );
  const totalProfit = useMemo(
    () =>
      roundMoney(
        activeRecords
          .filter((r) => r.kind === 'profit')
          .reduce((s, r) => s + r.distributedAmount, 0)
      ),
    [activeRecords]
  );
  const totalLoss = useMemo(
    () =>
      roundMoney(
        activeRecords
          .filter((r) => r.kind === 'loss')
          .reduce((s, r) => s + r.distributedAmount, 0)
      ),
    [activeRecords]
  );
  const netResult = roundMoney(totalProfit - totalLoss);

  const profitRatioSum = roundMoney(
    activePartners.reduce((s, p) => s + (Number(p.profitRatioPct) || 0), 0)
  );
  const profitRatioOk = activePartners.length > 0 && Math.abs(profitRatioSum - 100) < 0.1;

  // Per-partner cumulative totals
  const partnerRows = useMemo(() => {
    return activePartners.map((p) => {
      let profitEarned = 0;
      let lossShared = 0;
      for (const r of activeRecords) {
        const share = r.allocations.find((a) => a.partnerId === p.id);
        if (!share) continue;
        if (r.kind === 'profit') profitEarned = roundMoney(profitEarned + share.amount);
        else lossShared = roundMoney(lossShared + share.amount);
      }
      const invested = roundMoney(p.openingCapital);
      const balance = roundMoney(invested + profitEarned - lossShared);
      return { partner: p, invested, profitEarned, lossShared, balance };
    });
  }, [activePartners, activeRecords]);

  // Live preview of current profit/loss entry
  const previewAllocations = useMemo(() => {
    const amt = roundMoney(Number(entryAmount) || 0);
    if (!activeCompany || activePartners.length === 0 || amt <= 0) return [];
    const items = activePartners.map((p) => ({
      partnerId: p.id,
      partnerName: p.name,
      ratioPct: entryKind === 'profit' ? p.profitRatioPct : p.lossRatioPct,
    }));
    const sum = items.reduce((s, i) => s + i.ratioPct, 0);
    if (sum <= 0) return [];
    return allocateWithResidual(amt, items);
  }, [activeCompany, activePartners, entryAmount, entryKind]);

  const showToast = (msg: string, isErr = false) => {
    if (isErr) {
      setErrorMsg(msg);
      setOkMsg('');
    } else {
      setOkMsg(msg);
      setErrorMsg('');
    }
  };

  /* --------------------------- Handlers --------------------------- */

  const handleSelectCompany = async (id: string) => {
    setActiveBizId(id);
    setShowCompanyForm(false);
    setShowPartnerForm(false);
    setEditingPartnerId(null);
    setErrorMsg('');
    setOkMsg('');
    if (!isLocalMode) {
      setCloudPartners([]);
      setCloudAccounts([]);
      setCloudEntries([]);
      setCloudRecords([]);
      await loadCloudBundle(id);
    }
  };

  const handleBackToCompanies = () => {
    setActiveBizId('');
    setShowPartnerForm(false);
    setEditingPartnerId(null);
    setErrorMsg('');
    setOkMsg('');
  };

  const handleCreateCompany = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCoName.trim()) return;
    setSaving(true);
    try {
      const today = new Date().toISOString().slice(0, 10);
      const payload: Omit<PafmsBusiness, 'id' | 'ownerUid' | 'createdAt' | 'updatedAt'> = {
        name: newCoName.trim(),
        partnershipType: newCoType,
        currency: newCoCurrency,
        startDate: today,
        financialYearStart: `${today.slice(0, 4)}-01-01`,
        profitRule: newCoType === 'musharakah' ? 'capital_ratio' : 'custom_ratio',
        lossRule: 'capital_ratio',
        lockedThroughDate: '',
        allowNegativeCash: true,
        active: true,
      };
      if (isLocalMode) {
        const id = `co-${Date.now()}`;
        const biz: PafmsBusiness = { ...payload, id, ownerUid: 'local' };
        setLocalStore((prev) => ({
          ...prev,
          companies: [...prev.companies, biz],
          partnersByBiz: { ...prev.partnersByBiz, [id]: [] },
          recordsByBiz: { ...prev.recordsByBiz, [id]: [] },
        }));
        setActiveBizId(id);
      } else {
        const id = await createPafmsBusiness(
          user!.uid,
          user!.email || '',
          user!.displayName || 'Owner',
          payload
        );
        await refreshCloudCompanies(id);
      }
      setNewCoName('');
      setShowCompanyForm(false);
      showToast(`Added "${payload.name}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to add company.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDeleteCompany = async () => {
    if (!confirmDeleteCo) return;
    const target = confirmDeleteCo;
    setDeletingCo(true);
    try {
      if (isLocalMode) {
        setLocalStore((prev) => {
          const nextPartners = { ...prev.partnersByBiz };
          delete nextPartners[target.id];
          const removedRecords = prev.recordsByBiz[target.id] || [];
          const nextRecords = { ...prev.recordsByBiz };
          delete nextRecords[target.id];
          const nextNotes = { ...prev.notesByRecordId };
          for (const rec of removedRecords) {
            delete nextNotes[rec.id];
          }
          return {
            companies: prev.companies.filter((c) => c.id !== target.id),
            partnersByBiz: nextPartners,
            recordsByBiz: nextRecords,
            notesByRecordId: nextNotes,
          };
        });
      } else {
        const actor = { uid: user!.uid, email: user!.email || '', role: 'owner' };
        await updatePafmsBusiness(target.id, { active: false }, actor);
        setCloudCompanies((prev) => prev.filter((c) => c.id !== target.id));
      }
      if (activeBizId === target.id) {
        handleBackToCompanies();
      }
      setConfirmDeleteCo(null);
      showToast(`${target.name} — ${t.companyDeleted}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete company.', true);
    } finally {
      setDeletingCo(false);
    }
  };

  const openAddPartner = () => {
    setEditingPartnerId(null);
    setPName('');
    setPRole(activeCompany?.partnershipType === 'mudarabah' ? 'capital_provider' : 'active_partner');
    setPInvested('');
    setPProfitPct('');
    setShowPartnerForm(true);
  };

  const openEditPartner = (p: PafmsPartner) => {
    setEditingPartnerId(p.id);
    setPName(p.name);
    setPRole(p.partnerRole);
    setPInvested(String(p.openingCapital));
    setPProfitPct(String(p.profitRatioPct));
    setShowPartnerForm(true);
  };

  const handleSavePartner = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeCompany || !pName.trim()) return;
    setSaving(true);
    try {
      const invested =
        activeCompany.partnershipType === 'mudarabah' && pRole === 'mudarib'
          ? 0
          : Math.max(0, roundMoney(Number(pInvested) || 0));
      const profInput = Math.max(0, Math.min(100, roundMoney(Number(pProfitPct) || 0)));
      const id = editingPartnerId || `ptr-${Date.now()}`;

      const candidate: PafmsPartner = {
        id,
        name: pName.trim(),
        partnerRole: pRole,
        openingCapital: invested,
        capitalSharePct: 0,
        profitRatioPct: profInput,
        lossRatioPct: 0,
        joinedDate: new Date().toISOString().slice(0, 10),
        status: 'active',
      };

      const nextList = recalcPartnerRatios(
        activeCompany.partnershipType,
        editingPartnerId
          ? rawPartners.map((p) => (p.id === editingPartnerId ? { ...p, ...candidate } : p))
          : [...rawPartners, candidate]
      );

      // If user didn't enter custom profit % on new Musharakah partner, default to capital ratio after recalc
      const finalList =
        !editingPartnerId && pProfitPct.trim() === ''
          ? nextList.map((p) => (p.id === id ? { ...p, profitRatioPct: p.capitalSharePct } : p))
          : nextList;

      if (isLocalMode) {
        setLocalStore((prev) => ({
          ...prev,
          partnersByBiz: { ...prev.partnersByBiz, [currentBizId]: finalList },
        }));
      } else {
        const actor = { uid: user!.uid, email: user!.email || '', role: 'owner' };
        // Save updated partner plus refresh ratios of sibling partners
        for (let i = 0; i < finalList.length; i += 1) {
          const item = finalList[i];
          const isNew = !editingPartnerId && item.id === id;
          await savePafmsPartner(currentBizId, item, i, isNew, actor);
        }
        await loadCloudBundle(currentBizId);
      }

      setShowPartnerForm(false);
      setEditingPartnerId(null);
      showToast(`${candidate.name} saved.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save partner.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleRemovePartner = async (partner: PafmsPartner) => {
    if (!activeCompany) return;
    setSaving(true);
    try {
      const updated = isLocalMode
        ? recalcPartnerRatios(
            activeCompany.partnershipType,
            rawPartners.filter((p) => p.id !== partner.id)
          )
        : recalcPartnerRatios(
            activeCompany.partnershipType,
            rawPartners.map((p) =>
              p.id === partner.id ? { ...p, status: 'inactive' as const } : p
            )
          );

      if (isLocalMode) {
        setLocalStore((prev) => ({
          ...prev,
          partnersByBiz: { ...prev.partnersByBiz, [currentBizId]: updated },
        }));
      } else {
        const actor = { uid: user!.uid, email: user!.email || '', role: 'owner' };
        for (let i = 0; i < updated.length; i += 1) {
          await savePafmsPartner(currentBizId, updated[i], i, false, actor);
        }
        await loadCloudBundle(currentBizId);
      }
      if (editingPartnerId === partner.id) {
        setShowPartnerForm(false);
        setEditingPartnerId(null);
      }
      showToast(`${partner.name} removed.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to remove partner.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleMatchCapitalRatios = async () => {
    if (!activeCompany || activePartners.length === 0) return;
    setSaving(true);
    try {
      const updated = partners.map((p) =>
        p.status === 'active' ? { ...p, profitRatioPct: p.capitalSharePct } : p
      );
      if (isLocalMode) {
        setLocalStore((prev) => ({
          ...prev,
          partnersByBiz: { ...prev.partnersByBiz, [currentBizId]: updated },
        }));
      } else {
        const actor = { uid: user!.uid, email: user!.email || '', role: 'owner' };
        for (let i = 0; i < updated.length; i += 1) {
          await savePafmsPartner(currentBizId, updated[i], i, false, actor);
        }
        await loadCloudBundle(currentBizId);
      }
      showToast('Profit percentages matched to investments.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to update ratios.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEntry = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeCompany) return;
    const amt = roundMoney(Number(entryAmount) || 0);
    if (amt <= 0) {
      showToast('Enter an amount greater than 0.', true);
      return;
    }
    if (activePartners.length === 0) {
      showToast(t.noPartners, true);
      return;
    }
    if (entryKind === 'profit' && !profitRatioOk) {
      showToast(`${t.ratioWarning} (${profitRatioSum.toFixed(1)}%).`, true);
      return;
    }
    const lossSum = activePartners.reduce((s, p) => s + p.lossRatioPct, 0);
    if (entryKind === 'loss' && lossSum <= 0) {
      showToast(t.noMudarabahLoss, true);
      return;
    }

    const allocations = previewAllocations;
    const method: DistributionRule =
      entryKind === 'loss' ? 'capital_ratio' : activeCompany.profitRule;
    const desc =
      entryNote.trim() || `${entryKind === 'profit' ? t.profit : t.loss} — ${entryDate}`;

    setSaving(true);
    try {
      if (isLocalMode) {
        const recId = `rec-${Date.now()}`;
        const newRec: PafmsDistribution = {
          id: recId,
          periodKey: entryDate,
          fromDate: entryDate,
          toDate: entryDate,
          kind: entryKind,
          netAmount: amt,
          distributedAmount: amt,
          retainedAmount: 0,
          method,
          allocations,
          journalEntryId: `local-${recId}`,
          createdByUid: 'local',
        };
        setLocalStore((prev) => ({
          ...prev,
          recordsByBiz: {
            ...prev.recordsByBiz,
            [currentBizId]: [newRec, ...(prev.recordsByBiz[currentBizId] || [])],
          },
          notesByRecordId: { ...prev.notesByRecordId, [recId]: desc },
        }));
      } else {
        const actor = { uid: user!.uid, email: user!.email || '', role: 'owner' };
        const bank = cloudAccounts.find((a) => a.subType === 'bank') || cloudAccounts[0];
        const ret =
          cloudAccounts.find((a) => a.subType === 'retained_earnings') || cloudAccounts[1];
        if (!bank || !ret) throw new Error('Account setup incomplete.');

        const jeNumber = `PL-${String(cloudEntries.length + 1).padStart(4, '0')}`;
        const lines =
          entryKind === 'profit'
            ? [
                { accountId: bank.id, accountCode: bank.code, accountName: bank.name, debit: amt, credit: 0 },
                { accountId: ret.id, accountCode: ret.code, accountName: ret.name, debit: 0, credit: amt },
              ]
            : [
                { accountId: ret.id, accountCode: ret.code, accountName: ret.name, debit: amt, credit: 0 },
                { accountId: bank.id, accountCode: bank.code, accountName: bank.name, debit: 0, credit: amt },
              ];

        const jeId = await postJournalEntry(
          currentBizId,
          {
            entryNumber: jeNumber,
            date: entryDate,
            periodKey: entryDate.slice(0, 7),
            type: entryKind === 'profit' ? 'profit_allocation' : 'loss_allocation',
            description: desc,
            lines,
            totalDebit: amt,
            totalCredit: amt,
          },
          actor
        );
        await recordDistribution(
          currentBizId,
          {
            periodKey: `${entryDate}-${String(Date.now()).slice(-4)}`,
            fromDate: entryDate,
            toDate: entryDate,
            kind: entryKind,
            netAmount: amt,
            distributedAmount: amt,
            retainedAmount: 0,
            method,
            allocations,
            journalEntryId: jeId,
          },
          actor
        );
        await loadCloudBundle(currentBizId);
      }

      setEntryAmount('');
      setEntryNote('');
      showToast(`${entryKind === 'profit' ? t.profit : t.loss} saved.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save entry.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleUndoRecord = async (recId: string, journalEntryId: string) => {
    if (!activeCompany) return;
    if (isLocalMode) {
      setLocalStore((prev) => ({
        ...prev,
        recordsByBiz: {
          ...prev.recordsByBiz,
          [currentBizId]: (prev.recordsByBiz[currentBizId] || []).filter((r) => r.id !== recId),
        },
      }));
      return;
    }
    const orig = cloudEntries.find((e) => e.id === journalEntryId);
    if (!orig) return;
    setSaving(true);
    try {
      const actor = { uid: user!.uid, email: user!.email || '', role: 'owner' };
      const nextNum = `RV-${String(cloudEntries.length + 1).padStart(4, '0')}`;
      await reverseJournalEntry(currentBizId, orig, nextNum, actor);
      await loadCloudBundle(currentBizId);
      showToast('Record undone.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to undo record.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleLoadSampleIntoLocal = () => {
    const sample = buildSimpleSample();
    setLocalStore(sample);
    setActiveBizId('');
  };

  const getLocalCompanyStats = (bizId: string) => {
    const coPartners = (localStore.partnersByBiz[bizId] || []).filter((p) => p.status === 'active');
    const coRecords = localStore.recordsByBiz[bizId] || [];
    const invested = roundMoney(coPartners.reduce((s, p) => s + Math.max(0, p.openingCapital), 0));
    const profit = roundMoney(
      coRecords.filter((r) => r.kind === 'profit').reduce((s, r) => s + r.distributedAmount, 0)
    );
    const loss = roundMoney(
      coRecords.filter((r) => r.kind === 'loss').reduce((s, r) => s + r.distributedAmount, 0)
    );
    return {
      partnerCount: coPartners.length,
      invested,
      net: roundMoney(profit - loss),
    };
  };

  const handleExport = (format: 'pdf' | 'excel') => {
    if (!activeCompany) return;
    const cur = activeCompany.currency;
    const headers = [
      t.partnerName,
      t.invested,
      t.capitalShare,
      t.profitShare,
      t.lossShare,
      t.profitEarned,
      t.lossShared,
      t.currentBalance,
    ];
    const rows = partnerRows.map((row) => [
      row.partner.name,
      formatCurrency(row.invested, cur),
      `${row.partner.capitalSharePct.toFixed(1)}%`,
      `${row.partner.profitRatioPct.toFixed(1)}%`,
      `${row.partner.lossRatioPct.toFixed(1)}%`,
      formatCurrency(row.profitEarned, cur),
      formatCurrency(row.lossShared, cur),
      formatCurrency(row.balance, cur),
    ]);
    const fileBase = `${activeCompany.name}-summary`.replace(/\s+/g, '-');
    if (format === 'excel') {
      exportSheetToExcel(fileBase, activeCompany.name, headers, rows);
    } else {
      exportTableToPdf(
        activeCompany.name,
        `${activeCompany.partnershipType.toUpperCase()} · ${t.totalCapital}: ${formatCurrency(totalInvestment, cur)} · ${netResult >= 0 ? t.netProfit : t.netLoss}: ${formatCurrency(Math.abs(netResult), cur)}`,
        headers,
        rows,
        fileBase
      );
    }
  };

  const langOptions: { code: Language; label: string }[] = [
    { code: 'ml', label: 'മ' },
    { code: 'ar', label: 'ع' },
    { code: 'en', label: 'EN' },
  ];

  const cur = activeCompany?.currency || 'INR';

  return (
    <div className="min-h-screen bg-[#F7F3E9] text-[#242820] flex flex-col">
      <SeoHead
        title={`${t.pageTitle} | MATJAR`}
        description={t.pageSubtitle}
      />

      {/* Minimal Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#0B392D] text-[#F7F3E9] border-b border-[#C5A45D]/25">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/portal"
              className="inline-flex items-center gap-1.5 text-xs text-[#C5A45D] hover:text-white shrink-0"
            >
              <BackIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.backToHub}</span>
            </Link>
            <span className="text-white/25">|</span>
            <h1 className="font-arabic text-lg font-bold tracking-wide truncate">
              {t.pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center border border-[#C5A45D]/30 rounded p-0.5 bg-[#07261E]/60">
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded cursor-pointer ${
                    lang === opt.code
                      ? 'bg-[#C5A45D] text-[#07261E]'
                      : 'text-[#F7F3E9]/75 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {user ? (
              <button
                type="button"
                onClick={() => logOut()}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded border border-white/20 text-[#F7F3E9] hover:bg-white/10 cursor-pointer"
                title={user.email || ''}
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.signOut}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-[#C5A45D] text-[#07261E] hover:bg-[#d3b46f] cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.signIn}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-5 flex-1">
        {/* Local Storage Notice */}
        {isLocalMode && (
          <div className="no-print text-xs text-[#5A6054] flex flex-wrap items-center justify-between gap-2 border-b border-[#0B392D]/10 pb-3">
            <span>{t.demoNotice}</span>
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="text-[#0B392D] font-semibold underline decoration-[#C5A45D] underline-offset-4 cursor-pointer"
            >
              {t.signIn}
            </button>
          </div>
        )}

        {/* Toast Feedback */}
        {errorMsg && (
          <div className="rounded-lg border border-red-700/25 bg-red-50 px-4 py-2.5 text-sm text-red-900">
            {errorMsg}
          </div>
        )}
        {okMsg && (
          <div className="rounded-lg border border-[#0B392D]/20 bg-[#0B392D]/5 px-4 py-2.5 text-sm text-[#0B392D]">
            {okMsg}
          </div>
        )}

        {/* VIEW 1: Company Box Grid (when no company is selected) */}
        {!activeCompany ? (
          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-arabic text-2xl sm:text-3xl font-bold text-[#0B392D]">
                  {t.yourCompanies}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A6054] mt-0.5">
                  {t.selectCompanyHint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCompanyForm((s) => !s)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B392D] text-[#F7F3E9] text-sm font-medium hover:bg-[#134E3E] cursor-pointer shrink-0"
              >
                <Plus className="h-4 w-4 text-[#C5A45D]" />
                {t.addCompany}
              </button>
            </div>

            {/* Add Company Form */}
            {showCompanyForm && (
              <form
                onSubmit={handleCreateCompany}
                className="rounded-xl border border-[#C5A45D]/45 bg-white p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <label className="text-xs font-medium text-[#5A6054] block sm:col-span-2">
                  {t.companyName}
                  <input
                    required
                    value={newCoName}
                    onChange={(e) => setNewCoName(e.target.value)}
                    placeholder="e.g. Al-Noor Textiles"
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.partnershipType}
                  <select
                    value={newCoType}
                    onChange={(e) => setNewCoType(e.target.value as PartnershipType)}
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
                  >
                    <option value="musharakah">{t.musharakah}</option>
                    <option value="mudarabah">{t.mudarabah}</option>
                  </select>
                </label>
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.currency}
                  <select
                    value={newCoCurrency}
                    onChange={(e) => setNewCoCurrency(e.target.value as CurrencyCode)}
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="sm:col-span-4 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <p className="text-xs text-[#5A6054]">
                    {newCoType === 'musharakah' ? t.musharakahSub : t.mudarabahSub}
                  </p>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowCompanyForm(false)}
                      className="px-3 py-1.5 text-xs rounded border border-[#0B392D]/20 text-[#5A6054] cursor-pointer"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-4 py-1.5 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
                    >
                      {t.save}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Loading state */}
            {loadingCloud && companies.length === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-36 rounded-xl border border-[#0B392D]/10 bg-white/70 animate-pulse"
                  />
                ))}
              </div>
            ) : companies.length === 0 ? (
              <div className="rounded-xl border border-[#0B392D]/15 bg-white p-10 text-center space-y-4">
                <Building2 className="h-9 w-9 mx-auto text-[#C5A45D]" />
                <p className="text-sm text-[#5A6054] max-w-md mx-auto">{t.noCompanies}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCompanyForm(true)}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
                  >
                    + {t.addCompany}
                  </button>
                  {isLocalMode && (
                    <button
                      type="button"
                      onClick={handleLoadSampleIntoLocal}
                      className="px-4 py-2 text-sm font-medium rounded-lg border border-[#0B392D]/25 text-[#0B392D] cursor-pointer"
                    >
                      {t.loadSample}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {companies.map((c) => {
                  const localStats = isLocalMode ? getLocalCompanyStats(c.id) : null;
                  return (
                    <div
                      key={c.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSelectCompany(c.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectCompany(c.id);
                        }
                      }}
                      className="group text-start rounded-xl border border-[#0B392D]/15 bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#C5A45D] hover:-translate-y-0.5 transition-all cursor-pointer shadow-xs"
                    >
                      <div className="space-y-2.5 w-full">
                        <div className="flex items-start justify-between gap-2">
                          <div className="h-10 w-10 rounded-lg bg-[#0B392D] text-[#C5A45D] flex items-center justify-center shrink-0">
                            <Building2 className="h-5 w-5" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F7F3E9] text-[#0B392D] border border-[#0B392D]/10">
                              {c.partnershipType === 'musharakah' ? t.musharakah : t.mudarabah}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDeleteCo(c);
                              }}
                              className="p-1.5 rounded text-[#5A6054] hover:text-red-800 hover:bg-red-50 transition-colors cursor-pointer"
                              aria-label={`${t.deleteCompany}: ${c.name}`}
                              title={t.deleteCompany}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-arabic text-xl font-bold text-[#0B392D] group-hover:text-[#134E3E] leading-snug">
                            {c.name}
                          </h3>
                          <p className="text-xs text-[#5A6054] mt-0.5">
                            {localStats
                              ? `${localStats.partnerCount} ${t.partnersCount} · ${c.currency}`
                              : `${c.currency}${c.startDate ? ` · ${c.startDate}` : ''}`}
                          </p>
                        </div>

                        {localStats && (
                          <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-[#0B392D]/10 text-xs">
                            <div>
                              <span className="text-[#5A6054] block">{t.totalCapital}</span>
                              <span className="font-semibold tabular-nums text-[#0B392D]">
                                {formatCurrency(localStats.invested, c.currency)}
                              </span>
                            </div>
                            <div className="text-end">
                              <span className="text-[#5A6054] block">
                                {localStats.net >= 0 ? t.netProfit : t.netLoss}
                              </span>
                              <span
                                className={`font-semibold tabular-nums ${
                                  localStats.net >= 0 ? 'text-[#0B392D]' : 'text-red-800'
                                }`}
                              >
                                {formatCurrency(Math.abs(localStats.net), c.currency)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#0B392D]/8 text-xs font-semibold text-[#0B392D] w-full">
                        <span>{t.openCompany}</span>
                        <ForwardIcon className="h-4 w-4 text-[#C5A45D] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  );
                })}

                {/* Quick Add Company Box */}
                <button
                  type="button"
                  onClick={() => setShowCompanyForm(true)}
                  className="rounded-xl border border-dashed border-[#0B392D]/30 bg-[#FCFBF7] p-5 min-h-[168px] flex flex-col items-center justify-center gap-2 text-[#0B392D] hover:bg-white hover:border-[#C5A45D] transition-colors cursor-pointer"
                >
                  <div className="h-10 w-10 rounded-full bg-[#0B392D]/8 flex items-center justify-center">
                    <Plus className="h-5 w-5 text-[#0B392D]" />
                  </div>
                  <span className="text-sm font-semibold">{t.addCompany}</span>
                </button>
              </div>
            )}
          </section>
        ) : (
          /* VIEW 2: Selected Company Details */
          <>
            <div className="no-print">
              <button
                type="button"
                onClick={handleBackToCompanies}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0B392D]/20 bg-white text-xs sm:text-sm font-medium text-[#0B392D] hover:border-[#C5A45D] cursor-pointer"
              >
                <BackIcon className="h-4 w-4 text-[#C5A45D]" />
                <span>{t.allCompanies}</span>
              </button>
            </div>

            {loadingCloud && (
              <div className="rounded-lg border border-[#0B392D]/10 bg-white/70 px-4 py-3 text-xs text-[#5A6054] animate-pulse">
                Loading {activeCompany.name}...
              </div>
            )}

            {/* Selected Company Heading + 4 Totals */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-arabic text-2xl sm:text-3xl font-bold text-[#0B392D]">
                    {activeCompany.name}
                  </h2>
                  <p className="text-xs text-[#5A6054]">
                    {activeCompany.partnershipType === 'musharakah' ? t.musharakah : t.mudarabah} ·{' '}
                    {activePartners.length} {t.partnersCount} · {cur}
                  </p>
                </div>
                <div className="no-print flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleExport('excel')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border border-[#0B392D]/20 bg-white text-[#0B392D] hover:bg-[#FCFBF7] cursor-pointer"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" /> {t.excel}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExport('pdf')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border border-[#0B392D]/20 bg-white text-[#0B392D] hover:bg-[#FCFBF7] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" /> {t.pdf}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" /> {t.print}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteCo(activeCompany)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border border-red-700/25 bg-white text-red-800 hover:bg-red-50 cursor-pointer"
                    aria-label={t.deleteCompany}
                    title={t.deleteCompany}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.deleteCompany}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-lg border border-[#0B392D]/12 bg-white p-4">
                  <div className="text-xs text-[#5A6054]">{t.totalCapital}</div>
                  <div className="mt-1 text-lg sm:text-xl font-bold tabular-nums text-[#0B392D]">
                    {formatCurrency(totalInvestment, cur)}
                  </div>
                </div>
                <div className="rounded-lg border border-[#0B392D]/12 bg-white p-4">
                  <div className="text-xs text-[#5A6054]">{t.totalProfit}</div>
                  <div className="mt-1 text-lg sm:text-xl font-bold tabular-nums text-[#0B392D]">
                    {formatCurrency(totalProfit, cur)}
                  </div>
                </div>
                <div className="rounded-lg border border-[#0B392D]/12 bg-white p-4">
                  <div className="text-xs text-[#5A6054]">{t.totalLoss}</div>
                  <div className="mt-1 text-lg sm:text-xl font-bold tabular-nums text-red-800">
                    {formatCurrency(totalLoss, cur)}
                  </div>
                </div>
                <div className="rounded-lg border border-[#C5A45D]/45 bg-[#FCFBF7] p-4">
                  <div className="text-xs text-[#5A6054]">
                    {netResult >= 0 ? t.netProfit : t.netLoss}
                  </div>
                  <div
                    className={`mt-1 text-lg sm:text-xl font-bold tabular-nums ${
                      netResult >= 0 ? 'text-[#0B392D]' : 'text-red-800'
                    }`}
                  >
                    {formatCurrency(Math.abs(netResult), cur)}
                  </div>
                </div>
              </div>

              {/* Halal Rule Reminder */}
              <p className="text-xs text-[#0B392D]/85 bg-[#FCFBF7] border border-[#C5A45D]/40 rounded-lg px-4 py-2.5">
                {activeCompany.partnershipType === 'musharakah'
                  ? t.musharakahRule
                  : t.mudarabahRule}
              </p>
            </section>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
              {/* LEFT: Partners & Investments */}
              <section className="lg:col-span-2 rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
                <div className="px-4 py-3.5 border-b border-[#0B392D]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#C5A45D]" />
                    <h3 className="text-sm font-semibold text-[#0B392D]">{t.partnersTitle}</h3>
                  </div>
                  <div className="no-print flex items-center gap-2">
                    {activePartners.length > 0 && !profitRatioOk && (
                      <button
                        type="button"
                        onClick={handleMatchCapitalRatios}
                        className="text-[11px] font-medium text-[#A0823E] underline underline-offset-4 cursor-pointer"
                      >
                        {t.matchCapital}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={openAddPartner}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      {t.addPartner}
                    </button>
                  </div>
                </div>

                {/* Partner Ratio Notice */}
                {activePartners.length > 0 && !profitRatioOk && (
                  <div className="px-4 py-2 bg-amber-50 border-b border-amber-500/20 text-xs text-amber-900 flex items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {t.ratioWarning} ({profitRatioSum.toFixed(1)}%)
                    </span>
                  </div>
                )}

                {/* Add / Edit Partner Form */}
                {showPartnerForm && (
                  <form
                    onSubmit={handleSavePartner}
                    className="no-print p-4 bg-[#FCFBF7] border-b border-[#0B392D]/10 space-y-3"
                  >
                    <div className="text-xs font-semibold text-[#0B392D]">
                      {editingPartnerId ? t.editPartner : t.addPartner}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <label className="text-xs text-[#5A6054] block">
                        {t.partnerName}
                        <input
                          required
                          value={pName}
                          onChange={(e) => setPName(e.target.value)}
                          className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm text-[#242820]"
                        />
                      </label>
                      {activeCompany.partnershipType === 'mudarabah' && (
                        <label className="text-xs text-[#5A6054] block">
                          {t.role}
                          <select
                            value={pRole}
                            onChange={(e) => setPRole(e.target.value as PartnerRole)}
                            className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm"
                          >
                            <option value="capital_provider">{t.capitalProvider}</option>
                            <option value="mudarib">{t.mudarib}</option>
                          </select>
                        </label>
                      )}
                      {!(activeCompany.partnershipType === 'mudarabah' && pRole === 'mudarib') && (
                        <label className="text-xs text-[#5A6054] block">
                          {t.invested} ({cur})
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            required
                            value={pInvested}
                            onChange={(e) => setPInvested(e.target.value)}
                            className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm tabular-nums"
                          />
                        </label>
                      )}
                      <label className="text-xs text-[#5A6054] block">
                        {t.profitShare}
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={pProfitPct}
                          onChange={(e) => setPProfitPct(e.target.value)}
                          placeholder="Auto"
                          className="mt-1 w-full rounded border border-[#0B392D]/20 bg-white px-2.5 py-1.5 text-sm tabular-nums"
                        />
                      </label>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowPartnerForm(false)}
                        className="px-3 py-1.5 text-xs rounded border border-[#0B392D]/20 text-[#5A6054] cursor-pointer"
                      >
                        {t.cancel}
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-4 py-1.5 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
                      >
                        {t.save}
                      </button>
                    </div>
                  </form>
                )}

                {/* Mobile Partner Cards (always visible Edit & Remove without horizontal scrolling) */}
                <div className="md:hidden divide-y divide-[#0B392D]/10">
                  {partnerRows.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-[#5A6054]">
                      {t.noPartners}
                    </div>
                  ) : (
                    partnerRows.map((row) => (
                      <div key={row.partner.id} className="p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-semibold text-[#0B392D] text-base">
                              {row.partner.name}
                            </div>
                            <div className="text-[11px] text-[#5A6054]">
                              {activeCompany.partnershipType === 'mudarabah'
                                ? `${row.partner.partnerRole === 'mudarib' ? t.mudarib : t.capitalProvider} · `
                                : ''}
                              {t.profitShare}: {row.partner.profitRatioPct.toFixed(1)}% · {t.lossShare}: {row.partner.lossRatioPct.toFixed(1)}%
                            </div>
                          </div>
                          <div className="no-print flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => openEditPartner(row.partner)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded border border-[#C5A45D]/60 bg-[#FCFBF7] text-[#0B392D] cursor-pointer"
                            >
                              <Pencil className="h-3 w-3" />
                              {t.edit}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemovePartner(row.partner)}
                              className="p-1.5 rounded border border-red-700/20 text-red-800 hover:bg-red-50 cursor-pointer"
                              aria-label={`Remove ${row.partner.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-[#0B392D]/8">
                          <div>
                            <span className="text-[#5A6054] block">{t.invested}</span>
                            <span className="font-medium tabular-nums text-[#242820]">
                              {formatCurrency(row.invested, cur)} ({row.partner.capitalSharePct.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="text-end">
                            <span className="text-[#5A6054] block">{t.currentBalance}</span>
                            <span className="font-bold tabular-nums text-[#0B392D]">
                              {formatCurrency(row.balance, cur)}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5A6054] block">{t.profitEarned}</span>
                            <span className="font-medium tabular-nums text-[#0B392D]">
                              +{formatCurrency(row.profitEarned, cur)}
                            </span>
                          </div>
                          <div className="text-end">
                            <span className="text-[#5A6054] block">{t.lossShared}</span>
                            <span className="font-medium tabular-nums text-red-800">
                              -{formatCurrency(row.lossShared, cur)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Desktop Partners Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#FCFBF7] text-[#5A6054] text-[11px] uppercase tracking-wider border-b border-[#0B392D]/10">
                        <th className="text-start px-4 py-2.5 font-medium">{t.partnerName}</th>
                        <th className="text-end px-3 py-2.5 font-medium">{t.invested}</th>
                        <th className="text-end px-3 py-2.5 font-medium">{t.profitShare} / {t.lossShare}</th>
                        <th className="text-end px-3 py-2.5 font-medium">{t.profitEarned}</th>
                        <th className="text-end px-3 py-2.5 font-medium">{t.lossShared}</th>
                        <th className="text-end px-4 py-2.5 font-medium">{t.currentBalance}</th>
                        <th className="no-print text-end px-3 py-2.5 font-medium">{t.edit}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B392D]/8">
                      {partnerRows.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-4 py-8 text-center text-sm text-[#5A6054]">
                            {t.noPartners}
                          </td>
                        </tr>
                      ) : (
                        partnerRows.map((row) => (
                          <tr key={row.partner.id} className="hover:bg-[#FCFBF7]/60">
                            <td className="px-4 py-3">
                              <div className="font-medium text-[#0B392D]">{row.partner.name}</div>
                              {activeCompany.partnershipType === 'mudarabah' && (
                                <div className="text-[11px] text-[#5A6054]">
                                  {row.partner.partnerRole === 'mudarib'
                                    ? t.mudarib
                                    : t.capitalProvider}
                                </div>
                              )}
                            </td>
                            <td className="px-3 py-3 text-end tabular-nums whitespace-nowrap">
                              <div>{formatCurrency(row.invested, cur)}</div>
                              <div className="text-[11px] text-[#5A6054]">
                                {row.partner.capitalSharePct.toFixed(1)}%
                              </div>
                            </td>
                            <td className="px-3 py-3 text-end tabular-nums whitespace-nowrap text-xs text-[#5A6054]">
                              <span className="text-[#0B392D] font-medium">
                                {row.partner.profitRatioPct.toFixed(1)}%
                              </span>
                              {' / '}
                              <span className="text-red-800">
                                {row.partner.lossRatioPct.toFixed(1)}%
                              </span>
                            </td>
                            <td className="px-3 py-3 text-end tabular-nums whitespace-nowrap text-[#0B392D] font-medium">
                              +{formatCurrency(row.profitEarned, cur)}
                            </td>
                            <td className="px-3 py-3 text-end tabular-nums whitespace-nowrap text-red-800">
                              -{formatCurrency(row.lossShared, cur)}
                            </td>
                            <td className="px-4 py-3 text-end tabular-nums whitespace-nowrap font-bold text-[#0B392D]">
                              {formatCurrency(row.balance, cur)}
                            </td>
                            <td className="no-print px-3 py-3 text-end whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditPartner(row.partner)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded border border-[#C5A45D]/60 bg-[#FCFBF7] text-[#0B392D] hover:bg-[#C5A45D]/15 cursor-pointer"
                                >
                                  <Pencil className="h-3 w-3" />
                                  {t.edit}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemovePartner(row.partner)}
                                  className="p-1.5 rounded text-[#5A6054] hover:text-red-800 hover:bg-red-50 cursor-pointer"
                                  aria-label={`Remove ${row.partner.name}`}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* RIGHT: Add Profit / Loss Form */}
              <section className="no-print rounded-lg border border-[#0B392D]/15 bg-white p-4 space-y-4">
                <h3 className="text-sm font-semibold text-[#0B392D]">{t.recordTitle}</h3>

                <form onSubmit={handleSaveEntry} className="space-y-3">
                  {/* Profit / Loss toggle */}
                  <div className="grid grid-cols-2 gap-1.5 bg-[#F7F3E9] p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setEntryKind('profit')}
                      className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        entryKind === 'profit'
                          ? 'bg-[#0B392D] text-[#F7F3E9]'
                          : 'text-[#5A6054] hover:text-[#0B392D]'
                      }`}
                    >
                      + {t.profit}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEntryKind('loss')}
                      className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        entryKind === 'loss'
                          ? 'bg-red-800 text-white'
                          : 'text-[#5A6054] hover:text-red-800'
                      }`}
                    >
                      − {t.loss}
                    </button>
                  </div>

                  <label className="text-xs font-medium text-[#5A6054] block">
                    {t.amount} ({cur})
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      required
                      value={entryAmount}
                      onChange={(e) => setEntryAmount(e.target.value)}
                      placeholder="0.00"
                      className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-base font-semibold tabular-nums text-[#242820]"
                    />
                  </label>

                  <label className="text-xs font-medium text-[#5A6054] block">
                    {t.date}
                    <input
                      type="date"
                      required
                      value={entryDate}
                      onChange={(e) => setEntryDate(e.target.value)}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
                    />
                  </label>

                  <label className="text-xs font-medium text-[#5A6054] block">
                    {t.note}
                    <input
                      value={entryNote}
                      onChange={(e) => setEntryNote(e.target.value)}
                      placeholder={t.notePlaceholder}
                      className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
                    />
                  </label>

                  {/* Live Partner Share Preview */}
                  {previewAllocations.length > 0 && (
                    <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/12 p-3 space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6054]">
                        {t.sharePreview}
                      </div>
                      {previewAllocations.map((s) => (
                        <div
                          key={s.partnerId}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-[#242820]">
                            {s.partnerName}{' '}
                            <span className="text-[#5A6054]">({s.ratioPct.toFixed(1)}%)</span>
                          </span>
                          <span
                            className={`font-semibold tabular-nums ${
                              entryKind === 'profit' ? 'text-[#0B392D]' : 'text-red-800'
                            }`}
                          >
                            {entryKind === 'profit' ? '+' : '-'}
                            {formatCurrency(s.amount, cur)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={saving || activePartners.length === 0}
                    className={`w-full py-2.5 text-sm font-semibold rounded-lg text-white transition-colors disabled:opacity-50 cursor-pointer ${
                      entryKind === 'profit'
                        ? 'bg-[#0B392D] hover:bg-[#134E3E]'
                        : 'bg-red-800 hover:bg-red-900'
                    }`}
                  >
                    {entryKind === 'profit' ? t.saveProfit : t.saveLoss}
                  </button>
                </form>
              </section>
            </div>

            {/* Profit & Loss History */}
            <section className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
              <div className="px-4 py-3.5 border-b border-[#0B392D]/10 text-sm font-semibold text-[#0B392D]">
                {t.historyTitle} ({activeRecords.length})
              </div>
              <div className="divide-y divide-[#0B392D]/8">
                {records.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-[#5A6054]">
                    {t.noRecords}
                  </div>
                ) : (
                  records.map((rec) => (
                    <div
                      key={rec.id}
                      className={`px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        rec.isReversed ? 'opacity-50 line-through bg-neutral-50' : ''
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-xs font-semibold ${
                              rec.kind === 'profit' ? 'text-[#0B392D]' : 'text-red-800'
                            }`}
                          >
                            {rec.kind === 'profit' ? t.profit : t.loss}
                          </span>
                          <span className="text-xs text-[#5A6054] tabular-nums">
                            {rec.fromDate}
                          </span>
                          <span className="text-sm font-medium text-[#242820]">{rec.note}</span>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-[#5A6054]">
                          {rec.allocations.map((a) => (
                            <span key={a.partnerId} className="tabular-nums">
                              {a.partnerName}: {rec.kind === 'profit' ? '+' : '-'}
                              {formatCurrency(a.amount, cur)} ({a.ratioPct.toFixed(1)}%)
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <span
                          className={`text-base font-bold tabular-nums ${
                            rec.kind === 'profit' ? 'text-[#0B392D]' : 'text-red-800'
                          }`}
                        >
                          {rec.kind === 'profit' ? '+' : '-'}
                          {formatCurrency(rec.distributedAmount, cur)}
                        </span>
                        {!rec.isReversed ? (
                          <button
                            type="button"
                            onClick={() => handleUndoRecord(rec.id, rec.journalEntryId)}
                            className="no-print p-1.5 rounded text-[#5A6054] hover:text-red-800 hover:bg-red-50 cursor-pointer"
                            title={t.undo}
                          >
                            {isLocalMode ? (
                              <Trash2 className="h-3.5 w-3.5" />
                            ) : (
                              <RotateCcw className="h-3.5 w-3.5" />
                            )}
                          </button>
                        ) : (
                          <span className="text-[11px] text-[#5A6054]">{t.reversed}</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Delete Company Confirmation Modal */}
      {confirmDeleteCo && (
        <div
          className="no-print fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => !deletingCo && setConfirmDeleteCo(null)}
        >
          <div
            className="w-full max-w-sm rounded-xl bg-white border border-[#0B392D]/15 shadow-lg p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="h-9 w-9 rounded-full bg-red-50 text-red-800 flex items-center justify-center shrink-0">
                <Trash2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#0B392D]">
                  {t.deleteConfirmTitle}
                </h3>
                <p className="text-sm font-semibold text-[#242820] mt-0.5 truncate">
                  {confirmDeleteCo.name}
                </p>
                <p className="text-xs text-[#5A6054] mt-1 leading-relaxed">
                  {t.deleteConfirmDesc}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={deletingCo}
                onClick={() => setConfirmDeleteCo(null)}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-[#0B392D]/20 text-[#5A6054] hover:bg-[#FCFBF7] cursor-pointer disabled:opacity-50"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                disabled={deletingCo}
                onClick={handleConfirmDeleteCompany}
                className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-red-800 text-white hover:bg-red-900 cursor-pointer disabled:opacity-50"
              >
                {deletingCo ? t.deleting : t.deleteCompany}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
