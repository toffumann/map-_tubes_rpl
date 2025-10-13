document.addEventListener("DOMContentLoaded", function () {
  // Ambil elemen
  let lastScroll = 0;

  const mapLink = document.getElementById("mapLink");
  const mapOverlay = document.getElementById("mapOverlay");
  const homeLink = document.getElementById("homeLink");
  const topLink = document.getElementById("topLink");
  const lihatLink = document.getElementById("lihatBengkelSekarang");
  
  const header = document.querySelector("header");
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapse = document.querySelector('.navbar-collapse');

  // Inisialisasi Leaflet Map (map tetap jalan di bawah overlay)
  const map = L.map("map").setView([-0.900220, 119.878139], 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
  }).addTo(map);

  // Tambahkan marker contoh
  const lokasi = [
    { nama: "Surya Motor Variasi Palu", kordinat:[-0.8923774189088649, 119.8684640892647] },
    { nama: "Bengkel Citra Utama", kordinat:[-0.8923586536971455, 119.86786089989468] },
    { nama: "Toko Hanoman Motor", kordinat:[-0.8922182320207769, 119.86880619415113] },
    { nama: "Toko BENKMOR", kordinat:[-0.8921087993663629, 119.8679668918653]},
    { nama: "Citra Indo Motor", kordinat:[-0.8918348081117667, 119.88185953255477]},
    { nama: "Castrol Bike Point - Sigma Motor", kordinat:[-0.8882590120200993, 119.88547898110444]},
    { nama: "Ariska Motor Palu", kordinat:[-0.8885297285255843, 119.88557717495294]},
    { nama: "Bengkel Berkat Makmor Jaya Motor", kordinat:[-0.8887585061268908, 119.88562887591794]},
    { nama: "Keyshi Kemala Motor", kordinat:[-0.8900452020284725, 119.88584832966876]},
    { nama: "Bengkel Motor Lagarutu", kordinat:[-0.8896056533997176, 119.88989961571329]},
    { nama: "auto sigma motor", kordinat:[-0.8843651514006281, 119.87943794612809]},
    { nama: "HAMZAH MOTOR", kordinat:[-0.8832811769371121, 119.87854509734302]},
    { nama: "BENGKEL INTAN BELAWA MOTOR", kordinat:[-0.8819836007703556, 119.87686027044813]},
    { nama: "Rumah Ban Motor Palu", kordinat:[-0.8427246244244143, 119.88788586726113]},
    { nama: "Tondo MX motor", kordinat:[-0.8456410187004413, 119.88289051237331]},
    { nama: "Ardya Motor Palu, Tondo", kordinat:[-0.8465333730727325, 119.88263955288907]},
    { nama: "Bengkel FJM Motor Klinik Injeksi", kordinat:[-0.848545813246734, 119.88745846244889]},
    { nama: "Bengkel mujur", kordinat:[-0.8484871485878256, 119.88726890988106]},
    { nama: "Famo Tambarana", kordinat:[-0.8506608400110804, 119.88309699768074]},
    { nama: "Van Jaya Motor 2", kordinat:[-0.8507573888905062, 119.88312113756076]},
    { nama: "Toko KENOA JAYA", kordinat:[-0.8528598261587907, 119.8832977090528]},
    { nama: "Bengkel TITAN MOTOR", kordinat:[-0.8388324696953448, 119.88340115745662]},
    { nama: "Bengkel Mahasiswa", kordinat:[-0.8395573534298035, 119.88343127290666]},
    { nama: "BENGKEL ARDI MOTOR", kordinat:[-0.8430200611898964, 119.89030659157271]},
    { nama: "Bengkel indriani", kordinat:[-0.8639016116713787, 119.87954029264874]},
    { nama: "Bengkel Afra", kordinat:[-0.8838932767931479, 119.88655708469395]},
    { nama: "RADJA AUTO WHEEL", kordinat:[-0.8836944877231089, 119.88652140491257]},
    { nama: "BENGKEL MOTOR S. PARMAN", kordinat:[-0.8884503687217286, 119.87849520338143]},
    { nama: "Bengkel Audiba Jaya Motor", kordinat:[-0.8433626008591539, 119.88847283469302]},
    { nama: "Bengkel Asking Motor 1", kordinat:[-0.8434105474526528, 119.89761721281391]}
  ];

  lokasi.forEach(tempat => {
    L.marker(tempat.kordinat).addTo(map).bindPopup(tempat.nama);
  });

  // Tambah geocoder
  L.Control.geocoder().addTo(map);

  // Routing control
  L.Routing.control({
    waypoints: [],
    routeWhileDragging: true
  }).addTo(map);

  // Klik nav "Map" → overlay hilang + scroll smooth
  mapLink.addEventListener("click", function (e) {
    e.preventDefault();
    mapOverlay.style.display = "none";  // hilangkan overlay
    mapOverlay.classList.add("hidden");
    document.querySelector("#mapSection").scrollIntoView({ behavior: "smooth" });
    map.invalidateSize(); // refresh ukuran map
  });

  // Klik nav "Home" → overlay muncul lagi
  homeLink.addEventListener("click", function (e) {
   e.preventDefault();
   mapOverlay.style.display = "flex"; // munculkan overlay (gunakan flex biar tetap center)
   mapOverlay.classList.remove("hidden");
   document.querySelector("#home").scrollIntoView({ behavior: "smooth" });
  });

  topLink.addEventListener("click", function (e) {
   e.preventDefault();
   mapOverlay.style.display = "flex"; // munculkan overlay (gunakan flex biar tetap center)
   mapOverlay.classList.remove("hidden");
   document.querySelector("#mapOverlay").scrollIntoView({ behavior: "smooth" });
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
      if (bsCollapse) {
        bsCollapse.hide(); // Tutup menu
      }
    });
  })

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll) {
      // Scroll ke bawah -> sembunyikan navbar
      header.classList.add("hide");
    } else {
      // Scroll ke atas -> tampilkan navbar
      header.classList.remove("hide");
    }

    lastScroll = currentScroll;
  });
});
