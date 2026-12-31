/* Boutons « démo » et « code » d'un projet.
   Dans data.js : "demo": [{ "label": "...", "url": "..." }] et/ou "code": "https://github.com/..."
   Une vidéo (.mp4 / .webm) se lit dans la page ; tout autre lien s'ouvre dans un nouvel onglet.
   Un projet sans ces clés n'affiche aucun bouton. */
function element_Create_links(Dictionary) {
  const page_data = document.querySelector('paige_boarder');
  const [kind, value] = Dictionary;
  const links = typeof value === 'string' ? [{ label: 'View code', url: value }] : value;

  const row = document.createElement('div');
  row.className = 'project_links';
  const player = document.createElement('video');
  player.className = 'project_video';
  player.controls = true;
  player.playsInline = true;
  player.hidden = true;

  for (const { label, url } of links) {
    if (!url) continue;
    if (/\.(mp4|webm)$/i.test(url)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'project_link';
      button.textContent = '▶ ' + label;
      button.addEventListener('click', () => {
        player.src = url;
        player.hidden = false;
        player.play().catch(() => {});   // si le navigateur refuse, les commandes restent là
        const show = () => player.scrollIntoView({ behavior: 'smooth', block: 'center' });
        player.addEventListener('loadedmetadata', show, { once: true });   // sa hauteur est alors connue
      });
      row.appendChild(button);
    } else {
      const link = document.createElement('a');
      link.className = 'project_link';
      link.textContent = label;
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      row.appendChild(link);
    }
  }
  page_data.append(row, player);
}
