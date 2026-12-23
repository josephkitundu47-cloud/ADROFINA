// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// 2. Live Image Upload Preview for School Gallery (including DH)
function previewImage(event, previewId) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById(previewId);
    if (img) {
      img.src = e.target.result;
    }
  };
  reader.readAsDataURL(file);
}

// 3. Interactive Website Development Cost Calculator (TZS)
const baseCost = 1000000;
const checkboxes = document.querySelectorAll('.addon');
const totalCostEl = document.getElementById('totalCost');

function updateTotalCost() {
  let total = baseCost;
  checkboxes.forEach(box => {
    if (box.checked) {
      total += Number.parseInt(box.value, 10) || 0;
    }
  });
  if (totalCostEl) {
    totalCostEl.textContent = total.toLocaleString('en-US');
  }
}

checkboxes.forEach(box => {
  box.addEventListener('change', updateTotalCost);
});

// 4. Contact Form Submission Feedback
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const nameInput = document.getElementById('senderName');
    const name = nameInput ? nameInput.value.trim() : 'Friend';
    formFeedback.textContent = `Asante ${name}! Your message has been received by Magaba Secondary School.`;
    contactForm.reset();
  });
}