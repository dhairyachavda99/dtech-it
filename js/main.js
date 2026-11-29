// ===== NAVBAR SCROLL =====
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightNav();
});

// ===== MOBILE NAV =====
var navToggle = document.getElementById('navToggle');
var navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', function () {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

var navLinkItems = navLinks.querySelectorAll('a');
for (var i = 0; i < navLinkItems.length; i++) {
  navLinkItems[i].addEventListener('click', function () {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
}

// ===== ACTIVE NAV HIGHLIGHT =====
function highlightNav() {
  var sections = document.querySelectorAll('section[id]');
  var scrollY = window.scrollY + 100;

  for (var i = 0; i < sections.length; i++) {
    var sec = sections[i];
    var link = navLinks.querySelector('a[href="#' + sec.id + '"]');
    if (!link) continue;

    var top = sec.offsetTop;
    var bottom = top + sec.offsetHeight;

    if (scrollY >= top && scrollY < bottom) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  }
}

// ===== SCROLL REVEAL =====
var revealEls = document.querySelectorAll('.reveal');

var revealObserver = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    var entry = entries[i];
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });

for (var i = 0; i < revealEls.length; i++) {
  revealObserver.observe(revealEls[i]);
}

// ===== PARTICLE CANVAS =====
var canvas = document.getElementById('particleCanvas');
var ctx = canvas.getContext('2d');
var particles = [];
var W, H;

function resize() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
window.addEventListener('resize', resize);
resize();

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createParticle() {
  return {
    x: randomBetween(0, W),
    y: randomBetween(0, H),
    size: randomBetween(1, 2.5),
    speedX: randomBetween(-0.3, 0.3),
    speedY: randomBetween(-0.6, -0.15),
    alpha: randomBetween(0.2, 0.7),
    decay: randomBetween(0.002, 0.005)
  };
}

for (var i = 0; i < 90; i++) {
  particles.push(createParticle());
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);

  for (var i = 0; i < particles.length; i++) {
    var p = particles[i];
    p.x += p.speedX;
    p.y += p.speedY;
    p.alpha -= p.decay;

    if (p.alpha <= 0 || p.y < -10) {
      particles[i] = createParticle();
    }

    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = '#E32636';
    ctx.beginPath();
    ctx.rect(p.x, p.y, p.size, p.size);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== AUTH NAV STATE =====
function updateAuthNav() {
  var loggedIn = sessionStorage.getItem('dtechLoggedIn');
  var navAuth = document.querySelector('.nav-auth');
  var navLinksAuth = document.querySelector('.nav-links-auth');

  if (loggedIn) {
    if (navAuth) {
      navAuth.innerHTML = '<button class="btn-logout" onclick="logout()">Log Out</button>';
    }
    if (navLinksAuth) {
      navLinksAuth.innerHTML = '<button class="btn-logout" onclick="logout()">Log Out</button>';
    }
  }
}

function logout() {
  sessionStorage.removeItem('dtechLoggedIn');
  window.location.href = '#hero';
  location.reload();
}

updateAuthNav();
