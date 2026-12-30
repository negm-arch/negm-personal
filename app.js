/* =========================================================
   NEGM — AHMED FAREED
   Visual CV Experience
========================================================= */

document.documentElement.style.setProperty("--mx", 0);
document.documentElement.style.setProperty("--my", 0);

const intro = document.getElementById("intro");
const site = document.getElementById("site");
const skipIntro = document.getElementById("skipIntro");

document.body.classList.add("intro-active");


/* =========================================================
   INTRO CONTROL
========================================================= */

function enterSite() {
  if (!intro) return;

  intro.classList.add("hidden");

  document.body.classList.remove("intro-active");

  requestAnimationFrame(() => {
    site.classList.add("ready");
  });
}


/*
  Intro timeline:
  0–3s     architectural construction
  3–5s     beam + N
  5–12s    N meanings
  12–14s   NEGM
  14–16s   Ahmed Fareed
  16.5s    enter website
*/

const introTimer = setTimeout(() => {
  enterSite();
}, 16800);


/* Skip */

skipIntro?.addEventListener("click", () => {
  clearTimeout(introTimer);

  intro.style.transition =
    "opacity .7s cubic-bezier(.16,1,.3,1)";

  enterSite();
});


/* =========================================================
   MOUSE PARALLAX
========================================================= */

let targetX = 0;
let targetY = 0;

let currentX = 0;
let currentY = 0;

window.addEventListener("mousemove", (event) => {

  targetX =
    (event.clientX / window.innerWidth - .5) * 2;

  targetY =
    (event.clientY / window.innerHeight - .5) * 2;

});


function animateParallax() {

  currentX +=
    (targetX - currentX) * .035;

  currentY +=
    (targetY - currentY) * .035;

  document.documentElement.style.setProperty(
    "--mx",
    currentX
  );

  document.documentElement.style.setProperty(
    "--my",
    currentY
  );

  requestAnimationFrame(animateParallax);
}

animateParallax();


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealItems = document.querySelectorAll(
  ".section-title, .section-heading, .project, .skills-list > div"
);

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (!entry.isIntersecting) return;

      entry.target.style.opacity = "1";
      entry.target.style.transform =
        "translate3d(0,0,0)";

      observer.unobserve(entry.target);

    });

  },
  {
    threshold: .12
  }
);


revealItems.forEach((item) => {

  item.style.opacity = "0";

  item.style.transform =
    "translate3d(0,50px,0)";

  item.style.transition =
    "opacity 1s cubic-bezier(.16,1,.3,1), " +
    "transform 1s cubic-bezier(.16,1,.3,1)";

  observer.observe(item);

});


/* =========================================================
   ACTIVE NAV
========================================================= */

const navLinks =
  document.querySelectorAll(".nav-links a");

const sections =
  document.querySelectorAll("main section[id]");


const sectionObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.remove("active");
      });

      const active =
        document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );

      active?.classList.add("active");

    });

  },
  {
    threshold: .5
  }
);


sections.forEach((section) => {
  sectionObserver.observe(section);
});


/* =========================================================
   PROJECT HOVER LIGHT
========================================================= */

document.querySelectorAll(".project").forEach((project) => {

  project.addEventListener("mousemove", (event) => {

    const rect =
      project.getBoundingClientRect();

    const x =
      event.clientX - rect.left;

    project.style.setProperty(
      "--hover-x",
      `${x}px`
    );

  });

});


/* =========================================================
   SCROLL BUTTON
========================================================= */

document.querySelector(
  ".scroll-indicator"
)?.addEventListener("click", () => {

  document.querySelector("#about")
    ?.scrollIntoView({
      behavior: "smooth"
    });

});


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    enterSite();
  }

});
