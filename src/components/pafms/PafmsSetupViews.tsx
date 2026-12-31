import { useState, type FormEvent } from 'react';
import { Building2, Lock, Plus, ShieldCheck, UserPlus, Users } from 'lucide-react';
import { computeAccountBalances } from '../../pafms/accountingEngine';
import { formatCurrency } from '../../pafms/exportUtils';
import type { PafmsDict } from '../../pafms/pafmsI18n';
import {
  CURRENCIES,
  type AccountSubType,
  type AccountType,
  type CurrencyCode,
  type DistributionRule,
  type MemberRole,
  type PafmsAccount,
  type PafmsBusiness,
  type PafmsJournalEntry,
  type PafmsMember,
  type PafmsPartner,
  type PartnerRole,
  type PartnershipType,
} from '../../pafms/types';

/* -------------------------------------------------------------------------- */
/*                               BUSINESSES VIEW                              */
/* -------------------------------------------------------------------------- */

interface BusinessesViewProps {
  businesses: PafmsBusiness[];
  activeBusiness: PafmsBusiness;
  members: PafmsMember[];
  partners: PafmsPartner[];
  isDemoMode: boolean;
  onSelectBusiness: (id: string) => void;
  onCreateBusiness: (
    payload: Omit<PafmsBusiness, 'id' | 'ownerUid' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>;
  onUpdateBusiness: (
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
  ) => Promise<void>;
  onAddMember: (member: Omit<PafmsMember, 'id' | 'createdAt'>) => Promise<void>;
  onLoadSample: () => Promise<void>;
  dict: PafmsDict;
}

export function BusinessesView({
  businesses,
  activeBusiness,
  members,
  partners,
  isDemoMode,
  onSelectBusiness,
  onCreateBusiness,
  onUpdateBusiness,
  onAddMember,
  onLoadSample,
}: BusinessesViewProps) {
  const today = new Date().toISOString().slice(0, 10);
  const [showCreate, setShowCreate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  // Create form state
  const [newName, setNewName] = useState('');
  const [newReg, setNewReg] = useState('');
  const [newType, setNewType] = useState<PartnershipType>('musharakah');
  const [newCurrency, setNewCurrency] = useState<CurrencyCode>('INR');
  const [newStart, setNewStart] = useState(today);
  const [newFy, setNewFy] = useState(`${today.slice(0, 4)}-01-01`);
  const [newProfitRule, setNewProfitRule] = useState<DistributionRule>('custom_ratio');
  const [newLossRule, setNewLossRule] = useState<DistributionRule>('capital_ratio');

  // Edit active business state
  const [editLocked, setEditLocked] = useState(activeBusiness.lockedThroughDate || '');
  const [editAllowNeg, setEditAllowNeg] = useState(activeBusiness.allowNegativeCash);
  const [editProfitRule, setEditProfitRule] = useState<DistributionRule>(activeBusiness.profitRule);
  const [editLossRule, setEditLossRule] = useState<DistributionRule>(activeBusiness.lossRule);

  // Member access state
  const [memUid, setMemUid] = useState('');
  const [memEmail, setMemEmail] = useState('');
  const [memName, setMemName] = useState('');
  const [memRole, setMemRole] = useState<MemberRole>('accountant');
  const [memPartnerId, setMemPartnerId] = useState('');

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setBusy(true);
    setMsg('');
    try {
      await onCreateBusiness({
        name: newName.trim(),
        registrationNo: newReg.trim(),
        partnershipType: newType,
        currency: newCurrency,
        startDate: newStart,
        financialYearStart: newFy,
        profitRule: newProfitRule,
        lossRule: newType === 'musharakah' ? 'capital_ratio' : newLossRule,
        lockedThroughDate: '',
        allowNegativeCash: false,
        active: true,
      });
      setNewName('');
      setNewReg('');
      setShowCreate(false);
      setMsg('Business created successfully with default Islamic Chart of Accounts.');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Unable to create business.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    try {
      await onUpdateBusiness({
        lockedThroughDate: editLocked,
        allowNegativeCash: editAllowNeg,
        profitRule: editProfitRule,
        lossRule: activeBusiness.partnershipType === 'musharakah' ? 'capital_ratio' : editLossRule,
      });
      setMsg('Business settings and period close lock saved.');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Failed to update settings.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!memUid.trim() || !memEmail.trim()) return;
    setBusy(true);
    setMsg('');
    try {
      await onAddMember({
        uid: memUid.trim(),
        email: memEmail.trim(),
        displayName: memName.trim() || memEmail.split('@')[0],
        role: memRole,
        partnerId: memRole === 'partner' ? memPartnerId : '',
      });
      setMemUid('');
      setMemEmail('');
      setMemName('');
      setMsg('Member access updated.');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Failed to add member.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4">
        <div>
          <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">
            Businesses &amp; Partnership Setup
          </h1>
          <p className="text-sm text-[#5A6054]">
            Manage multiple partnerships, accounting periods, distribution rules, and access roles.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isDemoMode && (
            <button
              type="button"
              onClick={onLoadSample}
              className="px-3.5 py-2 text-xs font-medium rounded border border-[#0B392D]/25 text-[#0B392D] hover:bg-[#0B392D]/5 cursor-pointer"
            >
              Load Sample Business
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowCreate((s) => !s)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New Business
          </button>
        </div>
      </div>

      {msg && (
        <div className="rounded border border-[#C5A45D]/50 bg-[#FCFBF7] px-4 py-2.5 text-sm text-[#0B392D]">
          {msg}
        </div>
      )}

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-lg border border-[#0B392D]/15 bg-white p-5 space-y-4"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
            Create New Partnership Business
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="text-xs font-medium text-[#5A6054] block">
              Business Name *
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Hidayah Wholesale LLP"
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Registration / LLP No.
              <input
                value={newReg}
                onChange={(e) => setNewReg(e.target.value)}
                placeholder="Optional"
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Partnership Type
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as PartnershipType)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white"
              >
                <option value="musharakah">Musharakah (Joint Capital)</option>
                <option value="mudarabah">Mudarabah (Capital + Labor)</option>
                <option value="general">General Partnership</option>
              </select>
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Currency
              <select
                value={newCurrency}
                onChange={(e) => setNewCurrency(e.target.value as CurrencyCode)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Start Date
              <input
                type="date"
                value={newStart}
                onChange={(e) => setNewStart(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Financial Year Start
              <input
                type="date"
                value={newFy}
                onChange={(e) => setNewFy(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Profit Rule
              <select
                value={newProfitRule}
                onChange={(e) => setNewProfitRule(e.target.value as DistributionRule)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white"
              >
                <option value="custom_ratio">Custom Agreed Ratio</option>
                <option value="capital_ratio">Capital Ratio</option>
                <option value="equal">Equal Split</option>
              </select>
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Loss Rule
              <select
                value={newType === 'musharakah' ? 'capital_ratio' : newLossRule}
                disabled={newType === 'musharakah'}
                onChange={(e) => setNewLossRule(e.target.value as DistributionRule)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white disabled:bg-[#F7F3E9]"
              >
                <option value="capital_ratio">Capital Ratio (Fiqh Default)</option>
                <option value="custom_ratio">Custom Agreed Ratio</option>
                <option value="equal">Equal Split</option>
              </select>
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-4 py-2 text-xs rounded border border-[#0B392D]/20 text-[#5A6054] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="px-5 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] disabled:opacity-60 cursor-pointer"
            >
              {busy ? 'Creating...' : 'Create Business'}
            </button>
          </div>
        </form>
      )}

      {/* Business List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {businesses.map((biz) => {
          const active = biz.id === activeBusiness.id;
          return (
            <button
              key={biz.id}
              type="button"
              onClick={() => onSelectBusiness(biz.id)}
              className={`text-start rounded-lg border p-5 transition-colors cursor-pointer ${
                active
                  ? 'border-[#0B392D] bg-[#0B392D] text-[#F7F3E9]'
                  : 'border-[#0B392D]/12 bg-white text-[#242820] hover:border-[#C5A45D]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Building2 className={`h-4 w-4 ${active ? 'text-[#C5A45D]' : 'text-[#0B392D]'}`} />
                <span className="text-[11px] uppercase tracking-wider opacity-80">
                  {biz.currency}
                </span>
              </div>
              <h3 className="mt-3 font-arabic text-xl font-bold">{biz.name}</h3>
              <p className="mt-1 text-xs capitalize opacity-80">
                {biz.partnershipType} · Started {biz.startDate}
              </p>
              {biz.lockedThroughDate && (
                <p className="mt-2 inline-flex items-center gap-1 text-[11px] opacity-85">
                  <Lock className="h-3 w-3" /> Locked through {biz.lockedThroughDate}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Period Lock & Controls */}
      <form
        onSubmit={handleSaveSettings}
        className="rounded-lg border border-[#0B392D]/12 bg-white p-5 space-y-4"
      >
        <div className="flex items-center gap-2 text-[#0B392D]">
          <Lock className="h-4 w-4 text-[#C5A45D]" />
          <h2 className="text-sm font-semibold uppercase tracking-wider">
            Active Business Controls &amp; Period Close ({activeBusiness.name})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <label className="text-xs font-medium text-[#5A6054] block">
            Locked Through Date (blocks back-dated entries)
            <input
              type="date"
              value={editLocked}
              onChange={(e) => setEditLocked(e.target.value)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
            />
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            Default Profit Rule
            <select
              value={editProfitRule}
              onChange={(e) => setEditProfitRule(e.target.value as DistributionRule)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white"
            >
              <option value="custom_ratio">Custom Ratio</option>
              <option value="capital_ratio">Capital Ratio</option>
              <option value="equal">Equal Split</option>
            </select>
          </label>
          <label className="text-xs font-medium text-[#5A6054] block">
            Default Loss Rule
            <select
              value={activeBusiness.partnershipType === 'musharakah' ? 'capital_ratio' : editLossRule}
              disabled={activeBusiness.partnershipType === 'musharakah'}
              onChange={(e) => setEditLossRule(e.target.value as DistributionRule)}
              className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white disabled:bg-[#F7F3E9]"
            >
              <option value="capital_ratio">Capital Ratio</option>
              <option value="custom_ratio">Custom Ratio</option>
              <option value="equal">Equal Split</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-[#242820] py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={editAllowNeg}
              onChange={(e) => setEditAllowNeg(e.target.checked)}
              className="accent-[#0B392D]"
            />
            Allow negative Cash balance
          </label>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={busy}
            className="px-4 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
          >
            Save Controls
          </button>
        </div>
      </form>

      {/* Role-based Access Management */}
      <div className="rounded-lg border border-[#0B392D]/12 bg-white p-5 space-y-4">
        <div className="flex items-center gap-2 text-[#0B392D]">
          <ShieldCheck className="h-4 w-4 text-[#C5A45D]" />
          <h2 className="text-sm font-semibold uppercase tracking-wider">
            Team Access Control (Owner / Accountant / Partner)
          </h2>
        </div>
        <p className="text-xs text-[#5A6054]">
          Access rules are enforced per business in Firestore security rules. Grant accountant or
          read-only partner access by Firebase User UID and email.
        </p>

        <form onSubmit={handleAddMember} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <input
            required
            placeholder="User UID"
            value={memUid}
            onChange={(e) => setMemUid(e.target.value)}
            className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
          />
          <input
            required
            type="email"
            placeholder="Email address"
            value={memEmail}
            onChange={(e) => setMemEmail(e.target.value)}
            className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
          />
          <input
            placeholder="Display name"
            value={memName}
            onChange={(e) => setMemName(e.target.value)}
            className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
          />
          <select
            value={memRole}
            onChange={(e) => setMemRole(e.target.value as MemberRole)}
            className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
          >
            <option value="accountant">Accountant</option>
            <option value="partner">Partner (Read-Only)</option>
            <option value="owner">Owner</option>
          </select>
          <button
            type="submit"
            disabled={busy}
            className="px-4 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
          >
            Grant Access
          </button>
          {memRole === 'partner' && partners.length > 0 && (
            <select
              value={memPartnerId}
              onChange={(e) => setMemPartnerId(e.target.value)}
              className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white sm:col-span-2"
            >
              <option value="">Link to partner profile...</option>
              {partners.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          )}
        </form>

        <div className="overflow-x-auto border-t border-[#0B392D]/10 pt-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase text-[#5A6054] tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start py-2">Member</th>
                <th className="text-start py-2">Email</th>
                <th className="text-start py-2">Role</th>
                <th className="text-start py-2">UID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {members.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 text-[#5A6054] text-xs">
                    Business owner has full access. Add accountants or partners above.
                  </td>
                </tr>
              ) : (
                members.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2 font-medium text-[#0B392D]">{m.displayName}</td>
                    <td className="py-2 text-[#5A6054]">{m.email}</td>
                    <td className="py-2 capitalize">{m.role}</td>
                    <td className="py-2 font-mono text-xs text-[#5A6054]">{m.uid}</td>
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
/*                                PARTNERS VIEW                               */
/* -------------------------------------------------------------------------- */

interface PartnersViewProps {
  business: PafmsBusiness;
  partners: PafmsPartner[];
  onSavePartner: (
    partner: Omit<PafmsPartner, 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => Promise<void>;
  dict: PafmsDict;
}

export function PartnersView({ business, partners, onSavePartner, dict }: PartnersViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<PartnerRole>('active_partner');
  const [capPct, setCapPct] = useState('0');
  const [profPct, setProfPct] = useState('0');
  const [lossPct, setLossPct] = useState('0');
  const [openingCap, setOpeningCap] = useState('0');
  const [joinedDate, setJoinedDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');
  const [feedback, setFeedback] = useState('');

  const activePartners = partners.filter((p) => p.status === 'active');
  const sumCap = activePartners.reduce((s, p) => s + p.capitalSharePct, 0);
  const sumProf = activePartners.reduce((s, p) => s + p.profitRatioPct, 0);
  const sumLoss = activePartners.reduce((s, p) => s + p.lossRatioPct, 0);

  const openNew = () => {
    setEditingId(null);
    setName('');
    setEmail('');
    setPhone('');
    setRole('active_partner');
    setCapPct('0');
    setProfPct('0');
    setLossPct('0');
    setOpeningCap('0');
    setJoinedDate(new Date().toISOString().slice(0, 10));
    setNotes('');
    setStatus('active');
    setShowForm(true);
  };

  const openEdit = (p: PafmsPartner) => {
    setEditingId(p.id);
    setName(p.name);
    setEmail(p.email || '');
    setPhone(p.phone || '');
    setRole(p.partnerRole);
    setCapPct(String(p.capitalSharePct));
    setProfPct(String(p.profitRatioPct));
    setLossPct(String(p.lossRatioPct));
    setOpeningCap(String(p.openingCapital));
    setJoinedDate(p.joinedDate);
    setNotes(p.notes || '');
    setStatus(p.status);
    setShowForm(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await onSavePartner(
        {
          id: editingId || '',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          partnerRole: role,
          capitalSharePct: Number(capPct) || 0,
          profitRatioPct: Number(profPct) || 0,
          lossRatioPct: Number(lossPct) || 0,
          openingCapital: Number(openingCap) || 0,
          joinedDate,
          status,
          notes: notes.trim(),
        },
        !editingId
      );
      setShowForm(false);
      setFeedback(
        editingId
          ? 'Partner updated.'
          : 'Partner added with dedicated Capital, Current/Drawings, and Loan accounts.'
      );
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to save partner.');
    }
  };

  const ratiosValid = (v: number) => Math.abs(v - 100) < 0.05;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4">
        <div>
          <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">Partner Management</h1>
          <p className="text-sm text-[#5A6054]">
            Configure unlimited partners, roles, opening capital, and profit/loss sharing ratios.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
        >
          <UserPlus className="h-3.5 w-3.5" />
          Add Partner
        </button>
      </div>

      {/* Ratio Health Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        {[
          { label: 'Active Capital Share Total', val: sumCap },
          { label: 'Active Profit Ratio Total', val: sumProf },
          { label: 'Active Loss Ratio Total', val: sumLoss },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-lg border px-4 py-3 flex items-center justify-between ${
              ratiosValid(item.val)
                ? 'border-[#0B392D]/15 bg-[#FCFBF7] text-[#0B392D]'
                : 'border-amber-600/35 bg-amber-50 text-amber-900'
            }`}
          >
            <span>{item.label}</span>
            <span className="font-semibold tabular-nums">{item.val.toFixed(2)}%</span>
          </div>
        ))}
      </div>

      {feedback && (
        <div className="rounded border border-[#C5A45D]/50 bg-[#FCFBF7] px-4 py-2.5 text-sm text-[#0B392D]">
          {feedback}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-[#0B392D]/15 bg-white p-5 space-y-4"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0B392D]">
            {editingId ? 'Edit Partner' : 'Add New Partner'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="text-xs font-medium text-[#5A6054] block">
              Full Name *
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Partner Role
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as PartnerRole)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] bg-white"
              >
                <option value="active_partner">Active Partner</option>
                <option value="capital_provider">Capital Provider (Rabb al-Mal)</option>
                <option value="mudarib">Managing Mudarib (Work only)</option>
              </select>
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Phone
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Capital Share %
              <input
                type="number"
                step="0.01"
                value={capPct}
                onChange={(e) => setCapPct(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] tabular-nums"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Profit Ratio %
              <input
                type="number"
                step="0.01"
                value={profPct}
                onChange={(e) => setProfPct(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] tabular-nums"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Loss Ratio %
              <input
                type="number"
                step="0.01"
                value={lossPct}
                onChange={(e) => setLossPct(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] tabular-nums"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Opening Capital ({business.currency})
              <input
                type="number"
                step="0.01"
                value={openingCap}
                onChange={(e) => setOpeningCap(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820] tabular-nums"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Joined Date
              <input
                type="date"
                value={joinedDate}
                onChange={(e) => setJoinedDate(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
            <label className="text-xs font-medium text-[#5A6054] block">
              Status
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'active' | 'inactive')}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>
            <label className="text-xs font-medium text-[#5A6054] block sm:col-span-2">
              Notes
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs rounded border border-[#0B392D]/20 text-[#5A6054] cursor-pointer"
            >
              {dict.common.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
            >
              {dict.common.save}
            </button>
          </div>
        </form>
      )}

      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-[#5A6054] text-xs uppercase tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3 font-medium">Partner</th>
                <th className="text-start px-4 py-3 font-medium">Role</th>
                <th className="text-end px-4 py-3 font-medium">Opening Capital</th>
                <th className="text-end px-4 py-3 font-medium">Capital %</th>
                <th className="text-end px-4 py-3 font-medium">Profit %</th>
                <th className="text-end px-4 py-3 font-medium">Loss %</th>
                <th className="text-start px-4 py-3 font-medium">Status</th>
                <th className="text-end px-5 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {partners.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-8 text-center text-[#5A6054]">
                    <Users className="h-5 w-5 mx-auto mb-2 text-[#C5A45D]" />
                    {dict.common.noData}
                  </td>
                </tr>
              ) : (
                partners.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FCFBF7]/70">
                    <td className="px-5 py-3">
                      <div className="font-medium text-[#0B392D]">{p.name}</div>
                      {p.email && <div className="text-xs text-[#5A6054]">{p.email}</div>}
                    </td>
                    <td className="px-4 py-3 text-[#5A6054] capitalize">
                      {p.partnerRole.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums">
                      {formatCurrency(p.openingCapital, business.currency)}
                    </td>
                    <td className="px-4 py-3 text-end tabular-nums">{p.capitalSharePct.toFixed(2)}%</td>
                    <td className="px-4 py-3 text-end tabular-nums">{p.profitRatioPct.toFixed(2)}%</td>
                    <td className="px-4 py-3 text-end tabular-nums">{p.lossRatioPct.toFixed(2)}%</td>
                    <td className="px-4 py-3 capitalize text-xs">
                      <span
                        className={
                          p.status === 'active' ? 'text-[#0B392D] font-medium' : 'text-[#5A6054]'
                        }
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-end">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="text-xs font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 cursor-pointer"
                      >
                        Edit
                      </button>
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
/*                             CHART OF ACCOUNTS                              */
/* -------------------------------------------------------------------------- */

interface AccountsViewProps {
  business: PafmsBusiness;
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  onSaveAccount: (acc: Omit<PafmsAccount, 'createdAt'>) => Promise<void>;
  dict: PafmsDict;
}

const ACCOUNT_TYPES: AccountType[] = ['asset', 'liability', 'equity', 'income', 'expense'];

export function AccountsView({ business, accounts, entries, onSaveAccount }: AccountsViewProps) {
  const balances = computeAccountBalances(accounts, entries);
  const [filterType, setFilterType] = useState<'all' | AccountType>('all');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>('expense');
  const [subType, setSubType] = useState<AccountSubType>('operating');
  const [feedback, setFeedback] = useState('');

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) return;
    const normalBalance = type === 'asset' || type === 'expense' ? 'debit' : 'credit';
    try {
      await onSaveAccount({
        id: `acc-${code.trim()}`,
        code: code.trim(),
        name: name.trim(),
        type,
        subType,
        normalBalance,
        openingBalance: 0,
        isSystem: false,
        active: true,
      });
      setCode('');
      setName('');
      setFeedback(`Added account ${code.trim()} — ${name.trim()}.`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to save account.');
    }
  };

  const visible =
    filterType === 'all'
      ? balances
      : balances.filter((b) => b.account.type === filterType);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B392D]/12 pb-4">
        <div>
          <h1 className="font-arabic text-2xl font-bold text-[#0B392D]">Chart of Accounts</h1>
          <p className="text-sm text-[#5A6054]">
            Structured Asset, Liability, Equity, Income, and Expense ledger accounts.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', ...ACCOUNT_TYPES] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 text-xs capitalize rounded border cursor-pointer ${
                filterType === t
                  ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                  : 'bg-white text-[#5A6054] border-[#0B392D]/15 hover:border-[#0B392D]/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Add Custom Account */}
      <form
        onSubmit={handleAdd}
        className="rounded-lg border border-[#0B392D]/12 bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
      >
        <input
          required
          placeholder="Code (e.g. 5600)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm font-mono"
        />
        <input
          required
          placeholder="Account Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as AccountType)}
          className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white capitalize"
        >
          {ACCOUNT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={subType}
          onChange={(e) => setSubType(e.target.value as AccountSubType)}
          className="rounded border border-[#0B392D]/20 px-3 py-2 text-sm bg-white"
        >
          <option value="operating">Operating</option>
          <option value="cash">Cash</option>
          <option value="bank">Bank</option>
          <option value="receivable">Receivable</option>
          <option value="payable">Payable</option>
          <option value="other">Other</option>
        </select>
        <button
          type="submit"
          className="px-4 py-2 text-xs font-medium rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] cursor-pointer"
        >
          + Add Account
        </button>
      </form>

      {feedback && (
        <div className="rounded border border-[#C5A45D]/50 bg-[#FCFBF7] px-4 py-2 text-sm text-[#0B392D]">
          {feedback}
        </div>
      )}

      <div className="rounded-lg border border-[#0B392D]/12 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FCFBF7] text-[#5A6054] text-xs uppercase tracking-wider border-b border-[#0B392D]/10">
                <th className="text-start px-5 py-3 font-medium">Code</th>
                <th className="text-start px-4 py-3 font-medium">Account Name</th>
                <th className="text-start px-4 py-3 font-medium">Type</th>
                <th className="text-start px-4 py-3 font-medium">Normal</th>
                <th className="text-end px-4 py-3 font-medium">Total Dr</th>
                <th className="text-end px-4 py-3 font-medium">Total Cr</th>
                <th className="text-end px-5 py-3 font-medium">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B392D]/8">
              {visible.map((row) => (
                <tr key={row.account.id} className="hover:bg-[#FCFBF7]/70">
                  <td className="px-5 py-2.5 font-mono text-xs text-[#0B392D]">
                    {row.account.code}
                  </td>
                  <td className="px-4 py-2.5 text-[#242820]">{row.account.name}</td>
                  <td className="px-4 py-2.5 capitalize text-[#5A6054]">{row.account.type}</td>
                  <td className="px-4 py-2.5 capitalize text-[#5A6054] text-xs">
                    {row.account.normalBalance}
                  </td>
                  <td className="px-4 py-2.5 text-end tabular-nums text-[#5A6054]">
                    {formatCurrency(row.debitTotal, business.currency)}
                  </td>
                  <td className="px-4 py-2.5 text-end tabular-nums text-[#5A6054]">
                    {formatCurrency(row.creditTotal, business.currency)}
                  </td>
                  <td className="px-5 py-2.5 text-end font-semibold tabular-nums text-[#0B392D]">
                    {formatCurrency(row.netBalance, business.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
