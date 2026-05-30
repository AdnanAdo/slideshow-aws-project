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
    
    images.forEach((img, index) => {
        const imgElement = document.createElement('img');
        imgElement.src = img.url;
        imgElement.alt = img.title;
        imgElement.classList.add('slide');
        if (index === 0) imgElement.classList.add('active');
        container.prepend(imgElement);
    });
	updateText(0);
}

function updateText(index) {
	const titleElement = document.getElementById('slide-title');
	const descElement = document.getElementById('slide-desc');
	
	if (titleElement) {
		titleElement.innerText = images[index].title;
	}
	if (descElement && images[index].description) {
        descElement.innerText = images[index].description;
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    updateText(index);
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showSlide(currentIndex);
}

document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);

fetchImages();
