// Person avatars + data model for the BUas teaching-team diagram.
// Each person has a stable id; visual traits derive from a hash of the id
// so re-renders preserve identity while positions animate.

const SKIN_TONES = ["#F4CDA8", "#E2B58A", "#C99670", "#A77450", "#7E5235"];
const HAIR_COLORS = ["#1F2A33", "#5C3A1E", "#A66A2C", "#D9A35A", "#8C8C8C", "#3B2A20"];
const SHIRT_COLORS = [
"#00406B", // buas blue
"#1A5A85",
"#3BB4E5", // sky
"#76BC20", // lime
"#EE7622", // orange
"#F2A93B",
"#5B6670", // slate
"#243747",
"#B07857",
"#4A6B8A"];


// Per-lecturer corner tag colours — small square shown top-right of each
// avatar so each lecturer is visually identifiable across the diagram.
const CORNER_COLORS = [
"#FF7A1A", "#FFC400", "#19D4FF", "#3CE05B", "#FF3B6B",
"#A855F7", "#06D6A0", "#FF4F8B", "#22D3EE", "#FACC15",
"#F97316", "#84CC16"];


// Tiny deterministic hash from a string.
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, n) {
  // n may be a 32-bit signed integer from bit-shifts; coerce to non-negative
  // so negative values don't produce undefined.
  const i = (n % arr.length + arr.length) % arr.length;
  return arr[i];
}

function traitsFor(id) {
  const h = hashStr(id);
  return {
    skin: pick(SKIN_TONES, h),
    hair: pick(HAIR_COLORS, h >> 3),
    // 0-6 — avoid the "bald" style (3) since some home-team ids happen to
    // hash there and read as missing hair. Map 0-5 onto styles {0,1,2,4,5,6}.
    hairStyle: [0, 1, 2, 4, 5, 6][(h >> 7) % 6],
    shirt: pick(SHIRT_COLORS, h >> 11),
    glasses: (h >> 17) % 5 === 0,
    smileTilt: (h >> 21 & 1 ? 1 : -1) * ((h >> 23) % 3),
    corner: pick(CORNER_COLORS, h >> 13)
  };
}

// Hair path variants. Head circle: cx=28 cy=28 r=14 — top of head at y=14.
// Each hair shape encloses the top half of the head and extends a bit above.
function hairPath(style) {
  switch (style) {
    case 0: // short cap covering crown
      return "M 14 30 A 14 14 0 0 1 42 30 L 42 24 A 14 14 0 0 0 14 24 Z";
    case 1: // fuller mop covering temples
      return "M 12 32 A 16 16 0 0 1 44 32 L 44 22 A 16 16 0 0 0 12 22 Z";
    case 2: // spiky top
      return "M 14 24 L 18 12 L 22 22 L 26 10 L 30 22 L 34 12 L 38 24 A 14 14 0 0 0 14 24 Z";
    case 3: // bald
      return null;
    case 4: // side-part swept across forehead
      return "M 14 30 A 14 14 0 0 1 42 30 L 42 22 C 38 16, 26 14, 18 22 L 14 30 Z";
    case 5: // long hair past shoulders
      return "M 6 54 C 4 18, 52 18, 50 54 L 50 38 C 48 22, 42 14, 28 14 C 14 14, 8 22, 6 38 Z";
    case 6: // shoulder-length bob with fringe
      return "M 10 44 C 8 16, 48 16, 46 44 L 46 28 C 42 18, 38 14, 28 14 C 18 14, 14 20, 10 28 Z";
    default:
      return null;
  }
}

// Some hair styles read as more feminine — add subtle extras (lip tint,
// small earrings) to reinforce.
function isFeminineStyle(style) {return style === 5 || style === 6;}

function Person({ id, seedId, role = "home", size = 56, accent, borderColor, ringWidth: ringWidthOverride, showCornerTag = false }) {
  // seedId lets callers preserve a person's appearance while using a unique id
  // (needed when we duplicate a lecturer across blocks to show stability).
  const t = traitsFor(seedId || id);
  const ringColor = borderColor || {
    home: "rgba(0,64,107,0.22)",
    core: "var(--buas-orange)",
    theme: "var(--buas-orange)",
    visitor: "var(--manatee)",
    organiser: "var(--buas-blue)"
  }[role] || "rgba(0,64,107,0.22)";
  const ringWidth = ringWidthOverride != null ? ringWidthOverride :
  role === "core" || role === "organiser" ? 3 : role === "theme" || borderColor ? 2.5 : 1.5;
  const bg = role === "theme" ? accent || "var(--buas-orange-100)" : "#fff";
  const hp = hairPath(t.hairStyle);

  return (
    <div
      className={`person role-${role}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        border: `${ringWidth}px solid ${ringColor}`,
        boxShadow: "var(--shadow-xs)",
        position: "relative",
        flex: "none"
      }}
      data-person-id={id}>
      
      {showCornerTag &&
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -3,
          right: -3,
          width: Math.max(10, Math.round(size * 0.24)),
          height: Math.max(10, Math.round(size * 0.24)),
          background: t.corner,
          opacity: 1,
          borderRadius: 2,
          border: "1.5px solid #fff",
          boxShadow: "0 1px 2px rgba(0,0,0,0.25)",
          zIndex: 2
        }} />

      }
      <div style={{
        position: "absolute", inset: 0,
        borderRadius: "50%", overflow: "hidden"
      }}>
      <svg viewBox="0 0 56 56" width="100%" height="100%" style={{ display: "block", opacity: "1" }}>
        {/* shoulders / shirt — dome at bottom */}
        <ellipse cx="28" cy="60" rx="26" ry="18" fill={t.shirt} />
        {/* neck */}
        <rect x="23" y="42" width="10" height="6" fill={t.skin} />
        {/* head */}
        <circle cx="28" cy="28" r="14" fill={t.skin} style={{ opacity: "1" }} />
        {/* hair — drawn on top of head, before eyes/glasses */}
        {hp && <path d={hp} fill={t.hair} stroke={t.hair} strokeWidth="0.6" strokeLinejoin="round" style={{ opacity: "1" }} />}
        {/* glasses */}
        {t.glasses &&
          <g stroke="#222" strokeWidth="1.2" fill="none">
            <circle cx="22" cy="27" r="3.2" />
            <circle cx="34" cy="27" r="3.2" />
            <line x1="25.2" y1="27" x2="30.8" y2="27" />
          </g>
          }
        {/* eyes (smaller, above smile) */}
        {!t.glasses &&
          <g fill="#1F2A33">
            <circle cx="22" cy="27" r="1.3" />
            <circle cx="34" cy="27" r="1.3" />
          </g>
          }
        {/* earrings (feminine styles only) */}
        {isFeminineStyle(t.hairStyle) &&
          <g fill={t.corner}>
            <circle cx="14" cy="33" r="1.6" />
            <circle cx="42" cy="33" r="1.6" />
          </g>
          }
        {/* lip tint (feminine styles only) */}
        {isFeminineStyle(t.hairStyle) &&
          <path
            d={`M 23 33 Q 28 ${36 + t.smileTilt} 33 33`}
            stroke="#C24A6B"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none" />

          }
        {/* smile */}
        {!isFeminineStyle(t.hairStyle) && <path
            d={`M 23 33 Q 28 ${36 + t.smileTilt} 33 33`}
            stroke="#1F2A33"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none" />
          }
      </svg>
      </div>
    </div>);

}

// ===== Data model =====

// Year 1 / Year 2 / Year 3+4 home teams
// 10 lecturers each, 6 of which form the core team.
function makeHomeTeam(yearKey, count = 10, coreCount = 6) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${yearKey}-l${i}`,
    yearKey,
    role: i < coreCount ? "core" : "home"
  }));
}

const HOME_TEAMS = {
  y1: { key: "y1", label: "Year 1", members: makeHomeTeam("y1") },
  y2: { key: "y2", label: "Year 2", members: makeHomeTeam("y2") },
  y34: { key: "y34", label: "Year 3+4", members: makeHomeTeam("y34") }
};

// 4 themes, 3 experts each.
const THEMES = [
{ key: "TED", label: "Travel Experience Design", color: "#EE7622", tint: "#FDEBD9" },
{ key: "DDE", label: "Destination Development", color: "#3BB4E5", tint: "#DDF0FA" },
{ key: "TMO", label: "Travel Mobility", color: "#76BC20", tint: "#E5F2D2" },
{ key: "THO", label: "Tourism Hospitality", color: "#1A5A85", tint: "#D9E4EE" }];


const THEME_EXPERTS = THEMES.flatMap((th) =>
Array.from({ length: 3 }, (_, i) => ({
  id: `${th.key}-e${i}`,
  themeKey: th.key,
  role: "theme"
}))
);

// Visiting lecturers (come into a year's blocks from elsewhere).
// 3 per block × 4 blocks = 12 visitors for year 1.
const VISITORS_Y1 = [];
for (let bi = 0; bi < 4; bi++) {
  for (let i = 0; i < 3; i++) {
    VISITORS_Y1.push({ id: `v-y1-b${bi}-${i}`, role: "visitor", block: bi });
  }
}

// Block tints — used on visiting lecturers' borders to show they belong
// to that block's intake. Distinct from theme colours (kept neutral here
// so step 2 reads cleanly before themes are introduced in step 5).
const BLOCK_TINTS = ["#3BB4E5", "#76BC20", "#E5535B", "#F2A93B"];
const BLOCK_TINT_NAMES = ["Block 1", "Block 2", "Block 3", "Block 4"];

Object.assign(window, {
  Person,
  HOME_TEAMS,
  THEMES,
  THEME_EXPERTS,
  VISITORS_Y1,
  BLOCK_TINTS,
  BLOCK_TINT_NAMES,
  hashStr
});