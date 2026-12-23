const maxCaptionWords = 50;

document.querySelectorAll('.carousel').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');

  track.querySelectorAll('img[alt]:not([alt=""])').forEach((img) => {
    const words = img.alt.trim().split(/\s+/);
    const caption = document.createElement('div');
    caption.className = 'carousel-caption';
    caption.setAttribute('aria-hidden', 'true'); // Screen readers already get the alt text.
    caption.textContent = words.slice(0, maxCaptionWords).join(' ') + (words.length > maxCaptionWords ? '…' : '');
    img.after(caption);
  });

  const count = track.children.length;
  if (count < 2) return;

  let current = 0;
  let scrollTimer;

  const button = (className, label, onClick) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = className;
    el.setAttribute('aria-label', label);
    el.addEventListener('click', onClick);
    return el;
  };

  const setCurrent = (index) => {
    current = index;
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', i === index));
  };

  // Wraps around at either end; 'auto' uses the CSS smooth scroll.
  const goTo = (index, behavior = 'auto') => {
    setCurrent((index + count) % count);
    track.scrollTo({ left: current * track.clientWidth, behavior });
  };

  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  for (let i = 0; i < count; i++) {
    dots.append(button('carousel-dot', `Show image ${i + 1} of ${count}`, () => goTo(i, 'instant')));
  }

  carousel.append(
    button('carousel-arrow carousel-prev', 'Previous image', () => goTo(current - 1)),
    button('carousel-arrow carousel-next', 'Next image', () => goTo(current + 1)),
    dots
  );
  setCurrent(0);

  // Sync dots after a swipe settles (older Safari lacks scrollend).
  track.addEventListener('onscrollend' in window ? 'scrollend' : 'scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => setCurrent(Math.round(track.scrollLeft / track.clientWidth)), 100);
  });
});
