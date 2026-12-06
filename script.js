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

// Materi Baru: Fetch API & Display Data
const tampilkanDataAPI = async () => {
  const apiContainer = document.querySelector("#api-container");
  const apiError = document.querySelector("#api-error");

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Gagal mengambil data dari server");
    }

    const users = await response.json();
    const daftarUser = users.slice(0, 6);

    daftarUser.forEach((user) => {
      const card = document.createElement("div");
      card.classList.add("api-card");

      const nama = document.createElement("h3");
      nama.textContent = user.name;

      const email = document.createElement("p");
      email.textContent = `Email: ${user.email}`;

      const perusahaan = document.createElement("p");
      perusahaan.textContent = `Perusahaan: ${user.company.name}`;

      card.appendChild(nama);
      card.appendChild(email);
      card.appendChild(perusahaan);

      apiContainer.appendChild(card);
    });
  } catch (error) {
    apiError.textContent = "Maaf, data gagal dimuat";
  }
};

tampilkanDataAPI();