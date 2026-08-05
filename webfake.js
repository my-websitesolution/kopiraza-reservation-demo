const hamburger = document.querySelector(".hamburger");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

hamburger.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navbar.classList.remove("active");
  });
});

function kirimWA() {
  const nama = document.getElementById("nama").value;
  const jam = document.getElementById("jam").value;
  const jumlah = document.getElementById("jumlah").value;
  const menu = document.getElementById("pesanMenu").value;
  const tanggalInput = document.getElementById("tanggal").value;

  const bulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const [tahun, bulanAngka, hari] = tanggalInput.split("-");

  const tanggal = `${hari} ${bulan[parseInt(bulanAngka) - 1]} ${tahun}`;

  const Nama = document.getElementById("Nama");
  const Tanggal = document.getElementById("Tanggal");
  const Jam = document.getElementById("Jam");
  const Jumlah = document.getElementById("Jumlah");
  const Menu = document.getElementById("Menu");

  if (!nama) {
    Nama.textContent = "Nama wajib diisi.";
    return;
  }

  if (!tanggalInput) {
    Tanggal.textContent = "Tanggal wajib dipilih.";
    return;
  }

  if (!jam) {
    Jam.textContent = "Jam wajib dipilih.";
    return;
  }

  if (!jumlah) {
    Jumlah.textContent = "Jumlah orang wajib diisi.";
    return;
  }

  if (!menu) {
    Menu.textContent = "Menu wajib diisi.";
    return;
  }

  const nomor = "6283849956173";

  const pesan = `Halo KOPIRAZA, Saya ingin reservasi dengan detail berikut.

Nama: ${nama}
Tanggal: ${tanggal}
Jam: ${jam}
Jumlah Orang: ${jumlah}
Menu: ${menu}

Terima kasih.`;

  const url = `https://wa.me/${nomor}?text=
  ${encodeURIComponent(pesan)}`;

  window.open(url, "_blank");
}
