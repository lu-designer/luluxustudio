
document.addEventListener('DOMContentLoaded', () => {

/*** 🌄 Parallax Scroll Effect (desktop only) ***/
window.addEventListener('scroll', () => {
  document.querySelectorAll('.parallax').forEach(el => {
    if (window.innerWidth <= 768) {
      el.style.backgroundPosition = '';   // reset to the CSS value
      return;
    }
    const speed = el.dataset.speed || 0.5;
    const yPos = -(window.scrollY * speed);
    el.style.backgroundPosition = `center ${yPos}px`;
  });
});


 /*** 🎞️ Horizontal Storytelling Scroll — Stable Version ***/
const storytelling = document.querySelector('.storytelling');
const scrollContainer = document.querySelector('.scroll-container');
const track = document.querySelector('.project-track');

if (storytelling && scrollContainer && track) {
  function setStoryHeight() {
    const trackWidth = track.scrollWidth;
    const viewportWidth = window.innerWidth;

    if (trackWidth <= viewportWidth) {
      storytelling.style.height = `${window.innerHeight}px`;
      track.style.transform = 'translateX(0)';
      return;
    }

    const horizontalScrollLength = trackWidth - viewportWidth;
    storytelling.style.height = `${window.innerHeight + horizontalScrollLength}px`;
  }

  function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const start = storytelling.offsetTop;
    const maxScroll = storytelling.offsetHeight - window.innerHeight;

    if (scrollTop < start || maxScroll <= 0) {
      track.style.transform = 'translateX(0)';
      return;
    }

    const progress = Math.min(Math.max((scrollTop - start) / maxScroll, 0), 1);
    const maxTranslate = Math.max(track.scrollWidth - window.innerWidth, 0);
    const translateX = -progress * maxTranslate;
    track.style.transform = `translateX(${translateX}px)`;
  }

  // Recalculate after images fully load
  function initAfterImages() {
    setStoryHeight();
    handleScroll();
  }

  // ✅ Run after all content + images have loaded
  window.addEventListener('load', initAfterImages);

  // ✅ Also run after small delay to catch late layout shifts
  setTimeout(initAfterImages, 800);

  // ✅ Smoothly recalc on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      setStoryHeight();
      handleScroll();
    }, 200);
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
}



/*** 🧭 Hide navbar on scroll down, show on scroll up ***/
const navbar = document.querySelector('.navbar');
let lastScrollY = window.scrollY;

if (navbar) {
  window.addEventListener('scroll', () => {
    const currentY = Math.max(window.scrollY, 0); // avoids iOS bounce glitch
    const diff = currentY - lastScrollY;

    if (currentY < 80) {
      navbar.classList.remove('nav-hidden');   // always show near the top
    } else if (diff > 5) {
      navbar.classList.add('nav-hidden');      // scrolling down
    } else if (diff < -5) {
      navbar.classList.remove('nav-hidden');   // scrolling up
    }

    lastScrollY = currentY;
  }, { passive: true });
}
    
    

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      });
    });
  

  /*** ✨ Fade/Slide Animations for Scrolling Sections ***/
  const animatedEls = document.querySelectorAll('.animate');
  const projects = document.querySelectorAll('.storytelling .project');
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('reveal')) {
          entry.target.classList.add('visible');
        }
        if (entry.target.classList.contains('animate')) {
          entry.target.classList.add('show');
        }
        if (entry.target.classList.contains('project')) {
          entry.target.classList.add('show');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  [...animatedEls, ...projects, ...reveals].forEach(el => observer.observe(el));






// Custom Mouse Cursor
/*** 
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.top = `${e.clientY}px`;
  cursor.style.left = `${e.clientX}px`;
});

const interactiveElements = document.querySelectorAll(
  "a, button, [role='button'], .btn"
);

interactiveElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.classList.add("is-hovering");
  });

  el.addEventListener("mouseleave", () => {
    cursor.classList.remove("is-hovering");
  });
});
***/


// 🔹 Disable cursor animation on mobile
/*** 
if (window.innerWidth <= 768) {
  const cursorDot = document.querySelector('.cursor-dot');
  if (cursorDot) cursorDot.style.display = 'none';

  // Stop cursor tracking listeners
  document.removeEventListener('mousemove', handleCursorMove);
}
***/



// Project Filter System (supports multiple categories)
const filterItems = document.querySelectorAll('.filter-item');
const projectCards = document.querySelectorAll('.project-card');

filterItems.forEach(item => {
  item.addEventListener('click', () => {
    // Remove active class from all, then add to clicked
    filterItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const filterValue = item.getAttribute('data-filter');

    projectCards.forEach(card => {
      const categories = card.getAttribute('data-category').split(' ');

      if (filterValue === 'all' || categories.includes(filterValue)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});



function setMobileVH() {
  if (window.innerWidth <= 768) {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  } else {
    // Reset on desktop so nothing changes
    document.documentElement.style.removeProperty('--vh');
  }
}

setMobileVH();
window.addEventListener('resize', setMobileVH);



// Promo banner dismiss (remembered for this browser session)
(function () {
  const banner = document.getElementById('promo-banner');
  if (!banner) return;

  const hide = () => {
    banner.remove();
    document.body.classList.remove('has-banner');
  };

  let dismissed = false;
  try { dismissed = sessionStorage.getItem('promoDismissed') === '1'; } catch (e) {}
  if (dismissed) hide();

  banner.querySelector('.promo-banner-close').addEventListener('click', () => {
    try { sessionStorage.setItem('promoDismissed', '1'); } catch (e) {}
    hide();
  });
})();

/*** 🍔 Mobile hamburger menu ***/
(function () {
  const navbar = document.querySelector('.navbar');
  const nav = navbar && navbar.querySelector('nav');
  const list = nav && nav.querySelector('.navUl');
  if (!list) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'nav-menu');
  btn.innerHTML = '<span class="nav-toggle-bars"></span>';
  list.id = 'nav-menu';
  nav.insertBefore(btn, list);
  navbar.classList.add('nav-ready');

  const setOpen = open => {
    navbar.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  btn.addEventListener('click', () => setOpen(!navbar.classList.contains('nav-open')));
  document.addEventListener('click', e => { if (!navbar.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 768) setOpen(false); });
})();

/*** 🎄 Promo banner: dismiss + measure its real height ***/
(function () {
  const banner = document.getElementById('promo-banner');
  if (!banner) return;

  const hide = () => {
    banner.remove();
    document.body.classList.remove('has-banner');
    document.documentElement.style.removeProperty('--banner-h');
  };

  let dismissed = false;
  try { dismissed = sessionStorage.getItem('promoDismissed') === '1'; } catch (e) {}
  if (dismissed) { hide(); return; }

  document.body.classList.add('has-banner');

  const setH = () => document.documentElement.style.setProperty('--banner-h', banner.offsetHeight + 'px');
  setH();
  window.addEventListener('resize', setH);
  if ('ResizeObserver' in window) new ResizeObserver(setH).observe(banner);

  banner.querySelector('.promo-banner-close').addEventListener('click', () => {
    try { sessionStorage.setItem('promoDismissed', '1'); } catch (e) {}
    hide();
  });
})();


  });

