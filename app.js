(() => {
  'use strict';

  const STORAGE_KEY = 'baraka_jam_user_profile_v0';
  // Optionnel V0+ : renseigner un endpoint Formspree / Web3Forms pour recevoir les nouvelles cartes par mail
  const FORM_ENDPOINT = '';

  const baseProfiles = Array.isArray(window.BARAKA_PROFILES) ? window.BARAKA_PROFILES : [];
  const avatars = Array.isArray(window.BARAKA_AVATARS) ? window.BARAKA_AVATARS : [];

  const filters = {
    instrument: 'Tous',
    level: 'Tous',
    city: 'Tous'
  };

  let userProfile = loadUserProfile();
  let activeJamProfile = null;
  let lastFocusedTrigger = null;
  let currentStep = 1;

  function createDefaultDraft() {
    return {
      id: 'user-own-card',
      name: '',
      age: '',
      cityBucket: 'Lille',
      location: '',
      instrument: 'Guitare',
      instrumentCategories: ['Guitare'],
      levelCategory: 'Grand débutant',
      levelLabel: 'Grand débutant (quelques accords)',
      styles: ['Folk'],
      influences: '',
      availability: ['Soirs en semaine'],
      bio: '',
      contact: '',
      avatarId: avatars[0] ? avatars[0].id : 'vinyl'
    };
  }

  let draft = createDefaultDraft();

  // DOM References
  const gridEl = document.getElementById('profiles-grid');
  const emptyStateEl = document.getElementById('empty-state');
  const resultsCountEl = document.getElementById('results-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const filterGroups = document.querySelectorAll('.filter-chips');

  // Jam Modal DOM
  const jamModal = document.getElementById('jam-modal');
  const jamModalBody = document.getElementById('jam-modal-body');
  const jamModalSuccess = document.getElementById('jam-modal-success');
  const jamTargetName = document.getElementById('jam-target-name');
  const jamTargetMeta = document.getElementById('jam-target-meta');
  const jamContactType = document.getElementById('jam-contact-type');
  const jamContactValue = document.getElementById('jam-contact-value');
  const copyContactBtn = document.getElementById('copy-contact-btn');
  const jamSuccessCopyBtn = document.getElementById('jam-success-copy-btn');
  const jamForm = document.getElementById('jam-form');
  const jamFormError = document.getElementById('jam-form-error');
  const jamSuccessCopy = document.getElementById('jam-success-copy');

  // Onboarding Modal DOM
  const onboardingModal = document.getElementById('onboarding-modal');
  const onboardingWorkspace = document.getElementById('onboarding-workspace');
  const onboardingSuccess = document.getElementById('onboarding-success');
  const onboardingTitle = document.getElementById('onboarding-title');
  const onboardingForm = document.getElementById('onboarding-form');
  const onboardingError = document.getElementById('onboarding-error');
  const progressBar = document.getElementById('onboarding-progressbar');
  const progressFill = document.getElementById('onboarding-progress-fill');
  const stepPanes = document.querySelectorAll('.step-pane');
  const stepIndicators = document.querySelectorAll('[data-step-indicator]');
  const obPrevBtn = document.getElementById('ob-prev-btn');
  const obNextBtn = document.getElementById('ob-next-btn');
  const obSubmitBtn = document.getElementById('ob-submit-btn');
  const obDoneBtn = document.getElementById('ob-done-btn');
  const obSuccessTitle = document.getElementById('ob-success-title');
  const livePreviewEl = document.getElementById('live-card-preview');

  // Onboarding Inputs
  const obNameInput = document.getElementById('ob-name');
  const obAgeInput = document.getElementById('ob-age');
  const obLocationInput = document.getElementById('ob-location');
  const obInstrumentDetailInput = document.getElementById('ob-instrument-detail');
  const obInfluencesInput = document.getElementById('ob-influences');
  const obBioInput = document.getElementById('ob-bio');
  const obContactInput = document.getElementById('ob-contact');
  const avatarPickerEl = document.getElementById('ob-avatar-picker');

  // ---------- Storage ----------

  function loadUserProfile() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.name ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveUserProfile(profile) {
    userProfile = profile;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function deleteUserProfile() {
    userProfile = null;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    renderDirectory();
  }

  // ---------- Helpers ----------

  function getAvatarById(avatarId) {
    return avatars.find((item) => item.id === avatarId) || avatars[0];
  }

  function getLevelClass(levelCategory) {
    const map = {
      'Grand débutant': 'level-grand-debutant',
      'Débutant': 'level-debutant',
      'Intermédiaire': 'level-intermediaire',
      'Confirmé': 'level-confirme'
    };
    return map[levelCategory] || 'level-debutant';
  }

  function detectContactType(contact) {
    const value = (contact || '').trim();
    if (value.includes('@') && value.includes('.') && !value.startsWith('@')) {
      return 'Email';
    }
    if (value.toLowerCase().includes('fb') || value.toLowerCase().includes('facebook')) {
      return 'Facebook';
    }
    if (value.startsWith('@') || value.toLowerCase().includes('insta')) {
      return 'Instagram';
    }
    return 'Contact direct';
  }

  function getAllProfiles() {
    return userProfile ? [userProfile, ...baseProfiles] : [...baseProfiles];
  }

  function matchesFilters(profile) {
    const instMatch =
      filters.instrument === 'Tous' ||
      (Array.isArray(profile.instrumentCategories) &&
        profile.instrumentCategories.includes(filters.instrument));

    const levelMatch =
      filters.level === 'Tous' || profile.levelCategory === filters.level;

    const cityMatch =
      filters.city === 'Tous' || profile.cityBucket === filters.city;

    return instMatch && levelMatch && cityMatch;
  }

  function el(tag, className, textContent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent !== undefined) node.textContent = textContent;
    return node;
  }

  // ---------- Card Rendering (Directory + Live Preview) ----------

  function createProfileCard(profile, options = {}) {
    const { isOwn = false, isPreview = false } = options;
    const card = el('article', `profile-card${isOwn ? ' is-own' : ''}`);

    if (isOwn && !isPreview) {
      const ownBanner = el('div', 'own-banner');
      ownBanner.appendChild(el('span', 'own-badge', "C'est moi ✨"));

      const actions = el('div', 'own-actions');
      const editBtn = el('button', 'own-btn', 'Modifier');
      editBtn.type = 'button';
      editBtn.setAttribute('aria-label', 'Modifier ma carte de musicien');
      editBtn.addEventListener('click', (event) => {
        openOnboardingModal(event.currentTarget, true);
      });

      const deleteBtn = el('button', 'own-btn own-btn-delete', 'Supprimer');
      deleteBtn.type = 'button';
      deleteBtn.setAttribute('aria-label', 'Supprimer ma carte de musicien');
      deleteBtn.addEventListener('click', () => {
        if (window.confirm('Veux-tu retirer ta carte du salon ?')) {
          deleteUserProfile();
        }
      });

      actions.append(editBtn, deleteBtn);
      ownBanner.appendChild(actions);
      card.appendChild(ownBanner);
    }

    // Header: avatar + identity
    const cardTop = el('div', 'card-top');
    const avatarData = getAvatarById(profile.avatarId);
    const avatarWrap = el('div', 'card-avatar');
    avatarWrap.style.backgroundColor = avatarData ? avatarData.bg : '#F4EFE8';
    if (avatarData) {
      avatarWrap.innerHTML = avatarData.svg;
    }

    const identity = el('div', 'card-identity');
    const nameRow = el('div', 'card-name-row');
    const displayName = profile.name ? profile.name.trim() : 'Ton prénom';
    const displayAge = profile.age ? `, ${profile.age} ans` : '';
    nameRow.appendChild(el('h3', 'card-name', `${displayName}${displayAge}`));

    const displayLocation = profile.location && profile.location.trim()
      ? profile.location.trim()
      : profile.cityBucket || 'Lille';
    const locationEl = el('p', 'card-location', `📍 ${displayLocation}`);

    identity.append(nameRow, locationEl);
    cardTop.append(avatarWrap, identity);
    card.appendChild(cardTop);

    // Instrument + Level badges
    const badges = el('div', 'card-badges');
    const instrumentText = profile.instrument && profile.instrument.trim()
      ? profile.instrument.trim()
      : 'Instrument à préciser';
    badges.appendChild(el('span', 'instrument-pill', instrumentText));
    badges.appendChild(
      el(
        'span',
        `level-badge ${getLevelClass(profile.levelCategory)}`,
        profile.levelLabel || profile.levelCategory
      )
    );
    card.appendChild(badges);

    // Style tags
    const stylesList = Array.isArray(profile.styles) && profile.styles.length > 0
      ? profile.styles
      : ['Style à choisir'];
    const tagsWrap = el('div', 'style-tags');
    stylesList.forEach((style) => {
      tagsWrap.appendChild(el('span', 'style-tag', style));
    });
    card.appendChild(tagsWrap);

    // Influences
    const influencesWrap = el('p', 'card-influences');
    const influencesLabel = el('strong', '', 'Pour jammer sur : ');
    const influencesText = document.createTextNode(
      profile.influences && profile.influences.trim()
        ? profile.influences.trim()
        : 'Tes artistes ou morceaux repères...'
    );
    influencesWrap.append(influencesLabel, influencesText);
    card.appendChild(influencesWrap);

    // Bio
    const bioText = profile.bio && profile.bio.trim()
      ? profile.bio.trim()
      : 'Ta petite bio apparaîtra ici pour donner envie de jammer avec toi.';
    card.appendChild(el('p', 'card-bio', bioText));

    // Availability
    const dispoText = Array.isArray(profile.availability)
      ? (profile.availability.length > 0 ? profile.availability.join(' · ') : 'À définir')
      : (profile.availability || 'À définir');
    card.appendChild(el('p', 'card-dispo', `🗓️ Dispo : ${dispoText}`));

    // Action Button
    const ctaBtn = el('button', 'btn btn-primary card-cta', 'Proposer un jam 🎸');
    ctaBtn.type = 'button';
    if (isPreview) {
      ctaBtn.disabled = true;
      ctaBtn.setAttribute('aria-disabled', 'true');
    } else {
      ctaBtn.addEventListener('click', (event) => {
        openJamModal(profile, event.currentTarget);
      });
    }
    card.appendChild(ctaBtn);

    return card;
  }

  function renderDirectory() {
    const all = getAllProfiles();
    const filtered = all.filter(matchesFilters);

    gridEl.innerHTML = '';
    filtered.forEach((profile) => {
      const isOwn = Boolean(userProfile && profile.id === userProfile.id);
      gridEl.appendChild(createProfileCard(profile, { isOwn }));
    });

    const count = filtered.length;
    resultsCountEl.textContent =
      count <= 1
        ? `${count} musicien disponible`
        : `${count} musiciens disponibles`;

    const hasActiveFilter =
      filters.instrument !== 'Tous' ||
      filters.level !== 'Tous' ||
      filters.city !== 'Tous';

    resetFiltersBtn.hidden = !hasActiveFilter;
    emptyStateEl.hidden = count > 0;
    gridEl.hidden = count === 0;
  }

  // ---------- Filters ----------

  function resetAllFilters() {
    filters.instrument = 'Tous';
    filters.level = 'Tous';
    filters.city = 'Tous';

    filterGroups.forEach((group) => {
      group.querySelectorAll('.chip').forEach((chip) => {
        const isAll = chip.dataset.value === 'Tous';
        chip.classList.toggle('is-active', isAll);
        chip.setAttribute('aria-pressed', String(isAll));
      });
    });

    renderDirectory();
  }

  filterGroups.forEach((group) => {
    const type = group.dataset.filterType;
    group.addEventListener('click', (event) => {
      const btn = event.target.closest('.chip');
      if (!btn) return;

      filters[type] = btn.dataset.value;
      group.querySelectorAll('.chip').forEach((chip) => {
        const active = chip === btn;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });

      renderDirectory();
    });
  });

  resetFiltersBtn.addEventListener('click', resetAllFilters);
  emptyResetBtn.addEventListener('click', resetAllFilters);

  // ---------- Accessible Modal Manager ----------

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((node) => !node.closest('[hidden]'));
  }

  function openModal(modalEl, triggerEl) {
    lastFocusedTrigger = triggerEl || document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';

    const focusables = getFocusableElements(modalEl);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      closeModal(target);
    });
  });

  [jamModal, onboardingModal].forEach((modal) => {
    modal.addEventListener('mousedown', (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    const openModalEl = [jamModal, onboardingModal].find((m) => !m.hidden);
    if (!openModalEl) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal(openModalEl);
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getFocusableElements(openModalEl);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // ---------- Modal: Proposer un jam ----------

  function copyTextToClipboard(text, btnEl, defaultLabel) {
    const markCopied = () => {
      btnEl.textContent = 'Copié ✓';
      window.setTimeout(() => {
        btnEl.textContent = defaultLabel;
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied));
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore
    }
    document.body.removeChild(temp);
    onDone();
  }

  function openJamModal(profile, triggerEl) {
    activeJamProfile = profile;
    jamTargetName.textContent = profile.name;
    jamTargetMeta.textContent = `${profile.instrument} · ${profile.location}`;
    jamContactType.textContent = profile.contactType || detectContactType(profile.contact);
    jamContactValue.textContent = profile.contact;
    copyContactBtn.textContent = 'Copier en un clic';

    jamForm.reset();
    jamFormError.hidden = true;
    jamModalBody.hidden = false;
    jamModalSuccess.hidden = true;

    openModal(jamModal, triggerEl);
  }

  copyContactBtn.addEventListener('click', () => {
    if (!activeJamProfile) return;
    copyTextToClipboard(activeJamProfile.contact, copyContactBtn, 'Copier en un clic');
  });

  jamSuccessCopyBtn.addEventListener('click', () => {
    if (!activeJamProfile) return;
    copyTextToClipboard(activeJamProfile.contact, jamSuccessCopyBtn, 'Copier son contact');
  });

  jamForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const senderName = document.getElementById('jam-sender-name').value.trim();
    const senderInstrument = document.getElementById('jam-sender-instrument').value.trim();
    const senderMessage = document.getElementById('jam-sender-message').value.trim();

    if (!senderName || !senderInstrument || !senderMessage) {
      jamFormError.textContent = 'Merci de remplir ton prénom, ton instrument et un petit message.';
      jamFormError.hidden = false;
      return;
    }

    jamFormError.hidden = true;
    jamModalBody.hidden = true;
    jamModalSuccess.hidden = false;
    jamSuccessCopy.textContent = `Bravo ${senderName} ! Dans cette V0 sans serveur, n'oublie pas de contacter directement ${activeJamProfile.name} via ${activeJamProfile.contact} pour caler votre session.`;
    jamSuccessCopyBtn.textContent = 'Copier son contact';
  });

  // ---------- Onboarding Split-Screen + Live Preview ----------

  function renderAvatarPicker() {
    avatarPickerEl.innerHTML = '';
    avatars.forEach((avatar) => {
      const btn = el('button', `avatar-option${draft.avatarId === avatar.id ? ' is-selected' : ''}`);
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(draft.avatarId === avatar.id));
      btn.dataset.avatarId = avatar.id;

      const iconWrap = el('span', '');
      iconWrap.innerHTML = avatar.svg;
      const label = el('span', '', avatar.label);
      btn.append(iconWrap, label);

      btn.addEventListener('click', () => {
        draft.avatarId = avatar.id;
        renderAvatarPicker();
        updateLivePreview();
      });

      avatarPickerEl.appendChild(btn);
    });
  }

  function updateLivePreview() {
    const previewProfile = {
      ...draft,
      contactType: detectContactType(draft.contact)
    };
    livePreviewEl.innerHTML = '';
    livePreviewEl.appendChild(createProfileCard(previewProfile, { isOwn: false, isPreview: true }));
  }

  function setStep(step) {
    currentStep = step;
    onboardingError.hidden = true;

    stepPanes.forEach((pane) => {
      pane.hidden = Number(pane.dataset.step) !== step;
    });

    stepIndicators.forEach((label) => {
      const num = Number(label.dataset.stepIndicator);
      label.classList.toggle('is-active', num <= step);
    });

    progressBar.setAttribute('aria-valuenow', String(step));
    progressFill.style.width = `${(step / 3) * 100}%`;

    obPrevBtn.hidden = step === 1;
    obNextBtn.hidden = step === 3;
    obSubmitBtn.hidden = step !== 3;
  }

  function syncInputsFromDraft() {
    obNameInput.value = draft.name;
    obAgeInput.value = draft.age;
    obLocationInput.value = draft.location;
    obInstrumentDetailInput.value = draft.instrument;
    obInfluencesInput.value = draft.influences;
    obBioInput.value = draft.bio;
    obContactInput.value = draft.contact;

    document.querySelectorAll('#ob-city-chips .choice-chip').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.cityBucket === draft.cityBucket);
    });

    document.querySelectorAll('#ob-instrument-chips .choice-chip').forEach((btn) => {
      btn.classList.toggle(
        'is-selected',
        draft.instrumentCategories.includes(btn.dataset.instCat)
      );
    });

    document.querySelectorAll('#ob-level-chips .choice-chip').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.levelCat === draft.levelCategory);
    });

    document.querySelectorAll('#ob-style-chips .choice-chip').forEach((btn) => {
      btn.classList.toggle('is-selected', draft.styles.includes(btn.dataset.style));
    });

    document.querySelectorAll('#ob-dispo-chips .choice-chip').forEach((btn) => {
      const dispos = Array.isArray(draft.availability) ? draft.availability : [];
      btn.classList.toggle('is-selected', dispos.includes(btn.dataset.dispo));
    });

    renderAvatarPicker();
    updateLivePreview();
  }

  function openOnboardingModal(triggerEl, isEdit = false) {
    if (isEdit && userProfile) {
      draft = {
        ...userProfile,
        availability: Array.isArray(userProfile.availability)
          ? [...userProfile.availability]
          : String(userProfile.availability || '').split(' · ').filter(Boolean)
      };
      onboardingTitle.textContent = 'Modifie ta carte de musicien';
      obSubmitBtn.textContent = 'Enregistrer les modifications ✨';
      obSuccessTitle.textContent = 'Ta carte a bien été mise à jour !';
    } else {
      draft = createDefaultDraft();
      onboardingTitle.textContent = 'Crée ta carte de musicien';
      obSubmitBtn.textContent = 'Mettre ma carte en ligne ✨';
      obSuccessTitle.textContent = 'Ta carte est en ligne sur le salon !';
    }

    onboardingWorkspace.hidden = false;
    onboardingSuccess.hidden = true;
    setStep(1);
    syncInputsFromDraft();
    openModal(onboardingModal, triggerEl);
  }

  // Trigger buttons
  document.getElementById('header-join-btn').addEventListener('click', (e) => {
    openOnboardingModal(e.currentTarget, Boolean(userProfile));
  });
  document.getElementById('hero-create-btn').addEventListener('click', (e) => {
    openOnboardingModal(e.currentTarget, Boolean(userProfile));
  });

  // Live Input Listeners
  obNameInput.addEventListener('input', () => {
    draft.name = obNameInput.value;
    updateLivePreview();
  });
  obAgeInput.addEventListener('input', () => {
    draft.age = obAgeInput.value;
    updateLivePreview();
  });
  obLocationInput.addEventListener('input', () => {
    draft.location = obLocationInput.value;
    updateLivePreview();
  });
  obInstrumentDetailInput.addEventListener('input', () => {
    draft.instrument = obInstrumentDetailInput.value;
    updateLivePreview();
  });
  obInfluencesInput.addEventListener('input', () => {
    draft.influences = obInfluencesInput.value;
    updateLivePreview();
  });
  obBioInput.addEventListener('input', () => {
    draft.bio = obBioInput.value;
    updateLivePreview();
  });
  obContactInput.addEventListener('input', () => {
    draft.contact = obContactInput.value;
    updateLivePreview();
  });

  // City chips
  document.getElementById('ob-city-chips').addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-chip');
    if (!btn) return;
    draft.cityBucket = btn.dataset.cityBucket;
    document.querySelectorAll('#ob-city-chips .choice-chip').forEach((c) => {
      c.classList.toggle('is-selected', c === btn);
    });
    updateLivePreview();
  });

  // Instrument chips
  document.getElementById('ob-instrument-chips').addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-chip');
    if (!btn) return;
    const prevDefaults = Array.from(
      document.querySelectorAll('#ob-instrument-chips .choice-chip')
    ).map((b) => b.dataset.instDefault);

    draft.instrumentCategories = [btn.dataset.instCat];
    if (!draft.instrument || prevDefaults.includes(draft.instrument.trim())) {
      draft.instrument = btn.dataset.instDefault;
      obInstrumentDetailInput.value = draft.instrument;
    }

    document.querySelectorAll('#ob-instrument-chips .choice-chip').forEach((c) => {
      c.classList.toggle('is-selected', c === btn);
    });
    updateLivePreview();
  });

  // Level chips
  document.getElementById('ob-level-chips').addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-chip');
    if (!btn) return;
    draft.levelCategory = btn.dataset.levelCat;
    draft.levelLabel = btn.dataset.levelLabel;
    document.querySelectorAll('#ob-level-chips .choice-chip').forEach((c) => {
      c.classList.toggle('is-selected', c === btn);
    });
    updateLivePreview();
  });

  // Style chips (1 to 4)
  document.getElementById('ob-style-chips').addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-chip');
    if (!btn) return;
    const style = btn.dataset.style;
    const exists = draft.styles.includes(style);

    if (exists) {
      if (draft.styles.length === 1) return;
      draft.styles = draft.styles.filter((s) => s !== style);
    } else {
      if (draft.styles.length >= 4) {
        draft.styles.shift();
      }
      draft.styles = [...draft.styles, style];
    }

    document.querySelectorAll('#ob-style-chips .choice-chip').forEach((c) => {
      c.classList.toggle('is-selected', draft.styles.includes(c.dataset.style));
    });
    updateLivePreview();
  });

  // Dispo chips
  document.getElementById('ob-dispo-chips').addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-chip');
    if (!btn) return;
    const dispo = btn.dataset.dispo;
    const current = Array.isArray(draft.availability) ? draft.availability : [];
    if (current.includes(dispo)) {
      if (current.length === 1) return;
      draft.availability = current.filter((d) => d !== dispo);
    } else {
      draft.availability = [...current, dispo];
    }

    document.querySelectorAll('#ob-dispo-chips .choice-chip').forEach((c) => {
      c.classList.toggle('is-selected', draft.availability.includes(c.dataset.dispo));
    });
    updateLivePreview();
  });

  function validateStep(step) {
    if (step === 1) {
      const ageNum = Number(draft.age);
      if (!draft.name.trim()) {
        return 'Indique ton prénom pour commencer.';
      }
      if (!draft.age || Number.isNaN(ageNum) || ageNum < 16 || ageNum > 99) {
        return 'Indique un âge valide (entre 16 et 99 ans).';
      }
    }
    if (step === 2) {
      if (!draft.instrument.trim()) {
        return 'Précise ton instrument principal.';
      }
      if (!draft.styles || draft.styles.length === 0) {
        return 'Choisis au moins un style musical.';
      }
    }
    if (step === 3) {
      if (!draft.influences.trim()) {
        return 'Ajoute 2 ou 3 artistes ou morceaux pour jammer.';
      }
      if (!draft.bio.trim()) {
        return 'Écris une petite bio (même deux phrases suffisent !).';
      }
      if (!draft.contact.trim()) {
        return 'Indique un moyen de contact (@Insta, Facebook ou email).';
      }
    }
    return '';
  }

  obPrevBtn.addEventListener('click', () => {
    if (currentStep > 1) setStep(currentStep - 1);
  });

  obNextBtn.addEventListener('click', () => {
    const err = validateStep(currentStep);
    if (err) {
      onboardingError.textContent = err;
      onboardingError.hidden = false;
      return;
    }
    setStep(currentStep + 1);
  });

  onboardingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const err = validateStep(3);
    if (err) {
      onboardingError.textContent = err;
      onboardingError.hidden = false;
      return;
    }

    const finalProfile = {
      id: 'user-own-card',
      name: draft.name.trim(),
      age: Number(draft.age),
      cityBucket: draft.cityBucket,
      location: draft.location.trim() || draft.cityBucket,
      instrument: draft.instrument.trim(),
      instrumentCategories: [...draft.instrumentCategories],
      levelCategory: draft.levelCategory,
      levelLabel: draft.levelLabel,
      styles: [...draft.styles],
      influences: draft.influences.trim(),
      bio: draft.bio.trim(),
      availability: Array.isArray(draft.availability)
        ? draft.availability.join(' · ')
        : draft.availability,
      contact: draft.contact.trim(),
      contactType: detectContactType(draft.contact),
      avatarId: draft.avatarId
    };

    saveUserProfile(finalProfile);
    resetAllFilters();

    if (FORM_ENDPOINT) {
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalProfile)
      }).catch(() => {
        // Silencieux en V0
      });
    }

    onboardingWorkspace.hidden = true;
    onboardingSuccess.hidden = false;
    launchConfetti();
  });

  obDoneBtn.addEventListener('click', () => {
    closeModal(onboardingModal);
    const annuaire = document.getElementById('annuaire');
    if (annuaire) {
      annuaire.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // ---------- Confetti Animation (discret & léger) ----------

  function launchConfetti() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const colors = ['#A238FF', '#F5E653', '#FF6B3D', '#8EEAF7', '#F4A2B8', '#FFFFFF'];
    const particles = Array.from({ length: 42 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 7,
      vy: -Math.random() * 7 - 2,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      life: 1
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rotation += p.vr;
        p.life -= 0.015;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });

      if (alive) {
        window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    window.requestAnimationFrame(frame);
  }

  // Initial render
  renderDirectory();
})();
