// LOADING
window.onload = () => {
  document.getElementById("loader").style.display = "none";
};

// MENU MOBILE
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("mobileMenu");

btn.onclick = () => {
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
};

// BUY BUTTON
document.querySelectorAll(".buy").forEach(btn => {
  btn.onclick = () => {
    const toast = document.getElementById("toast");
    toast.style.display = "block";

    setTimeout(() => {
      window.location.href = "https://discord.com/users/YOUR_USER_ID";
    }, 1000);
  };
});

// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

// BACK TO TOP
const topBtn = document.getElementById("topBtn");

window.onscroll = () => {
  topBtn.style.display = window.scrollY > 200 ? "block" : "none";
};

topBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
