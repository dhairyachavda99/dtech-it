// Check if user is logged in
var loggedIn = sessionStorage.getItem('dtechLoggedIn');

if (!loggedIn) {
  var currentPage = window.location.href;
  var redirectUrl = encodeURIComponent(currentPage);
  window.location.replace('../login.html?redirect=' + redirectUrl);
}
