let currentIndex = 0;
let images = [];

async function fetchImages() {
    try {
        const response = await fetch('/api/images');
        images = await response.json();
        
        if (images.length > 0) {
            initSlideshow();
        } else {
            console.error("Nema slika u bazi.");
        }
    } catch (error) {
        console.error("Greška pri dohvatanju slika:", error);
    }
}

function initSlideshow() {
    const container = document.querySelector('.slideshow-container');
    
    // Obriši sve stare slike sa ekrana (sprječava duplanje pri refreshu)
    document.querySelectorAll('.slide').forEach(e => e.remove());
    
    // Kreiramo slike iz baze i ubacujemo ih u kontejner
    images.forEach((img, index) => {
        const imgElement = document.createElement('img');
        imgElement.src = img.url;
        imgElement.alt = img.title;
        imgElement.classList.add('slide');
        
        // Prva slika dobija klasu 'active' da se odmah prikaže
        if (index === 0) {
            imgElement.classList.add('active');
        }
        
        // Ubacujemo na početak kontejnera (iza kontrola i teksta)
        container.prepend(imgElement);
    });
    
    currentIndex = 0;
    updateText(0);
}

function updateText(index) {
    if (images.length === 0) return;
    
    const titleElement = document.getElementById('slide-title');
    const descElement = document.getElementById('slide-desc');
    
    if (titleElement) {
        titleElement.innerText = images[index].title;
    }
    if (descElement) {
        descElement.innerText = images[index].description || '';
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    // Kruženje indeksa ako odemo van granica niza
    if (index >= images.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = images.length - 1;
    } else {
        currentIndex = index;
    }

    // Sakrij sve slike micanjem 'active' klase
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Pošto JS radi 'prepend', slike u DOM-u stoje obrnutim redoslijedom od niza.
    // Zato pronalazimo tačan element računajući unazad sa kraja.
    const targetIndex = slides.length - 1 - currentIndex;
    if (slides[targetIndex]) {
        slides[targetIndex].classList.add('active');
    }
    
    // Ažuriraj naslov i opis za trenutni indeks
    updateText(currentIndex);
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

// Ovdje vežemo klikove na dugmad
document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);

// --- LOGIKA ZA FORMU ZA DODAVANJE ---
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const statusElement = document.getElementById('upload-status');
        if (statusElement) statusElement.textContent = "Slanje u toku...";

        const formData = new FormData();
        formData.append('title', document.getElementById('titleInput').value);
        formData.append('description', document.getElementById('descInput').value);
        formData.append('image', document.getElementById('imageInput').files[0]);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                if (statusElement) statusElement.textContent = "Grad uspješno dodan lokalno!";
                uploadForm.reset();
                fetchImages(); // Osvježava slideshow sa novom slikom na kraju
            } else {
                const err = await response.json();
                if (statusElement) statusElement.textContent = "Greška: " + (err.error || 'Neuspješan upload');
            }
        } catch (error) {
            console.error('Upload error:', error);
            if (statusElement) statusElement.textContent = "Greška u komunikaciji sa serverom.";
        }
    });
}

// Pokreni povlačenje čim se učita stranica
fetchImages();