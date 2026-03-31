# GreenScape

## Current State
A fully-built homepage with 7 sections: Header, HeroSection, HowItWorks, Calculator, OffsetMarketplace, GreenChallenges, Footer. The visual palette is very muted — dark navy header/footer, off-white (#f8fffe) section backgrounds, thin green/teal accent colors. Cards are plain white with subtle shadows. The hero has a dark sky/forest parallax but little color pop. Sections look bland and overly conservative despite the green theme.

## Requested Changes (Diff)

### Add
- Floating animated particles/orbs in the Hero section (slow drift upward, semi-transparent teal/green/cyan)
- Gradient text on all major section headings (vibrant green-to-cyan or green-to-lime gradient)
- Aurora-glow overlay in the Hero with vivid purple-blue-teal-green colour streaks
- Pulsing glow animation on the hero CTA button
- Shimmer/gradient animation for stats row in Hero
- Gradient accent banners on OffsetMarketplace project cards (tall gradient header zone, not just a 2px band)
- Vivid gradient tinted backgrounds for each section (alternating warm/cool gradient layers)
- Colorful left-border accents on challenge cards matching difficulty colour
- Animated progress ring or score badge on leaderboard top 3 entries
- CSS keyframe animations: float, pulseGlow, shimmer
- Gradient text CSS utility class `.gradient-text`

### Modify
- **Hero**: Change from dark monochrome to a vivid aurora gradient (`#060f1a → deep blue → teal → green`) with cyan/purple light streaks. Add 8–12 animated floating orbs. Make hero headline a vivid gradient text (lime to cyan). "Start Now" button gets a pulsing green glow box-shadow.
- **HowItWorks section**: Change from `bg-white` to a bold gradient background (`from-emerald-950 via-teal-900 to-cyan-950`). Cards get semi-transparent glass-morphism styling with vivid gradient border on hover. Step number badges get bright gradient fills.
- **Calculator section**: Replace pale `#f8fffe` background with a deep vibrant gradient (dark teal-to-indigo). Section heading gradient text. The calculator card gets glowing border. Slider track and thumb get a vivid gradient.
- **OffsetMarketplace**: Replace `bg-white` with a vivid warm-to-cool gradient background. Each project card header zone becomes a tall (~80px) richly-saturated gradient area. The recommended cost banner becomes a vivid teal/lime gradient.
- **GreenChallenges section**: Replace `#f8fffe` with a bold earthy-green gradient background. Challenge cards get unique left-border accent colours. Difficulty badges get more vivid/saturated colors. Leaderboard top-3 rows get coloured left glow.
- **Footer**: Add a subtle gradient overlay on the newsletter block (teal-to-emerald gradient). Social icon hover becomes vivid lime-green.
- **index.css**: Add `@keyframes float`, `@keyframes pulseGlow`, `@keyframes shimmer` animations and `.gradient-text` utility. Make slider track gradient more vivid (lime-to-cyan).

### Remove
- Nothing removed, only enhanced.

## Implementation Plan
1. Update `index.css` — add animation keyframes (float, pulseGlow, shimmer, gradientShift) and `.gradient-text` class, update slider to vibrant colors.
2. Rewrite `HeroSection.tsx` — add aurora gradient layers with vivid colours, add 10 floating orb divs with staggered `float` animations, apply gradient text to headline, add pulseGlow to CTA button.
3. Rewrite `HowItWorks.tsx` — set dark teal/emerald gradient section background, glass-morphism cards, step badges with vivid gradient fills.
4. Rewrite `Calculator.tsx` — deep blue-teal gradient background, neon-glow card border, vivid slider styles.
5. Rewrite `OffsetMarketplace.tsx` — warm gradient section BG, tall gradient card headers, vivid cost banner.
6. Rewrite `GreenChallenges.tsx` — bold earthy-green gradient BG, vivid challenge card accents, leaderboard rank glow badges.
7. Update `Footer.tsx` — add gradient overlay to newsletter block.
