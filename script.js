document.addEventListener('DOMContentLoaded', () => {

  // Initialize Lucide Icons
  lucide.createIcons();

  /* ==========================================
     THEME TOGGLE
     ========================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Load theme from localStorage
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
  });

  /* ==========================================
     MOBILE NAVIGATION
     ========================================== */
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileNavToggle.addEventListener('click', () => {
    mobileNavToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNavToggle.classList.remove('active');
      navMenu.classList.remove('open');
      
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Track active section on scroll
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================
     HERO TYPING CAROUSEL
     ========================================== */
  const typedTextSpan = document.getElementById('typed-text');
  const textArray = [
    "Machine Learning Models",
    "Connected IoT Systems",
    "Secure Android Applications",
    "High-Performance Web UI"
  ];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const newTextDelay = 2000;
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      setTimeout(type, typingSpeed + 50);
    }
  }

  if (typedTextSpan) {
    setTimeout(type, newTextDelay);
  }

  /* ==========================================
     INTERACTIVE NEURAL NETWORK CANVAS
     ========================================== */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let particles = [];
  const particleCount = Math.min(80, Math.floor((width * height) / 15000));
  const connectionDistance = 120;
  let mouse = { x: null, y: null, radius: 150 };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactive repelling force
      if (mouse.x != null && mouse.y != null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 2;
          this.y += (dy / dist) * force * 2;
        }
      }
    }

    draw() {
      const isDark = htmlElement.getAttribute('data-theme') === 'dark';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? 'rgba(0, 255, 255, 0.4)' : 'rgba(124, 58, 237, 0.25)';
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          
          if (isDark) {
            ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`; // Purple lines in dark mode
          } else {
            ctx.strokeStyle = `rgba(5, 150, 180, ${alpha})`; // Cyan lines in light mode
          }
          
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  /* ==========================================
     PROJECT CARD & SKILL PLAYGROUND INTERACTION
     ========================================== */
  const projectCards = document.querySelectorAll('.project-card');
  const skillCards = document.querySelectorAll('.skill-card');
  const projectMap = ['kisan-mitra', 'spark-women', 'face-rec', 'edge-iov'];

  // Highlight skills when hovering over project cards
  projectCards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      const currentProj = projectMap[idx];
      skillCards.forEach(sCard => {
        const refs = sCard.getAttribute('data-project-ref');
        sCard.classList.remove('highlighted', 'dimmed');
        if (refs) {
          const refList = refs.split(',').map(s => s.trim());
          if (refList.includes(currentProj)) {
            sCard.classList.add('highlighted');
          } else {
            sCard.classList.add('dimmed');
          }
        } else {
          sCard.classList.add('dimmed');
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      skillCards.forEach(sCard => {
        sCard.classList.remove('highlighted', 'dimmed');
      });
    });
  });

  // Highlight project cards when hovering over skill cards
  skillCards.forEach(sCard => {
    sCard.addEventListener('mouseenter', () => {
      const refs = sCard.getAttribute('data-project-ref');
      if (refs) {
        const refList = refs.split(',').map(s => s.trim());
        projectCards.forEach((pCard, idx) => {
          if (refList.includes(projectMap[idx])) {
            pCard.classList.add('highlighted');
          } else {
            pCard.classList.add('dimmed');
          }
        });
      } else {
        projectCards.forEach(pCard => pCard.classList.add('dimmed'));
      }
    });

    sCard.addEventListener('mouseleave', () => {
      projectCards.forEach(pCard => {
        pCard.classList.remove('highlighted', 'dimmed');
      });
    });
  });

  /* ==========================================
     TECHNICAL SKILLS GRID FILTERING
     ========================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillsContainer = document.getElementById('skills-container');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');
      const skillCards = document.querySelectorAll('.skill-card');

      skillCards.forEach(card => {
        card.classList.remove('highlighted', 'dimmed'); // Reset project highlight states
        const cat = card.getAttribute('data-category');

        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          card.style.animation = 'scale-up 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================
     CONTACT FORM SUBMISSION SIMULATION
     ========================================== */
  const contactForm = document.getElementById('portfolio-contact-form');
  const formFeedback = document.getElementById('form-feedback-msg');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple button visual indicator
      const btnSpan = submitBtn.querySelector('span');
      btnSpan.textContent = 'Encrypting & Sending Package...';
      submitBtn.disabled = true;

      // Simulate network request
      setTimeout(() => {
        contactForm.style.display = 'none';
        formFeedback.style.display = 'flex';
      }, 1500);
    });
  }

  // Double check and highlight skill playground initially
  highlightRelatedSkills('kisan-mitra');

});
