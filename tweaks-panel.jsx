<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>How a home team works · BUas Tourism</title>
<link rel="stylesheet" href="colors_and_type.css" />
<meta name="ext-resource-dependency" content="assets/logo-buas-mark.png" data-resource-id="logoMark" />
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: var(--font-sans);
    color: var(--fg-2);
    background:
      radial-gradient(1200px 600px at 80% -10%, var(--buas-orange-50), transparent 60%),
      radial-gradient(1000px 500px at 0% 100%, var(--buas-blue-50), transparent 60%),
      var(--bg-canvas);
    min-height: 100vh;
  }

  .page {
    max-width: 1320px;
    margin: 0 auto;
    padding: 24px 24px 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* ---- header ---- */
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
  }
  .brand { display: flex; align-items: center; gap: 16px; }
  .brand-mark { width: 56px; height: 56px; object-fit: contain; }
  .eyebrow {
    font-size: 12px; font-weight: 800; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--buas-orange);
    margin-bottom: 2px;
  }
  .title {
    font-family: var(--font-serif);
    font-weight: 700;
    font-size: 38px;
    line-height: 1.05;
    color: var(--fg-1);
    margin: 0;
  }
  .legend {
    display: flex; gap: 18px; flex-wrap: wrap;
    align-items: center;
  }
  .legend-item {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 12px; color: var(--fg-3); font-weight: 600;
  }
  .legend-dot {
    display: inline-block; width: 14px; height: 14px; border-radius: 50%;
    background: #fff;
  }
  .legend-dot.home { border: 1.5px solid rgba(0,64,107,0.5); }
  .legend-dot.core { border: 3px solid var(--buas-orange); }
  .legend-dot.theme { border: 2.5px solid var(--buas-orange); background: var(--buas-orange-100); }
  .legend-dot.visitor { border: 1.5px solid var(--manatee); }

  /* ---- stepper ---- */
  .stepper {
    display: flex;
    gap: 6px;
    padding: 6px;
    background: #fff;
    border: 1px solid var(--gainsboro);
    border-radius: var(--radius-pill);
    box-shadow: var(--shadow-xs);
    overflow-x: auto;
  }
  .step-pill {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border: none;
    background: transparent;
    border-radius: var(--radius-pill);
    cursor: pointer;
    text-align: left;
    color: var(--fg-3);
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    transition: all var(--dur-fast) var(--ease-out);
    white-space: nowrap;
    overflow: hidden;
  }
  .step-pill:hover { background: var(--anti-flash); color: var(--fg-1); }
  .step-pill.active {
    background: var(--buas-blue);
    color: #fff;
    box-shadow: var(--shadow-sm);
  }
  .step-pill.done .step-num {
    background: var(--buas-orange);
    color: #fff;
  }
  .step-num {
    flex: none;
    width: 22px; height: 22px;
    border-radius: 50%;
    background: var(--anti-flash);
    color: var(--fg-3);
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 800;
    transition: all var(--dur-fast) var(--ease-out);
  }
  .step-pill.active .step-num {
    background: #fff; color: var(--buas-blue);
  }
  .step-label { overflow: hidden; text-overflow: ellipsis; }

  /* ---- stage ---- */
  .stage-wrap {
    background: #fff;
    border: 1px solid var(--gainsboro);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    width: 100%;
    aspect-ratio: 1280 / 720;
    position: relative;
  }
  .stage {
    position: absolute;
    top: 0; left: 0;
    transform-origin: top left;
    background:
      radial-gradient(900px 500px at 50% 30%, #fff, transparent 70%),
      var(--bg-canvas);
  }
  .chrome {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .person-wrap {
    transition:
      transform 600ms var(--ease-out),
      opacity 400ms var(--ease-out);
  }
  .badge-avatar {
    transition: opacity 400ms var(--ease-out);
  }

  /* ---- caption / nav ---- */
  .caption-bar {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 24px;
    align-items: center;
    background: #fff;
    border: 1px solid var(--gainsboro);
    border-radius: var(--radius-md);
    padding: 18px 24px;
    box-shadow: var(--shadow-xs);
  }
  .caption-eyebrow {
    font-size: 11px; font-weight: 800; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--buas-orange);
    margin-bottom: 4px;
  }
  .caption-title {
    font-family: var(--font-serif);
    font-size: 24px;
    font-weight: 700;
    line-height: 1.1;
    color: var(--fg-1);
    margin: 0 0 6px 0;
  }
  .caption-body {
    margin: 0;
    font-size: 15px;
    color: var(--fg-2);
    line-height: 1.5;
    max-width: 70ch;
  }
  .nav-buttons { display: flex; gap: 8px; }
  .btn {
    font-family: var(--font-sans);
    font-weight: 700;
    font-size: 14px;
    padding: 10px 18px;
    border-radius: var(--radius-sm);
    border: 1px solid transparent;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
  }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .btn.primary {
    background: var(--buas-orange);
    color: #fff;
    border-color: var(--buas-orange);
  }
  .btn.primary:hover:not(:disabled) {
    background: var(--buas-orange-400);
    border-color: var(--buas-orange-400);
  }
  .btn.ghost {
    background: #fff;
    color: var(--fg-1);
    border-color: var(--gainsboro);
  }
  .btn.ghost:hover:not(:disabled) {
    background: var(--anti-flash);
    border-color: var(--silver);
  }

  /* responsive: scale stage to fit container */
  @media (max-width: 1340px) {
    .page { max-width: 100%; }
  }
</style>
</head>
<body>
  <template id="__bundler_thumbnail" data-bg-color="#FAFAFB">
    <svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="800" fill="#FAFAFB"/>
      <!-- big central head silhouette to suggest "people" -->
      <g transform="translate(600 400)">
        <circle r="180" fill="#FDEBD9"/>
        <circle r="90" cy="-30" fill="#EE7622"/>
        <rect x="-150" y="60" width="300" height="120" rx="60" fill="#EE7622"/>
        <!-- small accent dots for "team" -->
        <circle cx="-260" cy="-150" r="38" fill="#00406B"/>
        <circle cx="260" cy="-150" r="38" fill="#00406B"/>
        <circle cx="-260" cy="150" r="38" fill="#3BB4E5"/>
        <circle cx="260" cy="150" r="38" fill="#76BC20"/>
      </g>
    </svg>
  </template>
  <div id="root"></div>

  <!-- React + Babel -->
  <script src="https://unpkg.com/react@18.3.1/umd/react.development.js" integrity="sha384-hD6/rw4ppMLGNu3tX5cjIb+uRZ7UkRJ6BPkLpg4hAu/6onKUg4lLsHAs9EBPT82L" crossorigin="anonymous"></script>
  <script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js" integrity="sha384-u6aeetuaXnQ38mYT8rp6sbXaQe3NL9t+IBXmnYxwkUI2Hw4bsp2Wvmx4yRQF1uAm" crossorigin="anonymous"></script>
  <script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js" integrity="sha384-m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y" crossorigin="anonymous"></script>

  <!-- Tweaks panel + components -->
  <script type="text/babel" src="tweaks-panel.jsx"></script>
  <script type="text/babel" src="avatars.jsx"></script>
  <script type="text/babel" src="diagram.jsx"></script>

  <!-- Scale stage to fit -->
  <script>
    function fitStage() {
      const wrap = document.querySelector(".stage-wrap");
      const stage = document.querySelector(".stage");
      if (!wrap || !stage) return;
      const w = wrap.clientWidth;
      const scale = w / 1280;
      stage.style.transform = `scale(${scale})`;
      stage.style.width = "1280px";
      stage.style.height = "720px";
    }
    window.addEventListener("resize", fitStage);
    // Run after React mounts
    setTimeout(fitStage, 50);
    setTimeout(fitStage, 300);
    setTimeout(fitStage, 800);
  </script>
</body>
</html>
