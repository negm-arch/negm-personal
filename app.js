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
   HERO CAMERA / PARALLAX
========================================================= */

const heroWorld = document.querySelector(".hero-world");

let heroTargetX = 0;
let heroTargetY = 0;
let heroCurrentX = 0;
let heroCurrentY = 0;

window.addEventListener("mousemove", (event) => {

  heroTargetX =
    (event.clientX / window.innerWidth - .5) * 2;

  heroTargetY =
    (event.clientY / window.innerHeight - .5) * 2;

});

window.addEventListener("touchmove", (event) => {

  const touch = event.touches[0];

  if (!touch) return;

  heroTargetX =
    (touch.clientX / window.innerWidth - .5) * 2;

  heroTargetY =
    (touch.clientY / window.innerHeight - .5) * 2;

}, { passive: true });

function animateHeroCamera() {

  heroCurrentX +=
    (heroTargetX - heroCurrentX) * .045;

  heroCurrentY +=
    (heroTargetY - heroCurrentY) * .045;

  heroWorld?.style.setProperty(
    "--mx",
    `${heroCurrentX * 18}px`
  );

  heroWorld?.style.setProperty(
    "--my",
    `${heroCurrentY * 12}px`
  );

  requestAnimationFrame(animateHeroCamera);
}

animateHeroCamera();


/* =========================================================
   SCROLL BUTTON
========================================================= */

document.querySelector(
  ".hero-next"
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


/* =========================================================
   PAGE 02 — IDENTITY
========================================================= */

const identitySection = document.querySelector(".identity");

if (identitySection) {
  const identityPlan = identitySection.querySelector(".identity-plan");

  const identityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          identitySection.classList.add("active");
          identityObserver.unobserve(identitySection);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -15% 0px' }
  );

  identityObserver.observe(identitySection);

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  identitySection
    .querySelectorAll(".id-reveal")
    .forEach((el) => revealObserver.observe(el));

  /* subtle camera drift on the plan */
  let idTargetX = 0;
  let idTargetY = 0;
  let idCurrentX = 0;
  let idCurrentY = 0;

  identitySection.addEventListener("mousemove", (event) => {
    idTargetX = (event.clientX / window.innerWidth - 0.5) * -22;
    idTargetY = (event.clientY / window.innerHeight - 0.5) * -14;
  });

  identitySection.addEventListener("mouseleave", () => {
    idTargetX = 0;
    idTargetY = 0;
  });

  (function animateIdentityCamera() {
    idCurrentX += (idTargetX - idCurrentX) * 0.045;
    idCurrentY += (idTargetY - idCurrentY) * 0.045;
    if (identityPlan) {
      identityPlan.style.transform =
        `translate3d(${idCurrentX}px, ${idCurrentY}px, 0) scale(1.03)`;
    }
    requestAnimationFrame(animateIdentityCamera);
  })();
}

/* =========================================================
   PAGE 03 — WHAT CAN NEGM DO?
========================================================= */

const canSection = document.querySelector(".can");

if (canSection) {
  const canBg = canSection.querySelector(".can-bg");
  const canReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          canSection.classList.add("active");
          canObserver.unobserve(canSection);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -15% 0px' }
  );

  canObserver.observe(canSection);

  const canRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          canRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  canSection
    .querySelectorAll(".can-reveal")
    .forEach((el) => canRevealObserver.observe(el));

  const canSceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          canSceneObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  canSection
    .querySelectorAll(".can-scene")
    .forEach((el) => canSceneObserver.observe(el));

  /* subtle camera drift on the lab background */
  if (!canReduced) {
    let canTargetX = 0;
    let canTargetY = 0;
    let canCurrentX = 0;
    let canCurrentY = 0;

    canSection.addEventListener("mousemove", (event) => {
      canTargetX = (event.clientX / window.innerWidth - 0.5) * 18;
      canTargetY = (event.clientY / window.innerHeight - 0.5) * 12;
    });

    canSection.addEventListener("mouseleave", () => {
      canTargetX = 0;
      canTargetY = 0;
    });

    (function animateCanCamera() {
      canCurrentX += (canTargetX - canCurrentX) * 0.045;
      canCurrentY += (canTargetY - canCurrentY) * 0.045;
      if (canBg) {
        canBg.style.transform =
          `translate3d(${canCurrentX}px, ${canCurrentY}px, 0) scale(1.03)`;
      }
      requestAnimationFrame(animateCanCamera);
    })();
  }
}

/* =========================================================
   PAGE 04 — PROOF OF WORK
========================================================= */

const proofSection = document.querySelector(".proof");

if (proofSection) {
  const proofBg = proofSection.querySelector(".proof-bg");
  const proofReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const proofObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          proofSection.classList.add("active");
          proofObserver.unobserve(proofSection);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -15% 0px' }
  );

  proofObserver.observe(proofSection);

  const proofRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          proofRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  proofSection
    .querySelectorAll(".proof-reveal")
    .forEach((el) => proofRevealObserver.observe(el));

  const proofSceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          proofSceneObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  proofSection
    .querySelectorAll(".proof-scene")
    .forEach((el) => proofSceneObserver.observe(el));

  /* subtle camera drift on the blueprint background */
  if (!proofReduced) {
    let proofTargetX = 0;
    let proofTargetY = 0;
    let proofCurrentX = 0;
    let proofCurrentY = 0;

    proofSection.addEventListener("mousemove", (event) => {
      proofTargetX = (event.clientX / window.innerWidth - 0.5) * 18;
      proofTargetY = (event.clientY / window.innerHeight - 0.5) * 12;
    });

    proofSection.addEventListener("mouseleave", () => {
      proofTargetX = 0;
      proofTargetY = 0;
    });

    (function animateProofCamera() {
      proofCurrentX += (proofTargetX - proofCurrentX) * 0.045;
      proofCurrentY += (proofTargetY - proofCurrentY) * 0.045;
      if (proofBg) {
        proofBg.style.transform =
          `translate3d(${proofCurrentX}px, ${proofCurrentY}px, 0) scale(1.03)`;
      }
      requestAnimationFrame(animateProofCamera);
    })();
  }
}

/* =========================================================
   PAGE 05 — IMPACT / WORK / EDITING
========================================================= */

const impactSection = document.querySelector(".impact");

if (impactSection) {
  const impactBg = impactSection.querySelector(".impact-bg");
  const impactReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const impactObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          impactSection.classList.add("active");
          impactObserver.unobserve(impactSection);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -15% 0px' }
  );

  impactObserver.observe(impactSection);

  const impactRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          impactRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  impactSection
    .querySelectorAll(".impact-reveal")
    .forEach((el) => impactRevealObserver.observe(el));

  const impactSceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          impactSceneObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  impactSection
    .querySelectorAll(".impact-num, .impact-work, .impact-edit")
    .forEach((el) => impactSceneObserver.observe(el));

  /* subtle camera drift on the data-space background */
  if (!impactReduced) {
    let impactTargetX = 0;
    let impactTargetY = 0;
    let impactCurrentX = 0;
    let impactCurrentY = 0;

    impactSection.addEventListener("mousemove", (event) => {
      impactTargetX = (event.clientX / window.innerWidth - 0.5) * 18;
      impactTargetY = (event.clientY / window.innerHeight - 0.5) * 12;
    });

    impactSection.addEventListener("mouseleave", () => {
      impactTargetX = 0;
      impactTargetY = 0;
    });

    (function animateImpactCamera() {
      impactCurrentX += (impactTargetX - impactCurrentX) * 0.045;
      impactCurrentY += (impactTargetY - impactCurrentY) * 0.045;
      if (impactBg) {
        impactBg.style.transform =
          `translate3d(${impactCurrentX}px, ${impactCurrentY}px, 0) scale(1.03)`;
      }
      requestAnimationFrame(animateImpactCamera);
    })();
  }
}

/* =========================================================
   PAGE 06 — VIDEO / MEDIA
========================================================= */

const mediaSection = document.querySelector(".media");

if (mediaSection) {
  const mediaBg = mediaSection.querySelector(".media-bg");
  const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const mediaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          mediaSection.classList.add("active");
          mediaObserver.unobserve(mediaSection);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -15% 0px' }
  );

  mediaObserver.observe(mediaSection);

  const mediaRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          mediaRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  mediaSection
    .querySelectorAll(".media-reveal")
    .forEach((el) => mediaRevealObserver.observe(el));

  const mediaSceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          mediaSceneObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  mediaSection
    .querySelectorAll(".media-scene")
    .forEach((el) => mediaSceneObserver.observe(el));

  /* subtle camera drift on the editing-room background */
  if (!mediaReduced) {
    let mediaTargetX = 0;
    let mediaTargetY = 0;
    let mediaCurrentX = 0;
    let mediaCurrentY = 0;

    mediaSection.addEventListener("mousemove", (event) => {
      mediaTargetX = (event.clientX / window.innerWidth - 0.5) * 18;
      mediaTargetY = (event.clientY / window.innerHeight - 0.5) * 12;
    });

    mediaSection.addEventListener("mouseleave", () => {
      mediaTargetX = 0;
      mediaTargetY = 0;
    });

    (function animateMediaCamera() {
      mediaCurrentX += (mediaTargetX - mediaCurrentX) * 0.045;
      mediaCurrentY += (mediaTargetY - mediaCurrentY) * 0.045;
      if (mediaBg) {
        mediaBg.style.transform =
          `translate3d(${mediaCurrentX}px, ${mediaCurrentY}px, 0) scale(1.03)`;
      }
      requestAnimationFrame(animateMediaCamera);
    })();
  }
}

/* =========================================================
   PAGE 07 — THE FINAL CINEMATIC CLOSING
========================================================= */

const finalSection = document.querySelector(".final");

if (finalSection) {
  const finalRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          finalRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  finalSection
    .querySelectorAll(".final-reveal")
    .forEach((el) => finalRevealObserver.observe(el));

  const finalSceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          finalSceneObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  finalSection
    .querySelectorAll(".final-scene")
    .forEach((el) => finalSceneObserver.observe(el));
}
