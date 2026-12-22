/* ==========================================================================
   GrafiGrow Studio — Computer Vision Data Annotation Portal Script
   Clean, dependency-free, accessible interactive logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. REAL PRODUCTION SAMPLES FOR THE TOP WORKSPACE INSPECTOR
  // =========================================================================
  const WORKSPACE_SAMPLES = {
    dental: {
      type: 'image',
      src: '/proofs/proof_medical_dental_radiography.png',
      alt: 'CVAT workspace showing dental radiography tooth and enamel polygon segmentation',
      title: 'Dental Radiography — Tooth & Enamel Polygon Segmentation',
      desc: 'Manual multi-vertex polygon tracing separating tooth enamel from underlying dentin on grayscale X-ray sequences. Sensitive project metadata redacted for confidentiality.',
      tool: 'CVAT · Manual Polygon Shapes',
      schema: 'COCO JSON · CVAT XML · DICOM Masks',
      qa: 'Senior review + edge-case escalation'
    },
    'video-track': {
      type: 'image',
      src: '/proofs/proof_agri_spotsprayer.png',
      alt: 'CVAT temporal video object tracking across sequential agricultural frames',
      title: 'Temporal Video Tracking — Persistent Frame-to-Frame IDs',
      desc: 'Continuous rectangle track interpolation across moving camera video sequences (AVI feed), maintaining consistent instance IDs across frames for robotic actuation.',
      tool: 'CVAT · Temporal Rectangle Tracks',
      schema: 'MOTS · COCO · YOLO Tracking',
      qa: 'Track ID continuity + senior QA audit'
    },
    wafer: {
      type: 'image',
      src: '/proofs/proof_industrial_wafer_pores.png',
      alt: 'CVAT high-density micro-polygon segmentation of 327 semiconductor wafer pores and rails',
      title: 'Microscopic Surface Inspection — 327 Dense Micro-Polygons',
      desc: 'High-density micro-polygon contouring delineating material rails and hundreds of sub-micron pore defects in a single 4K surface scan.',
      tool: 'CVAT · High-Density Polygon Masking',
      schema: 'COCO JSON · Binary Raster Masks',
      qa: 'Magnified vertex review + QA checklist'
    },
    pose: {
      type: 'image',
      src: '/proofs/proof_sports_wrestling_pose.png',
      alt: 'CVAT 17-point skeletal pose estimation on wrestling frames with faces blurred',
      title: 'Biomechanical Skeletal Pose — 17-Point Keypoint Rig',
      desc: 'Multi-subject skeletal keypoint tracking across fast-moving grappling frames with occluded joint flags and facial regions anonymized.',
      tool: 'CVAT · Skeletal Keypoint Rig',
      schema: 'COCO Keypoints · Custom JSON',
      qa: 'Anatomical joint placement verification'
    },
    'live-video': {
      type: 'video',
      src: '/proofs/proof_video_traffic_surveillance.mp4',
      poster: '/proofs/proof_auto_traffic_surveillance.jpg',
      alt: 'Unedited Supervisely screen recording showing multi-attribute vehicle and occlusion tagging',
      title: 'Live Workflow Recording — Multi-Attribute & Occlusion Tagging',
      desc: 'Unedited screen recording inside Supervisely demonstrating bounding box placement, vehicle classification, occlusion attribute flags, and job submission.',
      tool: 'Supervisely · Live Production Session',
      schema: 'Supervisely JSON · COCO · YOLO',
      qa: 'Real-time attribute & occlusion checks'
    }
  };

  // =========================================================================
  // 2. VERIFIED PRODUCTION PROOFS DATABASE (100% REAL ASSETS ONLY)
  // =========================================================================
  const PRODUCTION_PROOFS = [
    // Medical & Biometrics
    {
      id: 'med-dental',
      type: 'image',
      category: 'medical',
      title: 'Dental Radiography — Tooth & Enamel Polygons',
      description: 'Sub-pixel polygon boundaries separating tooth enamel from dentin and root contours on grayscale dental X-ray frames.',
      tool: 'CVAT',
      task: 'Instance Polygons',
      density: 'Multi-class dental anatomy',
      src: '/proofs/proof_medical_dental_radiography.png'
    },
    {
      id: 'bio-adult',
      type: 'image',
      category: 'medical',
      title: 'Adult Full-Body Anatomical Contour Segmentation',
      description: 'Fine 21-class anatomical body-part polygon segmentation for sizing and posture modeling, with facial identity anonymized.',
      tool: 'Roboflow',
      task: 'Multi-Part Polygons',
      density: '21 anatomical classes',
      src: '/proofs/proof_biometric_adult_measurement.png'
    },
    {
      id: 'bio-child',
      type: 'image',
      category: 'medical',
      title: 'Pediatric Anthropometric Silhouette Masking',
      description: 'Multi-segment anatomical contouring (head, neck, chest, hips, limbs, feet) with strict facial anonymization for growth measurement AI.',
      tool: 'Roboflow',
      task: 'Anatomical Segmentation',
      density: '21 body-part classes',
      src: '/proofs/proof_biometric_child_measurement.png'
    },

    // Industrial & Micro
    {
      id: 'ind-wafer',
      type: 'image',
      category: 'industrial',
      title: 'Semiconductor Wafer Micro-Pore & Rail Masking',
      description: 'Dense polygon delineation isolating material rails and hundreds of sub-micron pores across 4K cross-sectional scans.',
      tool: 'CVAT',
      task: 'Micro-Polygon QA',
      density: '327 objects / frame',
      src: '/proofs/proof_industrial_wafer_pores.png'
    },
    {
      id: 'ind-electrode',
      type: 'image',
      category: 'industrial',
      title: 'Micro-Electrode Radiographic Defect Contouring',
      description: 'Radiographic polygon contouring at 634% zoom classifying compliant vs. defective micro-electrode geometries using LabelMe and EfficientSAM.',
      tool: 'LabelMe · EfficientSAM',
      task: 'Defect Classification',
      density: 'High-zoom micro-contours',
      src: '/proofs/proof_industrial_micro_electrode.png'
    },

    // Live Screen Recordings (Local MP4 — Zero External Ads/Tracking)
    {
      id: 'vid-traffic',
      type: 'video',
      category: 'auto',
      title: 'Surveillance Multi-Attribute Occlusion Tagging (Screen Record)',
      description: 'Unedited Supervisely workflow recording showing bounding boxes, vehicle type classification, occlusion flags, and submission pipeline.',
      tool: 'Supervisely',
      task: 'Live Screen Record',
      density: 'Continuous workflow stream',
      videoSrc: '/proofs/proof_video_traffic_surveillance.mp4',
      thumbnail: '/proofs/proof_auto_traffic_surveillance.jpg'
    },
    {
      id: 'vid-hotel',
      type: 'video',
      category: 'retail',
      title: 'Hospitality Room Amenity Audit Workflow (Screen Record)',
      description: 'Live screen recording inside Roboflow inspecting and labeling interior hospitality items (towels, robes, pillows, remotes) for turnover QA.',
      tool: 'Roboflow',
      task: 'Live Screen Record',
      density: 'Multi-class room audit',
      videoSrc: '/proofs/proof_video_hotel_audit.mp4',
      thumbnail: '/proofs/proof_ecommerce_furniture.png'
    },
    {
      id: 'vid-cvat-session',
      type: 'video',
      category: 'retail',
      title: 'CVAT High-Speed Bounding Box QA Session (Screen Record)',
      description: 'Unedited 5-minute CVAT annotation session demonstrating rapid frame scrubbing, tight box adjustments, and verification discipline.',
      tool: 'CVAT',
      task: 'Live Screen Record',
      density: '5-minute live session',
      videoSrc: '/proofs/proof_video_pokemon_qa.mp4',
      thumbnail: '/proofs/proof_retail_pokemon_pack.png'
    },

    // Automotive & Traffic
    {
      id: 'auto-ferrari',
      type: 'image',
      category: 'auto',
      title: 'Automotive Exterior Curvature & Glazing Polygons',
      description: 'Tight curved polygon masks delineating windshield, side windows, and multi-spoke rims for automotive computer vision pipelines.',
      tool: 'CVAT',
      task: 'Curved Polygons',
      density: 'Windshield, windows, rims',
      src: '/proofs/proof_auto_supercar_ferrari.png'
    },
    {
      id: 'auto-tesla',
      type: 'image',
      category: 'auto',
      title: 'EV Glass Roof, Side Window & Aero Rim Segmentation',
      description: 'Manual multi-vertex polygon refinement on electric vehicle exterior glass panels and wheels inside CVAT.',
      tool: 'CVAT',
      task: 'Instance Polygons',
      density: 'Multi-part exterior masks',
      src: '/proofs/proof_auto_tesla_segmentation.png'
    },
    {
      id: 'auto-surveillance',
      type: 'image',
      category: 'auto',
      title: 'Night-Vision Traffic Occlusion & Attribute Labeling',
      description: 'Grayscale surveillance frames annotated with vehicle classes (Car, Truck) and explicit occlusion state attributes.',
      tool: 'Supervisely',
      task: 'Boxes + Attributes',
      density: 'Occlusion & weather tags',
      src: '/proofs/proof_auto_traffic_surveillance.jpg'
    },

    // Sports & Pose
    {
      id: 'sports-wrestling',
      type: 'image',
      category: 'sports',
      title: 'Olympic Wrestling — 17-Point Skeletal Pose Tracking',
      description: 'Biomechanical joint tracking across dynamic grappling frames with consistent skeleton topology and blurred faces.',
      tool: 'CVAT',
      task: 'Skeletal Keypoints',
      density: '17-point multi-person rig',
      src: '/proofs/proof_sports_wrestling_pose.png'
    },
    {
      id: 'sports-golf',
      type: 'image',
      category: 'sports',
      title: 'High-Speed Monochrome Golf Ball Landmark Tracking',
      description: 'Dense multi-point landmark annotation on high-speed camera captures used for ball spin and launch-angle estimation.',
      tool: 'CVAT',
      task: 'Multi-Point Landmarks',
      density: '106 points / composite frame',
      src: '/proofs/proof_sports_golf_spin.png'
    },
    {
      id: 'sports-football',
      type: 'image',
      category: 'sports',
      title: 'Broadcast Football Player, Referee & Ball Detection',
      description: 'Multi-class detection separating players, match referees, and small fast-moving ball instances across broadcast footage.',
      tool: 'Roboflow',
      task: 'Object Detection',
      density: '12 labeled instances / frame',
      src: '/proofs/proof_sports_football_tracking.png'
    },

    // Smart Agriculture & Robotics
    {
      id: 'agri-spotsprayer',
      type: 'image',
      category: 'agri',
      title: 'Autonomous SpotSprayer Crop Seedling Video Tracking',
      description: 'Temporal rectangle tracking across moving agricultural robot video feeds to guide precision micro-dose spraying.',
      tool: 'CVAT',
      task: 'Temporal Video Track',
      density: 'Multi-frame track IDs',
      src: '/proofs/proof_agri_spotsprayer.png'
    },
    {
      id: 'agri-horticulture',
      type: 'image',
      category: 'agri',
      title: 'Greenhouse Canopy Blossom & Bud Counting',
      description: 'Dense multi-class detection classifying Bud, Flower, Open bud, and Plant across overlapping botanical canopies.',
      tool: 'Roboflow',
      task: 'Dense Object Counting',
      density: '100+ blossoms / frame',
      src: '/proofs/proof_agri_horticulture_counting.jpg'
    },

    // CAD & Document AI
    {
      id: 'cad-floorplan',
      type: 'image',
      category: 'cad',
      title: 'Architectural CAD Floor Plan Wall & Opening Vectorization',
      description: 'Multi-sheet blueprint annotation delineating load-bearing walls, partitions, and door/window openings inside CVAT.',
      tool: 'CVAT',
      task: 'Blueprint Vectorization',
      density: '122 structural objects / sheet',
      src: '/proofs/proof_cad_floorplan.png'
    },
    {
      id: 'cad-symbols',
      type: 'image',
      category: 'cad',
      title: 'Commercial Blueprint Furniture & Door-Swing Recognition',
      description: 'Targeted detection of architectural plan symbols including L-shaped workstations, door swing arcs, and cubicle blocks.',
      tool: 'CVAT',
      task: 'Symbol Detection',
      density: '41 symbols / sheet',
      src: '/proofs/proof_cad_symbols.png'
    },
    {
      id: 'doc-cvpr',
      type: 'image',
      category: 'cad',
      title: 'Scientific Paper Layout & Inline Math Region Parsing',
      description: 'Structured Document AI region annotation isolating titles, authors, headings, paragraphs, figures, captions, and inline formulas.',
      tool: 'Document AI Suite',
      task: 'Layout Parsing',
      density: 'Multi-region academic OCR',
      src: '/proofs/proof_document_cvpr_parsing.png'
    },

    // Retail & Interior
    {
      id: 'retail-furniture',
      type: 'image',
      category: 'retail',
      title: 'Interior Furniture Tight Polygon Segmentation',
      description: 'Clean silhouette polygon masking on corner sofas, chairs, and coffee tables for AR staging and interior catalog models.',
      tool: 'Roboflow',
      task: 'Instance Polygons',
      density: 'Multi-class interior scene',
      src: '/proofs/proof_ecommerce_furniture.png'
    },
    {
      id: 'retail-pack',
      type: 'image',
      category: 'retail',
      title: 'Retail Packaging Tight Bounding Box QA',
      description: 'Consistent packaging boundary delineation for automated retail inventory and collectible grading systems.',
      tool: 'CVAT',
      task: 'Bounding Boxes',
      density: 'Tight edge alignment',
      src: '/proofs/proof_retail_pokemon_pack.png'
    }
  ];

  // =========================================================================
  // 3. NAVBAR SCROLL STATE, ACTIVE LINK & MOBILE DRAWER (FIXED!)
  // =========================================================================
  const siteNav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(isOpen) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileDrawer.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Close mobile drawer automatically if viewport widens to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1160 && mobileDrawer && mobileDrawer.classList.contains('open')) {
      setDrawerOpen(false);
    }
  });

  // Scroll header elevation & active section highlight
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const desktopLinks = document.querySelectorAll('#desktopNavLinks a');
  let scrollTicking = false;

  function onScroll() {
    if (siteNav) {
      siteNav.classList.toggle('scrolled', window.scrollY > 24);
    }
    let activeId = '';
    const viewportMid = window.scrollY + Math.min(260, window.innerHeight * 0.35);
    sections.forEach(sec => {
      if (viewportMid >= sec.offsetTop) {
        activeId = sec.id;
      }
    });
    // Ensure bottom-most section activates when scrolled to the page bottom
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && sections.length) {
      activeId = sections[sections.length - 1].id;
    }
    desktopLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        onScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
  onScroll();

  // =========================================================================
  // 4. INTERACTIVE WORKSPACE INSPECTOR + 2.5x PRECISION LOUPE
  // =========================================================================
  const inspectorTabs = document.querySelectorAll('#inspectorTabs .inspector-tab');
  const inspectorViewport = document.getElementById('inspectorViewport');
  const inspectorImg = document.getElementById('inspectorImg');
  const inspectorVideo = document.getElementById('inspectorVideo');
  const inspectorLoupe = document.getElementById('inspectorLoupe');
  const loupeToggleBtn = document.getElementById('loupeToggleBtn');
  const inspectorExpandBtn = document.getElementById('inspectorExpandBtn');

  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorDesc = document.getElementById('inspectorDesc');
  const inspectorTool = document.getElementById('inspectorTool');
  const inspectorSchema = document.getElementById('inspectorSchema');
  const inspectorQa = document.getElementById('inspectorQa');

  let activeSampleKey = 'dental';
  let loupeEnabled = false;

  function disableLoupe() {
    loupeEnabled = false;
    if (loupeToggleBtn) {
      loupeToggleBtn.classList.remove('active');
      loupeToggleBtn.setAttribute('aria-pressed', 'false');
    }
    if (inspectorViewport) inspectorViewport.classList.remove('loupe-active');
    if (inspectorLoupe) inspectorLoupe.classList.remove('visible');
  }

  function loadInspectorSample(key) {
    const sample = WORKSPACE_SAMPLES[key];
    if (!sample) return;
    activeSampleKey = key;

    inspectorTabs.forEach(tab => {
      const isMatch = tab.getAttribute('data-sample') === key;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    if (inspectorTitle) inspectorTitle.textContent = sample.title;
    if (inspectorDesc) inspectorDesc.textContent = sample.desc;
    if (inspectorTool) inspectorTool.textContent = sample.tool;
    if (inspectorSchema) inspectorSchema.textContent = sample.schema;
    if (inspectorQa) inspectorQa.textContent = sample.qa;

    if (sample.type === 'video') {
      disableLoupe();
      if (loupeToggleBtn) loupeToggleBtn.style.display = 'none';
      if (inspectorImg) inspectorImg.style.display = 'none';
      if (inspectorVideo) {
        inspectorVideo.style.display = 'block';
        inspectorVideo.poster = sample.poster || '';
        if (inspectorVideo.getAttribute('data-src') !== sample.src) {
          inspectorVideo.src = sample.src;
          inspectorVideo.setAttribute('data-src', sample.src);
        }
      }
    } else {
      if (loupeToggleBtn) loupeToggleBtn.style.display = '';
      if (inspectorVideo) {
        inspectorVideo.pause();
        inspectorVideo.style.display = 'none';
      }
      if (inspectorImg) {
        inspectorImg.style.display = 'block';
        inspectorImg.src = sample.src;
        inspectorImg.alt = sample.alt;
      }
      if (inspectorLoupe) {
        inspectorLoupe.style.backgroundImage = `url('${sample.src}')`;
      }
    }
  }

  inspectorTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      loadInspectorSample(tab.getAttribute('data-sample'));
    });
  });

  if (loupeToggleBtn) {
    loupeToggleBtn.addEventListener('click', () => {
      if (WORKSPACE_SAMPLES[activeSampleKey].type === 'video') return;
      loupeEnabled = !loupeEnabled;
      loupeToggleBtn.classList.toggle('active', loupeEnabled);
      loupeToggleBtn.setAttribute('aria-pressed', String(loupeEnabled));
      if (inspectorViewport) inspectorViewport.classList.toggle('loupe-active', loupeEnabled);
      if (!loupeEnabled && inspectorLoupe) {
        inspectorLoupe.classList.remove('visible');
      } else if (inspectorLoupe && inspectorImg) {
        inspectorLoupe.style.backgroundImage = `url('${inspectorImg.src}')`;
      }
    });
  }

  if (inspectorViewport && inspectorImg && inspectorLoupe) {
    const zoomFactor = 2.5;

    inspectorViewport.addEventListener('mousemove', e => {
      if (!loupeEnabled || WORKSPACE_SAMPLES[activeSampleKey].type === 'video') return;
      const imgRect = inspectorImg.getBoundingClientRect();
      const vpRect = inspectorViewport.getBoundingClientRect();

      // Compute rendered image content box inside object-fit: contain
      const natW = inspectorImg.naturalWidth || imgRect.width;
      const natH = inspectorImg.naturalHeight || imgRect.height;
      const scale = Math.min(imgRect.width / natW, imgRect.height / natH);
      const renderedW = natW * scale;
      const renderedH = natH * scale;
      const offsetX = imgRect.left + (imgRect.width - renderedW) / 2;
      const offsetY = imgRect.top + (imgRect.height - renderedH) / 2;

      const relX = e.clientX - offsetX;
      const relY = e.clientY - offsetY;

      if (relX < 0 || relY < 0 || relX > renderedW || relY > renderedH) {
        inspectorLoupe.classList.remove('visible');
        return;
      }

      const loupeSize = 210;
      const half = loupeSize / 2;
      const left = e.clientX - vpRect.left - half;
      const top = e.clientY - vpRect.top - half;

      inspectorLoupe.style.left = `${left}px`;
      inspectorLoupe.style.top = `${top}px`;
      inspectorLoupe.style.backgroundImage = `url('${inspectorImg.src}')`;
      inspectorLoupe.style.backgroundSize = `${renderedW * zoomFactor}px ${renderedH * zoomFactor}px`;
      inspectorLoupe.style.backgroundPosition = `${-(relX * zoomFactor - half)}px ${-(relY * zoomFactor - half)}px`;
      inspectorLoupe.classList.add('visible');
    });

    inspectorViewport.addEventListener('mouseleave', () => {
      inspectorLoupe.classList.remove('visible');
    });
  }

  if (inspectorExpandBtn) {
    inspectorExpandBtn.addEventListener('click', () => {
      const sample = WORKSPACE_SAMPLES[activeSampleKey];
      if (!sample) return;
      if (sample.type === 'video') {
        openVideoModal(sample.title, sample.src);
      } else {
        openLightbox({
          title: sample.title,
          description: sample.desc,
          tool: sample.tool,
          task: sample.schema,
          density: sample.qa,
          src: sample.src
        });
      }
    });
  }

  // =========================================================================
  // 5. FILTERABLE PRODUCTION PROOFS GALLERY (DYNAMIC EXACT COUNTS)
  // =========================================================================
  const proofsGrid = document.getElementById('proofsGrid');
  const filterBtns = document.querySelectorAll('#proofFilterBar .filter-btn');

  function getFilteredProofs(filter) {
    if (filter === 'all') return PRODUCTION_PROOFS;
    if (filter === 'video') return PRODUCTION_PROOFS.filter(item => item.type === 'video');
    return PRODUCTION_PROOFS.filter(item => item.category === filter);
  }

  // Populate accurate counts on every filter pill automatically
  document.querySelectorAll('[data-count-for]').forEach(span => {
    const key = span.getAttribute('data-count-for');
    span.textContent = `(${getFilteredProofs(key).length})`;
  });

  function renderProofs(filter = 'all') {
    if (!proofsGrid) return;
    const items = getFilteredProofs(filter);
    proofsGrid.innerHTML = '';

    items.forEach(item => {
      const isVideo = item.type === 'video';
      const imgSrc = isVideo ? item.thumbnail : item.src;

      const card = document.createElement('article');
      card.className = 'proof-card';

      card.innerHTML = `
        <button class="proof-thumb-btn" type="button" data-proof-id="${item.id}" aria-label="${isVideo ? 'Play screen recording' : 'Inspect workspace screenshot'}: ${item.title}">
          <img src="${imgSrc}" alt="${item.title}" loading="lazy">
          <span class="proof-kind-badge ${isVideo ? 'is-video' : ''}">
            ${isVideo ? 'MP4 · Screen Record' : `${item.tool}`}
          </span>
          <span class="proof-hover-cue" aria-hidden="true">
            <span class="cue-pill">
              ${isVideo
                ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg> Play Recording'
                : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Inspect Full Size'
              }
            </span>
          </span>
        </button>
        <div class="proof-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="proof-footer">
            <span>${item.tool}</span>
            <span class="proof-task-tag">${item.task}</span>
          </div>
        </div>
      `;

      proofsGrid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProofs(btn.getAttribute('data-filter'));
    });
  });

  renderProofs('all');

  // =========================================================================
  // 6. ACCESSIBLE LIGHTBOX & VIDEO MODALS
  // =========================================================================
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxTool = document.getElementById('lightboxTool');
  const lightboxTask = document.getElementById('lightboxTask');
  const lightboxDensity = document.getElementById('lightboxDensity');
  const lightboxEmailBtn = document.getElementById('lightboxEmailBtn');
  const lightboxClose = document.getElementById('lightboxClose');

  const videoModal = document.getElementById('videoModal');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalPlayer = document.getElementById('videoModalPlayer');
  const videoModalClose = document.getElementById('videoModalClose');

  function openLightbox(item) {
    if (!lightboxModal) return;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.description;
    if (lightboxTool) lightboxTool.textContent = item.tool;
    if (lightboxTask) lightboxTask.textContent = item.task;
    if (lightboxDensity) lightboxDensity.textContent = item.density;
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
    }
    if (lightboxEmailBtn) {
      const subject = encodeURIComponent(`Scoped Pilot Inquiry — Similar to: ${item.title}`);
      lightboxEmailBtn.href = `mailto:grafigrowofficial@gmail.com?subject=${subject}`;
    }
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  function openVideoModal(title, videoSrc) {
    if (!videoModal || !videoModalPlayer) return;
    if (videoModalTitle) videoModalTitle.textContent = title;
    videoModalPlayer.src = videoSrc;
    videoModalPlayer.currentTime = 0;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    videoModalPlayer.play().catch(() => {});
    if (videoModalClose) videoModalClose.focus();
  }

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    if (videoModalPlayer) {
      videoModalPlayer.pause();
      videoModalPlayer.removeAttribute('src');
      videoModalPlayer.load();
    }
    document.body.style.overflow = '';
  }

  if (proofsGrid) {
    proofsGrid.addEventListener('click', e => {
      const btn = e.target.closest('.proof-thumb-btn');
      if (!btn) return;
      const id = btn.getAttribute('data-proof-id');
      const item = PRODUCTION_PROOFS.find(p => p.id === id);
      if (!item) return;

      if (item.type === 'video') {
        openVideoModal(item.title, item.videoSrc);
      } else {
        openLightbox(item);
      }
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', e => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
  if (videoModal) {
    videoModal.addEventListener('click', e => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeVideoModal();
      setDrawerOpen(false);
    }
  });

  // =========================================================================
  // 7. FAQ ACCORDION (PROPERLY MEASURED & ACCESSIBLE!)
  // =========================================================================
  const faqItems = document.querySelectorAll('#faqList .faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close others for clean readability
      faqItems.forEach(other => {
        other.classList.remove('open');
        const otherTrigger = other.querySelector('.faq-trigger');
        const otherPanel = other.querySelector('.faq-panel');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.style.maxHeight = '0px';
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  // Keep open FAQ panel height accurate on resize
  window.addEventListener('resize', () => {
    faqItems.forEach(item => {
      if (item.classList.contains('open')) {
        const panel = item.querySelector('.faq-panel');
        if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  // =========================================================================
  // 8. CLEAN SCROLL REVEAL (NO TRANSFORM CONFLICTS)
  // =========================================================================
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('is-visible'));
  }

});
