// ===== DATA =====
const styles = [
  {
    name: 'BLACKWORK',
    image: 'img/blackwork.png',
    description: 'Arte em preto sólido, com formas geométricas e preenchimentos intensos. Perfeito para quem busca impacto visual.'
  },
  {
    name: 'ANIME TATTOO',
    image: 'img/anime.png',
    description: 'Tatuagens inspiradas em animes e mangás japoneses. Cores vibrantes e traços característicos do estilo oriental.'
  },
  {
    name: 'REALISMO DARK',
    image: 'img/realismodark.png',
    description: 'Realismo com temática sombria. Retratos, caveiras e elementos góticos com detalhes impressionantes.'
  },
  {
    name: 'FREEHAND',
    image: 'img/freehand.png',
    description: 'Arte feita diretamente na pele, sem stencil. Cada peça é única e flui naturalmente com o corpo.'
  }
];

const galleryImages = [
  'img/tattoo1.png',
  'img/tattoo2.png',
  'img/tattoo3.png',
  'img/tattoo4.png',
  'img/tattoo5.png',
  'img/tattoo6.png'
];

let currentGalleryIndex = 0;

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
const closeIcon = document.getElementById('closeIcon');

menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('active');
  
  if (isOpen) {
    mobileMenu.classList.remove('active');
    menuIcon.style.display = 'block';
    closeIcon.style.display = 'none';
  } else {
    mobileMenu.classList.add('active');
    menuIcon.style.display = 'none';
    closeIcon.style.display = 'block';
  }
});

// Close mobile menu when clicking a link
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    menuIcon.style.display = 'block';
    closeIcon.style.display = 'none';
  });
});

// ===== SCROLL ANIMATIONS =====
const fadeElements = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => fadeObserver.observe(el));

// ===== STYLE MODAL =====
const styleModal = document.getElementById('styleModal');
const styleModalClose = document.getElementById('styleModalClose');
const styleModalImg = document.getElementById('styleModalImg');
const styleModalTitle = document.getElementById('styleModalTitle');
const styleModalDesc = document.getElementById('styleModalDesc');
const styleModalContent = document.getElementById('styleModalContent');

document.querySelectorAll('.style-card').forEach(card => {
  card.addEventListener('click', () => {
    const index = parseInt(card.dataset.style);
    const style = styles[index];
    
    styleModalImg.src = style.image;
    styleModalImg.alt = style.name;
    styleModalTitle.textContent = style.name;
    styleModalDesc.textContent = style.description;
    
    styleModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

styleModalClose.addEventListener('click', () => {
  styleModal.classList.remove('active');
  document.body.style.overflow = '';
});

styleModal.addEventListener('click', (e) => {
  if (e.target === styleModal) {
    styleModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

styleModalContent.addEventListener('click', (e) => {
  e.stopPropagation();
});

// ===== GALLERY MODAL =====
const galleryModal = document.getElementById('galleryModal');
const galleryModalClose = document.getElementById('galleryModalClose');
const galleryModalImg = document.getElementById('galleryModalImg');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    currentGalleryIndex = parseInt(item.dataset.index);
    updateGalleryModal();
    galleryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function updateGalleryModal() {
  galleryModalImg.src = galleryImages[currentGalleryIndex];
  galleryModalImg.alt = `Trabalho ${currentGalleryIndex + 1}`;
}

galleryPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = currentGalleryIndex === 0 ? galleryImages.length - 1 : currentGalleryIndex - 1;
  updateGalleryModal();
});

galleryNext.addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = currentGalleryIndex === galleryImages.length - 1 ? 0 : currentGalleryIndex + 1;
  updateGalleryModal();
});

galleryModalClose.addEventListener('click', () => {
  galleryModal.classList.remove('active');
  document.body.style.overflow = '';
});

galleryModal.addEventListener('click', (e) => {
  if (e.target === galleryModal) {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

galleryModalImg.addEventListener('click', (e) => {
  e.stopPropagation();
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
  if (galleryModal.classList.contains('active')) {
    if (e.key === 'ArrowLeft') {
      currentGalleryIndex = currentGalleryIndex === 0 ? galleryImages.length - 1 : currentGalleryIndex - 1;
      updateGalleryModal();
    } else if (e.key === 'ArrowRight') {
      currentGalleryIndex = currentGalleryIndex === galleryImages.length - 1 ? 0 : currentGalleryIndex + 1;
      updateGalleryModal();
    } else if (e.key === 'Escape') {
      galleryModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
  
  if (styleModal.classList.contains('active') && e.key === 'Escape') {
    styleModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});
