const tombolTema = document.querySelector("#btn-tema");

const updateLabelTema = () => {
  const isDark = document.body.classList.contains("dark");
  tombolTema.textContent = isDark ? "Light Mode" : "Dark Mode";
};

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  updateLabelTema();
});

const formKontak = document.querySelector("#form-kontak");
const konfirmasi = document.querySelector("#konfirmasi");

formKontak.addEventListener("submit", (event) => {
  event.preventDefault();
  let nama = document.querySelector("#name").value.trim();
  if (!nama) {
    nama = "Teman";
  }
  konfirmasi.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;
  formKontak.reset();
});

const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") {
      return;
    }
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      event.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  });
});