/* =========================
   1. NAVBAR SCROLL EFFECT
========================= */
window.addEventListener('scroll', function () {
    const nav = document.querySelector('nav');

    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.padding = '10px 10%';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.9)';
        nav.style.padding = '20px 10%';
    }
});


/* =========================
   2. CARD ANIMATION (SCROLL)
========================= */
const cardElements = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

cardElements.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});


/* =========================
   3. DARK MODE TOGGLE
========================= */
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');

// load theme dari localStorage
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') toggleSwitch.checked = true;
}

toggleSwitch.addEventListener('change', function (e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});


/* =========================
   4. IMAGE MODAL
========================= */
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("caption");
const galleryImages = document.querySelectorAll('.card img');
const closeBtn = document.querySelector('.close');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = "block";
        modalImg.src = img.src;
        captionText.innerHTML = img.alt;
    });
});

// tombol close
closeBtn.onclick = () => {
    modal.style.display = "none";
};

// klik di luar gambar
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
