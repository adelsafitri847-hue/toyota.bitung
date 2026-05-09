

// =========================
// script.js
// =========================

// MENU MOBILE

// MENU MOBILE

const menuToggle =
document.getElementById("menu-toggle");

const menu =
document.getElementById("menu");

menuToggle.addEventListener("click", () => {

  menu.classList.toggle("active");

});

// ACTIVE NAVBAR

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
    section.offsetTop - 150;

    const sectionHeight =
    section.offsetHeight;

    if(
      pageYOffset >= sectionTop &&
      pageYOffset < sectionTop + sectionHeight
    ){

      current =
      section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(
      link.getAttribute("href") ===
      "#" + current
    ){

      link.classList.add("active");

    }

  });

});

// CLOSE MENU

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    menu.classList.remove("active");

  });

});

// SLIDER BANNER

const banners = [
  "banner1.jpg",
  "banner2.jpg",
  "banner3.jpg"
];

let currentBanner = 0;

setInterval(() => {

  currentBanner++;

  if(currentBanner >= banners.length){

    currentBanner = 0;

  }

  document.getElementById("banner").src =
  banners[currentBanner];

}, 4000);

// BELI

function beli(mobil){

  let nomor =
  "62895327715278";

  let pesan =
  "Halo Astrido Toyota, saya tertarik dengan mobil " +
  mobil;

  window.open(
    "https://wa.me/" +
    nomor +
    "?text=" +
    encodeURIComponent(pesan),
    "_blank"
  );

}

// REVIEW FORM

const reviewForm =
document.getElementById("reviewForm");

const reviewContainer =
document.getElementById("reviewContainer");

reviewForm.addEventListener("submit", function(e){

  e.preventDefault();

  const nama =
  document.getElementById("nama").value;

  const komentar =
  document.getElementById("komentar").value;

  const reviewBaru =
  document.createElement("div");

  reviewBaru.classList.add("review-card");

  reviewBaru.innerHTML = `

    <img src="banner1.jpg">

    <h3>${nama}</h3>

    <div class="bintang">
      ⭐⭐⭐⭐⭐
    </div>

    <p>${komentar}</p>

  `;

  reviewContainer.prepend(reviewBaru);

  reviewForm.reset();

});

// TOP BUTTON

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.style.display = "block";

  }else{

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top:0,
    behavior:"smooth"

  });

});