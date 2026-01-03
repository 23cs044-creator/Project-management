document.addEventListener("DOMContentLoaded",()=>{
  const navLinks = document.querySelectorAll(".nav-links li a");
  navLinks.forEach(link=>{
    link.addEventListener("click",()=>{
      navLinks.forEach(l=>l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});
const navContainer = document.querySelector(".nav-container");
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "";
toggleBtn.classList.add("nav-toggle");
navContainer.insertBefore(toggleBtn, navContainer.querySelector(".nav-links"));
toggleBtn.addEventListener("click",()=>{
  navContainer.querySelector(".nav-links").classList.toggle("show");
});
