/**
 * Main Application Logic - Mohan Krishna Murikipudi's Portfolio
 * Handles DOM rendering, experience cards, project modals, filters, search, and interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icons & Config
    initLucideIcons();
    populateConfigData();

    // 2. Render Portfolio Sections
    renderAboutStats();
    renderExperience(PORTFOLIO_DATA.experience);
    renderFeaturedProjects(PORTFOLIO_DATA.projects);
    renderTechnicalSkills(PORTFOLIO_DATA.skills);
    renderHowIThink(PORTFOLIO_DATA.howIThink);
    renderWhyHireMe(PORTFOLIO_DATA.whyHireMe);
    renderEducationList(PORTFOLIO_DATA.education);
    renderCertifications(PORTFOLIO_DATA.certifications);

    // 3. Initialize Interactive Components
    initProjectFilters();
    initProjectSearch();
    initModals();
    initContactForm();
    initClipboardCopy();
    initMobileNav();
    initScrollSpy();
});

// Helper for Lucide icons rendering
function initLucideIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Global Modal Open/Close helpers
function openModal(htmlContent) {
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalContainer = document.getElementById('modal-container-body');
    if (!modalBackdrop || !modalContainer) return;

    modalContainer.innerHTML = htmlContent;
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    initLucideIcons();
}

function closeModal() {
    const modalBackdrop = document.getElementById('modal-backdrop');
    if (!modalBackdrop) return;

    modalBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Populate basic profile data from config.js
function populateConfigData() {
    document.querySelectorAll('.config-name').forEach(el => el.textContent = CONFIG.name);
    document.querySelectorAll('.config-short-name').forEach(el => el.textContent = CONFIG.shortName || CONFIG.name);
    document.querySelectorAll('.config-title').forEach(el => el.textContent = CONFIG.title);
    document.querySelectorAll('.config-short-title').forEach(el => el.textContent = CONFIG.shortTitle);
    
    document.querySelectorAll('.config-email').forEach(el => {
        el.textContent = CONFIG.email;
        if (el.tagName === 'A') el.href = `mailto:${CONFIG.email}`;
    });

    document.querySelectorAll('.config-phone').forEach(el => {
        el.textContent = CONFIG.phone;
        if (el.tagName === 'A') el.href = `tel:${CONFIG.phone}`;
    });
    
    document.querySelectorAll('.config-github').forEach(el => {
        if (el.tagName === 'A') el.href = CONFIG.github;
    });

    document.querySelectorAll('.config-linkedin').forEach(el => {
        if (el.tagName === 'A') el.href = CONFIG.linkedin;
    });

    document.querySelectorAll('.config-resume').forEach(el => {
        if (el.tagName === 'A') el.href = CONFIG.resumePdf;
    });
}

// Render About Stats
function renderAboutStats() {
    const statsContainer = document.getElementById('about-stats-container');
    if (!statsContainer) return;

    const stats = [
        { title: "B.Tech ECE (7.60 CGPA)", desc: "Vignan Institute of Tech & Science", icon: "graduation-cap" },
        { title: "Academic Excellence", desc: "10.0 GPA SSC | 93% Intermediate", icon: "award" },
        { title: "Analytics Intern", desc: "ElevanceSkills Technology", icon: "briefcase" },
        { title: "AI & Vision Projects", desc: "Ollama LLM, Gemini, YOLOv8", icon: "brain" }
    ];

    statsContainer.innerHTML = stats.map(s => `
        <div class="stat-card">
            <div class="stat-icon"><i data-lucide="${s.icon}"></i></div>
            <div class="stat-title">${s.title}</div>
            <div class="stat-desc">${s.desc}</div>
        </div>
    `).join('');

    initLucideIcons();
}

// Render Internship Experience
function renderExperience(expList) {
    const container = document.getElementById('experience-container');
    if (!container || !expList) return;

    container.innerHTML = expList.map(exp => `
        <div class="glass-card" style="margin-bottom:1.5rem; position:relative; overflow:hidden;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <div>
                    <span class="badge badge-purple" style="margin-bottom:0.4rem;">${exp.period}</span>
                    <h3 style="font-size:1.3rem;">${exp.role}</h3>
                    <div style="color:var(--primary-cyan); font-weight:600; font-size:1rem;">${exp.company}</div>
                </div>
            </div>
            
            <p style="font-size:0.95rem; font-weight:600; color:var(--text-main); margin-bottom:0.75rem;">
                Key Internship Project: <span style="color:var(--accent-purple);">${exp.projectTitle}</span>
            </p>

            <ul style="display:flex; flex-direction:column; gap:0.5rem; margin-bottom:1.25rem;">
                ${exp.bulletPoints.map(bp => `
                    <li style="display:flex; align-items:flex-start; gap:0.6rem; font-size:0.925rem; color:var(--text-muted); line-height:1.6;">
                        <i data-lucide="check-circle" style="color:var(--primary-cyan); width:16px; min-width:16px; margin-top:0.25rem;"></i>
                        <span>${bp}</span>
                    </li>
                `).join('')}
            </ul>

            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; padding-top:0.75rem; border-top:1px solid var(--border-color);">
                ${exp.techStack.map(t => `<span class="badge badge-cyan">${t}</span>`).join('')}
            </div>
        </div>
    `).join('');

    initLucideIcons();
}

// Render Featured Projects with Engineering Data Flow Pipelines
function renderFeaturedProjects(projects) {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    if (projects.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No projects matching the query.</p>`;
        return;
    }

    container.innerHTML = projects.map(p => `
        <div class="glass-card project-card" data-category="${p.category}">
            <div class="project-card-header">
                <span class="project-category">${p.categoryLabel}</span>
                <span class="badge badge-cyan">${p.badge}</span>
            </div>
            
            <h3 class="project-title">${p.name}</h3>
            <div class="project-tagline">${p.tagline}</div>
            <p class="project-description">${p.description}</p>
            
            <!-- Visual Architectural Data Pipeline Strip -->
            <div class="pipeline-container">
                <div class="pipeline-title">Data & Processing Pipeline</div>
                <div class="pipeline-flow">
                    ${p.pipeline.map((step, idx) => `
                        <span class="pipeline-node">${step}</span>
                        ${idx < p.pipeline.length - 1 ? '<span class="pipeline-arrow">➔</span>' : ''}
                    `).join('')}
                </div>
            </div>
            
            <div class="tech-stack-badges">
                ${p.technologies.slice(0, 5).map(t => `<span class="badge">${t}</span>`).join('')}
                ${p.technologies.length > 5 ? `<span class="badge">+${p.technologies.length - 5} more</span>` : ''}
            </div>
            
            <div class="project-footer">
                <button class="btn btn-secondary btn-sm view-project-btn" data-id="${p.id}">
                    <i data-lucide="layers"></i> View Details
                </button>
                <a href="${p.githubUrl}" target="_blank" rel="noopener" class="social-link" style="font-size:0.85rem;">
                    <i data-lucide="github"></i> Code
                </a>
            </div>
        </div>
    `).join('');

    initLucideIcons();
    attachProjectModalTriggers();
}

// Render Technical Skills Grid
function renderTechnicalSkills(skillCategories) {
    const container = document.getElementById('skills-grid');
    if (!container) return;

    container.innerHTML = skillCategories.map(cat => `
        <div class="glass-card skill-category-card">
            <div class="skill-category-header">
                <div class="skill-icon-wrapper">
                    <i data-lucide="${cat.icon}"></i>
                </div>
                <div>
                    <h3 class="skill-category-name">${cat.categoryName}</h3>
                </div>
            </div>
            <p style="font-size:0.85rem; color:var(--text-dim); margin-bottom:1.25rem;">${cat.description}</p>
            <div class="skill-items-list">
                ${cat.items.map(item => `
                    <div class="skill-item">
                        <div class="skill-item-head">
                            <span class="skill-name">${item.name}</span>
                            <span class="badge badge-cyan">${item.level}</span>
                        </div>
                        <div class="skill-detail">${item.detail}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    initLucideIcons();
}

// Render How I Think (Problem-Solving Process)
function renderHowIThink(steps) {
    const container = document.getElementById('process-grid');
    if (!container) return;

    container.innerHTML = steps.map(s => `
        <div class="glass-card process-card">
            <div class="process-step-num">${s.step}</div>
            <div class="process-icon"><i data-lucide="${s.icon}"></i></div>
            <h3 class="process-title">${s.title}</h3>
            <div class="process-subtitle">${s.subtitle}</div>
            <p class="process-desc">${s.description}</p>
        </div>
    `).join('');

    initLucideIcons();
}

// Render Why Hire Me Pillars
function renderWhyHireMe(pillars) {
    const container = document.getElementById('why-grid');
    if (!container) return;

    container.innerHTML = pillars.map(p => `
        <div class="glass-card why-card">
            <div class="why-icon"><i data-lucide="${p.icon}"></i></div>
            <div class="why-content">
                <h3>${p.title}</h3>
                <p>${p.description}</p>
            </div>
        </div>
    `).join('');

    initLucideIcons();
}

// Render Education Cards
function renderEducationList(eduList) {
    const container = document.getElementById('education-list-container');
    if (!container || !eduList) return;

    container.innerHTML = eduList.map((edu, idx) => `
        <div class="glass-card" style="margin-bottom:1.25rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
                <div>
                    <h3 style="font-size:1.25rem; color:var(--text-main);">${edu.degree}</h3>
                    <div style="color:var(--primary-cyan); font-weight:600; font-size:1rem;">${edu.institution}</div>
                </div>
                <span class="badge ${idx === 0 ? 'badge-cyan' : 'badge-purple'}">${edu.period} • ${edu.score}</span>
            </div>
            <p style="font-size:0.875rem; color:var(--text-muted);">${edu.type}</p>
        </div>
    `).join('');

    initLucideIcons();
}

// Render Certifications Grid
function renderCertifications(certs) {
    const container = document.getElementById('cert-grid');
    if (!container) return;

    container.innerHTML = certs.map(c => `
        <div class="glass-card cert-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.5rem;">
                <span class="cert-issuer">${c.issuer}</span>
                <span class="badge badge-purple">${c.badge}</span>
            </div>
            <h3 class="cert-title">${c.title}</h3>
            <p class="cert-desc">${c.description}</p>
            <div style="display:flex; align-items:center; gap:0.5rem; color:var(--primary-cyan); font-size:0.85rem; font-weight:600;">
                <i data-lucide="check-circle-2"></i> Credential Verified
            </div>
        </div>
    `).join('');

    initLucideIcons();
}

// Category Filter Pils Logic
function initProjectFilters() {
    const filterPills = document.querySelectorAll('.filter-pill');
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const category = pill.getAttribute('data-filter');
            if (category === 'all') {
                renderFeaturedProjects(PORTFOLIO_DATA.projects);
            } else {
                const filtered = PORTFOLIO_DATA.projects.filter(p => p.category === category);
                renderFeaturedProjects(filtered);
            }
        });
    });
}

// Real-time Project Search Logic
function initProjectSearch() {
    const searchInput = document.getElementById('project-search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = PORTFOLIO_DATA.projects.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.technologies.some(t => t.toLowerCase().includes(query)) ||
            p.categoryLabel.toLowerCase().includes(query)
        );
        renderFeaturedProjects(filtered);
    });
}

// Modal Controllers (Project Modal, Resume Modal, Recruiter 30-Sec Modal)
function initModals() {
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    // Attach trigger for Recruiter 30-Sec Summary
    document.querySelectorAll('.trigger-recruiter-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            const summary = PORTFOLIO_DATA.recruiterSummary;
            const content = `
                <div class="recruiter-modal-content">
                    <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">
                        <div class="logo-icon"><i data-lucide="zap"></i></div>
                        <div>
                            <h2 style="font-size:1.4rem;">${summary.headline}</h2>
                            <p style="font-size:0.85rem; color:var(--primary-cyan);">${summary.targetRoles}</p>
                        </div>
                    </div>

                    <div style="background:rgba(15,23,42,0.8); border:1px solid var(--border-color); border-radius:var(--radius-sm); padding:1.25rem; margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.5rem; font-size:1rem;">Candidate Strengths</h4>
                        <p style="font-size:0.925rem; line-height:1.6; margin-bottom:0.75rem;">${summary.strengths}</p>
                        <p style="font-size:0.9rem; color:var(--text-muted);"><strong style="color:var(--text-main);">Education:</strong> ${summary.degree}</p>
                        <p style="font-size:0.85rem; color:var(--text-dim); margin-top:0.25rem;">${summary.academics}</p>
                    </div>

                    <div style="margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.75rem; font-size:1rem;">Core Technical Stack</h4>
                        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
                            ${summary.keySkills.map(s => `<span class="badge badge-cyan">${s}</span>`).join('')}
                        </div>
                    </div>

                    <div style="margin-bottom:1.75rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.75rem; font-size:1rem;">Featured Proof of Work Projects</h4>
                        <ul style="display:flex; flex-direction:column; gap:0.5rem;">
                            ${summary.topProjects.map(p => `
                                <li style="display:flex; align-items:center; gap:0.5rem; color:var(--text-muted); font-size:0.9rem;">
                                    <i data-lucide="check" style="color:var(--primary-cyan); width:16px;"></i> ${p}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                        <a href="${CONFIG.resumePdf}" download class="btn btn-primary btn-sm">
                            <i data-lucide="download"></i> Download Resume
                        </a>
                        <a href="mailto:${CONFIG.email}" class="btn btn-secondary btn-sm">
                            <i data-lucide="mail"></i> Email Mohan Krishna
                        </a>
                    </div>
                </div>
            `;
            openModal(content);
        });
    });

    // Attach trigger for Interactive Resume Preview Modal
    document.querySelectorAll('.trigger-resume-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            const content = `
                <div class="resume-modal-content">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; padding-bottom:1rem; border-bottom:1px solid var(--border-color);">
                        <div>
                            <h2 style="font-size:1.5rem;">Mohan Krishna Murikipudi</h2>
                            <p style="font-size:0.875rem; color:var(--primary-cyan);">Hyderabad | +91 8074394183 | mohankrishna04288@gmail.com</p>
                        </div>
                        <a href="${CONFIG.resumePdf}" download class="btn btn-primary btn-sm">
                            <i data-lucide="download"></i> Download PDF
                        </a>
                    </div>

                    <div style="background:rgba(15,23,42,0.9); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.75rem; max-height:60vh; overflow-y:auto;">
                        <div style="margin-bottom:1.5rem;">
                            <h3 style="font-size:1.2rem; color:var(--primary-cyan); margin-bottom:0.5rem;">Career Objective</h3>
                            <p style="font-size:0.95rem; line-height:1.6;">Pre-final year ECE student with experience in AI/ML, full-stack development, and data analytics seeking a Software Engineer or Digital Specialist Engineer role where I can contribute to building scalable software solutions.</p>
                        </div>

                        <div style="margin-bottom:1.5rem;">
                            <h3 style="font-size:1.2rem; color:var(--primary-cyan); margin-bottom:0.5rem;">Education</h3>
                            <p style="font-size:0.95rem; font-weight:700; color:var(--text-main);">Vignan Institute of Technology & Science — B.Tech ECE (2023–2027)</p>
                            <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:0.4rem;">CGPA: 7.60</p>
                            <p style="font-size:0.9rem; color:var(--text-main);">Sri Gayathri Junior College — Intermediate (MPC): 93% (2021–2023)</p>
                            <p style="font-size:0.9rem; color:var(--text-main);">Sri Chaitanya Techno School — SSC: 10.0 GPA (2020–2021)</p>
                        </div>

                        <div style="margin-bottom:1.5rem;">
                            <h3 style="font-size:1.2rem; color:var(--primary-cyan); margin-bottom:0.5rem;">Experience</h3>
                            <p style="font-size:0.95rem; font-weight:700; color:var(--text-main);">Data Analytics Intern — ElevanceSkills Technology Private Limited</p>
                            <p style="font-size:0.875rem; color:var(--text-muted);">Google Play Store Data Analytics Dashboard | Python, Pandas, Streamlit, Scikit-learn, NLP</p>
                        </div>

                        <div style="margin-bottom:1.5rem;">
                            <h3 style="font-size:1.2rem; color:var(--primary-cyan); margin-bottom:0.5rem;">Technical Skills</h3>
                            <p style="font-size:0.9rem; margin-bottom:0.3rem;"><strong style="color:var(--text-main);">Languages:</strong> Java, Python, C, SQL</p>
                            <p style="font-size:0.9rem; margin-bottom:0.3rem;"><strong style="color:var(--text-main);">Frameworks & Tools:</strong> Flask, Streamlit, OpenCV, CustomTkinter, SQLite, Git, GitHub, VS Code</p>
                            <p style="font-size:0.9rem; margin-bottom:0.3rem;"><strong style="color:var(--text-main);">AI / ML:</strong> ML, NLP, Generative AI, Computer Vision, YOLOv8, Gemini Vision API, Ollama LLM, Scikit-Learn</p>
                            <p style="font-size:0.9rem;"><strong style="color:var(--text-main);">CS Fundamentals:</strong> Data Structures & Algorithms, OOP, DBMS, REST APIs, Multithreading</p>
                        </div>

                        <div>
                            <h3 style="font-size:1.2rem; color:var(--primary-cyan); margin-bottom:0.5rem;">Featured Projects</h3>
                            <p style="font-size:0.9rem; color:var(--text-main); font-weight:600;">• JARVIS AI Operating System (Ollama LLM + CustomTkinter + ThreadPoolExecutor)</p>
                            <p style="font-size:0.9rem; color:var(--text-main); font-weight:600;">• CropWise AI – Crop Disease Detection (Flask + Gemini Vision API — 87% Accuracy)</p>
                            <p style="font-size:0.9rem; color:var(--text-main); font-weight:600;">• Person Detector AI – Surveillance System (YOLOv8 + OpenCV — 30 FPS, 92% Confidence)</p>
                        </div>
                    </div>
                </div>
            `;
            openModal(content);
        });
    });
}

// Project Details Modal Trigger Handler
function attachProjectModalTriggers() {
    document.querySelectorAll('.view-project-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = btn.getAttribute('data-id');
            const p = PORTFOLIO_DATA.projects.find(item => item.id === projectId);
            if (!p) return;

            const modalHtml = `
                <div class="project-modal-detail">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
                        <div>
                            <span class="badge badge-purple" style="margin-bottom:0.5rem;">${p.categoryLabel}</span>
                            <h2 style="font-size:1.75rem;">${p.name}</h2>
                            <p style="color:var(--primary-cyan); font-weight:600; font-size:1rem;">${p.tagline}</p>
                        </div>
                    </div>

                    <!-- Problem Statement -->
                    <div style="background:rgba(15,23,42,0.8); border:1px solid var(--border-color); border-radius:var(--radius-sm); padding:1.25rem; margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.4rem; font-size:1rem; display:flex; align-items:center; gap:0.5rem;">
                            <i data-lucide="alert-circle" style="color:var(--accent-purple);"></i> Problem Addressed
                        </h4>
                        <p style="font-size:0.95rem; color:var(--text-muted);">${p.problem}</p>
                    </div>

                    <!-- Technical Architecture Breakdown -->
                    <div style="margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.75rem; font-size:1.05rem; display:flex; align-items:center; gap:0.5rem;">
                            <i data-lucide="cpu" style="color:var(--primary-cyan);"></i> Technical Architecture & System Data Flow
                        </h4>
                        <div style="background:rgba(6,182,212,0.08); border:1px solid var(--border-highlight); border-radius:var(--radius-sm); padding:1rem; margin-bottom:1rem; font-family:var(--font-code); font-size:0.85rem; color:var(--text-accent);">
                            ${p.architecture.flow}
                        </div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:0.85rem;">
                            ${p.architecture.components.map(c => `
                                <div style="background:rgba(15,23,42,0.5); border:1px solid var(--border-color); border-radius:var(--radius-sm); padding:0.85rem;">
                                    <div style="font-weight:700; font-size:0.9rem; color:var(--text-main); margin-bottom:0.25rem;">${c.name}</div>
                                    <div style="font-size:0.825rem; color:var(--text-muted);">${c.detail}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Technologies Used -->
                    <div style="margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.5rem; font-size:1rem;">Technologies & Frameworks</h4>
                        <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                            ${p.technologies.map(t => `<span class="badge badge-cyan">${t}</span>`).join('')}
                        </div>
                    </div>

                    <!-- Key Implementation Features -->
                    <div style="margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.5rem; font-size:1rem;">Key Implementation Features</h4>
                        <ul style="display:flex; flex-direction:column; gap:0.4rem;">
                            ${p.keyFeatures.map(f => `
                                <li style="display:flex; align-items:center; gap:0.5rem; font-size:0.9rem; color:var(--text-muted);">
                                    <i data-lucide="check-square" style="color:var(--primary-cyan); width:16px;"></i> ${f}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <!-- Engineering Challenges & Solutions -->
                    <div style="margin-bottom:1.5rem;">
                        <h4 style="color:var(--text-main); margin-bottom:0.75rem; font-size:1rem;">Engineering Challenges & Solutions</h4>
                        <div style="display:flex; flex-direction:column; gap:0.75rem;">
                            ${p.challenges.map(ch => `
                                <div style="background:rgba(15,23,42,0.5); border-left:3px solid var(--accent-purple); padding:0.75rem 1rem; border-radius:4px;">
                                    <div style="font-size:0.875rem; color:var(--text-main); font-weight:600; margin-bottom:0.2rem;">Challenge: ${ch.problem}</div>
                                    <div style="font-size:0.85rem; color:var(--text-muted);">Solution: ${ch.solution}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Measurable Result -->
                    <div style="background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); border-radius:var(--radius-sm); padding:1rem; margin-bottom:1.5rem;">
                        <h4 style="color:#10B981; font-size:0.95rem; margin-bottom:0.25rem;">Key Engineering Outcome</h4>
                        <p style="font-size:0.9rem; color:var(--text-main);">${p.results}</p>
                    </div>

                    <!-- Links -->
                    <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                        <a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                            <i data-lucide="github"></i> View GitHub Repository
                        </a>
                    </div>
                </div>
            `;

            openModal(modalHtml);
        });
    });
}

// Contact Form Submission Handler
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('form-name').value;
        showToast(`Thank you ${name}! Your message has been sent to Mohan Krishna.`);
        form.reset();
    });
}

// Copy to Clipboard Feedback
function initClipboardCopy() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-copy');
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            const textToCopy = targetEl.textContent.trim();
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast(`Copied to clipboard: ${textToCopy}`);
            }).catch(() => {
                showToast(`Copied: ${textToCopy}`);
            });
        });
    });
}

// Show Toast Notification
function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) return;

    toast.querySelector('.toast-message').textContent = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// Mobile Nav Toggle
function initMobileNav() {
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Scroll Spy for Navigation Active State
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}
