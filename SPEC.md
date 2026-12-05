Build a single-page interactive investigative web application using React, Tailwind CSS, and Lucide icons. The site examines the 2026 U.S. federal rebranding of "Artificial Intelligence" (AI) to "Super Intelligence" (SI) under Executive Order 14434, framing it through an Orwellian "Ministry of Truth / Newspeak" aesthetic.

Brand the entire application around the domain `DONOTUSE.SI` as an illicit "samizdat" counter-archive opposing Executive Order 14434. Use `DONOTUSE.SI` as the primary monospace masthead logo, update `document.title` dynamically when the Newspeak Override toggle is switched, and include URL hash anchors (`#artifact-01`, etc.) on every evidence card so individual citations are directly linkable.

### Design & Aesthetic Requirements:
1. Theme: Dark bureaucratic brutalism (#0D0E11 background, #16181D cards, #EAE6DF off-white text, #D92B2B state-mandate red, #E5A93C statutory amber).
2. Fonts: Use monospace fonts (font-mono) for legal citations, dates, and metadata; bold uppercase sans-serif for propaganda-style section headers.
3. Global "Newspeak Override" Toggle: Include a prominent toggle in the sticky header switching between "STATUTORY REALITY (AI)" and "EXECUTIVE MANDATE (SI)". When switched to "SI", dynamically replace instances of "Artificial Intelligence" in the article text with highlighted red "Super Intelligence" badges, visually demonstrating forced linguistic conformity.
4. Interactive Redaction: Include blurred/black-bar `[REDACTED]` spans on key political takeaways that reveal the underlying analysis when hovered or clicked.

### Core Sections to Implement:
1. **Hero Section**: Headline "THE MINISTRY OF SUPER INTELLIGENCE", subheadline explaining that EO 14434 renamed the technology without changing a single line of code or statutory law, and quick-jump navigation.
2. **The Statutory Diff Viewer**: A side-by-side comparison component. Left side shows the unchanged statutory definition (`15 U.S.C. § 9401(3)`). Right side shows `EO 14434` (Sept 29, 2026) and the FDA/Pentagon compliance notices admitting they must still use "AI" where statute requires it, plus a callout showing how `SI.mil` still has "Chief Digital and Artificial Intelligence Office" hardcoded in its footer.
3. **The Shibboleth Evidence Board**: A filterable grid of 8 primary-source artifact cards (filterable by `ALL`, `STATE ENFORCERS`, `CORPORATE COMPLIANCE`, `CRITIQUES`). Each card must display the date, actor, a status stamp (`COMPLIANT: SI` vs `OLDSPEAK: AI`), the exact quote, an analytical note on the loyalty/deregulation incentive, and clickable external citation links (`[PRIMARY SOURCE]` and `[WAYBACK ARCHIVE]`).
4. **Interactive "Loyalty Test" Simulator**: A 3-question interactive scenario quiz placing the user in the shoes of a federal official, tech CEO, or reporter during the Nov 2026 rollout, revealing the real historical quotes and scoring their "Conformity Rating."
5. **Historical Precedents Timeline**: A clean visual comparison connecting EO 14434 to Orwell's *1984* Newspeak (1949), "Freedom Fries" (2003), and federal geographic renamings (2025).

Seed all data cleanly in a structured `src/data/artifacts.js` file using the exact quotes, dates, and URLs provided in the specification so every claim is backed by a durable reference.
