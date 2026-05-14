/* ===== NEXTHIRE - Shared Utilities ===== */

// ===== SAMPLE DATA =====
const SAMPLE_JOBS = [
  {
    id: 'j1',
    title: 'Senior Frontend Developer',
    company: 'TechNova Inc.',
    logo: 'TN',
    logoColor: '#00D4FF',
    logoBg: 'rgba(0,212,255,0.15)',
    location: 'San Francisco, CA',
    type: 'Full-time',
    category: 'IT',
    salary: '$120k – $160k',
    salaryMin: 120000,
    description: 'We are looking for a Senior Frontend Developer to join our growing team. You will work on cutting-edge web applications using React, TypeScript, and modern tooling.',
    requirements: ['5+ years of experience with React/Vue', 'Strong TypeScript skills', 'Experience with REST APIs and GraphQL', 'Knowledge of CI/CD pipelines', 'Excellent communication skills'],
    responsibilities: ['Build responsive UI components', 'Mentor junior developers', 'Collaborate with product and design teams', 'Conduct code reviews', 'Optimize application performance'],
    posted: '2 days ago',
    postedDate: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
    featured: true,
    isRemote: false
  },
  {
    id: 'j2',
    title: 'Product Marketing Manager',
    company: 'GrowthLab',
    logo: 'GL',
    logoColor: '#7B3FFF',
    logoBg: 'rgba(123,63,255,0.15)',
    location: 'New York, NY',
    type: 'Full-time',
    category: 'Marketing',
    salary: '$90k – $120k',
    salaryMin: 90000,
    description: 'Drive product marketing strategy for our SaaS platform. You\'ll own go-to-market planning, positioning, messaging, and work closely with sales and product teams.',
    requirements: ['4+ years in product marketing', 'SaaS experience preferred', 'Strong analytical skills', 'Excellent writing ability', 'Experience with marketing automation tools'],
    responsibilities: ['Develop product positioning and messaging', 'Create sales enablement materials', 'Run competitive analysis', 'Own product launches', 'Collaborate with content team'],
    posted: '1 day ago',
    postedDate: new Date(Date.now() - 1 * 24 * 3600000).toISOString(),
    featured: true,
    isRemote: false
  },
  {
    id: 'j3',
    title: 'Financial Analyst',
    company: 'Vertex Capital',
    logo: 'VC',
    logoColor: '#00E5A0',
    logoBg: 'rgba(0,229,160,0.15)',
    location: 'Chicago, IL',
    type: 'Full-time',
    category: 'Finance',
    salary: '$80k – $110k',
    salaryMin: 80000,
    description: 'Analyze financial data, build models, and provide strategic insights to support investment decisions and business planning.',
    requirements: ['3+ years in financial analysis', 'CFA or CPA preferred', 'Advanced Excel and financial modeling', 'Experience with Bloomberg terminal', 'Strong attention to detail'],
    responsibilities: ['Build and maintain financial models', 'Prepare monthly reports', 'Conduct variance analysis', 'Support budgeting process', 'Present findings to leadership'],
    posted: '3 days ago',
    postedDate: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
    featured: false,
    isRemote: false
  },
  {
    id: 'j4',
    title: 'UX/UI Designer',
    company: 'Pixel Studio',
    logo: 'PS',
    logoColor: '#FF6B35',
    logoBg: 'rgba(255,107,53,0.15)',
    location: 'Remote',
    type: 'Full-time',
    category: 'Design',
    salary: '$85k – $115k',
    salaryMin: 85000,
    description: 'Create exceptional user experiences for our digital products. You\'ll work on end-to-end design from research and ideation to final delivery.',
    requirements: ['4+ years of UX/UI design', 'Proficiency in Figma', 'Portfolio demonstrating strong design skills', 'Experience with user research', 'Understanding of accessibility standards'],
    responsibilities: ['Design intuitive user interfaces', 'Conduct user research', 'Create wireframes and prototypes', 'Maintain design system', 'Collaborate with engineers'],
    posted: '5 hours ago',
    postedDate: new Date(Date.now() - 5 * 3600000).toISOString(),
    featured: true,
    isRemote: true
  },
  {
    id: 'j5',
    title: 'Data Scientist',
    company: 'IntelliAI',
    logo: 'IA',
    logoColor: '#00D4FF',
    logoBg: 'rgba(0,212,255,0.1)',
    location: 'Austin, TX',
    type: 'Full-time',
    category: 'IT',
    salary: '$130k – $170k',
    salaryMin: 130000,
    description: 'Apply machine learning and statistical analysis to solve complex business problems. You\'ll work with large datasets to extract actionable insights.',
    requirements: ['MS/PhD in Data Science, Statistics, or CS', 'Python and R proficiency', 'Experience with ML frameworks (PyTorch, TensorFlow)', 'SQL expertise', 'Strong presentation skills'],
    responsibilities: ['Build and deploy ML models', 'Analyze large datasets', 'Collaborate with product teams', 'Communicate findings to stakeholders', 'Improve data pipelines'],
    posted: '1 week ago',
    postedDate: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
    featured: false,
    isRemote: false
  },
  {
    id: 'j6',
    title: 'HR Business Partner',
    company: 'PeopleFirst Co.',
    logo: 'PF',
    logoColor: '#7B3FFF',
    logoBg: 'rgba(123,63,255,0.12)',
    location: 'Boston, MA',
    type: 'Part-time',
    category: 'HR',
    salary: '$50k – $70k',
    salaryMin: 50000,
    description: 'Partner with business leaders to deliver HR solutions including talent acquisition, performance management, employee relations, and organizational development.',
    requirements: ['3+ years HR experience', 'SHRM-CP or PHR preferred', 'Experience with HRIS systems', 'Strong interpersonal skills', 'Knowledge of employment law'],
    responsibilities: ['Support recruitment and onboarding', 'Manage employee relations', 'Partner on performance management', 'Drive HR programs and initiatives', 'Analyze HR metrics'],
    posted: '4 days ago',
    postedDate: new Date(Date.now() - 4 * 24 * 3600000).toISOString(),
    featured: false,
    isRemote: false
  },
  {
    id: 'j7',
    title: 'Backend Engineer (Node.js)',
    company: 'CloudStack',
    logo: 'CS',
    logoColor: '#00E5A0',
    logoBg: 'rgba(0,229,160,0.12)',
    location: 'Remote',
    type: 'Contract',
    category: 'IT',
    salary: '$100k – $140k',
    salaryMin: 100000,
    description: 'Build scalable backend services and APIs powering our cloud infrastructure platform. Work with a distributed team across multiple time zones.',
    requirements: ['4+ years Node.js experience', 'PostgreSQL and Redis expertise', 'Docker and Kubernetes knowledge', 'Experience with microservices', 'AWS or GCP certification a plus'],
    responsibilities: ['Design and build REST and GraphQL APIs', 'Optimize database queries', 'Implement authentication systems', 'Write unit and integration tests', 'Participate in on-call rotation'],
    posted: '2 days ago',
    postedDate: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
    featured: false,
    isRemote: true
  },
  {
    id: 'j8',
    title: 'Content Strategist',
    company: 'Narrative Agency',
    logo: 'NA',
    logoColor: '#FF6B35',
    logoBg: 'rgba(255,107,53,0.12)',
    location: 'Los Angeles, CA',
    type: 'Part-time',
    category: 'Marketing',
    salary: '$55k – $75k',
    salaryMin: 55000,
    description: 'Develop content strategies that drive brand awareness and customer engagement. You\'ll plan, create, and optimize content across multiple channels.',
    requirements: ['3+ years in content or editorial roles', 'Excellent writing and editing skills', 'SEO knowledge', 'Experience with CMS platforms', 'Data-driven mindset'],
    responsibilities: ['Develop editorial calendar', 'Write and edit long-form content', 'Optimize content for SEO', 'Analyze content performance', 'Manage freelance writers'],
    posted: '6 days ago',
    postedDate: new Date(Date.now() - 6 * 24 * 3600000).toISOString(),
    featured: false,
    isRemote: false
  }
];

const CATEGORIES = [
  { name: 'IT & Engineering', icon: '💻', count: 0, color: '#00D4FF' },
  { name: 'Marketing', icon: '📢', count: 0, color: '#7B3FFF' },
  { name: 'Finance', icon: '💰', count: 0, color: '#00E5A0' },
  { name: 'Design', icon: '🎨', count: 0, color: '#FF6B35' },
  { name: 'HR', icon: '🤝', count: 0, color: '#FF6B35' },
  { name: 'Sales', icon: '📈', count: 0, color: '#7B3FFF' }
];

// ===== LOCAL STORAGE HELPERS =====
const Storage = {
  getJobs() {
    const stored = localStorage.getItem('nexthire_jobs');
    const custom = stored ? JSON.parse(stored) : [];
    return [...custom, ...SAMPLE_JOBS];
  },
  getPostedJobs() {
    const stored = localStorage.getItem('nexthire_jobs');
    return stored ? JSON.parse(stored) : [];
  },
  saveJob(job) {
    const jobs = this.getPostedJobs();
    job.id = 'custom_' + Date.now();
    job.posted = 'Just now';
    job.postedDate = new Date().toISOString();
    job.logo = job.company.slice(0, 2).toUpperCase();
    job.logoColor = '#00D4FF';
    job.logoBg = 'rgba(0,212,255,0.15)';
    job.featured = false;
    job.isRemote = job.location.toLowerCase().includes('remote');
    jobs.unshift(job);
    localStorage.setItem('nexthire_jobs', JSON.stringify(jobs));
    return job;
  },
  deleteJob(id) {
    const jobs = this.getPostedJobs().filter(j => j.id !== id);
    localStorage.setItem('nexthire_jobs', JSON.stringify(jobs));
  },
  getUsers() {
    const stored = localStorage.getItem('nexthire_users');
    return stored ? JSON.parse(stored) : [];
  },
  saveUser(user) {
    const users = this.getUsers();
    if (users.find(u => u.email === user.email)) return false;
    users.push(user);
    localStorage.setItem('nexthire_users', JSON.stringify(users));
    return true;
  },
  getCurrentUser() {
    const stored = localStorage.getItem('nexthire_current_user');
    return stored ? JSON.parse(stored) : null;
  },
  setCurrentUser(user) {
    localStorage.setItem('nexthire_current_user', JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem('nexthire_current_user');
  },
  getApplications() {
    const stored = localStorage.getItem('nexthire_applications');
    return stored ? JSON.parse(stored) : [];
  },
  saveApplication(app) {
    const apps = this.getApplications();
    apps.unshift(app);
    localStorage.setItem('nexthire_applications', JSON.stringify(apps));
  }
};

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ===== NAVBAR SETUP =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      navLinks.classList.contains('open')
        ? (spans[0].style.transform = 'rotate(45deg) translate(5px,5px)', spans[1].style.opacity = '0', spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)')
        : (spans[0].style.transform = '', spans[1].style.opacity = '', spans[2].style.transform = '');
    });
  }

  // Update auth nav item
  const user = Storage.getCurrentUser();
  const authLink = document.getElementById('auth-nav-link');
  const dashLink = document.getElementById('dash-nav-link');
  if (authLink && user) {
    authLink.textContent = 'Logout';
    authLink.href = '#';
    authLink.addEventListener('click', (e) => {
      e.preventDefault();
      Storage.logout();
      showToast('Logged out successfully', 'info');
      setTimeout(() => window.location.href = 'index.html', 1000);
    });
  }
  if (dashLink && !user) {
    dashLink.style.display = 'none';
  }
}

// ===== JOB CARD RENDERER =====
function renderJobCard(job, compact = false) {
  const typeBadgeClass = job.type === 'Full-time' ? 'badge-green' : job.type === 'Part-time' ? 'badge-purple' : 'badge-orange';
  return `
    <div class="job-card" onclick="window.location.href='job-details.html?id=${job.id}'">
      <div class="job-card-header">
        <div class="company-logo" style="background:${job.logoBg};color:${job.logoColor}">${job.logo}</div>
        <div class="job-card-title">
          <h3>${job.title}</h3>
          <span class="company">${job.company}</span>
        </div>
        ${job.featured ? '<span class="badge badge-accent">⭐ Featured</span>' : ''}
      </div>
      <div class="job-card-meta">
        <span class="meta-item">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${job.location}
        </span>
        <span class="meta-item">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${job.posted}
        </span>
        ${job.isRemote ? '<span class="badge badge-accent" style="font-size:11px">🌐 Remote</span>' : ''}
      </div>
      <div class="job-card-footer">
        <span class="salary">${job.salary}</span>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="badge ${typeBadgeClass}">${job.type}</span>
          <span class="badge badge-gray">${job.category}</span>
        </div>
      </div>
    </div>
  `;
}

// ===== ACTIVE NAV LINK =====
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ===== INIT ON LOAD =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  setActiveNav();
  document.body.classList.add('page-fade-in');
});
