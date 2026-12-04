# தாய்மடி — interactive pregnancy-care prototype

## Scope and safety
This workspace is a new React/Vite implementation, not an import of thaaymadi.site. Existing production code, accounts, records and backend were not available here. This version is intentionally a browser-local demonstration, as established in the development conversation. Do not enter real health information or contact details.

Implemented: Tamil-default interface with six persistent language choices, a connected seven-stage workflow, role demonstration dashboards, simulated pulse/contact-temperature/band-motion streams, manual demo entries, symptom questionnaires and comparisons, unmodified PDF/JPEG/PNG storage in IndexedDB, document previews/download/deletion, local doctor-role reviews, contact preferences, appointment requests, SOS events and local acknowledgment, a 1–40 week educational navigation/checklist, date-filtered history, report preview and multi-page PDF download using the uploaded banner, reduced-motion preferences and catch-all routing.

Not implemented: secure authentication, email verification/reset, authorization/RLS, private cloud storage, actual patient assignments, real Bluetooth or sensor connectivity, clinical validation, automated clinician-approved triage rules, notification providers, emergency calls, OCR/AI analysis, conversational AI, remote backups or clinically reviewed week-specific content. Screens explicitly identify these limitations. Roles change presentation only; all demo roles inspect the same local workspace. An acknowledged SOS event does not mean an emergency responder was notified.

## Local data
Metadata and preferences use localStorage keys prefixed `thaaymadi-`. Original files use the `thaaymadi-prototype` IndexedDB database. Browser storage is not a protected clinical database and is neither encrypted by this application nor backed up. Success feedback follows confirmed local writes. Exported PDFs are demo compilations, not clinical records or diagnoses. Original documents are indexed rather than appended. Patient-entered text, original files and demo clinician notes are never automatically translated. PDF text is browser-rendered to preserve native-script shaping; it is rasterized, not searchable or screen-reader-tagged.

## Run and publish
Use the existing project scripts to run Vite or build the project; do not replace package.json. Runtime dependencies include React Router, Framer Motion, Lucide, Recharts, react-hook-form, Zod, the Zod resolver, Sonner, html2canvas and jsPDF. The platform installs missing imports. No backend environment variables or API keys are required for this prototype.

Publish using the OnSpace Publish control. An exported deployment needs static Vite hosting with SPA fallback to index.html for BrowserRouter paths. Font downloads require access to Google Fonts. The dashboard/PDF banner is imported from `src/assets/dashboard-banner.png`; partner images use only the supplied asset URLs. Keep their proportions and approved wording.

## Verification checklist — browser execution still required
- Fresh browser: Tamil is the initial language; all six language choices persist and switch without a reload.
- Explore mother, doctor and administrator demo entry; missing fields/consent show errors. Exit and re-enter without claiming secure authentication.
- Simulated stream starts, pauses, resumes, stops and resets. Change intervals; verify no simulated samples enter manual history.
- Add each manual parameter, including slash-form BP; invalid numeric inputs fail. Confirm timestamps and local-calendar date filters.
- Submit one daily questionnaire. Duplicate daily submission is prevented. Confirm saved answers and comparison on future dates; no normal/healthy/diagnostic status is produced.
- Upload genuine sample PDF/JPEG/PNG files and reject other types, misleading signatures, empty files and files over 10 MB. Verify original bytes survive storage/download. Test quota/storage-denied failures and unavailable-file states.
- Change to doctor demo role, review a sample document and add a dated note. Original file must remain unchanged. No actual authorization is implied.
- Create an SOS after confirmation, cancel an accidental request and acknowledge locally in doctor mode. Status remains not sent; no provider is called.
- Complete/reset week checklists, inspect all 40 week controls and the explicit clinical-content review notices.
- Preview/export empty, full and date-range PDFs in every language. Check long names/notes, banner proportions, repeated table headers, footer/page counts, no clipping and contact-consent exclusions. An overflow check aborts export rather than saving a clipped page.
- Test 360px mobile, tablet and desktop layouts; horizontal report preview stays inside its dialog. Check keyboard focus, Escape, native dialog focus trapping, language-panel dismissal and reduced-motion settings/OS preference.
- Clear local entries/files through Profile or administrator Settings. Refresh and verify the workspace is empty.

No browser execution or automated build/test command was available through the editor tools during this completion; the checklist is not a claim of passing tests.

## Production next stage
Initialize OnSpace Cloud only when implementing real backend functionality. Add authenticated patient IDs, consent-governed assignments, least-privilege RLS, private buckets and signed file access, append-only clinical history, audit trails and tested failure handling before accepting real records. Use server-side OnSpace AI for a separately stored report analysis only after explicit implementation. Notifications require configured, verified providers and provider-confirmed delivery states. Clinicians must approve every clinical rule and educational translation. Validated medical hardware, security/privacy review and applicable regulatory approval are prerequisites for real-world use.

Education source links: NHS Best Start in Life, week-by-week pregnancy guide and exercising in pregnancy (source pages checked on 4 December 2026; this is not clinical review).
