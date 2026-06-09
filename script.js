/* ===== INITIALIZE DEFAULT USER ===== */
function initializeDefaultUser() {
  const users = JSON.parse(localStorage.getItem('gymUsers')) || [];
  const defaultUserExists = users.find(u => u.email === 'dilippawar8857@gmail.com');
  
  if (!defaultUserExists) {
    users.push({
      email: 'dilippawar8857@gmail.com',
      password: 'Dilip@8605',
      name: 'Dilip Pawar',
      phone: '+91 9876543210'
    });
    localStorage.setItem('gymUsers', JSON.stringify(users));
  }
}

const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; // Replace with your EmailJS public key
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID"; // Replace with your EmailJS service ID
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; // Replace with your EmailJS template ID

// Initialize default user on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeDefaultUser);
} else {
  initializeDefaultUser();
}

// Initialize EmailJS when DOM and library are ready
document.addEventListener('DOMContentLoaded', () => {
  if (window.emailjs) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  } else {
    console.warn("EmailJS library not loaded. Contact form will not send.");
  }
});

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 800);
  }
});

/* ===== UPDATE AUTH BUTTON (LOGIN/LOGOUT) ===== */
function updateAuthButton() {
  const authBtn = document.getElementById('authBtn');
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
  
  if (authBtn) {
    if (loggedInUser) {
      // User is logged in - show Logout button
      authBtn.innerHTML = '<a href="#" class="btn-nav" onclick="handleLogout(event)">Logout</a>';
    } else {
      // User is not logged in - show Login button
      authBtn.innerHTML = '<a href="login.html" class="btn-nav">Login</a>';
    }
  }
}

/* ===== LOGOUT FUNCTION ===== */
function handleLogout(e) {
  e.preventDefault();
  localStorage.removeItem('loggedInUser');
  updateAuthButton();
  window.location.href = 'login.html';
}

// Update button on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateAuthButton);
} else {
  updateAuthButton();
}

/* ===== NAVBAR SCROLL + HAMBURGER ===== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
  // Scroll to top button
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
  }
  // Scroll animations
  revealOnScroll();
});

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
}

// Close menu on link click
if (navLinks) {
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

/* ===== SCROLL TO TOP ===== */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== SCROLL ANIMATIONS ===== */
function revealOnScroll() {
  const elements = document.querySelectorAll('.animate-slide');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}
// Run once on load
revealOnScroll();

/* ===== HIGHLIGHT TODAY IN SCHEDULE ===== */
const scheduleBody = document.getElementById('scheduleBody');
if (scheduleBody) {
  const today = new Date().getDay(); // 0=Sun, 1=Mon...
  const rows = scheduleBody.querySelectorAll('tr');
  rows.forEach(row => {
    if (parseInt(row.dataset.day) === today) {
      row.classList.add('today');
    }
  });
}

/* ===== BMI CALCULATOR ===== */
function calculateBMI() {
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const resultBox = document.getElementById('bmiResult');
  const bmiValue = document.getElementById('bmiValue');
  const bmiCategory = document.getElementById('bmiCategory');
  const bmiBar = document.getElementById('bmiBar');

  if (!height || !weight || height <= 0 || weight <= 0) {
    alert('Please enter valid height and weight.');
    return;
  }

  const heightM = height / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);

  let category = '';
  let barWidth = 0;
  let barColor = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    barWidth = 20;
    barColor = '#3498db';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    barWidth = 45;
    barColor = '#2ecc71';
  } else if (bmi < 30) {
    category = 'Overweight';
    barWidth = 68;
    barColor = '#f39c12';
  } else {
    category = 'Obese';
    barWidth = 90;
    barColor = '#e74c3c';
  }

  bmiValue.textContent = bmi;
  bmiCategory.textContent = category;
  bmiBar.style.width = barWidth + '%';
  bmiBar.style.background = barColor;
  resultBox.style.display = 'block';
}

/* ===== CONTACT FORM ===== */
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const message = document.getElementById('cMsg').value.trim();
  const success = document.getElementById('contactSuccess');
  const errorMsg = document.getElementById('contactError');

  if (success) success.style.display = 'none';
  if (errorMsg) errorMsg.style.display = 'none';

  if (!name || !email || !message) {
    if (errorMsg) {
      errorMsg.style.display = 'block';
      errorMsg.textContent = 'Please fill in all fields before sending.';
    }
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    if (errorMsg) {
      errorMsg.style.display = 'block';
      errorMsg.textContent = 'Please enter a valid email address.';
    }
    return;
  }

  if (!window.emailjs) {
    if (errorMsg) {
      errorMsg.style.display = 'block';
      errorMsg.textContent = 'Email service is not ready. Please try again later.';
    }
    return;
  }

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name: name,
    from_email: email,
    message: message
  })
  .then(function(response) {
    console.log('SUCCESS!', response.status, response.text);
    if (success) {
      success.style.display = 'block';
      e.target.reset();
      setTimeout(() => { success.style.display = 'none'; }, 4000);
    }
  }, function(error) {
    console.log('FAILED...', error);
    if (errorMsg) {
      errorMsg.style.display = 'block';
      errorMsg.textContent = 'Failed to send message. Please try again.';
      setTimeout(() => { errorMsg.style.display = 'none'; }, 4000);
    }
  });
}

/* ===== LOGIN FORM ===== */
function handleLogin(e) {
  e.preventDefault();
  const users = JSON.parse(localStorage.getItem('gymUsers')) || [];
  const email = document.getElementById('loginEmail');
  const pass = document.getElementById('loginPass');
  const emailErr = document.getElementById('emailErr');
  const passErr = document.getElementById('passErr');
  const success = document.getElementById('loginSuccess');

  let valid = true;

  // Reset errors
  emailErr.textContent = '';
  passErr.textContent = '';

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    emailErr.textContent = 'Email is required.';
    valid = false;
  } else if (!emailRegex.test(email.value)) {
    emailErr.textContent = 'Enter a valid email address.';
    valid = false;
  }

  // Password validation
  if (!pass.value.trim()) {
    passErr.textContent = 'Password is required.';
    valid = false;
  } else if (pass.value.length < 8) {
    passErr.textContent = 'Password must be at least 8 characters.';
    valid = false;
  }

  // Check credentials against stored users
  if (valid) {
    const users = JSON.parse(localStorage.getItem('gymUsers')) || [];
    const user = users.find(u => u.email === email.value && u.password === pass.value);
    
    if (user) {
      success.style.display = 'block';
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1800);
    } else {
      passErr.textContent = 'Invalid email or password!';
    }
  }
}

/* ===== SHOW/HIDE PASSWORD ===== */
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}



/* ===== MEMBERSHIP FORM ===== */
function handleMembership(e) {
  e.preventDefault();

  const name = document.getElementById('mName');
  const email = document.getElementById('mEmail');
  const phone = document.getElementById('mPhone');
  const age = document.getElementById('mAge');
  const password = document.getElementById('mPassword');
  const gender = document.querySelector('input[name="gender"]:checked');
  const plan = document.querySelector('input[name="plan"]:checked');

  const nameErr = document.getElementById('mNameErr');
  const emailErr = document.getElementById('mEmailErr');
  const phoneErr = document.getElementById('mPhoneErr');
  const ageErr = document.getElementById('mAgeErr');
  const passwordErr = document.getElementById('mPasswordErr');
  const genderErr = document.getElementById('mGenderErr');
  const planErr = document.getElementById('mPlanErr');

  // Reset - only reset if elements exist
  [nameErr, emailErr, phoneErr, ageErr, passwordErr, genderErr, planErr].forEach(el => {
    if (el) el.textContent = '';
  });

  let valid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d\s\+\-\(\)]{7,15}$/;

  if (!name.value.trim() || name.value.trim().length < 2) {
    if (nameErr) nameErr.textContent = 'Enter your full name (min 2 chars).';
    valid = false;
  }
  if (!email.value.trim() || !emailRegex.test(email.value)) {
    if (emailErr) emailErr.textContent = 'Enter a valid email address.';
    valid = false;
  }
  if (!phone.value.trim() || !phoneRegex.test(phone.value)) {
    if (phoneErr) phoneErr.textContent = 'Enter a valid phone number.';
    valid = false;
  }
  if (!age.value || age.value < 10 || age.value > 100) {
    if (ageErr) ageErr.textContent = 'Enter a valid age (10–100).';
    valid = false;
  }
  if (!password.value.trim() || password.value.length < 8) {
    if (passwordErr) passwordErr.textContent = 'Password must be at least 8 characters.';
    valid = false;
  }
  if (!gender) {
    if (genderErr) genderErr.textContent = 'Please select your gender.';
    valid = false;
  }
  if (!plan) {
    if (planErr) planErr.textContent = 'Please select a membership plan.';
    valid = false;
  }

  if (valid) {
    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('gymUsers')) || [];
    if (users.find(u => u.email === email.value)) {
      if (emailErr) emailErr.textContent = 'This email is already registered!';
      return;
    }

    // Store new user
    const newUser = {
      name: name.value,
      email: email.value,
      phone: phone.value,
      age: age.value,
      password: password.value,
      gender: gender.value,
      plan: plan.value,
      registeredDate: new Date().toLocaleDateString()
    };
    users.push(newUser);
    localStorage.setItem('gymUsers', JSON.stringify(users));

    document.getElementById('memberForm').style.display = 'none';
    const memberSuccess = document.getElementById('memberSuccess');
    if (memberSuccess) {
      memberSuccess.style.display = 'block';
    }
    
    // Automatically log in the new user
    localStorage.setItem('loggedInUser', JSON.stringify(newUser));
    
    // Redirect to home page after 2 seconds
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 2000);
  }
}