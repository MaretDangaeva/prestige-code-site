// Embed the same local game and settings in the school's lesson page.
if (new URLSearchParams(location.search).has('embed')) {
  document.body.classList.add('embedded-constructor');
  const style = document.createElement('style');
  style.textContent = `
    .embedded-constructor { background:#f6f3ff; }
    .embedded-constructor > nav,
    .embedded-constructor .topbar,
    .embedded-constructor .intro,
    .embedded-constructor .prompt,
    .embedded-constructor .footer { display:none; }
    .embedded-constructor .app { width:calc(100% - 24px);padding:12px 0;margin:auto; }
    .embedded-constructor .workspace { grid-template-columns:minmax(260px,.75fr) minmax(0,1.25fr); }
    .embedded-constructor .settings { grid-column:1;grid-row:1; }
    .embedded-constructor .preview { grid-column:2;grid-row:1; }
    .embedded-constructor .canvas-wrap { max-width:100%;margin:auto; }
    .embedded-constructor .canvas-wrap canvas { max-height:610px;object-fit:contain; }
    @media(max-width:740px) {
      .embedded-constructor .workspace { grid-template-columns:1fr; }
      .embedded-constructor .settings { grid-column:1;grid-row:1; }
      .embedded-constructor .preview { grid-column:1;grid-row:2; }
      .embedded-constructor .section { min-height:0; }
    }
  `;
  document.head.append(style);
  const app = document.querySelector('.app');
  function reportHeight() {
    const height = Math.ceil(app.getBoundingClientRect().height) + 16;
    parent.postMessage({type:'constructor-height', height}, location.origin);
  }
  new ResizeObserver(reportHeight).observe(app);
  reportHeight();
}
