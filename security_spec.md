# MATJAR Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Identity Isolation**: A `users/{userId}` document can only be read or modified by its owner (`request.auth.uid == userId`) or an admin (`isAdmin()`). No non-owner can read user email PII.
2. **No Self-Assigned Admin**: Only an existing admin or the verified runtime bootstrapped admin (`request.auth.token.email == 'mmskofix@gmail.com' && request.auth.token.email_verified == true`) can create/modify documents in `/admins/{adminUid}` or perform administrative content writes.
3. **Published Content Boundary**: Anonymous and non-admin users may only `get` or `list` documents in `articles`, `answers`, and `books` where `resource.data.published == true`. Draft/unpublished content is strictly restricted to `isAdmin()`.
4. **Question Ownership**: Submitted questions require an authenticated, email-verified user whose `request.auth.uid == incoming().userId`, start in `status: 'pending'` with `isPublic: false`, and cannot be self-approved to `answered`.
5. **Bookmark Ownership**: A `bookmarks/{bookmarkId}` document is strictly private to `resource.data.userId == request.auth.uid`.
6. **Immutable Metadata & Server Timestamps**: `createdAt` and `userId` are immutable after creation; `createdAt == request.time` on create, `updatedAt == request.time` on update.
7. **Volumetric & Type Safety**: All IDs match `^[a-zA-Z0-9_\-]+$` and `<= 128` chars. Every string field enforces `.size()` bounds. All arrays enforce `.size() <= MAX` and check element 0 type when non-empty.
8. **Strict Key Allowlists**: Every create operation enforces `keys().hasAll(...)` and `keys().hasOnly(...)`; every update enforces `affectedKeys().hasOnly(...)`.

## 2. Dirty Dozen Attack Payloads (All Must Return `PERMISSION_DENIED`)

1. Unauthenticated write to `/articles/hack`
2. Non-admin reading unpublished article `/articles/draft-01` where `published == false`
3. Shadow field injection on `/users/{uid}` adding `isAdmin: true`
4. Email spoofing where `email == 'mmskofix@gmail.com'` and `email_verified == false`
5. Non-owner reading `/users/{otherUid}` (PII leak attempt)
6. User creating `/questions/q1` with `userId: "someone-else"`
7. User creating `/questions/q2` with `status: "answered"` (state shortcut)
8. User updating `/questions/q3` from `pending` to `answered` or changing `isPublic: true`
9. User injecting a 2KB junk ID into `/bookmarks/<2048-chars>` (ID poisoning)
10. Admin/user writing `title` with 1MB string or invalid non-map type on `/articles/a1` (value poisoning)
11. User writing `/bookmarks/b1` with mismatched `userId` or client-forged `createdAt` timestamp
12. Non-admin creating/updating `/categories/riba`, `/daily_hadith/h1`, `/business_tips/t1`, `/books/b1`, or `/site_settings/global`
