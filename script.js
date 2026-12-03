// Thangameyyy's personalised birthday website 🤍🐧
// The two dates below are woven into the story: 25 Aug 2026 and 7 Sep 2026.
const openButton = document.getElementById('openSurprise');
const candleButton = document.getElementById('blowCandle');
const flame = document.getElementById('flame');
const instruction = document.getElementById('cakeInstruction');
const wishMessage = document.getElementById('wishMessage');
const musicButton = document.getElementById('musicButton');
const audio = document.getElementById('birthdayAudio');

// Start Dharkhast at 00:50 when she opens her surprise.
openButton.addEventListener('click', async () => {
  document.getElementById('message').scrollIntoView({ behavior: 'smooth' });
  makeHearts(26);

  try {
    if (audio.paused) {
      audio.currentTime = 50;
      audio.volume = 0.75;
      await audio.play();
      musicButton.textContent = 'Ⅱ';
      musicButton.setAttribute('aria-label', 'Pause birthday music');
      musicButton.title = 'Pause birthday music';
    }
  } catch (error) {
    musicButton.textContent = '♫';
    musicButton.setAttribute('aria-label', 'Play birthday music');
    musicButton.title = 'Upload music.mp3 beside index.html to enable music';
    console.error('Birthday music could not start. Check that music.mp3 exists beside index.html.', error);
  }
});

candleButton.addEventListener('click', () => {
  flame.textContent = '♡';
  flame.classList.add('blown');
  flame.style.opacity = '0.2';
  instruction.textContent = 'Wish made, my birthday girl! Un wishes ellame nijamaaganum. ✨';
  wishMessage.textContent = "Happy birthday, en Thangameyyy! I love you very, very much, Ammuuuu. Cheers to every memory we've made and every beautiful one still waiting for us. 🥹🫶🏻🤍🐧";
  wishMessage.classList.remove('wish-pop');
  void wishMessage.offsetWidth;
  wishMessage.classList.add('wish-pop');
  makeHearts(36);
  candleButton.textContent = 'Wish sent to the universe 🤍';
  candleButton.disabled = true;
});

function makeHearts(amount = 1) {
  const holder = document.querySelector('.floating-hearts');
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = ['♡', '♥', '✧', '✿', '🫶🏻'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (12 + Math.random() * 22) + 'px';
    heart.style.animationDuration = (4 + Math.random() * 5) + 's';
    holder.appendChild(heart);
    window.setTimeout(() => heart.remove(), 9500);
  }
}

// A gentle heart floats up every few seconds.
window.setInterval(() => makeHearts(1), 1900);

// Reveal sections as they enter the screen.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
} else {
  document.querySelectorAll('.reveal').forEach((section) => section.classList.add('visible'));
}

// Floating music button pauses and resumes the birthday song.
musicButton.addEventListener('click', async () => {
  try {
    if (audio.paused) {
      if (audio.currentTime < 50) audio.currentTime = 50;
      await audio.play();
      musicButton.textContent = 'Ⅱ';
      musicButton.setAttribute('aria-label', 'Pause birthday music');
      musicButton.title = 'Pause birthday music';
    } else {
      audio.pause();
      musicButton.textContent = '♫';
      musicButton.setAttribute('aria-label', 'Play birthday music');
      musicButton.title = 'Play birthday music';
    }
  } catch (error) {
    alert('Add a file named music.mp3 beside index.html, then tap the music button again.');
  }
});
