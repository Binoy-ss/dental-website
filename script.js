// GSAP Animations (Previous)
gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-text", {
  duration: 1,
  y: 50,
  opacity: 0,
  ease: "power3.out",
  delay: 0.5
});

gsap.from(".hero-img", {
  duration: 1.2,
  x: 50,
  opacity: 0,
  ease: "power3.out",
  delay: 0.2
});

gsap.from(".service-card", {
  scrollTrigger: {
    trigger: ".services",
    start: "top 80%"
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2
});

// Doctor Section
gsap.from(".doctor-card", {
  scrollTrigger: {
    trigger: ".doctor",
    start: "top 75%"
  },
  x: -50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

// Testimonials
gsap.from(".testimonials h2, .testimonial-wrapper", {
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 80%"
  },
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.3
});

// Contact Section
gsap.from(".contact-box", {
  scrollTrigger: {
    trigger: ".contact-section",
    start: "top 80%"
  },
  y: 60,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

// CTA Section
gsap.from(".cta-box", {
  scrollTrigger: {
    trigger: ".cta",
    start: "top 85%"
  },
  scale: 0.9,
  opacity: 0,
  duration: 0.8,
  ease: "back.out(1.7)"
});

// DRAGGABLE SLIDERS (Multiple)
const sliders = document.querySelectorAll('.draggable-slider');

sliders.forEach(slider => {
  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('active');
  });

  slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('active');
  });

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast multiplier
    slider.scrollLeft = scrollLeft - walk;
  });
});

// RESPONSIVE NAV
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

// --- GOOGLE SHEET FORM HANDLING ---

// 1. SET YOUR GOOGLE SCRIPT URL HERE
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzAbj1eutCglnObY5AVL7EiXLz6oS559QU5XwlQQ4ktXNDBy1Eb1nYlDVo5ycXauwccgA/exec";

// 2. Handle Pill Buttons
const pillBtns = document.querySelectorAll('.pill-btn');
const serviceInput = document.getElementById('serviceInput');

pillBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active from all
    pillBtns.forEach(p => p.classList.remove('active'));
    // Add to clicked
    btn.classList.add('active');
    // Set hidden input value
    serviceInput.value = btn.dataset.value;
  });
});

// 3. Handle Form Submit
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (GOOGLE_SCRIPT_URL === "https://script.google.com/macros/s/AKfycbzAbj1eutCglnObY5AVL7EiXLz6oS559QU5XwlQQ4ktXNDBy1Eb1nYlDVo5ycXauwccgA/exec" || GOOGLE_SCRIPT_URL === "") {
      alert("Please set up the Google Sheet Connection first! See the guide.");
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: new FormData(contactForm)
    })
      .then(response => {
        alert("Thank you! Your appointment request has been sent.");
        contactForm.reset();
        pillBtns.forEach(p => p.classList.remove('active'));
        serviceInput.value = "";
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Something went wrong. Please try again.");
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
      });
  });
}
