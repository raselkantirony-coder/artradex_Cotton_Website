# AR TRADEX LLC — V5 | Motion & Forms QA report

## Changes
- All four static forms use native HTTPS POST to FormSubmit: Contact, Partnership, Enquiry and Mill Requirement. Recipient is the supplied `info@arteadexusa.com` (verify spelling). Explicit external-processing consent, honeypot, default provider CAPTCHA and privacy disclosure included. No credentials in front-end. Owner must approve provider and activate email before live use. Provider delivery remains unverified. See https://formsubmit.co/documentation and https://formsubmit.co/help. Unconfirmed submissions may be retained for 30 days.
- PHP version preserves CSRF, validation, rate limiting, private storage and mail routing, with no external relay.
- Global hover and focus styles, independent reveal and lift transforms, pointer spotlight, icon movement, photographic Ken Burns effect, animated sheen, ship and waves, form focus, reduced motion and visibility-aware animation. Menu remains click/touch/keyboard driven to avoid hover-open conflicts. Mobile back-to-top is hidden while a form is in view.
- Logo, address, 15 pages, map and six-stage Journey preserved. GitHub client-review version remains noindex. Production SEO generator needs confirmed HTTPS domain. No real ranking or load-time claim.

## Current checks
| Check | Result |
|---|---:|
| Layout: 15 pages × 7 widths (320, 390, 768, 1024, 1200, 1440, 3840) | 105/105 |
| Nav hover (first link on every page) | 15/15 |
| Representative card hover | 11/11 |
| Representative visual hover | 7/7 |
| Shipment stage selection | 36/36 |
| Ship movement, pause, resume, reduced motion | 4/4 |
| Static form validation and submit payload desktop | 12/12 |
| Static form checks and floating button visibility at 390 px | 16/16 |
| Captured JS exception check | passed |
| PHP HTTP, security and captured mail transport tests | 45/45 |
| Local HTML asset/link references | 716 per edition, 0 missing |

Browser tests use Chromium rendering with local assets inlined because navigation to test URLs is blocked. Corrected form tests intercept native submit events and inspect FormData, not real provider delivery. Initial form test harness failed to install its interceptor correctly; corrected isolated desktop/mobile tests passed. PHP tests use a local fake mail transport; actual inbox delivery unverified. Final mobile shortcut fix was retested on all four mobile forms; full layout and motion matrix was run before this localized fix. Real Safari/Firefox, hardware devices, hosting-level security, accessibility audit and live performance testing remain necessary. Existing image rights, company claims, privacy/terms and external form service must be approved by client. GitHub Pages is for client review; official business website should use PHP edition on suitable hosting. No guarantee of zero defects.
