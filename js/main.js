import { PROFILE_DATA, SKILLS_DATA, PROJECTS_DATA, CERTIFICATES_DATA } from "./data/portfolioData.js";
import { initStarfield } from "./modules/starfield.js";
import { initTyping } from "./modules/typing.js";
import { initCertificateCarousel } from "./modules/carousel3d.js";
import { initProjectModal } from "./modules/projectModal.js";
import {
  renderSkills,
  renderProjects,
  initHeroParallax,
  initScrollObservers,
  initMobileNav
} from "./modules/interactions.js";

document.addEventListener("DOMContentLoaded", () => {
  initStarfield("cosmos-canvas");
  initTyping("typed-role", PROFILE_DATA.roles);

  const videoModal = initProjectModal();
  renderSkills(SKILLS_DATA);
  renderProjects(PROJECTS_DATA, videoModal);
  initCertificateCarousel(CERTIFICATES_DATA);

  initHeroParallax();
  initScrollObservers();
  initMobileNav();
});
