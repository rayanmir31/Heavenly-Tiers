function loadNavbar() {
  fetch("navbar.html") // navbar file ko load karo
    .then(response => response.text())
    .then(data => {
      document.getElementById("navbar-placeholder").innerHTML = data;
    })
    .catch(error => console.error("Navbar load error:", error));
}


function loadFooter() {
  document.write(`
    <footer class="bg-dark text-light pt-5 pb-3 mt-5">
      <div class="container">
        <div class="row text-center text-md-start">

          <!-- Logo & About -->
          <div class="col-md-4 mb-4">
            <img src="./heavenly tiers images/logo.png" alt="Heavenly Tiers Logo" width="100" class="mb-3">
            <p>
              Heavenly Tiers creates delightful cakes and sweets made with love, 
              perfect for every occasion. Taste the difference in every bite.
            </p>
          </div>

          <!-- Quick Links -->
          <div class="col-md-4 mb-4">
            <h5 class="fw-bold">Quick Links</h5>
            <ul class="list-unstyled">
              <li><a href="index.html" class="text-light text-decoration-none">Home</a></li>
              <li><a href="About.html" class="text-light text-decoration-none">About Us</a></li>
              <li><a href="Gallery.html" class="text-light text-decoration-none">Gallery</a></li>
              <li><a href="prices.html" class="text-light text-decoration-none">Prices</a></li>
              <li><a href="contact.html" class="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          <!-- Social Links -->
          <div class="col-md-4 mb-4">
            <h5 class="fw-bold">Follow Us</h5>
            <a href="https://www.facebook.com/share/171DaLrmYK/" target="_blank" class="text-light me-3 fs-4">
              <i class="fab fa-facebook"></i>
            </a>
            <a href="https://www.instagram.com/heavenly_tiers?igsh=ZTBudzlhc2Jxb2I=" target="_blank" class="text-light fs-4">
              <i class="fab fa-instagram"></i>
            </a>
          </div>

        </div>
        <hr class="border-light">
        <p class="text-center mb-0">&copy; 2025 Heavenly Tiers. All Rights Reserved.</p>
      </div>
    </footer>
  `);
}
















//JavaScript (place before </body>) -->

  document.querySelectorAll('.menu-img').forEach(img => {
    img.addEventListener('click', function() {
      const modalImg = document.getElementById('modalImage');
      modalImg.src = this.src;
      const modal = new bootstrap.Modal(document.getElementById('imageModal'));
      modal.show();
    });
  });





