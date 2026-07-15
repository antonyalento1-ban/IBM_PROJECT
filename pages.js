/* =============================================
   PAGES-SPECIFIC JAVASCRIPT
   ============================================= */

// =============================================
// CONTACT FORM SUBMISSION
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const btn = contactForm.querySelector('.submit-btn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled  = true;

      // Simulate async send
      setTimeout(() => {
        btn.innerHTML  = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = '#00b894';
        contactForm.reset();

        showToast('Your message was sent successfully!');

        setTimeout(() => {
          btn.innerHTML  = '<i class="fas fa-paper-plane"></i> Send Message';
          btn.style.background = '';
          btn.disabled   = false;
        }, 3000);
      }, 1500);
    });
  }

  // =============================================
  // LOGIN FORM
  // =============================================
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = loginForm.querySelector('.auth-btn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
      btn.disabled  = true;

      setTimeout(() => {
        // In a real app this would call an API
        showToast('Login successful! Welcome back.');
        btn.innerHTML = '<i class="fas fa-check"></i> Success!';
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1200);
      }, 1500);
    });
  }

  // =============================================
  // SIGN UP FORM
  // =============================================
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    // Password strength indicator
    const pwInput  = document.getElementById('password');
    const fill     = document.querySelector('.strength-fill');
    const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['', '#e74c3c', '#f39c12', '#3498db', '#00b894'];

    if (pwInput && fill) {
      pwInput.addEventListener('input', () => {
        const val = pwInput.value;
        let score = 0;
        if (val.length >= 8)           score++;
        if (/[A-Z]/.test(val))         score++;
        if (/[0-9]/.test(val))         score++;
        if (/[^A-Za-z0-9]/.test(val))  score++;

        fill.style.width    = `${score * 25}%`;
        fill.style.background = strengthColors[score];
        const label = document.querySelector('.strength-label');
        if (label) {
          label.textContent  = strengthLabels[score];
          label.style.color  = strengthColors[score];
        }
      });
    }

    signupForm.addEventListener('submit', e => {
      e.preventDefault();

      const pw      = document.getElementById('password').value;
      const confirm = document.getElementById('confirmPassword').value;

      if (pw !== confirm) {
        showToast('Passwords do not match!', 'fa-exclamation-circle');
        document.getElementById('confirmPassword').style.borderColor = '#e74c3c';
        return;
      }

      const btn = signupForm.querySelector('.auth-btn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
      btn.disabled  = true;

      setTimeout(() => {
        showToast('Account created! Please log in.');
        btn.innerHTML = '<i class="fas fa-check"></i> Account Created!';
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1200);
      }, 1500);
    });
  }

  // =============================================
  // PACKAGES – Filter Tags
  // =============================================
  const filterTags = document.querySelectorAll('.filter-tag');
  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      // In a real app: filter grid items by category
    });
  });

  // =============================================
  // TOGGLE PASSWORD VISIBILITY
  // =============================================
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.input-wrap').querySelector('input');
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.classList.toggle('fa-eye',      !isHidden);
      btn.classList.toggle('fa-eye-slash', isHidden);
    });
  });
});

// showToast helper (also defined in main.js; safe to reuse)
function showToast(msg, icon = 'fa-check-circle') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id        = 'toast';
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${msg}</span>`;
    document.body.appendChild(toast);
  } else {
    toast.querySelector('i').className  = `fas ${icon}`;
    toast.querySelector('span').textContent = msg;
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}
