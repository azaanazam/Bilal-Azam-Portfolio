// Video Data Portfolio
const portfolioVideos = [
  { title: "CINEMATIC REEL: URBAN NIGHTS", src: "https://cdn.pixabay.com/video/2022/11/16/139863-773478270_large.mp4", thumbPoster: "https://cdn.pixabay.com/video/2022/11/16/139863-773478270_preview.jpg" },
  { title: "MUSIC VIDEO : NEON DREAMS", src: "https://cdn.pixabay.com/video/2023/04/06/157520-818469565_large.mp4", thumbPoster: "https://cdn.pixabay.com/video/2023/04/06/157520-818469565_preview.jpg" },
  { title: "COMMERCIAL : SPORT EDITION", src: "https://cdn.pixabay.com/video/2021/11/29/101801-649457267_large.mp4", thumbPoster: "https://cdn.pixabay.com/video/2021/11/29/101801-649457267_preview.jpg" },
  { title: "DOCUMENTARY : SOUL OF CRAFT", src: "https://cdn.pixabay.com/video/2020/05/21/41651-423539824_large.mp4", thumbPoster: "https://cdn.pixabay.com/video/2020/05/21/41651-423539824_preview.jpg" },
  { title: "TRAVEL REEL : ISLAND VIBES", src: "https://cdn.pixabay.com/video/2019/09/27/27720-364176387_large.mp4", thumbPoster: "https://cdn.pixabay.com/video/2019/09/27/27720-364176387_preview.jpg" },
  { title: "MOTION REEL : TYPOGRAPHY", src: "https://cdn.pixabay.com/video/2022/07/01/122983-726267903_large.mp4", thumbPoster: "https://cdn.pixabay.com/video/2022/07/01/122983-726267903_preview.jpg" }
];

// Create video card HTML
function createVideoCard(video) {
  return `
    <div class="video-card">
      <div class="video-thumb">
        <video poster="${video.thumbPoster}" controls preload="metadata" style="width:100%; height:100%; object-fit:cover;">
          <source src="${video.src}" type="video/mp4">
          Your browser does not support video.
        </video>
      </div>
      <div class="card-info">
        <h3>${video.title}</h3>
        <div class="badge">4K CINEMATIC</div>
      </div>
    </div>
  `;
}

// Render video grids
function renderPortfolioGrids() {
  const featuredContainer = document.getElementById('featured-home-grid');
  const portfolioFull = document.getElementById('portfolio-full-grid');
  
  if (featuredContainer) {
    featuredContainer.innerHTML = portfolioVideos.slice(0,3).map(v => createVideoCard(v)).join('');
  }
  if (portfolioFull) {
    portfolioFull.innerHTML = portfolioVideos.map(v => createVideoCard(v)).join('');
  }
}

// Page Navigation
const pages = ['home', 'portfolio', 'services', 'about', 'contact'];
let currentPage = 'home';

function showPage(pageId) {
  pages.forEach(p => {
    const el = document.getElementById(`${p}-page`);
    if (el) {
      if (p === pageId) {
        el.classList.remove('hidden-page');
        el.classList.add('page');
      } else {
        el.classList.add('hidden-page');
        el.classList.remove('page');
      }
    }
  });
  
  // Update active link
  document.querySelectorAll('.nav-item').forEach(link => {
    const pageAttr = link.getAttribute('data-page');
    if (pageAttr === pageId) {
      link.classList.add('active-link');
    } else {
      link.classList.remove('active-link');
    }
  });
  
  currentPage = pageId;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize Navigation
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-item');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      if (page) showPage(page);
      // Close mobile menu
      const mobileNav = document.getElementById('nav-links');
      if (mobileNav.classList.contains('active')) mobileNav.classList.remove('active');
    });
  });
  
  // Hero button
  const heroBtn = document.getElementById('hero-portfolio-btn');
  if (heroBtn) {
    heroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showPage('portfolio');
    });
  }
  
  // Mobile toggle
  const toggleBtn = document.getElementById('mobile-menu');
  const navMenu = document.getElementById('nav-links');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }
  
  // Close nav on link click
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// Contact Form Handler
function setupContact() {
  const sendBtn = document.getElementById('sendMsgBtn');
  const feedback = document.getElementById('form-feedback');
  
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-email')?.value.trim();
      const msg = document.getElementById('contact-msg')?.value.trim();
      
      if (!name || !email || !msg) {
        feedback.innerHTML = "⚠️ Please fill all fields before sending.";
        feedback.style.color = "#ff9a3c";
      } else if (!email.includes('@')) {
        feedback.innerHTML = "⚠️ Enter a valid email address.";
      } else {
        feedback.innerHTML = "🔥 Message sent! I'll get back within 12 hours.";
        feedback.style.color = "#5aff8a";
        document.getElementById('contact-name').value = '';
        document.getElementById('contact-email').value = '';
        document.getElementById('contact-msg').value = '';
        setTimeout(() => { feedback.innerHTML = ''; }, 3000);
      }
    });
  }
}

// Scroll Animations with Intersection Observer
function addScrollAnimations() {
  const cards = document.querySelectorAll('.video-card, .skill-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0px)';
      }
    });
  }, { threshold: 0.2 });
  
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = '0.5s ease';
    observer.observe(card);
  });
}

// Initialize Everything
function init() {
  renderPortfolioGrids();
  initNavigation();
  setupContact();
  showPage('home');
  addScrollAnimations();
}

// Start the app
init();