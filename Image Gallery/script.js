let currentImageIndex = 0;
let images = [];

document.querySelectorAll('.image img').forEach((img, index) => {
  img.addEventListener('click', () => {
    images = Array.from(document.querySelectorAll('.image:visible img'));
    currentImageIndex = images.indexOf(img);
    openLightbox(img.src);
  });
});

function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % images.length;
  document.getElementById('lightbox-img').src = images[currentImageIndex].src;
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
  document.getElementById('lightbox-img').src = images[currentImageIndex].src;
}

function filterImages(category) {
  const allImages = document.querySelectorAll('.gallery .image');
  allImages.forEach(img => {
    if (category === 'all' || img.classList.contains(category)) {
      img.style.display = 'block';
    } else {
      img.style.display = 'none';
    }
  });
}

Object.defineProperty(NodeList.prototype, 'visible', {
  get: function() {
    return Array.from(this).filter(el => el.style.display !== 'none');
  }
});
