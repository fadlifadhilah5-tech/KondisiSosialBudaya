// Fitur Interaktif: Lightbox Galeri (Zoom Gambar)
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("img01");
    const closeBtn = document.getElementsByClassName("close")[0];
    const galleryImages = document.querySelectorAll('.gallery-img');

    if(modal && galleryImages) {
        galleryImages.forEach(img => {
            img.addEventListener('click', function() {
                modal.style.display = "flex";
                modalImg.src = this.src;
            });
        });

        closeBtn.addEventListener('click', () => modal.style.display = "none");
        modal.addEventListener('click', (e) => {
            if(e.target === modal) modal.style.display = "none";
        });
    }
});