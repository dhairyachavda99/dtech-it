// ===== TAB SWITCHING =====
function switchTab(tabName) {
  var tabBtns = document.querySelectorAll('.tab-btn');
  var panels = document.querySelectorAll('.auth-panel');

  for (var i = 0; i < tabBtns.length; i++) {
    tabBtns[i].classList.remove('active');
  }
  for (var i = 0; i < panels.length; i++) {
    panels[i].classList.remove('active');
  }

  document.querySelector('.tab-btn[data-tab="' + tabName + '"]').classList.add('active');
  document.getElementById('panel-' + tabName).classList.add('active');
}

var tabBtns = document.querySelectorAll('.tab-btn');
for (var i = 0; i < tabBtns.length; i++) {
  tabBtns[i].addEventListener('click', function () {
    switchTab(this.getAttribute('data-tab'));
  });
}

// Check URL for ?tab=signup
var urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('tab') === 'signup') {
  switchTab('signup');
}

// ===== PASSWORD TOGGLE =====
var toggleBtns = document.querySelectorAll('.toggle-pw');
for (var i = 0; i < toggleBtns.length; i++) {
  toggleBtns[i].addEventListener('click', function (e) {
    e.preventDefault();
    var targetId = this.getAttribute('data-target');
    var input = document.getElementById(targetId);
    var icon = this.querySelector('i');

    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  });
}

// ===== HELPERS =====
function showError(inputEl, msg) {
  inputEl.style.borderColor = '#E32636';
  var group = inputEl.closest('.form-group');
  var err = group.querySelector('.field-error');
  if (!err) {
    err = document.createElement('span');
    err.className = 'field-error';
    group.appendChild(err);
  }
  err.textContent = msg;
}

function clearError(inputEl) {
  inputEl.style.borderColor = '';
  var group = inputEl.closest('.form-group');
  var err = group.querySelector('.field-error');
  if (err) {
    err.textContent = '';
  }
}

function isValidEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function getRedirectUrl() {
  var r = urlParams.get('redirect');
  if (r) {
    return decodeURIComponent(r);
  }
  return '../index.html';
}

// ===== LOGIN FORM =====
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  var emailEl = document.getElementById('login-email');
  var pwEl = document.getElementById('login-password');
  var valid = true;

  clearError(emailEl);
  clearError(pwEl);

  if (emailEl.value.trim() === '') {
    showError(emailEl, 'Email is required.');
    valid = false;
  } else if (!isValidEmail(emailEl.value.trim())) {
    showError(emailEl, 'Enter a valid email address.');
    valid = false;
  }

  if (pwEl.value === '') {
    showError(pwEl, 'Password is required.');
    valid = false;
  } else if (pwEl.value.length < 8) {
    showError(pwEl, 'Password must be at least 8 characters.');
    valid = false;
  }

  if (!valid) {
    return;
  }

  var btn = document.querySelector('#loginForm .btn-submit');
  btn.innerHTML = 'Signing in… <i class="fa-solid fa-spinner fa-spin"></i>';
  btn.disabled = true;

  setTimeout(function () {
    sessionStorage.setItem('dtechLoggedIn', '1');
    window.location.href = getRedirectUrl();
  }, 800);
});

// ===== SIGNUP FORM =====
document.getElementById('signupForm').addEventListener('submit', function (e) {
  e.preventDefault();

  var nameEl = document.getElementById('signup-name');
  var emailEl = document.getElementById('signup-email');
  var pwEl = document.getElementById('signup-password');
  var confirmEl = document.getElementById('signup-confirm');
  var valid = true;

  clearError(nameEl);
  clearError(emailEl);
  clearError(pwEl);
  clearError(confirmEl);

  if (nameEl.value.trim() === '') {
    showError(nameEl, 'Full name is required.');
    valid = false;
  } else if (nameEl.value.trim().length < 2) {
    showError(nameEl, 'Name must be at least 2 characters.');
    valid = false;
  }

  if (emailEl.value.trim() === '') {
    showError(emailEl, 'Email is required.');
    valid = false;
  } else if (!isValidEmail(emailEl.value.trim())) {
    showError(emailEl, 'Enter a valid email address.');
    valid = false;
  }

  if (pwEl.value === '') {
    showError(pwEl, 'Password is required.');
    valid = false;
  } else if (pwEl.value.length < 8) {
    showError(pwEl, 'Password must be at least 8 characters.');
    valid = false;
  }

  if (confirmEl.value === '') {
    showError(confirmEl, 'Please confirm your password.');
    valid = false;
  } else if (confirmEl.value !== pwEl.value) {
    showError(confirmEl, 'Passwords do not match.');
    valid = false;
  }

  if (!valid) {
    return;
  }

  var btn = document.querySelector('#signupForm .btn-submit');
  btn.innerHTML = 'Creating account… <i class="fa-solid fa-spinner fa-spin"></i>';
  btn.disabled = true;

  setTimeout(function () {
    sessionStorage.setItem('dtechLoggedIn', '1');
    window.location.href = getRedirectUrl();
  }, 800);
});

// ===== CLEAR ERROR ON TYPING =====
var inputs = document.querySelectorAll('.input-wrap input');
for (var i = 0; i < inputs.length; i++) {
  inputs[i].addEventListener('input', function () {
    clearError(this);
  });
}
