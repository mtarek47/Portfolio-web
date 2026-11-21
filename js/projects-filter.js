/**
 * PROJECTS RENDERER & FILTER
 * Dynamically loads all projects from ProjectsStore and provides client-side filtering
 */

document.addEventListener('DOMContentLoaded', () => {
  renderProjectsGrid();
  initProjectFilters();
});

function renderProjectsGrid() {
  const container = document.querySelector('.projects-grid');
  if (!container) return;

  const projects = window.ProjectsStore ? window.ProjectsStore.getProjects() : [];
  if (!projects || projects.length === 0) return;

  container.innerHTML = projects.map(p => {
    const techStack = Array.isArray(p.techStack) ? p.techStack : [];
    // Display top 4 tags for clean compact presentation
    const tagsHtml = techStack.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('');

    const githubBtn = p.github ? `
      <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        <i class="devicon-github-original"></i> GitHub
      </a>
    ` : '';

    const demoBtn = p.liveDemo ? `
      <a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align: -1px; margin-right: 3px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg> Live Demo
      </a>
    ` : '';

    return `
      <div class="project-card" data-category="${p.category || 'web'}">
        <a href="project-detail.html?id=${encodeURIComponent(p.id)}" class="project-img-wrapper" title="Explore ${p.title} Case Study">
          <div class="project-img-frame">
            <img src="${p.heroImage || 'assets/project-enterprise-1.jpg'}" alt="${p.title}" loading="lazy" onerror="this.src='assets/project-enterprise-1.jpg'">
            <div class="project-img-overlay">
              <span class="project-view-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                Case Study
              </span>
            </div>
          </div>
        </a>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <div class="project-arch-tag">${p.architecture || 'Modular Architecture'}</div>
          <p class="project-summary">${p.subtitle || p.problem || ''}</p>
          <div class="project-tags">
            ${tagsHtml}
          </div>
          <div class="project-footer-actions">
            <a href="project-detail.html?id=${encodeURIComponent(p.id)}" class="btn btn-secondary btn-sm">Case Study</a>
            ${demoBtn}
            ${githubBtn}
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Update button total count
  const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
  if (allBtn) {
    allBtn.textContent = `All Projects (${projects.length})`;
  }

  // Connect liquid glass & scroll reveal to dynamic cards
  if (typeof window.initScrollReveal === 'function') {
    window.initScrollReveal();
  }
  if (typeof window.initLiquidGlassMouseEffect === 'function') {
    window.initLiquidGlassMouseEffect();
  }
}

function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');
      const projectCards = document.querySelectorAll('.project-card');

      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.97)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 20);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
