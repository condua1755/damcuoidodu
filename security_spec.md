# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants

1. Every document ID (`entryId`, `rsvpId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
2. `guestbook_entries` documents must contain only allowed schema fields (`author`, `relation`, `message`, `createdAt`, optional `aiAssisted`) and `createdAt` must equal `request.time`.
3. `guestbook_entries` are immutable to public guests (no public `update` or `delete`; only verified host admin may moderate/delete).
4. `rsvps` documents contain PII (`contact`, `fullName`) and must never be readable (`get`/`list`) or modifiable (`update`/`delete`) by unauthenticated or non-admin users.

## 2. The "Dirty Dozen" Payloads (Adversarial Checks)

1. Shadow field injection on `guestbook_entries` (`{ author: "An", relation: "Bạn", message: "Chúc mừng!", isAdmin: true, createdAt: serverTimestamp() }`) -> `PERMISSION_DENIED`.
2. Client-spoofed timestamp on `guestbook_entries` (`createdAt: "2020-01-01T00:00:00Z"`) -> `PERMISSION_DENIED`.
3. Oversized message (> 500 chars) on `guestbook_entries` -> `PERMISSION_DENIED`.
4. Invalid ID poisoning (`entryId = "../admin/secret"` or 200-char ID) -> `PERMISSION_DENIED`.
5. Public `update` attempt on `guestbook_entries/{entryId}` -> `PERMISSION_DENIED`.
6. Public `delete` attempt on `guestbook_entries/{entryId}` -> `PERMISSION_DENIED`.
7. Public `get` or `list` on `rsvps` (PII scraping attempt) -> `PERMISSION_DENIED`.
8. Unverified email spoofing admin email (`email: "phanhoangphuc0311@gmail.com", email_verified: false`) reading `rsvps` -> `PERMISSION_DENIED`.
9. Out-of-bounds `guestCount: 99` or negative `-1` on `rsvps` -> `PERMISSION_DENIED`.
10. Invalid enum `attending: "maybe"` on `rsvps` -> `PERMISSION_DENIED`.
11. Missing required field (`contact`) on `rsvps` -> `PERMISSION_DENIED`.
12. Ghost field (`verified: true`) on `rsvps` -> `PERMISSION_DENIED`.
