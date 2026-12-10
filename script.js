/**
 * HarvestBridge Development Consultancy (HBDC)
 * Multi-Page Interactive UI & UX Controller
 */

(function () {
  'use strict';

  /* ========================================================================
     1. Reading Progress Bar & Sticky Header
     ======================================================================== */
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');

  function onScroll() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
      progressBar.style.width = `${ratio}%`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ========================================================================
     2. Animated Mobile Dropdown Drawer
     ======================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  let mobileBackdrop = null;

  if (mobileDrawer && header) {
    mobileBackdrop = document.createElement('div');
    mobileBackdrop.className = 'mobile-nav-backdrop';
    mobileBackdrop.setAttribute('aria-hidden', 'true');
    header.insertAdjacentElement('afterend', mobileBackdrop);
  }

  function toggleDrawer(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    if (mobileBackdrop) {
      mobileBackdrop.classList.toggle('is-open', open);
    }
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      toggleDrawer(!isOpen);
    });

    if (mobileBackdrop) {
      mobileBackdrop.addEventListener('click', () => toggleDrawer(false));
    }

    mobileDrawer.querySelectorAll('a').forEach((el) => {
      el.addEventListener('click', () => toggleDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggleDrawer(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1060) toggleDrawer(false);
    });
  }

  /* ========================================================================
     3. Hero Interactive Horizon Stage (Links to Respective Pages)
     ======================================================================== */
  const stageData = [
    {
      label: 'Ghana Smallholder Context',
      title: 'Finance & Market Access Constraints',
      text:
        'Smallholder farmers sustain Ghana’s food systems yet remain constrained by limited access to affordable credit and reliable buyers to expand production sustainably.',
      meta: 'Focus: Agriculture & Food Security',
      ctaText: 'Go to The Challenge',
      ctaHref: 'challenge.html',
      photoSrc: 'assets/images/WORK.jpeg',
      photoAlt: 'Smallholder farmers cultivating green vegetable crops in Ghana'
    },
    {
      label: 'HBDC Resource Bridge',
      title: 'Donor Mapping & Strategic Partnerships',
      text:
        'We examine how development partners, financial institutions, private-sector organisations and foundations can mobilise targeted resources for smallholder impact.',
      meta: '3 Categorised Donor Pathways',
      ctaText: 'Go to Donor Directory',
      ctaHref: 'donors.html',
      photoSrc: 'assets/images/WORK3.jpg',
      photoAlt: 'Smallholder farmer and tractor operator representing access to agricultural finance and equipment'
    },
    {
      label: 'Featured Organisation',
      title: 'FAO & Agricultural Resource Mobilisation',
      text:
        'Explore the Food and Agriculture Organization (FAO)’s multilateral work in Ghana alongside insights from Agricultural Economist Dr. Asiedu Nunoo.',
      meta: 'Page 04 Spotlight',
      ctaText: 'Go to Featured Organisation',
      ctaHref: 'featured-organisation.html',
      photoSrc: 'assets/images/WORK5.webp',
      photoAlt: 'Farmer and agricultural field partner collaborating in a green crop field'
    }
  ];

  const stageTabs = Array.from(document.querySelectorAll('.stage-tab'));
  const stageLabel = document.getElementById('stage-label');
  const stageTitle = document.getElementById('stage-title');
  const stageText = document.getElementById('stage-text');
  const stageMeta = document.getElementById('stage-meta');
  const stageCta = document.getElementById('stage-cta');
  const stagePhoto = document.querySelector('.hero-stage__photo');

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.stage);
      const item = stageData[idx];
      if (!item) return;

      stageTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (stageLabel) stageLabel.textContent = item.label;
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageText) stageText.textContent = item.text;
      if (stageMeta) stageMeta.textContent = item.meta;
      if (stagePhoto) {
        stagePhoto.setAttribute('src', item.photoSrc);
        stagePhoto.setAttribute('alt', item.photoAlt);
      }
      if (stageCta) {
        stageCta.setAttribute('href', item.ctaHref);
        const firstSpan = stageCta.querySelector('span');
        if (firstSpan) firstSpan.textContent = item.ctaText;
      }
    });
  });

  /* ========================================================================
     4. Interactive Objectives Track (01–06)
     ======================================================================== */
  const objectiveInsights = [
    {
      label: 'Objective 01 Focus',
      title: 'Diagnosing Finance & Market Barriers',
      desc: 'Establishes the evidence base behind why smallholder farmers struggle to access affordable credit and stable markets in Ghana.'
    },
    {
      label: 'Objective 02 Focus',
      title: 'Building a Credible Donor Map',
      desc: 'Identifies active funding organisations and resource partners supporting agriculture and food security initiatives across Ghana.'
    },
    {
      label: 'Objective 03 Focus',
      title: 'Evaluating Criteria & Financial Instruments',
      desc: 'Breaks down donor priorities, geographic reach, grants/loans/technical assistance forms, eligibility, and application processes.'
    },
    {
      label: 'Objective 04 Focus',
      title: 'Studying Practical Mobilisation Models',
      desc: 'Examines how real development organisations diversify income, partner with funders, and sustain agricultural programmes.'
    },
    {
      label: 'Objective 05 Focus',
      title: 'Testing Donor Relevance & Fit',
      desc: 'Separates broad mission statements from actual sector alignment to evaluate which funders best fit smallholder interventions.'
    },
    {
      label: 'Objective 06 Focus',
      title: 'Communicating Findings Clearly',
      desc: 'Organises all research into a plain-language, structured digital platform for researchers, practitioners, and stakeholders.'
    }
  ];

  const objRows = Array.from(document.querySelectorAll('.objective-row'));
  const objBoxLabel = document.getElementById('obj-box-label');
  const objBoxTitle = document.getElementById('obj-box-title');
  const objBoxDesc = document.getElementById('obj-box-desc');

  function focusObjective(idx) {
    const info = objectiveInsights[idx];
    if (!info) return;
    objRows.forEach((row, i) => row.classList.toggle('is-focused', i === idx));
    if (objBoxLabel) objBoxLabel.textContent = info.label;
    if (objBoxTitle) objBoxTitle.textContent = info.title;
    if (objBoxDesc) objBoxDesc.textContent = info.desc;
  }

  objRows.forEach((row) => {
    const idx = Number(row.dataset.obj);
    row.addEventListener('click', () => focusObjective(idx));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusObjective(idx);
      }
    });
  });

  /* ========================================================================
     5. Horizontal "Our Approach" Stepper
     ======================================================================== */
  const approachData = [
    {
      badge: 'Area 01 of 04',
      title: 'Research and Evidence',
      lead:
        'We examine the challenges affecting smallholder farmers and use credible research, reports and institutional data to understand the development problem.',
      points: [
        'Examines the root barriers limiting affordable agricultural credit and dependable markets in Ghana.',
        'Relies on institutional reports and verifiable evidence rather than assumptions.',
        'Anchors every donor assessment in real smallholder priorities.'
      ]
    },
    {
      badge: 'Area 02 of 04',
      title: 'Donor Mapping',
      lead:
        'We identify and assess organisations whose funding priorities and programmes align with agricultural development, smallholder finance and market access.',
      points: [
        'Categorises partners across Traditional, Informal/Non-Traditional, and Multilateral funders.',
        'Documents geographic focus, funding instruments, eligibility criteria, and application steps.',
        'Evaluates real sector relevance and evidence of support in Ghana.'
      ]
    },
    {
      badge: 'Area 03 of 04',
      title: 'Partnerships and Resource Mobilisation',
      lead:
        'We explore how development organisations, financial institutions, private-sector actors and other stakeholders can work together to mobilise resources for agricultural development.',
      points: [
        'Investigates blended collaboration between donors, banks, NGOs, and value-chain actors.',
        'Studies how featured organisations manage reporting, compliance, and donor diversification.',
        'Connects agricultural priorities with sustainable institutional backing.'
      ]
    },
    {
      badge: 'Area 04 of 04',
      title: 'Knowledge Sharing',
      lead:
        'We communicate our findings, research and lessons through this platform to make relevant information accessible to a wider audience.',
      points: [
        'Presents complex fundraising research across six dedicated, easy-to-navigate pages.',
        'Equips development practitioners and researchers with navigable donor intelligence.',
        'Shares practical takeaways and verified source materials openly.'
      ]
    }
  ];

  const approachBtns = Array.from(document.querySelectorAll('.approach-step-btn'));
  const approachBadge = document.getElementById('approach-badge');
  const approachTitle = document.getElementById('approach-title');
  const approachLead = document.getElementById('approach-lead');
  const approachPoints = document.getElementById('approach-points');

  function checkSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  }

  approachBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.approach);
      const item = approachData[idx];
      if (!item) return;

      approachBtns.forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (approachBadge) approachBadge.textContent = item.badge;
      if (approachTitle) approachTitle.textContent = item.title;
      if (approachLead) approachLead.textContent = item.lead;
      if (approachPoints) {
        approachPoints.innerHTML = item.points
          .map((p) => `<li>${checkSvg()}<span>${p}</span></li>`)
          .join('');
      }
    });
  });

  /* ========================================================================
     6. Team Role Filters
     ======================================================================== */
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const memberCards = Array.from(document.querySelectorAll('.member-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.teamFilter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      memberCards.forEach((card) => {
        const show = role === 'all' || card.dataset.role === role;
        card.hidden = !show;
      });
    });
  });

  /* ========================================================================
     7. Featured Organisation — Lazy Video Facade & Interview Q&A Controls
     ======================================================================== */
  const videoStage = document.getElementById('interview-video-stage');
  const videoTrigger = document.getElementById('interview-video-trigger');

  if (videoStage && videoTrigger) {
    videoTrigger.addEventListener('click', () => {
      const src = videoStage.dataset.videoSrc;
      if (!src) return;
      const video = document.createElement('video');
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';

      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.appendChild(source);

      videoStage.innerHTML = '';
      videoStage.appendChild(video);
      video.focus();
    });
  }

  const qaFilterBtns = Array.from(document.querySelectorAll('[data-qa-filter]'));
  const qaItems = Array.from(document.querySelectorAll('.qa-item'));
  const qaToggleAllBtn = document.getElementById('qa-toggle-all');

  if (qaFilterBtns.length && qaItems.length) {
    qaFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = btn.dataset.qaFilter;
        qaFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

        qaItems.forEach((item) => {
          const match = sec === 'all' || item.dataset.qaSec === sec;
          item.hidden = !match;
          if (sec !== 'all' && match) {
            item.open = true;
          }
        });
      });
    });
  }

  if (qaToggleAllBtn && qaItems.length) {
    qaToggleAllBtn.addEventListener('click', () => {
      const visibleItems = qaItems.filter((item) => !item.hidden);
      const anyClosed = visibleItems.some((item) => !item.open);
      visibleItems.forEach((item) => {
        item.open = anyClosed;
      });
      qaToggleAllBtn.textContent = anyClosed ? 'Collapse All' : 'Expand All';
    });
  }

  /* ========================================================================
     8. Scroll Reveal Observer
     ======================================================================== */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    );

    revealItems.forEach((item) => revealObs.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
