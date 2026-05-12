document.addEventListener('DOMContentLoaded', () => {
  const lineElement = document.getElementById('runningLine');

  const phrases = [
    'Дело помощи утопающим — дело рук самих утопающих!',
    'Шахматы двигают вперед не только культуру, но и экономику!',
    'Лед тронулся, господа присяжные заседатели!',
  ];

  let singleSetHTML = '';
  phrases.forEach((phrase, index) => {
    singleSetHTML += `<span class="run-text">${phrase}</span>`;
    singleSetHTML += `<span class="separator"></span>`;
  });

  const tempDiv = document.createElement('div');
  tempDiv.style.cssText = 'visibility: hidden; position: absolute; white-space: nowrap; font-size: 18px;';
  tempDiv.innerHTML = singleSetHTML;
  document.body.appendChild(tempDiv);

  const singleSetWidth = tempDiv.offsetWidth;
  document.body.removeChild(tempDiv);

  const setsNeeded = Math.ceil(window.innerWidth / singleSetWidth) + 2;

  const contentChunk = singleSetHTML.repeat(setsNeeded);
  lineElement.innerHTML = contentChunk + contentChunk;
});

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.memberCarousel');

  const prevBtns = document.querySelectorAll('.carouselButton-prev');
  const nextBtns = document.querySelectorAll('.carouselButton-next');
  const counters = document.querySelectorAll('.carouselCounter');
  const cards = document.querySelectorAll('.memberCard');

  let currentIndex = 0;
  const totalCards = cards.length;
  let autoPlayInterval;

  function getStep() {
    if (cards.length === 0) return 0;
    const cardWidth = cards[0].offsetWidth;
    const trackStyles = getComputedStyle(track);

    const gap = parseFloat(trackStyles.gap) || parseFloat(trackStyles.columnGap) || 10;
    return cardWidth + gap;
  }

  function updateCarousel() {
    const step = getStep();
    track.style.transform = `translateX(-${currentIndex * step}px)`;

    counters.forEach((counter) => {
      counter.innerHTML = `${currentIndex + 1}<span class="carouselCounter-max">/ ${totalCards}</span>`;
    });

    const isFirst = currentIndex === 0;
    const isLast = currentIndex === totalCards - 1;

    prevBtns.forEach((btn) => (btn.disabled = isFirst));
    nextBtns.forEach((btn) => (btn.disabled = isLast));

    if (isLast) {
      clearInterval(autoPlayInterval);
    }
  }

  function next() {
    if (currentIndex < totalCards - 1) {
      currentIndex++;
      updateCarousel();
      resetAutoPlay();
    }
  }

  function prev() {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
      resetAutoPlay();
    }
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      if (currentIndex < totalCards - 1) next();
    }, 4000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  prevBtns.forEach((btn) => btn.addEventListener('click', prev));
  nextBtns.forEach((btn) => btn.addEventListener('click', next));

  const wrapper = document.querySelector('.memberCarousel-Wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    wrapper.addEventListener('mouseleave', startAutoPlay);
  }

  window.addEventListener('resize', updateCarousel);

  updateCarousel();
  startAutoPlay();
});

document.addEventListener('DOMContentLoaded', () => {
  const lineElement = document.getElementById('runningLine-bot');

  const phrases = [
    'Дело помощи утопающим — дело рук самих утопающих!',
    'Шахматы двигают вперед не только культуру, но и экономику!',
    'Лед тронулся, господа присяжные заседатели!',
  ];

  let singleSetHTML = '';
  phrases.forEach((phrase, index) => {
    singleSetHTML += `<span class="run-text">${phrase}</span>`;
    singleSetHTML += `<span class="separator"></span>`;
  });

  const tempDiv = document.createElement('div');
  tempDiv.style.cssText = 'visibility: hidden; position: absolute; white-space: nowrap; font-size: 18px;';
  tempDiv.innerHTML = singleSetHTML;
  document.body.appendChild(tempDiv);

  const singleSetWidth = tempDiv.offsetWidth;
  document.body.removeChild(tempDiv);

  const setsNeeded = Math.ceil(window.innerWidth / singleSetWidth) + 2;

  const contentChunk = singleSetHTML.repeat(setsNeeded);
  lineElement.innerHTML = contentChunk + contentChunk;
});

document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.carousel-wrapper');
  if (!wrapper) return;

  const track = wrapper.querySelector('.carousel-track');
  const slides = wrapper.querySelectorAll('.carousel-slide');
  const prevBtn = wrapper.querySelector('.carousel-btn.prev');
  const nextBtn = wrapper.querySelector('.carousel-btn.next');
  const dots = wrapper.querySelectorAll('.dot');

  let currentIndex = 0;
  const totalSlides = slides.length;

  function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;

    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));

    prevBtn.classList.remove('disabled');
    nextBtn.classList.remove('disabled');

    if (currentIndex === 0) prevBtn.classList.add('disabled');
    if (currentIndex === totalSlides - 1) nextBtn.classList.add('disabled');
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (!nextBtn.classList.contains('disabled')) goToSlide(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (!prevBtn.classList.contains('disabled')) goToSlide(currentIndex - 1);
    });
  }

  if (dots.length > 0) {
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goToSlide(i));
    });
  }

  if (track) {
    let touchStartX = 0;

    track.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );

    track.addEventListener(
      'touchend',
      (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
          if (diff > 0 && !nextBtn.classList.contains('disabled')) {
            goToSlide(currentIndex + 1);
          } else if (diff < 0 && !prevBtn.classList.contains('disabled')) {
            goToSlide(currentIndex - 1);
          }
        }
      },
      { passive: true },
    );
  }

  goToSlide(0);
});

document.addEventListener('DOMContentLoaded', () => {
  const darkBtn = document.querySelector('.darkButton');
  const lightBtn = document.querySelector('.lightButton');

  const targetInfo = document.querySelector('.infoBlock');
  const targetStage = document.querySelector('.stageBlock');

  function smoothScrollTo(targetElement, offset = 0) {
    if (targetElement) {
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }

  if (darkBtn && targetInfo) {
    darkBtn.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollTo(targetInfo, 0);
    });
  }

  if (lightBtn && targetStage) {
    lightBtn.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollTo(targetStage, 0);
    });
  }
});
