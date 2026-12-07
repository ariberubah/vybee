# Mobile adaptation

The source contains desktop frames at 1440px and no product mobile frames. These decisions apply below 1200px and do not establish mobile Figma parity.

- Retain the source content, assets, colors, typography families and native controls. Reduce large headings proportionally, including character-level font-size overrides.
- Replace the desktop header/sidebar footprint with a mobile navigation menu and horizontally scrollable account navigation.
- Reflow source rows into available width; keep the email/phone selector as two equal tabs. Keep button text centered within its source shape.
- Reflow event cards to one column below 640px, two columns from 640px, and four columns from 1024px. The catalog follows the viewport with adaptive gutters; cards fill consecutive grid cells with a 24px gap.
- Genre selection gives a brief chip response and a short opacity/position transition for the matching cards. Reduced-motion preferences disable non-essential movement. Top Singers has two bounded horizontal loops with pause/play, hover/focus pauses, and a manual scrolling alternative under reduced motion.
- Measure text wrapping using the loaded font in the browser; reserve the resulting height when placing subsequent content. Single-line source text may wrap on mobile.
- Place content images in the document flow. Preserve the homepage hero as a backdrop; crop image paint with cover behavior rather than compressing the photograph.
- Contain decorative glows within their decorative viewport. This does not clip forms, text, cards or other page content.
- Preserve all seats inside a labeled, focusable horizontal scroll region. Center the initial viewport on the plan. Its internal scrolling is intentional; horizontal scrolling of the page is a defect.
- Preserve source notification ellipsis on desktop and provide the full notification through a native dialog. Mobile notification copy can expand in the normal flow.
- Verify at 375, 390, 768 and 1440 CSS pixels. Screenshots and measured overflow are recorded per source frame.
- Give small controls at least 44px of touch area while centering their source artwork; verification digits use two rows when six touch targets no longer fit.
- Keep rotated stadium geometry inside an untransformed scroll viewport. Transform the plan inside it once, using its transformed bounds for the scrollable dimensions.
- Keep the complete selected-seat group together inside its scroll region, including transformed guide lines and row/column labels.
- Wrap groups of multiple buttons as separate actions; do not treat their containing frame as one control.
- Preserve heading levels before changing typography sizes, and keep content in reading order while retaining its original paint order.
- Mobile navigation uses a native dialog with grouped destinations, a current-page marker, Escape dismissal, and focus restoration. Account links remain available in a separate scrollable navigation row.
- The header states that this is a demo with sample data and simulated payments.

Layout uses normal document flow at every breakpoint. Original geometry is retained inside artwork and seating plans. No page-wide scale transform or blanket `overflow-x: hidden` is used to conceal content.
