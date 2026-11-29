var loggedIn = sessionStorage.getItem('dtechLoggedIn');
var navAuth = document.querySelector('.nav-auth');
var navLinksAuth = document.querySelector('.nav-links-auth');

if (loggedIn) {
  if (navAuth) {
    navAuth.innerHTML = '<button class="btn-logout" onclick="navLogout()">Log Out</button>';
  }
  if (navLinksAuth) {
    navLinksAuth.innerHTML = '<button class="btn-logout" onclick="navLogout()">Log Out</button>';
  }
}

function navLogout() {
  sessionStorage.removeItem('dtechLoggedIn');
  var depth = window.location.pathname.split('/').filter(Boolean).length;
  window.location.href = depth <= 1 ? 'index.html' : depth === 2 ? '../index.html' : '../../index.html';
}
