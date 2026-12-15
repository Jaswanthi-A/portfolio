// Skill filter: show tiles that belong to the chosen family
const chips = document.querySelectorAll('.chip');
const tiles = document.querySelectorAll('.tile');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');

    const family = chip.dataset.filter;
    tiles.forEach((tile) => {
      const show = family === 'all' || tile.dataset.family === family;
      tile.classList.toggle('hidden', !show);
    });
  });
});

// Intro video: starts muted for autoplay; the button turns sound on or off
const video = document.getElementById('intro');
const soundBtn = document.getElementById('sound');

soundBtn.addEventListener('click', () => {
  video.muted = !video.muted;
  soundBtn.textContent = video.muted ? 'Unmute' : 'Mute';
});

// If autoplay is blocked, make sure the video still plays when tapped
video.play().catch(() => {});
