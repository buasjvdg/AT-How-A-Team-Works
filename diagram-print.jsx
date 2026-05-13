/* =========================================================
   BUas Design System — Colors & Type
   Breda University of Applied Sciences
   ========================================================= */

/* ---------- Font faces ---------- */

/* Scala — serif display (the "university" voice, used in the logo wordmark) */
@font-face {
  font-family: "Scala";
  src: url("fonts/ScalaOT-Regular.otf") format("opentype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Scala";
  src: url("fonts/ScalaOT-Italic.otf") format("opentype");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Scala";
  src: url("fonts/ScalaOT-Bold.otf") format("opentype");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Scala";
  src: url("fonts/ScalaOT-BoldItalic.otf") format("opentype");
  font-weight: 700;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Scala Condensed";
  src: url("fonts/ScalaOT-Cond.otf") format("opentype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Scala Condensed";
  src: url("fonts/ScalaOT-CondBold.otf") format("opentype");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

/* Open Sans — body sans */
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-Light.ttf") format("truetype");
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-LightItalic.ttf") format("truetype");
  font-weight: 300;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-Regular.ttf") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-Italic.ttf") format("truetype");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-SemiBold.ttf") format("truetype");
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-SemiBoldItalic.ttf") format("truetype");
  font-weight: 600;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-Bold.ttf") format("truetype");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-BoldItalic.ttf") format("truetype");
  font-weight: 700;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-ExtraBold.ttf") format("truetype");
  font-weight: 800;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("fonts/OpenSans-ExtraBoldItalic.ttf") format("truetype");
  font-weight: 800;
  font-style: italic;
  font-display: swap;
}

/* =========================================================
   Tokens
   ========================================================= */

:root {
  /* -------- Brand core -------- */
  --buas-orange:       #EE7622;  /* primary */
  --buas-blue:         #00406B;  /* primary */

  /* Tints of primaries (gen-Z refresh: slightly warmer/brighter pairings) */
  --buas-orange-600:   #D5651A;  /* press/darker */
  --buas-orange-500:   #EE7622;  /* primary */
  --buas-orange-400:   #F28E4A;  /* hover */
  --buas-orange-200:   #FBD9BE;  /* subtle fill */
  --buas-orange-100:   #FDEBD9;  /* wash */
  --buas-orange-50:    #FEF5EC;  /* canvas tint */

  --buas-blue-700:     #002F4D;  /* press/darker */
  --buas-blue-600:     #00406B;  /* primary */
  --buas-blue-500:     #1A5A85;  /* hover */
  --buas-blue-200:     #B8CEE0;  /* subtle fill */
  --buas-blue-100:     #D9E4EE;  /* wash */
  --buas-blue-50:      #ECF2F8;  /* canvas tint */

  /* -------- Support colors -------- */
  --buas-slate:        #5B6670;  /* gray-blue support */
  --buas-sky:          #3BB4E5;  /* bright cyan accent */
  --buas-lime:         #76BC20;  /* fresh green accent */

  /* -------- Neutrals (from brand spec) -------- */
  --black-8:           rgba(0, 0, 0, 0.08);
  --manatee:           #9DA3A9;
  --silver:            #BDC2C6;
  --gainsboro:         #DEE0E2;
  --anti-flash:        #EEEFF0;
  --white:             #FFFFFF;
  --ink:               #111418;

  /* -------- Semantic foreground / background -------- */
  --fg-1:              var(--buas-blue);           /* primary text, headings */
  --fg-2:              #243747;                    /* body text */
  --fg-3:              var(--buas-slate);          /* secondary text, captions */
  --fg-4:              var(--manatee);             /* tertiary / hints */
  --fg-on-accent:      #FFFFFF;                    /* text on orange/blue */
  --link:              var(--buas-orange);
  --link-hover:        var(--buas-orange-600);

  --bg-1:              #FFFFFF;                    /* default page */
  --bg-2:              var(--anti-flash);          /* section tint */
  --bg-3:              var(--gainsboro);           /* card wash */
  --bg-inverse:        var(--buas-blue);           /* footer / hero */
  --bg-accent:         var(--buas-orange);
  --bg-canvas:         #FAFAFB;                    /* app shell */

  /* -------- Semantic status -------- */
  --success:           var(--buas-lime);
  --info:              var(--buas-sky);
  --warning:           #F2A93B;
  --danger:            #D94C3D;

  /* -------- Borders -------- */
  --border-1:          var(--gainsboro);           /* default hairline */
  --border-2:          var(--silver);              /* stronger */
  --border-focus:      var(--buas-sky);            /* keyboard focus ring */
  --divider:           var(--anti-flash);

  /* -------- Radii -------- */
  --radius-xs:         4px;
  --radius-sm:         6px;
  --radius-md:         10px;
  --radius-lg:         16px;
  --radius-xl:         24px;
  --radius-pill:       999px;

  /* -------- Shadows (soft, low-contrast — "print-like") -------- */
  --shadow-xs:         0 1px 2px rgba(0, 64, 107, 0.06);
  --shadow-sm:         0 2px 6px rgba(0, 64, 107, 0.08);
  --shadow-md:         0 8px 20px rgba(0, 64, 107, 0.10);
  --shadow-lg:         0 16px 40px rgba(0, 64, 107, 0.14);
  --shadow-focus:      0 0 0 3px rgba(59, 180, 229, 0.40);

  /* -------- Spacing scale (4-based) -------- */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  /* -------- Type families -------- */
  --font-serif:   "Scala", "Scala Regular", "Charter", "Iowan Old Style", "Georgia", serif;
  --font-serif-condensed: "Scala Condensed", "Scala", "Georgia", serif;
  --font-sans:    "Open Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono:    ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;

  /* -------- Type scale -------- */
  --text-xs:    12px;
  --text-sm:    14px;
  --text-base:  16px;
  --text-md:    18px;
  --text-lg:    20px;
  --text-xl:    24px;
  --text-2xl:   30px;
  --text-3xl:   38px;
  --text-4xl:   48px;
  --text-5xl:   64px;
  --text-6xl:   80px;

  /* -------- Line heights -------- */
  --lh-tight:   1.08;
  --lh-snug:    1.2;
  --lh-normal:  1.5;
  --lh-relaxed: 1.7;

  /* -------- Weights -------- */
  --w-light:     300;
  --w-regular:   400;
  --w-semibold:  600;
  --w-bold:      700;
  --w-extrabold: 800;

  /* -------- Motion -------- */
  --ease-out:      cubic-bezier(0.22, 0.61, 0.36, 1);
  --ease-in-out:   cubic-bezier(0.65, 0, 0.35, 1);
  --ease-bounce:   cubic-bezier(0.34, 1.56, 0.64, 1);
  --dur-fast:      120ms;
  --dur-med:       220ms;
  --dur-slow:      420ms;
}

/* =========================================================
   Semantic type styles
   Apply via class or element.
   ========================================================= */

.type-display,
h1 {
  font-family: var(--font-serif);
  font-weight: var(--w-bold);
  font-size: var(--text-5xl);
  line-height: var(--lh-tight);
  letter-spacing: -0.01em;
  color: var(--fg-1);
}

.type-h1 { /* page title */
  font-family: var(--font-serif);
  font-weight: var(--w-bold);
  font-size: var(--text-4xl);
  line-height: var(--lh-tight);
  color: var(--fg-1);
}

.type-h2,
h2 {
  font-family: var(--font-serif);
  font-weight: var(--w-bold);
  font-size: var(--text-3xl);
  line-height: var(--lh-snug);
  color: var(--fg-1);
}

.type-h3,
h3 {
  font-family: var(--font-sans);
  font-weight: var(--w-extrabold);
  font-size: var(--text-2xl);
  line-height: var(--lh-snug);
  color: var(--fg-1);
  letter-spacing: -0.005em;
}

.type-h4,
h4 {
  font-family: var(--font-sans);
  font-weight: var(--w-bold);
  font-size: var(--text-xl);
  line-height: var(--lh-snug);
  color: var(--fg-1);
}

.type-h5,
h5 {
  font-family: var(--font-sans);
  font-weight: var(--w-semibold);
  font-size: var(--text-md);
  line-height: var(--lh-snug);
  color: var(--fg-1);
}

.type-eyebrow {
  font-family: var(--font-sans);
  font-weight: var(--w-bold);
  font-size: var(--text-xs);
  line-height: var(--lh-snug);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--buas-orange);
}

.type-lede {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: var(--w-regular);
  font-size: var(--text-xl);
  line-height: var(--lh-relaxed);
  color: var(--fg-2);
}

.type-body,
p {
  font-family: var(--font-sans);
  font-weight: var(--w-regular);
  font-size: var(--text-base);
  line-height: var(--lh-normal);
  color: var(--fg-2);
}

.type-body-sm {
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: var(--lh-normal);
  color: var(--fg-2);
}

.type-caption {
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  line-height: var(--lh-normal);
  color: var(--fg-3);
}

.type-label {
  font-family: var(--font-sans);
  font-weight: var(--w-semibold);
  font-size: var(--text-sm);
  line-height: var(--lh-snug);
  color: var(--fg-1);
}

.type-quote {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: var(--w-regular);
  font-size: var(--text-2xl);
  line-height: var(--lh-snug);
  color: var(--fg-1);
}

code, .type-code {
  font-family: var(--font-mono);
  font-size: 0.95em;
  padding: 0.1em 0.35em;
  background: var(--buas-blue-50);
  color: var(--buas-blue-700);
  border-radius: var(--radius-xs);
}

a {
  color: var(--link);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-thickness: 1px;
  transition: color var(--dur-fast) var(--ease-out);
}
a:hover { color: var(--link-hover); }

::selection {
  background: var(--buas-orange-200);
  color: var(--buas-blue);
}
