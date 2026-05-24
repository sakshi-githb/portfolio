import './style.css';

// ==========================================================================
// 1. STATE & DATA INITIALIZATION
// ==========================================================================

let currentMode = 'chaos'; // 'chaos', 'notebook'
let activePage = 'home';
let highestZIndex = 10;
let hasScattered = false; // Tracks if cards have exploded out yet
let wasMobile = window.innerWidth <= 768;

// Scattered items baseline positions (only active in 'chaos' and 'notebook' modes)
const scatterCoordinates = {
  // === LEFT COLUMN NAVIGATION GATEWAYS (3 Cards) ===
  // 1. human_behind_the_screen (About) - Top Left
  'item-nav-about': { top: '20%', left: 'var(--left-col)', rotation: -3 },
  // 2. things_i_can_do.js & credentials.zip (Skills) - Middle Left
  'item-nav-skills': { top: '50%', left: 'calc(var(--left-col) - 45px * var(--scatter-scale))', rotation: 2 },
  // 3. PROJECTS (Featured Portals) - Bottom Left
  'item-nav-projects': { top: '80%', left: 'var(--left-col)', rotation: -2 },
  
  // === RIGHT COLUMN NAVIGATION GATEWAYS (3 Cards) ===
  // 4. HERE'S WHAT I'VE BEEN UPTO (Journal) - Top Right
  'item-nav-journal': { top: '20%', left: 'var(--right-col)', rotation: 4 },
  // 5. EXPERIENCE (Ruling Career Checklist) - Middle Right
  'item-nav-experience': { top: '50%', left: 'calc(var(--right-col) + 40px * var(--scatter-scale))', rotation: -3 },
  // 6. more_of_me.exe (Interactive Console Gateway) - Bottom Right
  'item-nav-contact': { top: '80%', left: 'var(--right-col)', rotation: 3 }
};

// Section blueprints describing each portfolio workspace
const sectionBlueprints = {
  'item-nav-about': {
    badge: 'HUMAN WORKSPACE',
    title: 'human_behind_the_screen & credentials.zip',
    text: 'Step into my personal workshop. Read about my academic roots at Fergusson College, German linguistic experiments, verified professional credentials & achievements, and design philosophies.',
    actionText: 'Enter About & Credentials →',
    targetPage: 'about',
    targetScroll: 'page-about'
  },
  'item-nav-skills': {
    badge: 'CAPABILITIES.JS',
    title: 'things_i_can_do.js',
    text: 'A structured registry of frontend UI architecture, backend database engines, motion design and problem-solving metrics, styled as retro custom-format stack stickers.',
    actionText: 'View Tech Skills →',
    targetPage: 'skills',
    targetScroll: 'page-skills'
  },
  'item-nav-projects': {
    badge: 'SANDBOXES & REPOS',
    title: 'Featured Projects',
    text: 'A curated gallery of rigid 2D canvas particle physics labs, dynamic AI recipe engines, real-time Socket.io chats, and gamified language portals with streaks integration.',
    actionText: 'Launch Project Lab →',
    targetPage: 'projects',
    targetScroll: 'page-projects'
  },
  'item-nav-journal': {
    badge: 'LOGFILE.TXT',
    title: "Here's what I've been upto",
    text: "Raw logs of my learning loops, daily coding epiphanies, memorable debugging milestones, SVG filter mathematics, and C++ memory management notes.",
    actionText: 'Read Logs Journal →',
    targetPage: 'journal',
    targetScroll: 'page-journal'
  },
  'item-nav-experience': {
    badge: 'CAREER_TRACK.LOG',
    title: 'Experience Timeline',
    text: 'Review my active Software Engineering Internship at InnovateTech Labs. An inspection-friendly, ruled-paper note carrying checkmarks of systems, logic, and collaborative contributions.',
    actionText: 'Explore Experience →',
    targetPage: 'experience',
    targetScroll: 'page-experience'
  },
  'item-nav-contact': {
    badge: 'EXECUTABLE_SHELL',
    title: 'more_of_me.exe',
    text: 'Executing program... Loaded active external profiles. Click the links below to connect with me directly on my social platforms, or close this program to drop me a message inside the mailbox.',
    actionText: '',
    targetPage: '',
    targetScroll: ''
  }
};

// State variables to track dragging
let dragItem = null;
let dragStartX = 0;
let dragStartY = 0;
let dragItemStartX = 0;
let dragItemStartY = 0;

// ==========================================================================
// 2. EXPLOSION / SCATTER FLIGHT SYSTEM
// ==========================================================================

function initializeHeroElements() {
  const isMobile = window.innerWidth <= 768;
  const items = document.querySelectorAll('.scatter-item');
  const prompt = document.getElementById('scatter-click-prompt');
  const container = document.getElementById('scatter-container');

  if (isMobile) {
    // Mobile layout: immediately display everything naturally, no hidden state
    hasScattered = true;
    if (prompt) prompt.classList.add('hidden');
    if (container) container.classList.add('scattered');
    
    items.forEach(item => {
      item.style.position = '';
      item.style.left = '';
      item.style.top = '';
      item.style.transform = '';
      item.style.opacity = '1';
    });
    return;
  }

  // Desktop layout: initially hide everything collapsed directly behind the center
  hasScattered = false;
  if (prompt) prompt.classList.remove('hidden');
  if (container) container.classList.remove('scattered');

  items.forEach(item => {
    item.style.transition = 'none';
    item.style.position = 'absolute';
    item.style.left = '50%';
    item.style.top = '50%';
    item.style.transform = 'translate(-50%, -50%) scale(0.1) rotate(0deg)';
    item.style.opacity = '0';
  });
}

function triggerScatterExplosion() {
  if (hasScattered) return;
  hasScattered = true;

  const items = document.querySelectorAll('.scatter-item');
  const prompt = document.getElementById('scatter-click-prompt');
  const container = document.getElementById('scatter-container');

  if (prompt) prompt.classList.add('hidden');
  if (container) container.classList.add('scattered');

  // Stagger flight outward to safe target zones
  items.forEach((item, index) => {
    setTimeout(() => {
      const id = item.id;
      const target = scatterCoordinates[id];

      if (target) {
        // Remove the inline transition style so it falls back to the CSS transition
        item.style.transition = '';
        
        // Force layout reflow so the browser registers the active transition
        item.offsetHeight;

        // Set properties to scatter them smoothly
        item.style.left = target.left;
        item.style.top = target.top;
        item.style.transform = `translate(-50%, -50%) scale(var(--scatter-scale, 1)) rotate(${target.rotation}deg)`;
        item.style.opacity = '1';
      }
    }, index * 80);
  });
}

function applyModeLayout() {
  const isMobile = window.innerWidth <= 768;
  const items = document.querySelectorAll('.scatter-item');

  // If mobile or not exploded yet, let the fallback layouts handle them
  if (isMobile || !hasScattered) {
    initializeHeroElements();
    return;
  }

  // Chaos & Notebook Mode: arrange absolutely at their safe percentage circles
  items.forEach(item => {
    const target = scatterCoordinates[item.id];
    if (target) {
      item.style.position = 'absolute';
      item.style.transition = 'left 0.8s cubic-bezier(0.16, 1, 0.3, 1), top 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease';
      item.offsetHeight; // Force layout reflow so the transition registers
      // Chaos & Notebook Mode: arrange absolutely at their safe percentage circles
      item.style.left = target.left;
      item.style.top = target.top;
      item.style.transform = `translate(-50%, -50%) scale(var(--scatter-scale, 1)) rotate(${target.rotation}deg)`;
      item.style.opacity = '1';
    }
  });
}

// Click anywhere listener to trigger explosion
function setupExplosionListener() {
  document.addEventListener('click', (e) => {
    // Ignore clicks on header, nav, or primary action buttons
    if (
      e.target.closest('.portfolio-header') || 
      e.target.closest('.brutal-btn') || 
      e.target.closest('.nav-link') || 
      e.target.closest('.logo-link')
    ) return;

    if (!hasScattered && activePage === 'home') {
      triggerScatterExplosion();
    }
  });
}

// ==========================================================================
// 3. DRAG & DROP PHYSICS (CHAOS & NOTEBOOK MODES)
// ==========================================================================

function initializeDragSystem() {
  const container = document.getElementById('scatter-container');
  if (!container) return;

  // Pointer Down (handles both Touch and Mouse down)
  container.addEventListener('pointerdown', (e) => {
    // Only allow dragging after elements explode
    if (!hasScattered) return;

    const item = e.target.closest('.scatter-item');
    if (!item) return;

    e.preventDefault();
    dragItem = item;
    dragItem.releasePointerCapture(e.pointerId);

    // Increase Z-index to stand on top
    highestZIndex += 1;
    dragItem.style.zIndex = highestZIndex;
    dragItem.style.transition = 'none'; // Instant movement

    // Calculate initial cursor and element offset positions
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    
    // Calculate current positions of element
    dragItemStartX = dragItem.offsetLeft + dragItem.offsetWidth / 2;
    dragItemStartY = dragItem.offsetTop + dragItem.offsetHeight / 2;

    dragItem.style.transform = 'translate(-50%, -50%) scale(calc(var(--scatter-scale, 1) * 1.06)) rotate(0deg)';
    dragItem.style.boxShadow = 'var(--shadow-lift)';
  });

  // Pointer Move
  document.addEventListener('pointermove', (e) => {
    if (!dragItem) return;

    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;

    const newLeft = dragItemStartX + dx;
    const newTop = dragItemStartY + dy;

    // Boundaries check to prevent throwing items off-screen
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;

    const clampedLeft = Math.max(0, Math.min(newLeft, containerWidth));
    const clampedTop = Math.max(0, Math.min(newTop, containerHeight));

    dragItem.style.left = `${clampedLeft}px`;
    dragItem.style.top = `${clampedTop}px`;
  });

  // Pointer Up & Cancel
  const handlePointerUp = (e) => {
    if (!dragItem) return;

    // Detect click instead of drag
    const dragEndX = e.clientX;
    const dragEndY = e.clientY;
    const distance = Math.sqrt(Math.pow(dragEndX - dragStartX, 2) + Math.pow(dragEndY - dragStartY, 2));

    if (distance < 6) {
      dragItem.click();
    }

    // Convert final pixel locations to container-relative percentages
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const finalLeftPx = dragItem.offsetLeft + dragItem.offsetWidth / 2;
    const finalTopPx = dragItem.offsetTop + dragItem.offsetHeight / 2;

    const pctLeft = (finalLeftPx / containerWidth) * 100;
    const pctTop = (finalTopPx / containerHeight) * 100;

    // Boundary protection for dynamic coordinate map
    if (scatterCoordinates[dragItem.id]) {
      scatterCoordinates[dragItem.id].left = `${pctLeft}%`;
      scatterCoordinates[dragItem.id].top = `${pctTop}%`;
    }

    // Return to mild rotation and soft drops shadow
    const originalRotation = scatterCoordinates[dragItem.id] ? scatterCoordinates[dragItem.id].rotation : 0;
    dragItem.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
    dragItem.style.transform = `translate(-50%, -50%) scale(var(--scatter-scale, 1)) rotate(${originalRotation}deg)`;
    dragItem.style.boxShadow = 'var(--shadow-brutal)';
    
    dragItem = null;
  };

  document.addEventListener('pointerup', handlePointerUp);
  document.addEventListener('pointercancel', handlePointerUp);
}

// ==========================================================================
// 4. STAGGERED PAGE STRIP-WIPE TRANSITION & ROUTING
// ==========================================================================

function handleNavigation(targetPageId) {
  const targetPage = document.getElementById(`page-${targetPageId}`);
  if (!targetPage || activePage === targetPageId) return;

  const transitionStrips = document.getElementById('transition-strips');
  if (!transitionStrips) return;

  // Step 1: Wipe-in the screen using staggered black columns
  transitionStrips.classList.remove('animating-out');
  transitionStrips.classList.add('animating-in');

  // Step 2: Halfway through (when screen is fully obscured, ~650ms), toggle pages
  setTimeout(() => {
    // Hide active page, show target page
    document.querySelectorAll('.portfolio-page').forEach(page => {
      page.classList.remove('active');
    });
    targetPage.classList.add('active');
    
    // Scroll window back to top nicely
    window.scrollTo(0, 0);

    // Update active nav-link underline styles
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${targetPageId}`) {
        link.classList.add('active-nav');
      } else {
        link.classList.remove('active-nav');
      }
    });

    activePage = targetPageId;

    // Reset scattering state when navigating home so they can explode again!
    if (activePage === 'home') {
      setTimeout(() => {
        initializeHeroElements();
        // Automatically trigger scattered cards flight after 1 second upon returning home!
        setTimeout(() => {
          if (activePage === 'home') {
            triggerScatterExplosion();
          }
        }, 1000);
      }, 50);
    }
  }, 650);

  // Step 3: Wipe-out columns, revealing the new page
  setTimeout(() => {
    transitionStrips.classList.remove('animating-in');
    transitionStrips.classList.add('animating-out');
  }, 950);

  // Clear animating class at the end
  setTimeout(() => {
    transitionStrips.classList.remove('animating-out');
  }, 1600);
}

// Navigation event links setup
function setupRouting() {
  document.querySelectorAll('.nav-link, .logo-link, .brutal-btn').forEach(element => {
    element.addEventListener('click', (e) => {
      const href = element.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const pageId = href.substring(1);
        handleNavigation(pageId);
        
        // Update URL hash
        window.history.pushState(null, '', href);
      }
    });
  });

  window.addEventListener('popstate', () => {
    const hash = window.location.hash || '#home';
    const pageId = hash.substring(1);
    handleNavigation(pageId);
  });
}

// ==========================================================================
// 5. MODE CONTROLLER SYSTEM (CLEAN / CHAOS / NOTEBOOK)
// ==========================================================================

function setupModeSelector() {
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetMode = btn.getAttribute('data-mode');
      if (targetMode === currentMode) return;

      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.body.className = `mode-${targetMode}`;
      currentMode = targetMode;

      applyModeLayout();
    });
  });
}

// ==========================================================================
// 6. CONTACT FORM VALIDATOR & FEEDBACK
// ==========================================================================

function setupContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-message').value;

    if (!name || !email || !message) {
      feedback.textContent = 'Please fill out all fields.';
      feedback.className = 'form-feedback error';
      return;
    }

    const submitBtn = form.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'SENDING...';

    setTimeout(() => {
      feedback.textContent = 'Message sent! Sakshi will reach out to you soon!';
      feedback.className = 'form-feedback success';
      
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'SEND MESSAGE <span class="arrow">→</span>';
    }, 1500);
  });
}

// ==========================================================================
// 7. PROJECT CARDS MECHANICS (FLIP & INTERACTION)
// ==========================================================================

function setupProjectCards() {
  const cards = document.querySelectorAll('.project-card-container');

  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      // 1. If clicked on a flip back trigger
      if (e.target.closest('.card-flip-back-trigger')) {
        e.stopPropagation();
        card.classList.remove('flipped');
        return;
      }

      // 2. If clicked on any action buttons on the back face (e.g. GitHub / Demo links)
      if (e.target.closest('.card-back-btn')) {
        e.stopPropagation();
        return;
      }

      // 3. Otherwise, toggle the flip state if clicked inside the flip-card-inner (or on one of the faces)
      if (e.target.closest('.flip-card-inner')) {
        card.classList.toggle('flipped');
      }
    });
  });
}

// ==========================================================================
// 8. AVATAR FLIP SYSTEM
// ==========================================================================

function setupAvatarFlip() {
  const avatar = document.getElementById('item-avatar');
  if (avatar) {
    avatar.addEventListener('click', (e) => {
      const backLinkBtn = e.target.closest('.polaroid-back-link-btn');
      if (backLinkBtn) {
        e.preventDefault();
        e.stopPropagation();
        
        const href = backLinkBtn.getAttribute('href');
        if (href) {
          const targetPageId = href.substring(1);
          handleNavigation(targetPageId);
          window.history.pushState(null, '', href);
        }
        return;
      }
      e.stopPropagation();
      avatar.classList.toggle('flipped');
    });
  }
}

// ==========================================================================
// 9. HERO NAVIGATION SHORTCUTS
// ==========================================================================

function setupHeroShortcuts() {
  document.querySelectorAll('.hero-nav-link-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Prevent standard browser navigation or double routing
      e.preventDefault();
      
      const href = btn.getAttribute('href');
      const targetScroll = btn.getAttribute('data-target-scroll');
      if (!href) return;
      
      const targetPageId = href.substring(1);
      
      // Execute the staggered columns page wipe
      handleNavigation(targetPageId);
      
      // Wait for page transition to finish and render target element (~800ms)
      setTimeout(() => {
        let element = document.getElementById(targetScroll);
        if (!element) {
          element = document.querySelector(`.${targetScroll}`);
        }
        
        if (element) {
          // Smooth scroll to the target section - aligned to start (top)!
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          
          // Flash a red outline highlighter (color palette) to guide user's attention
          element.style.outline = '4px solid var(--accent-red)';
          element.style.outlineOffset = '4px';
          element.style.transition = 'outline 0.3s ease';
          
          // Fade outline out after 1.5 seconds
          setTimeout(() => {
            element.style.outline = 'none';
          }, 1500);
        }
      }, 800);
      
      // Update URL hash
      window.history.pushState(null, '', href);
    });
  });
}

// ==========================================================================
// 10. HERO SNEAK-PEEK PREVIEW MODAL SYSTEM
// ==========================================================================

function setupPreviewModals() {
  const overlay = document.getElementById('hero-modal-overlay');
  const card = document.getElementById('hero-modal-card');
  const closeBtn = document.getElementById('modal-close-trigger');
  const badgeEl = document.getElementById('modal-badge');
  const titleEl = document.getElementById('modal-title');
  const textEl = document.getElementById('modal-text');
  const socialEl = document.getElementById('modal-social-links');
  const actionBtn = document.getElementById('modal-action-btn');

  if (!overlay || !card || !closeBtn) return;

  // Listen for clicks on the scattered navigation cards
  document.querySelectorAll('.scatter-item').forEach(item => {
    item.addEventListener('click', (e) => {
      // If we are dragging the card, don't trigger popup
      if (dragItem) return;

      e.preventDefault();
      e.stopPropagation();

      const blueprint = sectionBlueprints[item.id];
      if (!blueprint) return;

      // Populate text details
      badgeEl.textContent = blueprint.badge;
      titleEl.textContent = blueprint.title;
      textEl.textContent = blueprint.text;

      // Custom formatting specifically for more_of_me.exe
      if (item.id === 'item-nav-contact') {
        socialEl.style.display = 'flex';
        actionBtn.style.display = 'none';
        badgeEl.style.backgroundColor = 'var(--accent-red)';
        badgeEl.style.color = 'var(--bg-paper)';
      } else {
        socialEl.style.display = 'none';
        actionBtn.style.display = 'block';
        actionBtn.textContent = blueprint.actionText;
        badgeEl.style.backgroundColor = 'var(--sticky-yellow)';
        badgeEl.style.color = 'var(--color-ink)';

        // Setup routing target action button click
        actionBtn.onclick = (event) => {
          event.preventDefault();
          overlay.classList.remove('active');

          handleNavigation(blueprint.targetPage);
          
          setTimeout(() => {
            let targetEl = document.getElementById(blueprint.targetScroll);
            if (!targetEl) {
              targetEl = document.querySelector(`.${blueprint.targetScroll}`);
            }

            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              
              targetEl.style.outline = '4px solid var(--accent-red)';
              targetEl.style.outlineOffset = '4px';
              targetEl.style.transition = 'outline 0.3s ease';
              
              setTimeout(() => {
                targetEl.style.outline = 'none';
              }, 1500);
            }
          }, 800);

          window.history.pushState(null, '', `#${blueprint.targetPage}`);
        };
      }

      overlay.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    overlay.classList.remove('active');
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });
}

// ==========================================================================
// 11. INITIALIZATION CONTROLLER
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  setupModeSelector();
  setupRouting();
  setupContactForm();
  setupExplosionListener();
  setupProjectCards();
  setupPreviewModals(); // Launch preview overlay popup system
  
  // Collapse elements initially
  initializeHeroElements();
  
  // Automatically trigger cards flight scatter after 1 second on page opening/refresh!
  setTimeout(() => {
    if (activePage === 'home') {
      triggerScatterExplosion();
    }
  }, 1000);
});

// Re-evaluate ONLY when crossing the mobile/desktop viewport threshold (768px)
window.addEventListener('resize', () => {
  const isMobileNow = window.innerWidth <= 768;
  if (isMobileNow !== wasMobile) {
    wasMobile = isMobileNow;
    if (isMobileNow) {
      initializeHeroElements();
    } else {
      applyModeLayout();
    }
  }
});
