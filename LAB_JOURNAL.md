## Task 1 – Akeyless Console (UI) Walkthrough
- **Status:** Completed
- **Workspace Path:** `/Candidate GitHub Access/login/avishaaz1/`
- **Access Method:** Authenticated via GitHub (`Akeyless GitHub Authentication`)

### Key Concepts Covered (Ready for Demo)
1. **Authentication Methods (`Users & Auth Methods`):**
   - Mechanisms for users and machines/workloads to prove their identity to Akeyless (e.g., API Key, GitHub OIDC, AWS IAM, Azure AD, K8s, LDAP, SAML).
   - Used in Task 2 to create an API Key (`p-xxxxxxxx`) for CLI access.
2. **Access Roles (`Access Roles`):**
   - RBAC layer defining **what** an authenticated identity can do (**Permissions:** `Read`, `List`, `Create`, `Update`, `Delete`) and **where** (**Path/Rules**).
   - Associated with Auth Methods to enforce Least Privilege.
3. **Secret & Item Types (`Items`):**
   - **Static Secret:** Fixed key-value or file secrets (e.g., `MySecret`).
   - **Dynamic Secret:** Just-in-time (JIT), temporary credentials generated on demand with automatic expiration (used in Tasks 3–4 for PostgreSQL).
   - **Rotated Secret:** Automatically rotated credentials for long-lived accounts.
   - **Certificates & Keys:** Encryption Keys (DFC), SSH Cert Issuers, PKI Cert Issuers.

   ## Task 2 – Static Secret & CLI (Least Privilege)
- **Status:** Completed
- **Secret Path:** `/Candidate GitHub Access/login/avishaaz1/MySecret`
- **Auth Method:** API Key (`p-xxxxxxxx`, Access Key stored locally in `.env` – `<REDACTED>`)
- **Access Role:** `my-cli-role` with `Read` + `List` permissions only on `MySecret`

### Verification Results
1. **Positive Test (Read via CLI):**
   - Command: `akeyless get-secret-value --name "/Candidate GitHub Access/login/avishaaz1/MySecret"`
   - Result: Passed — retrieved expected value (`<REDACTED>`).
2. **Negative Test (Delete without permission – Least Privilege):**
   - Command: `akeyless delete-item --name "/Candidate GitHub Access/login/avishaaz1/MySecret"`
   - Result: Blocked as expected — `401 Unauthorized` (`UnauthorizedAccess`), confirming the Access Role enforces `Read + List` only and does not allow deletion.
   - Audit Log: Verified the blocked attempt is logged and traceable by `session_id` (`s-hpimyiv5prrenqlo`).

### Troubleshooting & Notes
- Downloaded `akeyless.exe` directly via `curl.exe` from the official S3 binary URL (`.exe` suffix) after PowerShell `iwr` returned 404.
- Moved binary to `C:\Users\rafia\.akeyless\bin\akeyless.exe` to keep the Git repository clean.

## Repo setup – 2026-12-21
- **Status:** Completed
- **Remote:** `avishaaz1/akeyless-qa-automation-technical-assignmen` (the GitHub name is missing the final `t` in "assignment").
- `.env` stays on disk only. `.gitignore` excludes it, Playwright reports, and auth-state files.
- Local history was rewritten before the first push so the access key is not in the published commits. The access id in this journal is the placeholder `p-xxxxxxxx`; the real id remains in `.env`.

