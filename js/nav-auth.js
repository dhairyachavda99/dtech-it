// Add logout button to navbar if user is logged in
var loggedIn = sessionStorage.getItem('dtechLoggedIn');

if (loggedIn) {
  var navAuth = document.querySelector('.nav-auth');

  if (navAuth) {
    var btn = document.createElement('button');
    btn.className = 'btn-logout';
    btn.textContent = 'Log Out';

    btn.onclick = function () {
      sessionStorage.removeItem('dtechLoggedIn');
      window.location.href = '../../index.html';
    };

    navAuth.appendChild(btn);
  }
}
