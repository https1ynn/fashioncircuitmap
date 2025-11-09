document.addEventListener("DOMContentLoaded", function() {
  const audio = document.getElementById("soundscape");
  const btn = document.getElementById("toggleSound");
  const icon = btn.querySelector(".icon");
  const label = btn.querySelector(".label");
  let playing = false;

  audio.volume = 0;

  const fadeSpeed = 0.05;
  const fadeInterval = 100;

  // Don’t try to autoplay immediately — just prepare the audio
  function fadeIn() {
    audio.volume = 0;
    audio.play();
    const fade = setInterval(() => {
      if (audio.volume < 1) {
        audio.volume = Math.min(1, audio.volume + fadeSpeed);
      } else {
        clearInterval(fade);
      }
    }, fadeInterval);
  }

  function fadeOut() {
    const fade = setInterval(() => {
      if (audio.volume > 0) {
        audio.volume = Math.max(0, audio.volume - fadeSpeed);
      } else {
        clearInterval(fade);
        audio.pause();
      }
    }, fadeInterval);
  }

  btn.addEventListener("click", function() {
    if (!playing) {
      fadeIn();
      icon.textContent = "⏸";
      label.textContent = "ONLY READ";
    } else {
      fadeOut();
      icon.textContent = "▶";
      label.textContent = "LISTEN + READ";
    }
    playing = !playing;
  });

 const images = document.querySelectorAll('.image-group img');
  if (images.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <span class="close">&times;</span>
      <span class="arrow left">&#10094;</span>
      <img src="">
      <span class="arrow right">&#10095;</span>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    let currentIndex = 0;

    function showImage(index) {
      const fullSrc = images[index].dataset.full || images[index].src;
      lightboxImg.src = fullSrc;
      lightbox.style.display = 'flex';
      currentIndex = index;
    }

    images.forEach((img, i) => {
      img.addEventListener('click', () => showImage(i));
    });

    lightbox.querySelector('.close').onclick = () => lightbox.style.display = 'none';
    lightbox.querySelector('.arrow.left').onclick = () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    };
    lightbox.querySelector('.arrow.right').onclick = () => {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    };

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.style.display = 'none';
    });
  }
});