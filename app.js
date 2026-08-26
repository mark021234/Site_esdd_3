/**
 * ESDD - École Sans Dépendance Digitale
 * Main Application Logic (JavaScript)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initBurgerMenu();
  initDailyTips();
  initDonationForms();
  initActivitiesSystem();
  initMediaGallery();
  initSuggestions();
  initModals();
});

/* ==========================================
   1. NAVIGATION & PAGE SWITCHING
   ========================================== */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .btn-hero-secondary, footer a[data-target], [data-navigate]');
  const pageSections = document.querySelectorAll('.page-section');

  function navigateTo(targetId, sourceLink) {
    pageSections.forEach(section => {
      section.classList.remove('active');
    });

    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.add('active');
      const anchorId = sourceLink?.getAttribute('href')?.replace('#', '');
      const anchor = anchorId && anchorId !== targetId ? document.getElementById(anchorId) : null;
      if (anchor) {
        setTimeout(() => anchor.scrollIntoView({ behavior: 'auto', block: 'start' }), 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      if (link.getAttribute('href') === `#${targetId}` || link.dataset.target === targetId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    const drawer = document.getElementById('mobile-drawer');
    if (drawer) drawer.classList.remove('open');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const targetId = link.dataset.target || (href ? href.replace('#', '') : null);
      if (targetId) {
        navigateTo(targetId, link);
      }
    });
  });
}

/* ==========================================
   2. BURGER MENU TOGGLE
   ========================================== */
function initBurgerMenu() {
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const isOpen = mobileDrawer.classList.contains('open');
      burgerBtn.setAttribute('aria-expanded', isOpen);
    });
  }
}

/* ==========================================
   3. CONSEIL & ASTUCE DU JOUR
   ========================================== */
const TIPS_POOL = [
  {
    category: "Famille & Enfants",
    title: "La Règle des '3-6-9-12'",
    text: "Pas d'écran avant 3 ans, pas de console de jeu personnelle avant 6 ans, pas d'Internet sans accompagnement avant 9 ans et pas de réseaux sociaux avant 12 ans révolus."
  },
  {
    category: "Santé Cognitif & Sommeil",
    title: "Chambre Sans Écran à Partir de 20h",
    text: "Retirer les téléphones et tablettes de la chambre au moins 1h avant le coucher afin de libérer la mélatonine naturelle et préserver un sommeil profond réparateur."
  },
  {
    category: "Éducation & Lecture",
    title: "20 Minutes de Lecture Papier Quotidienne",
    text: "Remplacer le premier défilement de réseaux sociaux du soir par 20 minutes de lecture d'un livre physique augmente la concentration de 40% chez l'enfant."
  },
  {
    category: "Vie Quotidienne",
    title: "Les Repas 100% Déconnectés",
    text: "Pendant les repas familiaux, instaurer une boîte à téléphones à l'entrée de la salle à manger. Favorisez l'écoute active et la conversation réelle."
  },
  {
    category: "Créativité",
    title: "Atelier du Dimanche 'Mains dans la Terre'",
    text: "Encourager le dessin, la poterie, la robotique déconnectée ou le jardinage le week-end pour développer la motricité fine sans dépendance numérique."
  }
];

let currentTipIndex = 0;

function initDailyTips() {
  const tipCategory = document.getElementById('tip-category');
  const tipTitle = document.getElementById('tip-title');
  const tipText = document.getElementById('tip-text');
  const btnNextTip = document.getElementById('btn-next-tip');

  function renderTip(index) {
    if (!tipCategory || !tipTitle || !tipText) return;
    const tip = TIPS_POOL[index];
    tipCategory.textContent = tip.category;
    tipTitle.textContent = tip.title;
    tipText.textContent = `"${tip.text}"`;
  }

  if (btnNextTip) {
    btnNextTip.addEventListener('click', () => {
      currentTipIndex = (currentTipIndex + 1) % TIPS_POOL.length;
      renderTip(currentTipIndex);
    });
  }

  renderTip(0);
}

/* ==========================================
   4. SUGGESTIONS DES VISITEURS
   ========================================== */
function initSuggestions() {
  const form = document.getElementById('suggestion-form');
  const messageInput = document.getElementById('suggestion-message');
  const counter = document.getElementById('suggestion-count');
  const feedback = document.getElementById('suggestion-feedback');

  if (!form || !messageInput || !counter || !feedback) return;

  messageInput.addEventListener('input', () => {
    counter.textContent = messageInput.value.length;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = document.getElementById('suggestion-name').value.trim();
    feedback.textContent = `Merci${name ? ` ${name}` : ''} ! Votre suggestion a bien été enregistrée. Notre équipe en tiendra compte dans ses prochaines actions.`;
    feedback.classList.add('visible');
    form.reset();
    counter.textContent = '0';
  });
}

/* ==========================================
   5. DONATION FORMS (Carte & Mobile Money)
   ========================================== */
function initDonationForms() {
  document.querySelectorAll('.donation-block-wrapper').forEach(wrapper => {
    const amountPills = wrapper.querySelectorAll('.amount-pill');
    const customAmountInput = wrapper.querySelector('.custom-amount-input');
    const methodBtns = wrapper.querySelectorAll('.donation-method-btn');
    const cardFields = wrapper.querySelector('.card-fields-group');
    const momoFields = wrapper.querySelector('.momo-fields-group');
    const donateForm = wrapper.querySelector('form');

    let selectedAmount = '100000';

    function updatePaymentRequirements(method) {
      if (!cardFields || !momoFields) return;
      cardFields.querySelectorAll('input, select').forEach(field => {
        field.required = method === 'card';
      });
      momoFields.querySelectorAll('input, select').forEach(field => {
        field.required = method === 'momo';
      });
    }

    amountPills.forEach(pill => {
      pill.addEventListener('click', () => {
        amountPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        selectedAmount = pill.dataset.amount;
        if (customAmountInput) customAmountInput.value = '';
      });
    });

    if (customAmountInput) {
      customAmountInput.addEventListener('input', (e) => {
        if (e.target.value) {
          amountPills.forEach(p => p.classList.remove('active'));
          selectedAmount = e.target.value;
        }
      });
    }

    methodBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        methodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const method = btn.dataset.method;
        if (method === 'card') {
          if (cardFields) cardFields.style.display = 'block';
          if (momoFields) momoFields.style.display = 'none';
          updatePaymentRequirements('card');
        } else if (method === 'momo') {
          if (cardFields) cardFields.style.display = 'none';
          if (momoFields) momoFields.style.display = 'block';
          updatePaymentRequirements('momo');
        }
      });
    });

    updatePaymentRequirements('card');

    if (donateForm) {
      donateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = Number(selectedAmount);
        if (!Number.isFinite(amount) || amount < 1000) {
          const customAmountInput = wrapper.querySelector('.custom-amount-input');
          if (customAmountInput) {
            customAmountInput.setCustomValidity('Le montant minimum est de 1 000 FCFA.');
            customAmountInput.reportValidity();
            customAmountInput.addEventListener('input', () => customAmountInput.setCustomValidity(''), { once: true });
          }
          return;
        }
        if (!donateForm.checkValidity()) {
          donateForm.reportValidity();
          return;
        }
        const activeMethodBtn = wrapper.querySelector('.donation-method-btn.active');
        const method = activeMethodBtn ? activeMethodBtn.dataset.method : 'card';
        const formattedAmount = amount.toLocaleString('fr-FR');
        
        showModal('Remerciement', `
          <div style="text-align: center; padding: 10px;">
            <div style="font-size: 3.5rem; color: #10B981; margin-bottom: 16px;">✨</div>
            <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; color: #1E3A8A; margin-bottom: 12px;">Un Grand Merci pour votre Don !</h3>
            <p style="font-size: 1.1rem; color: #334155; margin-bottom: 20px;">
              Votre soutien de <strong style="color: #059669;">${formattedAmount} FCFA</strong> effectué via <strong>${method === 'card' ? 'Carte Bancaire Visa/Mastercard' : 'Mobile Money'}</strong> va nous permettre d'équiper une classe supplémentaire d'ateliers de lecture et robotique déconnectée.
            </p>
            <div style="background: #EFF6FF; border: 1px solid #BFDBFE; padding: 14px; border-radius: 12px; font-size: 0.9rem; color: #1E40AF; margin-bottom: 24px;">
              📄 Reçu fiscal N° ESDD-2026-${Math.floor(100000 + Math.random() * 900000)} transmis par e-mail.
            </div>
            <button onclick="closeModal()" class="btn-submit-donate" style="max-width: 200px; margin: 0 auto;">Fermer</button>
          </div>
        `);
      });
    }
  });
}

/* ==========================================
   5. DYNAMIC ACTIVITIES & MILESTONES SYSTEM
   ========================================== */
const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    category: 'atelier',
    categoryLabel: 'Atelier Scolaire',
    title: 'Campagne Nationale : "Écoles Connectées au Savoir Sans Écran"',
    location: 'Écoles de la Région d\'Abidjan & Intérieur',
    date: 'Janvier - Décembre 2026',
    description: 'Cette initiative vise à réaménager le rapport des élèves à la technologie en intégrant des ateliers de lecture vivante, des clubs d\'échecs et d\'initiation à la robotique déconnectée dans 50 établissements.',
    milestones: [
      {
        title: 'Jalon 1 : Diagnostic & Sensibilisation des Enseignants',
        status: 'completed',
        statusLabel: 'Terminé ✅',
        desc: 'Formation de 120 directeurs et pédagogues aux symptômes de la surstimulation numérique.'
      },
      {
        title: 'Jalon 2 : Phase Pilote "30 Jours Sans Smartphones en Classe"',
        status: 'active',
        statusLabel: 'En Cours 🚀',
        desc: 'Expérimentation dans 15 lycées partenaires avec casiers sécurisés et activités de récréation active.'
      },
      {
        title: 'Jalon 3 : Déploiement des Ludothèques & Clubs de Lecture',
        status: 'pending',
        statusLabel: 'À venir (Oct 2026) 📅',
        desc: 'Installation de 500 ouvrables et jeux d\'esprit dans les cours de récréation.'
      },
      {
        title: 'Jalon 4 : Évaluation & Remise des Labels "École ESDD"',
        status: 'pending',
        statusLabel: 'Prévu (Déc 2026) 🏆',
        desc: 'Cérémonie officielle de remise du label d\'excellence aux écoles certifiées sans dépendance.'
      }
    ],
    report: {
      studentsCount: 3500,
      satisfaction: '96%',
      summary: 'Impact majeur observé sur l\'attention en classe durant les deux premières semaines.', 
      pdfUrl: 'compterendu.pdf'
    }
  },
  {
    id: 'act-2',
    category: 'atelier',
    categoryLabel: 'Atelier Scolaire',
    title: 'Atelier Pédagogique "Lis & Imagine" à Cocody',
    location: 'Groupe Scolaire Élim, Cocody Abidjan',
    date: '18 Mai 2026',
    description: 'Session intensive de lecture théâtralisée et d\'écriture créative sur support papier avec 350 élèves du primaire sans aucun écran.',
    milestones: [
      {
        title: 'Jalon 1 : Sélection des 10 contes africains traditionnels',
        status: 'completed',
        statusLabel: 'Terminé ✅',
        desc: 'Choix de textes favorisant l\'imagination et les valeurs d\'entraide.'
      },
      {
        title: 'Jalon 2 : Ateliers d\'expression orale et théâtralisation',
        status: 'completed',
        statusLabel: 'Terminé ✅',
        desc: 'Mise en scène par groupes de 5 élèves sans support numérique.'
      },
      {
        title: 'Jalon 3 : Grande restitution devant les parents d\'élèves',
        status: 'active',
        statusLabel: 'En Cours 🚀',
        desc: 'Présentation théâtrale et exposition des dessins faits main.'
      }
    ],
    report: {
      studentsCount: 350,
      satisfaction: '98%',
      summary: 'Les élèves ont totalement délaissé les téléphones pendant les 4 heures de travail.',
      pdfUrl: 'docs/Compte_Rendu_Atelier_Scolaire.pdf'
    }
  },
  {
    id: 'act-3',
    category: 'conference',
    categoryLabel: 'Conférence',
    title: 'Colloque National : Neurosciences, Santé & Écrans',
    location: 'Palais de la Culture, Abidjan',
    date: '15 Avril 2026',
    description: 'Grande rencontre scientifique réunissant des pédopsychiatres, chercheurs et décideurs publics autour des risques de la sur-exposition numérique.',
    milestones: [
      {
        title: 'Jalon 1 : Invités internationaux et neuropsychologues',
        status: 'completed',
        statusLabel: 'Terminé ✅',
        desc: 'Confirmation de 8 conférenciers experts du développement cérébral.'
      },
      {
        title: 'Jalon 2 : Publication du Livre Blanc ESDD 2026',
        status: 'active',
        statusLabel: 'En Cours 🚀',
        desc: 'Rédaction du manifeste de recommandations pour le gouvernement et les familles.'
      },
      {
        title: 'Jalon 3 : Tables rondes avec le Ministère de l\'Éducation',
        status: 'pending',
        statusLabel: 'À venir 📅',
        desc: 'Débat en direct sur l\'interdiction des téléphones dans les collèges.'
      }
    ],
    report: {
      studentsCount: 1200,
      satisfaction: '94%',
      summary: 'Médiatisation nationale importante et signature d\'une charte d\'engagement.',
      pdfUrl: 'docs/Conference.pdf'
    }
  },
  {
    id: 'act-4',
    category: 'gala',
    categoryLabel: 'Gala & Événement',
    title: 'Gala Annuel de Bienfaisance ESDD 2026',
    location: 'Hôtel Ivoire, Abidjan',
    date: '14 Février 2026',
    description: 'Soirée caritative de levée de fonds destinée à offrir 10.000 livres physiques et kits de jeux intelligents aux écoles défavorisées.',
    milestones: [
      {
        title: 'Jalon 1 : Réservation du hall & Parrainage d\'honneur',
        status: 'completed',
        statusLabel: 'Terminé ✅',
        desc: 'Sous le haut patronage du Ministère de la Culture.'
      },
      {
        title: 'Jalon 2 : Vente des billets & Vente aux enchères d\'œuvres',
        status: 'completed',
        statusLabel: 'Terminé ✅',
        desc: 'Levée de fonds de 18 Millions de FCFA auprès d\'entreprises partenaires.'
      },
      {
        title: 'Jalon 3 : Achat et distribution des kits de lecture',
        status: 'active',
        statusLabel: 'En Cours 🚀',
        desc: 'Distribution programmée dans 10 cantonnements ruraux.'
      }
    ],
    report: {
      studentsCount: 2500,
      satisfaction: '99%',
      summary: 'Soirée mémorable permettant de sécuriser le budget de 10 bibliothèques.',
      pdfUrl: 'docs/Compte_Rendu_Gala_2026.pdf'
    }
  }
];

// Load from localStorage or use initial pool
let activitiesList = [];

try {
  const saved = localStorage.getItem('esdd_activities');
  if (saved) {
    activitiesList = JSON.parse(saved);
  } else {
    activitiesList = [...INITIAL_ACTIVITIES];
  }
} catch (e) {
  activitiesList = [...INITIAL_ACTIVITIES];
}

function saveActivities() {
  try {
    localStorage.setItem('esdd_activities', JSON.stringify(activitiesList));
  } catch (e) {
    console.error('Save failed', e);
  }
}

function initActivitiesSystem() {
  const activitiesContainer = document.getElementById('activities-dynamic-container');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!activitiesContainer) return;

  let currentCategory = 'all';

  function renderActivities() {
    const filtered = activitiesList.filter(act => {
      if (currentCategory === 'all') return true;
      return act.category === currentCategory;
    });

    if (filtered.length === 0) {
      activitiesContainer.innerHTML = `
        <div style="text-align: center; padding: 48px; background: #FFFFFF; border-radius: 16px; border: 1.5px dashed #CBD5E1;">
          <div style="font-size: 3rem; color: #64748B; margin-bottom: 12px;">📭</div>
          <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.4rem; color: #1E3A8A;">Aucune activité enregistrée dans cette catégorie pour le moment</h3>
          <p style="color: #64748B; margin-bottom: 20px;">Cliquez sur le bouton ci-dessous pour ajouter une nouvelle activité avec ses jalons.</p>
          <button onclick="openAddActivityModal()" class="btn-submit-donate" style="max-width: 260px; margin: 0 auto; font-size: 0.95rem;">
            <i class="fa-solid fa-plus-circle"></i> Ajouter une Activité
          </button>
        </div>
      `;
      return;
    }

    activitiesContainer.innerHTML = filtered.map(act => `
      <div class="milestones-card activity-card-item" data-category="${act.category}" id="${act.id}">
        <div class="activity-header-meta">
          <span class="news-card-tag" style="position: static; display: inline-block; background: ${getTagColor(act.category)};">
            ${act.categoryLabel}
          </span>
          <span style="font-size: 0.88rem; color: #64748B; font-weight: 600;">
            <i class="fa-solid fa-location-dot"></i> ${escapeHtml(act.location)}
          </span>
          <span style="font-size: 0.88rem; color: #1E40AF; font-weight: 600; margin-left: auto;">
            <i class="fa-regular fa-calendar-days"></i> ${escapeHtml(act.date)}
          </span>
        </div>

        <h3 class="activity-main-title">${escapeHtml(act.title)}</h3>
        <p style="font-size: 1.05rem; color: #334155; line-height: 1.6; margin-bottom: 24px;">
          ${escapeHtml(act.description)}
        </p>

        <h4 style="font-family: 'Outfit', sans-serif; font-size: 1.2rem; font-weight: 700; color: #0F172A; display: flex; align-items: center; gap: 8px;">
          <i class="fa-solid fa-list-check" style="color: #10B981;"></i> Jalons et Étapes de Réalisation (${act.milestones ? act.milestones.length : 0})
        </h4>

        <!-- Timeline Stepper -->
        <div class="timeline-stepper">
          ${(act.milestones || []).map(m => `
            <div class="timeline-step ${m.status}">
              <div class="step-marker"></div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">${escapeHtml(m.title)}</span>
                  <span class="step-status ${getStatusClass(m.status)}">${escapeHtml(m.statusLabel || m.status)}</span>
                </div>
                <p style="font-size: 0.92rem; color: #64748B; margin-top: 4px;">${escapeHtml(m.desc || '')}</p>
              </div>
            </div>
          `).join('')}
        </div>

        ${act.report ? `
          <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #E2E8F0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
            <div style="display: flex; gap: 20px;">
              <div style="background: #EFF6FF; padding: 10px 16px; border-radius: 10px; text-align: center;">
                <span style="font-weight: 800; font-size: 1.2rem; color: #1E3A8A;">${act.report.studentsCount}</span>
                <span style="font-size: 0.75rem; color: #64748B; display: block;">Impactés</span>
              </div>
              <div style="background: #ECFDF5; padding: 10px 16px; border-radius: 10px; text-align: center;">
                <span style="font-weight: 800; font-size: 1.2rem; color: #059669;">${act.report.satisfaction}</span>
                <span style="font-size: 0.75rem; color: #64748B; display: block;">Satisfaction</span>
              </div>
            </div>
      
            <a href="${act.report && act.report.pdfUrl ? act.report.pdfUrl : '#'}" 
                target="_blank" 
                class="btn-read-more" 
                style="text-decoration: none; display: inline-flex; align-items: center; gap: 8px;">
                Télécharger le Compte Rendu <i class="fa-solid fa-file-pdf"></i>
            </a>
          </div>
        ` : ''}
      </div>
    `).join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.filter;
      renderActivities();
    });
  });

  renderActivities();
}

function getTagColor(cat) {
  if (cat === 'atelier') return 'var(--primary-blue)';
  if (cat === 'conference') return '#7C3AED';
  if (cat === 'gala') return 'var(--primary-green)';
  return 'var(--primary-blue)';
}

function getStatusClass(status) {
  if (status === 'completed') return 'status-done';
  if (status === 'active') return 'status-in-progress';
  return 'status-pending';
}

/* ==========================================
   6. ADD NEW ACTIVITY MODAL & FORM
   ========================================== */
window.openAddActivityModal = function() {
  showModal('Ajouter une Nouvelle Activité', `
    <div style="padding: 10px;">
      <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.5rem; color: #1E3A8A; margin-bottom: 6px;">
        <i class="fa-solid fa-plus-circle" style="color: #10B981;"></i> Créer une Nouvelle Activité & Jalons
      </h3>
      <p style="font-size: 0.9rem; color: #64748B; margin-bottom: 20px;">
        Renseignez l'activité pour la catégorie choisie (Atelier, Conférence ou Gala).
      </p>

      <form id="add-activity-form" onsubmit="submitNewActivity(event)">
        <div class="form-group">
          <label class="form-label">Catégorie d'Activité *</label>
          <select class="form-control" id="new-act-category" required>
            <option value="atelier">Atelier Scolaire 📚</option>
            <option value="conference">Conférence & Colloque 🎤</option>
            <option value="gala">Gala & Événement Caritatif ✨</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Titre de l'Activité *</label>
          <input type="text" id="new-act-title" placeholder="Ex: Atelier Échecs & Mémoire sans écran" class="form-control" required>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Lieu / Établissement *</label>
            <input type="text" id="new-act-location" placeholder="Ex: Lycée Classique d'Abidjan" class="form-control" required>
          </div>
          <div class="form-group">
            <label class="form-label">Date / Période *</label>
            <input type="text" id="new-act-date" placeholder="Ex: Septembre 2026" class="form-control" required>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Description de l'Activité *</label>
          <textarea id="new-act-desc" rows="3" placeholder="Présentation synthétique des objectifs..." class="form-control" required style="resize: vertical;"></textarea>
        </div>

        <!-- Jalons Dynamic Inputs Section -->
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 18px; border-radius: 12px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <h4 style="font-family: 'Outfit', sans-serif; font-size: 1.05rem; color: #1E3A8A; font-weight: 700;">
              <i class="fa-solid fa-list-check" style="color: #059669;"></i> Jalons de l'Activité
            </h4>
            <button type="button" onclick="addJalonInputRow()" class="filter-btn" style="padding: 4px 12px; font-size: 0.8rem; background: #10B981; color: #fff; border: none;">
              + Ajouter un Jalon
            </button>
          </div>

          <div id="jalons-inputs-container">
            <!-- Default 2 Jalon rows -->
            <div class="jalon-input-row" style="margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px dashed #CBD5E1;">
              <div class="form-row">
                <input type="text" placeholder="Titre du Jalon 1 (Ex: Sensibilisation)" class="form-control jalon-title-input" required>
                <select class="form-control jalon-status-input">
                  <option value="completed">Terminé ✅</option>
                  <option value="active" selected>En Cours 🚀</option>
                  <option value="pending">À venir 📅</option>
                </select>
              </div>
              <input type="text" placeholder="Description du Jalon 1..." class="form-control jalon-desc-input" style="margin-top: 8px;">
            </div>

            <div class="jalon-input-row" style="margin-bottom: 8px;">
              <div class="form-row">
                <input type="text" placeholder="Titre du Jalon 2 (Ex: Bilan final)" class="form-control jalon-title-input" required>
                <select class="form-control jalon-status-input">
                  <option value="completed">Terminé ✅</option>
                  <option value="active">En Cours 🚀</option>
                  <option value="pending" selected>À venir 📅</option>
                </select>
              </div>
              <input type="text" placeholder="Description du Jalon 2..." class="form-control jalon-desc-input" style="margin-top: 8px;">
            </div>
          </div>
        </div>

        <button type="submit" class="btn-submit-donate">
          <i class="fa-solid fa-check-circle"></i> Publier l'Activité & ses Jalons
        </button>
      </form>
    </div>
  `);
};

window.addJalonInputRow = function() {
  const container = document.getElementById('jalons-inputs-container');
  if (!container) return;
  const count = container.querySelectorAll('.jalon-input-row').length + 1;
  const div = document.createElement('div');
  div.className = 'jalon-input-row';
  div.style.cssText = 'margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px dashed #CBD5E1;';
  div.innerHTML = `
    <div class="form-row">
      <input type="text" placeholder="Titre du Jalon ${count}..." class="form-control jalon-title-input" required>
      <select class="form-control jalon-status-input">
        <option value="completed">Terminé ✅</option>
        <option value="active">En Cours 🚀</option>
        <option value="pending" selected>À venir 📅</option>
      </select>
    </div>
    <input type="text" placeholder="Description du Jalon ${count}..." class="form-control jalon-desc-input" style="margin-top: 8px;">
  `;
  container.appendChild(div);
};

window.submitNewActivity = function(e) {
  e.preventDefault();

  const category = document.getElementById('new-act-category').value;
  const title = document.getElementById('new-act-title').value.trim();
  const location = document.getElementById('new-act-location').value.trim();
  const date = document.getElementById('new-act-date').value.trim();
  const description = document.getElementById('new-act-desc').value.trim();

  // Category Label Mapping
  let categoryLabel = 'Atelier Scolaire';
  if (category === 'conference') categoryLabel = 'Conférence';
  if (category === 'gala') categoryLabel = 'Gala & Événement';

  // Read Jalons
  const jalonRows = document.querySelectorAll('.jalon-input-row');
  const milestones = [];

  jalonRows.forEach(row => {
    const jTitle = row.querySelector('.jalon-title-input').value.trim();
    const jStatus = row.querySelector('.jalon-status-input').value;
    const jDesc = row.querySelector('.jalon-desc-input').value.trim();

    if (jTitle) {
      let statusLabel = 'À venir 📅';
      if (jStatus === 'completed') statusLabel = 'Terminé ✅';
      if (jStatus === 'active') statusLabel = 'En Cours 🚀';

      milestones.push({
        title: jTitle,
        status: jStatus,
        statusLabel: statusLabel,
        desc: jDesc
      });
    }
  });

  const newActivity = {
    id: `act-${Date.now()}`,
    category,
    categoryLabel,
    title,
    location,
    date,
    description,
    milestones,
    report: null
  };

  activitiesList.unshift(newActivity);
  saveActivities();

  closeModal();

  // Re-initialize activities display
  initActivitiesSystem();

  // Trigger active filter for the new category so user sees it right away
  const catBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
  if (catBtn) {
    catBtn.click();
  }

  // Scroll smoothly to newly created item
  setTimeout(() => {
    const el = document.getElementById(newActivity.id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 300);
};

/* ==========================================
   7. MEDIA GALLERY & COMMENTS SYSTEM
   ========================================== */
const MEDIA_DATA = [
  {
    id: 1,
    title: "Gala Annuel ESDD 2026 - Soirée de Bienfaisance",
    type: "photo",
    img: "gala.jpg",
    category: "Gala",
    date: "14 Février 2026",
    likes: 142,
    comments: [
      { author: "Marie-Louise D.", text: "Événement magnifique pour une cause noble !" },
      { author: "Koffi Paul", text: "Félicitations au président et à toute l'équipe." }
    ]
  },
  {
    id: 2,
    title: "Atelier Lecture & Science sans Écran au Lycée Scientifique",
    type: "photo",
    img: "workshop.jpg",
    category: "Atelier",
    date: "28 Janvier 2026",
    likes: 98,
    comments: [
      { author: "Mme Bamba (Enseignante)", text: "Les enfants ont adoré travailler avec les livres plutôt que les tablettes." }
    ]
  },
  {
    id: 3,
    title: "Conférence de Presse: L'Intelligence Avant l'Écran",
    type: "video",
    img: "neuroplasticite.mp4",
    videoUrl: "neuroplasticite.mp4",
    category: "Conférence",
    date: "10 Janvier 2026",
    likes: 215,
    comments: [
      { author: "Jean-Philippe K.", text: "Discours très percutant du Dr. Koffi." }
    ]
  }
];

function initMediaGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  if (!galleryGrid) return;

  function renderGallery() {
    galleryGrid.innerHTML = MEDIA_DATA.map(item => `
      <div class="media-item-card" data-id="${item.id}">
        <div class="media-preview-box" onclick="openMediaLightbox(${item.id})">
          <img src="${item.img}" alt="${item.title}" class="media-img">
          <div class="media-overlay-play">
            <div class="play-icon-circle">
              ${item.type === 'video' ? '▶' : '🔍'}
            </div>
          </div>
          <span style="position: absolute; top: 12px; right: 12px; background: rgba(15, 23, 42, 0.7); color: #fff; padding: 4px 10px; border-radius: 99px; font-size: 0.75rem; font-weight: 700;">
            ${item.category}
          </span>
        </div>
        <div class="media-body">
          <div style="font-size: 0.8rem; color: #64748B; font-weight: 600; margin-bottom: 4px;">📅 ${item.date}</div>
          <h4 class="media-title">${item.title}</h4>
          
          <div class="reactions-bar">
            <button class="reaction-btn" onclick="toggleReaction(${item.id}, this)">
              ❤️ <span>${item.likes}</span>
            </button>
            <button class="reaction-btn" onclick="toggleReaction(${item.id}, this)">
              💡 Inspirant
            </button>
            <button class="reaction-btn" onclick="toggleReaction(${item.id}, this)">
              👏 Bravo
            </button>
          </div>

          <div class="comments-section">
            <div class="comments-list" id="comments-list-${item.id}">
              ${item.comments.map(c => `
                <div class="comment-bubble">
                  <span class="comment-author">${escapeHtml(c.author)}:</span> ${escapeHtml(c.text)}
                </div>
              `).join('')}
            </div>
            <div class="comment-form">
              <input type="text" placeholder="Ajouter un commentaire..." class="comment-input" id="comment-input-${item.id}">
              <button class="btn-send-comment" onclick="addComment(${item.id})">Envoyer</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderGallery();
}

window.toggleReaction = function(id, btn) {
  btn.classList.toggle('active');
  const span = btn.querySelector('span');
  if (span) {
    let count = parseInt(span.textContent);
    if (btn.classList.contains('active')) {
      span.textContent = count + 1;
    } else {
      span.textContent = count - 1;
    }
  }
};

window.addComment = function(id) {
  const input = document.getElementById(`comment-input-${id}`);
  const list = document.getElementById(`comments-list-${id}`);
  if (input && input.value.trim() !== '') {
    const text = input.value.trim();
    const commentBubble = document.createElement('div');
    commentBubble.className = 'comment-bubble';
    commentBubble.innerHTML = `<span class="comment-author">Visiteur:</span> ${escapeHtml(text)}`;
    list.appendChild(commentBubble);
    input.value = '';
  }
};

window.openMediaLightbox = function(id) {
  const item = MEDIA_DATA.find(m => m.id === id);
  if (!item) return;

  let mediaContent = '';

  if (item.type === 'video') {
    // Si c'est une vidéo, on injecte la balise HTML5 <video>
    mediaContent = `
      <video controls autoplay style="max-width: 100%; max-height: 80vh; border-radius: 8px;">
        <source src="${item.videoUrl}" type="video/mp4">
        Votre navigateur ne supporte pas la lecture vidéo.
      </video>
    `;
  } else {
    // Si c'est une photo, on injecte l'image
    mediaContent = `
      <img src="${item.img}" alt="${item.title}" style="max-width: 100%; max-height: 80vh; border-radius: 8px; object-fit: contain;">
    `;
  }

  // Affiche la modale/lightbox (utilisez votre fonction showModal existante)
  showModal(item.title, `
    <div style="text-align: center; padding: 10px;">
      ${mediaContent}
      <h3 style="margin-top: 15px; color: #1E3A8A;">${item.title}</h3>
      <p style="color: #64748B; font-size: 0.9rem;">${item.category} • ${item.date}</p>
    </div>
  `);
};

/* ==========================================
   8. MODAL UTILITIES & DOCUMENT VIEWER
   ========================================== */
function initModals() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }
}

window.showModal = function(title, htmlContent) {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');
  if (modalOverlay && modalBody) {
    modalBody.innerHTML = htmlContent;
    modalOverlay.classList.add('open');
  }
};

window.closeModal = function() {
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) {
    modalOverlay.classList.remove('open');
  }
};

window.viewOfficialDoc = function(docTitle, docRef, docFile) {
  showModal(docTitle, `
   <div style="padding: 10px;">
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px;">
        <span style="font-size: 2.5rem; color: #EF4444;">📄</span>
        <div>
          <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.3rem; color: #1E3A8A;">${docTitle}</h3>
          <div style="font-size: 0.85rem; color: #64748B;">Référence Officielle: ${docRef}</div>
        </div>
      </div>

      <div style="background: #F8FAFC; border: 1.5px dashed #CBD5E1; padding: 24px; border-radius: 12px; font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 24px;">
        <p style="margin-bottom: 12px;"><strong>RÉPUBLIQUE DE CÔTE D'IVOIRE</strong><br><em>Union - Discipline - Travail</em></p>
        <p style="margin-bottom: 12px;">Le Ministère de l'Intérieur et de la Sécurité certifie que l'association <strong>École Sans Dépendance Digitale (ESDD)</strong> est dûment enregistrée et reconnue sous le numéro <strong>${docRef}</strong>.</p>
        <p>Les objectifs statutaires portent sur la sensibilisation contre l'addiction aux écrans, la promotion de la lecture papier et le développement du capital cognitif de la jeunesse.</p>
      </div>

      <div style="display: flex; gap: 12px; justify-content: flex-end;">
        <button onclick="closeModal()" class="filter-btn" style="padding: 10px 20px;">Fermer</button>
        <a href="docs/${docFile}" target="_blank" download="${docFile}" class="btn-tip-next" style="text-decoration: none; display: inline-flex; align-items: center; gap: 8px;">
          📄 Voir et Télécharger le Document
        </a>
      </div>
    </div> 
  `);
};

function escapeHtml(text) {
  if (!text) return '';
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function goToDonation() {
  // 1. Simule un clic sur le premier lien du menu (Accueil)
  const homeLink = document.querySelector('nav a') || document.querySelector('.nav-link');
  if (homeLink) {
    homeLink.click();
  }

  // 2. Fait défiler jusqu'au formulaire de don
  setTimeout(() => {
    const donSection = document.getElementById('don-section');
    if (donSection) {
      donSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 200);
}
