const collections = [
  ['Quotidiano', 'ledger', ['Dashboard', 'Conti', 'Movimenti', 'Importazione']],
  ['Pianificazione', 'orbit', ['Budget', 'Ricorrenti', 'Calendario', 'Obiettivi', 'Progetti', 'Previsioni', 'Simulatore']],
  ['Patrimonio', 'markets', ['Patrimonio', 'Portafoglio', 'Debiti', 'Rate']],
  ['Strumenti', 'studio', ['Report', 'Diario', 'Assistente', 'Condivisione', 'Impostazioni', 'Assistenza']]
];

export function workspaceChrome(page) {
  const [collection, motif] = collections.find(([, , pages]) => pages.includes(page)) || collections[3];
  const options = collections.map(([group, , pages]) =>
    `<optgroup label="${group}">${pages.map(name => `<option${name === page ? ' selected' : ''}>${name}</option>`).join('')}</optgroup>`
  ).join('');
  return {collection, motif, picker: `<label class="workspace-picker">Sezione<select>${options}</select></label>`};
}

export function wireWorkspace(root, navigate) {
  root.querySelector('.workspace-picker select').onchange = event => navigate(event.target.value);
  const search = root.querySelector('.ledger-search input');
  if (search) {
    const panel = search.closest('.panel');
    const rows = [...panel.querySelectorAll('tbody tr')];
    const counter = panel.querySelector('.ledger-count');
    search.oninput = () => {
      const term = search.value.trim().toLocaleLowerCase('it');
      let visible = 0;
      for (const row of rows) {
        row.hidden = !row.textContent.toLocaleLowerCase('it').includes(term);
        if (!row.hidden) visible++;
      }
      counter.textContent = term ? `${visible} di ${rows.length} movimenti` : '';
    };
  }
  const headings = [...root.querySelectorAll('.grid h2')].filter(h => h.getClientRects().length);
  if (headings.length < 3) return;
  const index = root.querySelector('.workspace-index');
  index.hidden = false;
  const select = index.querySelector('select');
  for (const [number, heading] of headings.entries()) {
    const option = document.createElement('option');
    option.value = number;
    option.textContent = heading.textContent;
    select.append(option);
  }
  select.onchange = () => {
    if (!select.value) return;
    const heading = headings[Number(select.value)];
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
    heading.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    select.value = '';
  };
}
