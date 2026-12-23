/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


/* Tutup menu setelah memilih navigasi */

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


/* =========================
   SEARCH AND FILTER
========================= */

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-btn");

const serviceCards = document.querySelectorAll(".service-card");

const resetButton = document.getElementById("resetButton");

const emptyMessage = document.getElementById("emptyMessage");

let activeCategory = "semua";


function filterServices() {

    const keyword = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    serviceCards.forEach(function(card) {

        const category = card.dataset.category;

        const content = card.textContent.toLowerCase();

        const matchCategory =
            activeCategory === "semua" ||
            category === activeCategory;

        const matchSearch = content.includes(keyword);

        if (matchCategory && matchSearch) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    emptyMessage.style.display =
        visibleCount === 0 ? "block" : "none";

}


/* Pencarian */

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    filterServices();

});


/* Pencarian langsung saat mengetik */

searchInput.addEventListener("input", filterServices);


/* Filter kategori */

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        filterServices();

    });

});


/* Reset */

resetButton.addEventListener("click", function() {

    searchInput.value = "";

    activeCategory = "semua";

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === "semua") {
            button.classList.add("active");
        }

    });

    filterServices();

});


/* =========================
   FORM VALIDATION
========================= */

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();

    const email = document.getElementById("email").value.trim();

    const topik = document.getElementById("topik").value;

    const pesan = document.getElementById("pesan").value.trim();


    /* Validasi nama */

    if (nama.length < 3) {

        formMessage.style.color = "#DC2626";

        formMessage.textContent =
            "Nama harus terdiri dari minimal 3 karakter.";

        return;

    }


    /* Validasi email */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.style.color = "#DC2626";

        formMessage.textContent =
            "Masukkan alamat email yang valid.";

        return;

    }


    /* Validasi topik */

    if (topik === "") {

        formMessage.style.color = "#DC2626";

        formMessage.textContent =
            "Silakan pilih topik layanan.";

        return;

    }


    /* Validasi pesan */

    if (pesan.length < 10) {

        formMessage.style.color = "#DC2626";

        formMessage.textContent =
            "Pesan minimal terdiri dari 10 karakter.";

        return;

    }


    /* Berhasil */

    formMessage.style.color = "#15803D";

    formMessage.textContent =
        "Formulir berhasil divalidasi! Contoh ini belum mengirim data ke server.";

    contactForm.reset();

});