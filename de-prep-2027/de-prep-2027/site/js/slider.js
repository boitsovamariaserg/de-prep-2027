let index = 0;
const track = document.querySelector('.slider__track');
const slides = track.children.length;
const dots = document.querySelectorAll('.slider__dot');
const box = document.querySelector('.slider');

function go(i) {
  index = (i + slides) % slides;
  track.style.transform = 'translateX(-' + index * 100 + '%)';
  dots.forEach((d, k) => d.classList.toggle('active', k === index));
}

document.querySelector('.slider__prev').addEventListener('click', () => go(index - 1));
document.querySelector('.slider__next').addEventListener('click', () => go(index + 1));
dots.forEach((d, k) => d.addEventListener('click', () => go(k)));

let timer = null;

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => go(index + 1), 4000);
}

function stopTimer() {
  clearInterval(timer);
}

startTimer();

box.addEventListener('mouseenter', stopTimer);
box.addEventListener('focusin', stopTimer);
box.addEventListener('mouseleave', startTimer);
box.addEventListener('focusout', startTimer);
