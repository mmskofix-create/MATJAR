import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { buildDefaultChartOfAccounts, buildPartnerAccounts, roundMoney } from './accountingEngine';
import { buildSampleWorkspace } from './sampleData';
import type {
  JournalLine,
  PafmsAccount,
  PafmsAuditLog,
  PafmsBusiness,
  PafmsDistribution,
  PafmsMember,
  PafmsPartner,
  PafmsJournalEntry,
} from './types';

function safeId(prefix: string, raw?: string): string {
  const clean = (raw || `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
  return clean || `${prefix}-${Date.now()}`;
}

export async function fetchOwnedBusinesses(uid: string): Promise<PafmsBusiness[]> {
  try {
    const q = query(collection(db, 'pafms_businesses'), where('ownerUid', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsBusiness, 'id'>) }))
      .filter((b) => b.active !== false);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'pafms_businesses');
  }
}

export async function fetchBusinessBundle(businessId: string): Promise<{
  partners: PafmsPartner[];
  accounts: PafmsAccount[];
  entries: PafmsJournalEntry[];
  distributions: PafmsDistribution[];
  auditLogs: PafmsAuditLog[];
  members: PafmsMember[];
}> {
  const base = `pafms_businesses/${businessId}`;
  try {
    const [pSnap, aSnap, jSnap, dSnap, lSnap, mSnap] = await Promise.all([
      getDocs(query(collection(db, base, 'partners'), limit(100))),
      getDocs(query(collection(db, base, 'accounts'), limit(200))),
      getDocs(query(collection(db, base, 'journal_entries'), limit(300))),
      getDocs(query(collection(db, base, 'distributions'), limit(100))),
      getDocs(query(collection(db, base, 'audit_logs'), limit(150))),
      getDocs(query(collection(db, base, 'members'), limit(50))),
    ]);

    const entries = jSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsJournalEntry, 'id'>) }))
      .sort((a, b) => (b.date === a.date ? b.entryNumber.localeCompare(a.entryNumber) : b.date.localeCompare(a.date)));

    const accounts = aSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsAccount, 'id'>) }))
      .sort((a, b) => a.code.localeCompare(b.code));

    const partners = pSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsPartner, 'id'>) }));
    const distributions = dSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsDistribution, 'id'>) }))
      .sort((a, b) => b.periodKey.localeCompare(a.periodKey));
    const auditLogs = lSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsAuditLog, 'id'>) }));
    const members = mSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PafmsMember, 'id'>) }));

    return { partners, accounts, entries, distributions, auditLogs, members };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, base);
  }
}

export async function createPafmsBusiness(
  ownerUid: string,
  ownerEmail: string,
  ownerName: string,
  payload: Omit<PafmsBusiness, 'id' | 'ownerUid' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = safeId('biz');
  const bizRef = doc(db, 'pafms_businesses', id);
  const memberRef = doc(db, 'pafms_businesses', id, 'members', ownerUid);

  try {
    await setDoc(bizRef, {
      ownerUid,
      name: payload.name.slice(0, 160),
      registrationNo: (payload.registrationNo || '').slice(0, 80),
      partnershipType: payload.partnershipType,
      currency: payload.currency,
      startDate: payload.startDate,
      financialYearStart: payload.financialYearStart,
      profitRule: payload.profitRule,
      lossRule: payload.lossRule,
      lockedThroughDate: payload.lockedThroughDate || '',
      allowNegativeCash: Boolean(payload.allowNegativeCash),
      active: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await setDoc(memberRef, {
      uid: ownerUid,
      email: ownerEmail.slice(0, 200),
      displayName: (ownerName || ownerEmail || 'Owner').slice(0, 120),
      role: 'owner',
      createdAt: serverTimestamp(),
    });

    const batch = writeBatch(db);
    for (const acc of buildDefaultChartOfAccounts()) {
      batch.set(doc(db, 'pafms_businesses', id, 'accounts', acc.id), {
        code: acc.code,
        name: acc.name,
        type: acc.type,
        subType: acc.subType,
        normalBalance: acc.normalBalance,
        openingBalance: acc.openingBalance,
        isSystem: acc.isSystem,
        active: acc.active,
        createdAt: serverTimestamp(),
      });
    }
    batch.set(doc(db, 'pafms_businesses', id, 'audit_logs', safeId('log')), {
      action: 'CREATE_BUSINESS',
      entityType: 'business',
      entityId: id,
      summary: `Created business ${payload.name} (${payload.partnershipType}, ${payload.currency})`,
      actorUid: ownerUid,
      actorEmail: ownerEmail,
      actorRole: 'owner',
      createdAt: serverTimestamp(),
    });
    await batch.commit();
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `pafms_businesses/${id}`);
  }
}

export async function updatePafmsBusiness(
  businessId: string,
  patch: Partial<Pick<PafmsBusiness, 'name' | 'registrationNo' | 'partnershipType' | 'currency' | 'startDate' | 'financialYearStart' | 'profitRule' | 'lossRule' | 'lockedThroughDate' | 'allowNegativeCash' | 'active'>>,
  actor: { uid: string; email: string; role: string }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'pafms_businesses', businessId), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
    await writeAuditLog(businessId, 'UPDATE_BUSINESS', 'business', businessId, 'Updated business configuration / period close settings', actor);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `pafms_businesses/${businessId}`);
  }
}

export async function savePafmsPartner(
  businessId: string,
  partner: Omit<PafmsPartner, 'createdAt' | 'updatedAt'>,
  partnerIndex: number,
  isNew: boolean,
  actor: { uid: string; email: string; role: string }
): Promise<string> {
  const id = isNew ? safeId('ptr') : partner.id;
  try {
    const ref = doc(db, 'pafms_businesses', businessId, 'partners', id);
    const baseData = {
      name: partner.name.slice(0, 160),
      email: (partner.email || '').slice(0, 200),
      phone: (partner.phone || '').slice(0, 40),
      partnerRole: partner.partnerRole,
      capitalSharePct: roundMoney(partner.capitalSharePct),
      profitRatioPct: roundMoney(partner.profitRatioPct),
      lossRatioPct: roundMoney(partner.lossRatioPct),
      openingCapital: roundMoney(partner.openingCapital),
      joinedDate: partner.joinedDate,
      status: partner.status,
      notes: (partner.notes || '').slice(0, 500),
      updatedAt: serverTimestamp(),
    };
    if (isNew) {
      await setDoc(ref, { ...baseData, createdAt: serverTimestamp() });
      const batch = writeBatch(db);
      for (const acc of buildPartnerAccounts(id, partner.name, partnerIndex)) {
        batch.set(doc(db, 'pafms_businesses', businessId, 'accounts', acc.id), {
          code: acc.code,
          name: acc.name,
          type: acc.type,
          subType: acc.subType,
          normalBalance: acc.normalBalance,
          partnerId: acc.partnerId || '',
          openingBalance: acc.openingBalance,
          isSystem: acc.isSystem,
          active: acc.active,
          createdAt: serverTimestamp(),
        });
      }
      await batch.commit();
    } else {
      await updateDoc(ref, baseData);
    }
    await writeAuditLog(businessId, isNew ? 'ADD_PARTNER' : 'UPDATE_PARTNER', 'partner', id, `${isNew ? 'Added' : 'Updated'} partner ${partner.name}`, actor);
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `pafms_businesses/${businessId}/partners/${id}`);
  }
}

export async function savePafmsAccount(
  businessId: string,
  acc: Omit<PafmsAccount, 'createdAt'>
): Promise<string> {
  const id = acc.id ? safeId('acc', acc.id) : safeId('acc');
  try {
    await setDoc(doc(db, 'pafms_businesses', businessId, 'accounts', id), {
      code: acc.code.slice(0, 24),
      name: acc.name.slice(0, 160),
      type: acc.type,
      subType: acc.subType,
      normalBalance: acc.normalBalance,
      partnerId: acc.partnerId || '',
      openingBalance: roundMoney(acc.openingBalance || 0),
      isSystem: Boolean(acc.isSystem),
      active: Boolean(acc.active),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `pafms_businesses/${businessId}/accounts/${id}`);
  }
}

export async function postJournalEntry(
  businessId: string,
  payload: Omit<PafmsJournalEntry, 'id' | 'status' | 'createdAt' | 'createdByUid' | 'createdByEmail'>,
  actor: { uid: string; email: string; role: string }
): Promise<string> {
  const id = safeId('je');
  const cleanLines: JournalLine[] = payload.lines.map((l) => ({
    accountId: l.accountId,
    accountCode: l.accountCode,
    accountName: l.accountName,
    debit: roundMoney(Number(l.debit) || 0),
    credit: roundMoney(Number(l.credit) || 0),
    memo: (l.memo || '').slice(0, 200),
  }));
  const totalDebit = roundMoney(cleanLines.reduce((s, l) => s + l.debit, 0));
  const totalCredit = roundMoney(cleanLines.reduce((s, l) => s + l.credit, 0));

  try {
    await setDoc(doc(db, 'pafms_businesses', businessId, 'journal_entries', id), {
      entryNumber: payload.entryNumber.slice(0, 40),
      date: payload.date,
      periodKey: payload.periodKey,
      type: payload.type,
      description: payload.description.slice(0, 500),
      reference: (payload.reference || '').slice(0, 120),
      paymentMethod: (payload.paymentMethod || '').slice(0, 40),
      category: (payload.category || '').slice(0, 80),
      partnerId: payload.partnerId || '',
      receiptNote: (payload.receiptNote || '').slice(0, 300),
      receiptUrl: (payload.receiptUrl || '').slice(0, 600),
      status: 'posted',
      reversesEntryId: payload.reversesEntryId || '',
      lines: cleanLines,
      totalDebit,
      totalCredit,
      createdByUid: actor.uid,
      createdByEmail: actor.email,
      createdAt: serverTimestamp(),
    });
    await writeAuditLog(
      businessId,
      'POST_JOURNAL',
      'journal_entry',
      id,
      `${payload.entryNumber}: ${payload.description} (Dr/Cr ${totalDebit.toFixed(2)})`,
      actor
    );
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `pafms_businesses/${businessId}/journal_entries/${id}`);
  }
}

export async function reverseJournalEntry(
  businessId: string,
  original: PafmsJournalEntry,
  nextEntryNumber: string,
  actor: { uid: string; email: string; role: string }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'pafms_businesses', businessId, 'journal_entries', original.id), {
      status: 'reversed',
    });
    const revLines: JournalLine[] = original.lines.map((l) => ({
      ...l,
      debit: l.credit,
      credit: l.debit,
      memo: `Reversal of ${original.entryNumber}`,
    }));
    await postJournalEntry(
      businessId,
      {
        entryNumber: nextEntryNumber,
        date: new Date().toISOString().slice(0, 10),
        periodKey: original.periodKey,
        type: 'manual',
        description: `Reversal of ${original.entryNumber}: ${original.description}`,
        reference: original.entryNumber,
        reversesEntryId: original.id,
        lines: revLines,
        totalDebit: original.totalCredit,
        totalCredit: original.totalDebit,
      },
      actor
    );
    await writeAuditLog(businessId, 'REVERSE_JOURNAL', 'journal_entry', original.id, `Reversed entry ${original.entryNumber}`, actor);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `pafms_businesses/${businessId}/journal_entries/${original.id}`);
  }
}

export async function recordDistribution(
  businessId: string,
  dist: Omit<PafmsDistribution, 'id' | 'createdAt' | 'createdByUid'>,
  actor: { uid: string; email: string; role: string }
): Promise<string> {
  const id = safeId('dist');
  try {
    await setDoc(doc(db, 'pafms_businesses', businessId, 'distributions', id), {
      periodKey: dist.periodKey,
      fromDate: dist.fromDate,
      toDate: dist.toDate,
      kind: dist.kind,
      netAmount: roundMoney(dist.netAmount),
      distributedAmount: roundMoney(dist.distributedAmount),
      retainedAmount: roundMoney(dist.retainedAmount),
      method: dist.method,
      allocations: dist.allocations,
      journalEntryId: dist.journalEntryId,
      createdByUid: actor.uid,
      createdAt: serverTimestamp(),
    });
    await writeAuditLog(
      businessId,
      'RECORD_DISTRIBUTION',
      'distribution',
      id,
      `Recorded ${dist.kind} distribution for ${dist.periodKey} (${dist.distributedAmount.toFixed(2)})`,
      actor
    );
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `pafms_businesses/${businessId}/distributions/${id}`);
  }
}

export async function addBusinessMember(
  businessId: string,
  member: Omit<PafmsMember, 'id' | 'createdAt'>,
  actor: { uid: string; email: string; role: string }
): Promise<void> {
  try {
    await setDoc(doc(db, 'pafms_businesses', businessId, 'members', member.uid), {
      uid: member.uid,
      email: member.email.slice(0, 200),
      displayName: member.displayName.slice(0, 120),
      role: member.role,
      partnerId: member.partnerId || '',
      createdAt: serverTimestamp(),
    });
    await writeAuditLog(businessId, 'ADD_MEMBER', 'member', member.uid, `Granted ${member.role} access to ${member.email}`, actor);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `pafms_businesses/${businessId}/members/${member.uid}`);
  }
}

export async function writeAuditLog(
  businessId: string,
  action: string,
  entityType: string,
  entityId: string,
  summary: string,
  actor: { uid: string; email: string; role: string }
): Promise<void> {
  try {
    await setDoc(doc(db, 'pafms_businesses', businessId, 'audit_logs', safeId('log')), {
      action: action.slice(0, 80),
      entityType: entityType.slice(0, 60),
      entityId: entityId.slice(0, 128),
      summary: summary.slice(0, 500),
      actorUid: actor.uid,
      actorEmail: actor.email.slice(0, 200),
      actorRole: actor.role.slice(0, 40),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Audit log write skipped:', err);
  }
}

export async function seedSampleBusinessToFirestore(
  ownerUid: string,
  ownerEmail: string,
  ownerName: string
): Promise<string> {
  const sample = buildSampleWorkspace(ownerUid, ownerEmail);
  const bizId = safeId('biz-albarakah');

  await setDoc(doc(db, 'pafms_businesses', bizId), {
    ownerUid,
    name: sample.business.name,
    registrationNo: sample.business.registrationNo || '',
    partnershipType: sample.business.partnershipType,
    currency: sample.business.currency,
    startDate: sample.business.startDate,
    financialYearStart: sample.business.financialYearStart,
    profitRule: sample.business.profitRule,
    lossRule: sample.business.lossRule,
    lockedThroughDate: '',
    allowNegativeCash: false,
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await setDoc(doc(db, 'pafms_businesses', bizId, 'members', ownerUid), {
    uid: ownerUid,
    email: ownerEmail,
    displayName: ownerName || 'Owner',
    role: 'owner',
    createdAt: serverTimestamp(),
  });

  const batch = writeBatch(db);
  for (const p of sample.partners) {
    batch.set(doc(db, 'pafms_businesses', bizId, 'partners', p.id), {
      name: p.name,
      email: p.email || '',
      phone: p.phone || '',
      partnerRole: p.partnerRole,
      capitalSharePct: p.capitalSharePct,
      profitRatioPct: p.profitRatioPct,
      lossRatioPct: p.lossRatioPct,
      openingCapital: p.openingCapital,
      joinedDate: p.joinedDate,
      status: p.status,
      notes: p.notes || '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const a of sample.accounts) {
    batch.set(doc(db, 'pafms_businesses', bizId, 'accounts', a.id), {
      code: a.code,
      name: a.name,
      type: a.type,
      subType: a.subType,
      normalBalance: a.normalBalance,
      partnerId: a.partnerId || '',
      openingBalance: a.openingBalance,
      isSystem: a.isSystem,
      active: a.active,
      createdAt: serverTimestamp(),
    });
  }
  await batch.commit();

  const jeBatch = writeBatch(db);
  for (const je of sample.entries) {
    jeBatch.set(doc(db, 'pafms_businesses', bizId, 'journal_entries', je.id), {
      entryNumber: je.entryNumber,
      date: je.date,
      periodKey: je.periodKey,
      type: je.type,
      description: je.description,
      reference: je.reference || '',
      paymentMethod: je.paymentMethod || '',
      category: je.category || '',
      partnerId: je.partnerId || '',
      receiptNote: je.receiptNote || '',
      receiptUrl: je.receiptUrl || '',
      status: je.status,
      reversesEntryId: '',
      lines: je.lines,
      totalDebit: je.totalDebit,
      totalCredit: je.totalCredit,
      createdByUid: ownerUid,
      createdByEmail: ownerEmail,
      createdAt: serverTimestamp(),
    });
  }
  jeBatch.set(doc(db, 'pafms_businesses', bizId, 'audit_logs', safeId('log')), {
    action: 'SEED_SAMPLE_BUSINESS',
    entityType: 'business',
    entityId: bizId,
    summary: 'Loaded sample Musharakah dataset (Al-Barakah Trading Co., INR)',
    actorUid: ownerUid,
    actorEmail: ownerEmail,
    actorRole: 'owner',
    createdAt: serverTimestamp(),
  });
  await jeBatch.commit();

  return bizId;
}
