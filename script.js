// Contoh menggunakan jQuery untuk smooth scroll
$(document).ready(function(){
  $("a").on('click', function(event) {
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800);
    }
  });
});

$(document).ready(function(){
    // Menangkap klik pada semua link yang diawali dengan #
    $('a[href^="#"]').on('click', function(event) {
        
        // Pastikan hash (#) memiliki nilai
        var target = $(this.getAttribute('href'));
        
        if( target.length ) {
            event.preventDefault();
            
            // Animasi scroll
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70 // -70 agar tidak tertutup Navbar yang sticky
            }, 1000); // 1000ms = 1 detik durasi scroll-nya
        }
    });
});