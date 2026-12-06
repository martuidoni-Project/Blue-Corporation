# Security Specification — Blue Corporation Portal

## 1. Data Invariants
1. Division documents (`/divisions/{divisionId}`) contain only public corporate directory information (no PII) and may only be created, updated, or deleted by verified administrators (`email_verified == true`).
2. Every division write must strictly enforce exact allowed keys (`order`, `name`, `subtitle`, `websiteUrl`, `websiteLabel`, `updatedAt`, `updatedBy`), valid `https://` or `http://` URL pattern, string size bounds matching `firebase-blueprint.json`, `updatedAt == request.time`, and `updatedBy == request.auth.uid`.
3. Document IDs (`divisionId`, `userId`) must match `^[a-zA-Z0-9_-]+$` and stay within 128 characters.
4. Administrator records (`/admins/{userId}`) cannot be listed or written from the client SDK to prevent role escalation and email PII exposure.

## 2. The Dirty Dozen Adversarial Payloads
1. Unauthenticated create on `/divisions/construction`.
2. Signed-in non-admin user attempting update on `/divisions/construction`.
3. Admin with `email_verified == false` attempting write on `/divisions/construction`.
4. Shadow field injection (`isAdmin: true`) inside `/divisions/construction` create/update.
5. Missing required field (`websiteUrl` omitted) on `/divisions/construction`.
6. Invalid URL protocol (`javascript:alert(1)`) in `websiteUrl`.
7. Oversized `subtitle` string (> 120 chars) causing resource exhaustion.
8. Client-spoofed `updatedAt` timestamp instead of `serverTimestamp()`.
9. Identity spoofing (`updatedBy` set to another UID) by an authenticated user.
10. Oversized or invalid document ID (`/divisions/../../../etc/passwd`).
11. Non-admin attempting `get` or `list` on `/admins/{userId}`.
12. Client attempting self-promotion via `setDoc` on `/admins/{uid}`.
