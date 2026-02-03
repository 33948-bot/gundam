'use strict';

const addEventOneElem = function (elem, type, callback) {
  if (elem instanceof NodeList) {
    elem.forEach(el => el.addEventListener(type, callback));
  } else {
    elem.addEventListener(type, callback);
  }
};

const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-navbar-link]");
const overlay = document.querySelector("[data-overlay]");

const ToggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
};

addEventOneElem(navTogglers, "click", ToggleNavbar);

const closeNavbar = function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
};

addEventOneElem(navbarLinks, "click", closeNavbar);

const header = document.querySelector("[data-header]");

const headerActive = function () {
  if (window.scrollY > 150) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
};

addEventOneElem(window, "scroll", headerActive);

let lastScrolledPos = 0;

const headerSticky = function () {
  if (lastScrolledPos >= window.scrollY) {
    header.classList.remove("header-hide");
  } else {
    header.classList.add("header-hide");
  }

  lastScrolledPos = window.scrollY;
};

addEventOneElem(window, "scroll", headerSticky);

const sections = document.querySelectorAll("[data-section]");

const sectionReveal = function () {
  sections.forEach(section => {
    if (section.getBoundingClientRect().top < window.innerHeight / 2) {
      section.classList.add("active");
    } else {
      section.classList.remove("active");
    }
  });
};

sectionReveal();
addEventOneElem(window, "scroll", sectionReveal);
