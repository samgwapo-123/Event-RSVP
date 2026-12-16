# Production QA · December 16, 2026

TypeScript and Vite build passed. Countdown rollover, expired countdown and demo reply checks passed with Node 24.

Playwright CLI captured the desktop cover. Playwright ran the compiled site in Chrome at 360×740, 390×844, 430×932, 768×1024, 1024×768, 1280×720, 1440×900 and 1920×1080. All eight passed the cover fit and horizontal overflow checks, Enter to open, image decoding, gallery navigation and Escape, empty and whitespace validation, both attendance choices, edit and replay. No page exceptions recorded.

390 and 1440 exercised motion and the music toggle. The reveal sampled 104 and 113 animation callbacks respectively including screenshot time. This is a smoke test, not a device frame-rate guarantee. The other six used reduced motion. The details anchor was also exercised at 390.

Visual review of selected phone, tablet and desktop captures compared the typography, lace envelope, rose, garden and opening cue to the supplied pages. Corrected duplicated seal fragments during rotation, redundant link underline and premature focus outline during opening. Repeated the garden motif beside the reply and added fine grain to interior paper. See qa/shots for local results.

No physical device, Safari, Firefox, screen reader or audio quality verification. The venue link uses a search query. Its exact map pin was not checked. See REFERENCE.md for motion and rights limitations.
