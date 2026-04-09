const EVENTS = [
  {
    title: "Musée & Goûter",
    type: "Sortie culturelle",
    date: "2026-03-28",
    desc: "Une après-midi au Musée de l'Orangerie pour s'inspirer ensemble, suivie d'un goûter partagé pour prolonger les échanges. Culture, douceur et belles rencontres.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  },
  {
    title: "Atelier Anti-Gaspi",
    type: "Atelier culinaire",
    date: "2026-04-18",
    desc: "Chacun ramène des aliments qu'il utilise peu ou qu'il ne sait pas cuisiner. Ensemble, on transforme, on partage les techniques, on évite le gaspillage — et à la fin, on mange tous ensemble ce qu'on a créé.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  },
  {
    title: "Atelier Créatif",
    type: "Atelier créatif",
    date: "2026-05-30",
    desc: "Crochet, ongles & poésie — un après-midi pour créer avec ses mains, s'exprimer et partager dans une ambiance douce et bienveillante. Chacun apporte sa créativité, on repart avec quelque chose de beau.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  },
  {
    title: "Expo & Pique-nique",
    type: "Événement spécial",
    date: "2026-06-27",
    desc: "Une journée en deux temps : une exposition pour s'inspirer, puis un pique-nique collectif pour prolonger les échanges en plein air. Art, nature et convivialité.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  }
];

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function renderEvents() {
  const list = document.getElementById('events-list');
  if (!list) return;

  const sorted = [...EVENTS].sort((a, b) => new Date(a.date) - new Date(b.date));

  list.innerHTML = sorted.map(e => `
    <div class="event-card">
      <div class="event-date">${formatDate(e.date)}</div>
      <div class="event-title">${e.title}</div>
      <div class="event-type">${e.type}</div>
      <p class="event-desc">${e.desc}</p>
      <div class="event-meta">
        <div class="event-price">${e.price}</div>
        <a href="${e.link}" target="_blank" class="event-link">Réserver →</a>
      </div>
    </div>
  `).join('');
}

function toggleAdmin() {
  document.getElementById('adminPanel').classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', renderEvents);


// ──────────────────────────────────────

// ── DATA STORE ──
const defaultEvents = [
  {
    id: 1,
    title: "Atelier Anti-Gaspi",
    type: "Atelier culinaire",
    date: "2026-04-18",
    desc: "Chacun ramène des aliments qu'il utilise peu ou qu'il ne sait pas cuisiner. Ensemble, on transforme, on partage les techniques, on évite le gaspillage — et à la fin, on mange tous ensemble ce qu'on a créé.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  }
,
  {
    id: 2,
    title: "Musée & Goûter",
    type: "Sortie culturelle",
    date: "2026-03-28",
    desc: "Une après-midi au Musée de l'Orangerie pour s'inspirer ensemble, suivie d'un goûter partagé pour prolonger les échanges. Culture, douceur et belles rencontres.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  }
,
  {
    id: 3,
    title: "Atelier Créatif",
    type: "Atelier créatif",
    date: "2026-05-30",
    desc: "Crochet, ongles & poésie — un après-midi pour créer avec ses mains, s'exprimer et partager dans une ambiance douce et bienveillante. Chacun apporte sa créativité, on repart avec quelque chose de beau.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  }
,
  {
    id: 4,
    title: "Expo & Pique-nique",
    type: "Événement spécial",
    date: "2026-06-27",
    desc: "Une journée en deux temps : une exposition pour s'inspirer, puis un pique-nique collectif pour prolonger les échanges en plein air. Art, nature et convivialité.",
    price: "À venir",
    link: "https://www.helloasso.com/associations/smiam-community"
  }
];
let events = defaultEvents;

function saveEvents() { /* events gérés en mémoire */ }

// ── RENDER EVENTS ──
function renderEvents() {
  const list = document.getElementById('events-list');
  const adminList = document.getElementById('admin-events-list');

  // Sort by date
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  // Only future events on public side
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 1);
  const upcoming = sorted.filter(e => new Date(e.date + 'T23:59:59') >= cutoff);

  if (upcoming.length === 0) {
    list.innerHTML = `<div class="event-empty">Aucun événement programmé pour le moment.<br>Revenez bientôt ✦</div>`;
  } else {
    list.innerHTML = upcoming.map(e => `
      <div class="event-card">
        <div class="event-date">${formatDate(e.date)}</div>
        <div class="event-title">${e.title}</div>
        <div class="event-type">${e.type}</div>
        <p class="event-desc">${e.desc || 'Une expérience SMIAM à ne pas manquer.'}</p>
        <div class="event-meta">
          <div class="event-price">${e.price || 'Gratuit'}</div>
          ${e.link ? `<a href="${e.link}" target="_blank" class="event-link">Réserver →</a>` : '<span style="font-family:DM Mono,monospace;font-size:9px;color:var(--warm-grey);letter-spacing:1px">Lien à venir</span>'}
        </div>
      </div>
    `).join('');
  }

  // Admin list (all events)
  if (sorted.length === 0) {
    adminList.innerHTML = `<p style="font-size:12px;color:var(--warm-grey);text-align:center;padding:20px 0">Aucun événement ajouté</p>`;
  } else {
    adminList.innerHTML = sorted.map((e, i) => `
      <div class="admin-event-item">
        <div>
          <div class="admin-event-name">${e.title}</div>
          <div class="admin-event-date">${formatDate(e.date)} · ${e.type}</div>
        </div>
        <button class="admin-delete" onclick="deleteEvent(${i})" title="Supprimer">✕</button>
      </div>
    `).join('');
  }
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function addEvent() {
  const title = document.getElementById('f-title').value.trim();
  const date = document.getElementById('f-date').value;
  if (!title || !date) {
    alert('Le titre et la date sont obligatoires.');
    return;
  }
  events.push({
    id: Date.now(),
    title,
    type: document.getElementById('f-type').value,
    date,
    desc: document.getElementById('f-desc').value.trim(),
    price: document.getElementById('f-price').value.trim(),
    link: document.getElementById('f-link').value.trim(),
  });
  saveEvents();
  renderEvents();
  // Reset form
  ['f-title','f-date','f-desc','f-price','f-link'].forEach(id => document.getElementById(id).value = '');
}

function deleteEvent(index) {
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
