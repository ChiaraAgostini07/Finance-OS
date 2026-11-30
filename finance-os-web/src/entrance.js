const chapters = [
  ['wallet', 'Conti e movimenti', 'Consulta i saldi e organizza le spese per categoria. Puoi anche importare un estratto conto CSV.'],
  ['budget', 'Budget', 'Imposta un limite mensile per categoria e controlla quanto resta da spendere.'],
  ['target', 'Obiettivi', 'Segui gli accantonamenti per ogni traguardo e consulta lo storico dei versamenti.'],
  ['trend', 'Investimenti', 'Registra le operazioni e consulta le posizioni del portafoglio.']
];

export function entrance({ brand, icon, total, cash, savings, expenses }) {
  return `<div class="entrance">
    <a class="entry-skip" href="#top">Vai al contenuto</a>
    <header class="entry-nav">
      <a class="entry-brand" href="#top" aria-label="Finance OS, home">${brand()}</a>
      <nav aria-label="Navigazione principale"><a href="#features">Funzionalità</a><a href="#privacy">Privacy</a><a href="#faq">FAQ</a></nav>
      <div class="entry-actions"><button id="home-login">Accedi</button><button id="home-register">Crea un profilo ${icon('up')}</button></div>
    </header>
    <main id="top">
      <section class="entry-stage" aria-labelledby="entry-title">
        <div class="entry-hero">
          <div class="entry-film" aria-hidden="true"></div>
          <div class="entry-hero-content">
            <p class="entry-kicker"><i></i> Finanza personale</p>
            <h1 id="entry-title">Il tuo denaro,<br><em>in prospettiva.</em></h1>
            <p class="entry-lede">Organizza le spese, tieni d’occhio il patrimonio e metti da parte ciò che serve per i tuoi obiettivi.</p>
            <div class="entry-cta"><button class="entry-primary" id="demo-open">Esplora la demo ${icon('up')}</button><button class="entry-outline" id="hero-register">Crea un profilo</button></div>
          </div>
          <div class="entry-hero-footer"><a href="#features">Scopri le funzionalità <span aria-hidden="true">↓</span></a><span>${icon('lock')} Profili locali cifrati</span></div>
        </div>
        <div class="entry-progress" aria-hidden="true"></div>
      </section>

      <section class="entry-overview entry-width" id="features">
        <div class="entry-intro">
          <p class="entry-kicker"><i></i> Panoramica</p>
          <h2>Ogni numero<br>ha il suo posto.</h2>
          <p>Il saldo dei conti, le spese del mese e il valore del patrimonio, nella stessa dashboard.</p>
        </div>
        <div class="entry-preview">
          <div class="entry-preview-head"><b>Panoramica finanziaria</b><span>Dati di esempio</span></div>
          <fieldset class="entry-switch"><legend>Seleziona una vista</legend><label><input type="radio" name="entry-view" value="patrimonio" checked><span>Patrimonio</span></label><label><input type="radio" name="entry-view" value="mese"><span>Questo mese</span></label></fieldset>
          <div class="entry-preview-panel" data-entry-view="patrimonio">
            <span>Patrimonio netto</span><strong>${total}</strong>
            <div class="entry-preview-detail"><span>${icon('wallet')} Liquidità nei conti</span><b>${cash}</b></div>
          </div>
          <div class="entry-preview-panel" data-entry-view="mese" hidden>
            <span>Entrate meno uscite</span><strong>${savings}</strong>
            <div class="entry-preview-detail"><span>${icon('budget')} Uscite registrate</span><b>${expenses}</b></div>
          </div>
        </div>
        <div class="entry-chapters">${chapters.map(([symbol, title, description]) => `<article><span class="entry-icon">${icon(symbol)}</span><h3>${title}</h3><p>${description}</p></article>`).join('')}</div>
      </section>

      <section class="entry-privacy" id="privacy">
        <div class="entry-width entry-privacy-grid">
          <div><p class="entry-kicker"><i></i> Privacy</p><h2>I tuoi conti<br>restano con te.</h2><p>Il profilo cifrato è salvato nel browser. Puoi creare un backup cifrato e ripristinarlo su un altro dispositivo.</p><button class="entry-primary" id="privacy-register">Crea il tuo profilo ${icon('up')}</button></div>
          <div class="entry-lock" aria-hidden="true">${icon('lock')}</div>
        </div>
      </section>
      <section class="entry-faq entry-width" id="faq">
        <h2>Domande frequenti</h2>
        <div>
          <details><summary>Devo collegare la banca?</summary><p>Puoi inserire movimenti e saldi a mano oppure importare movimenti da un file CSV.</p></details>
          <details><summary>Posso provare il sito senza creare un profilo?</summary><p>Sì. La demo usa dati di esempio e le modifiche fatte durante la prova durano fino alla chiusura della demo.</p></details>
          <details><summary>Come ritrovo il mio profilo su un altro dispositivo?</summary><p>Esporta un backup cifrato dalle impostazioni e ripristinalo sul nuovo dispositivo. Tieni a portata di mano la password del profilo originale.</p></details>
        </div>
      </section>
    </main>
    <footer class="entry-footer entry-width">${brand()}<a href="#top">Torna in alto ↑</a></footer>
  </div>`;
}

export function wireEntrance(root) {
  const entrance = root.querySelector('.entrance');
  const stage = entrance.querySelector('.entry-stage');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 801px)');
  let frame = 0;
  let video;
  function syncVideo() {
    if (motion.matches || !desktop.matches) {
      video?.remove();
      video = undefined;
      return;
    }
    if (video) return;
    video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('loadeddata', event => {
      event.currentTarget.dataset.ready = '';
      schedule();
    });
    video.addEventListener('seeked', schedule);
    video.addEventListener('error', event => event.currentTarget.removeAttribute('data-ready'));
    video.src = new URL('../assets/entrance.mp4', import.meta.url);
    stage.querySelector('.entry-film').append(video);
  }
  function paint() {
    frame = 0;
    if (!stage.isConnected || motion.matches) return;
    const rect = stage.getBoundingClientRect();
    const travel = rect.height - stage.firstElementChild.offsetHeight;
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, travel)));
    stage.style.setProperty('--entry-progress', progress.toFixed(3));
    if (!video?.hasAttribute('data-ready') || video.seeking) return;
    const target = Math.min(progress * video.duration, video.duration - 0.05);
    if (Math.abs(video.currentTime - target) >= 0.04) video.currentTime = target;
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  desktop.addEventListener('change', syncVideo);
  motion.addEventListener('change', syncVideo);
  syncVideo();
  const observer = new MutationObserver(() => {
    if (entrance.isConnected) return;
    observer.disconnect();
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    desktop.removeEventListener('change', syncVideo);
    motion.removeEventListener('change', syncVideo);
    cancelAnimationFrame(frame);
  });
  observer.observe(root, { childList: true });
  schedule();

  entrance.querySelector('.entry-switch').addEventListener('change', event => {
    for (const panel of entrance.querySelectorAll('[data-entry-view]')) {
      panel.hidden = panel.dataset.entryView !== event.target.value;
    }
  });
}
