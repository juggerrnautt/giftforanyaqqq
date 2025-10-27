const btn = document.getElementById('start-btn');
const content = document.getElementById('content');
const music = document.getElementById('music');

btn.addEventListener('click', () => {
  btn.classList.add('hidden');
  content.classList.remove('hidden');
  music.play();
});