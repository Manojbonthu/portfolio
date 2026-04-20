// Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});
function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width='52px'; ring.style.height='52px'; ring.style.borderColor='var(--accent2)'; });
  el.addEventListener('mouseleave', () => { ring.style.width='36px'; ring.style.height='36px'; ring.style.borderColor='var(--accent)'; });
});

// Scroll progress
const bar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  bar.style.width = pct + '%';
});

// Reveal on scroll
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Mouse gradient on project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
    const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
  
  // Make entire card clickable
  card.style.cursor = 'pointer';
  card.addEventListener('click', e => {
    const link = card.querySelector('.project-link');
    if (link && e.target !== link) {
      window.open(link.href, link.target || '_self');
    }
  });
});

// Modal
function openModal() {
  document.getElementById('contactModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function openResumeModal() {
  document.getElementById('contactModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('contactModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('contactModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Resume functions
function viewResume() {
  window.open('https://drive.google.com/file/d/1aqtvnDB8Zq6QUOBRXbaJBmL6_zmpuaMH/view?usp=sharing', '_blank');
}

function downloadResume() {
  const downloadLink = 'https://drive.google.com/uc?export=download&id=1aqtvnDB8Zq6QUOBRXbaJBmL6_zmpuaMH';
  window.open(downloadLink, '_blank');
}

// Floating contact box toggle
function toggleFloatingBox() {
  const box = document.getElementById('floatingContact');
  box.classList.toggle('minimized');
  const btn = document.querySelector('.floating-toggle');
  btn.textContent = box.classList.contains('minimized') ? '+' : '−';
}

// Floating form handling with Formspree
const floatingForm = document.getElementById('floatingForm');
if (floatingForm) {
  floatingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(floatingForm);
    
    try {
      const response = await fetch('https://formspree.io/f/mlganoag', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        // Clear the form
        floatingForm.reset();
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = 'position: fixed; bottom: 2rem; right: 2rem; background: var(--accent2); color: var(--bg); padding: 1rem 1.5rem; border-radius: 8px; font-family: "DM Mono", monospace; font-size: 0.9rem; z-index: 10001; animation: slideIn 0.3s ease;';
        successMsg.textContent = '✓ Message sent successfully!';
        document.body.appendChild(successMsg);
        
        // Hide message after 3 seconds
        setTimeout(() => {
          successMsg.style.opacity = '0';
          successMsg.style.transition = 'opacity 0.3s ease';
          setTimeout(() => successMsg.remove(), 300);
        }, 3000);
        
        // Minimize the box
        document.getElementById('floatingContact').classList.add('minimized');
        document.querySelector('.floating-toggle').textContent = '+';
      }
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
  });
}



// Footer form handling with Formspree
const footerForm = document.getElementById('footerForm');
if (footerForm) {
  footerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(footerForm);
    
    try {
      const response = await fetch('https://formspree.io/f/mlganoag', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        // Clear the form
        footerForm.reset();
        
        // Show success message
        const successMsg = document.getElementById('successMessage');
        successMsg.style.display = 'block';
        
        // Hide message after 3 seconds
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 3000);
      }
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
  });
}

// Hero message form handling with Formspree
const heroMessageForm = document.getElementById('heroMessageForm');
if (heroMessageForm) {
  heroMessageForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(heroMessageForm);
    
    try {
      const response = await fetch('https://formspree.io/f/mlganoag', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        // Clear the form
        heroMessageForm.reset();
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = 'position: fixed; bottom: 2rem; right: 2rem; background: var(--accent2); color: var(--bg); padding: 1rem 1.5rem; border-radius: 8px; font-family: "DM Mono", monospace; font-size: 0.9rem; z-index: 10001; animation: slideIn 0.3s ease;';
        successMsg.textContent = '✓ Message sent successfully!';
        document.body.appendChild(successMsg);
        
        // Hide message after 3 seconds
        setTimeout(() => {
          successMsg.style.opacity = '0';
          successMsg.style.transition = 'opacity 0.3s ease';
          setTimeout(() => successMsg.remove(), 300);
        }, 3000);
      }
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
  });
}