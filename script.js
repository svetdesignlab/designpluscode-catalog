/* =========================================
   ДИЗАЙНПЛЮСКОД
   Логика сайта
========================================= */


/* =========================================
   НАСТРОЙКИ САЙТА
========================================= */

const SITE_CONFIG = {
  contactEmail: ""
};


/*
  КАТАЛОГ ПРОЕКТОВ

  category:
  landing / corporate / shop / blog / services / apps

  demoUrl:
  ссылка на опубликованный сайт.

  Если ссылки пока нет, кнопка просмотра
  будет отображаться неактивной.
*/


const projects = [

  {
    id: 1,
    title: "СОСТАВ — платформа талантов",
    category: "landing",
    categoryName: "Лендинг",
    type: "Одностраничный сайт",
    status: "Готово",

    description:
      "Концептуальный сайт платформы подбора специалистов для работодателей и соискателей, формирования команд и развития бизнеса.",

    previewTitle: "СИЛЬНЫЙ<br>СОСТАВ",
    previewLabel: "ПЛАТФОРМА ТАЛАНТОВ",
    previewClass: "services",

    image: "images/sostav.png",
    imageAlt: "images/sostav1a.png",

    demoUrl: "https://svetdesignlab.github.io/sostav-platform/"
  },

  {
    id: 2,
    title: "ЗЕРНО — авторская кофейня",
    category: "landing",
    categoryName: "Лендинг",
    type: "Одностраничный сайт",
    status: "Готово",

    description:
      "Концептуальный сайт авторской кофейни. Кофейное меню, авторские напитки и атмосфера заведения в единой визуальной концепции.",

    previewTitle: "АВТОРСКИЙ<br>КОФЕ",
    previewLabel: "КОФЕЙНЯ ЗЕРНО",
    previewClass: "services",

    image: "images/zerno.png",

    demoUrl: "https://svetdesignlab.github.io/ZERNO"
  },

  {
    id: 3,
    title: "СЕВЕРНЫЙ КВАРТАЛ",
    category: "landing",
    categoryName: "Лендинг",
    type: "Одностраничный сайт",
    status: "Готово",

    description:
      "Концептуальный сайт городского квартала. Архитектура, пространства и современная городская среда в единой визуальной концепции.",

    previewTitle: "ГОРОДСКОЙ<br>КВАРТАЛ",
    previewLabel: "СЕВЕРНЫЙ КВАРТАЛ",
    previewClass: "construction",

    image: "images/sever-store.png",

    demoUrl: "https://svetdesignlab.github.io/sever-store/"
  },

  {
    id: 4,
    title: "ЛАД — личные финансы",
    category: "apps",
    categoryName: "Веб-приложение",
    type: "Цифровой инструмент",
    status: "Готово",

    description:
      "Концепция цифрового сервиса для управления бюджетом, планирования расходов, отслеживания финансовых целей и контроля личных финансов.",

    previewTitle: "ФИНАНСЫ<br>ПОД КОНТРОЛЕМ",
    previewLabel: "СЕРВИС ЛАД",
    previewClass: "app",

    image: "images/lad.png",

    demoUrl: "https://lad.designpluscode.ru/"
  },

  {
    id: 5,
    title: "Метрика — маркетинг и аналитика",
    category: "apps",
    categoryName: "Веб-приложение",
    type: "Цифровой инструмент",
    status: "Готово",

    description:
      "Концепция платформы для планирования рекламных кампаний, управления бюджетами, аналитики и оценки эффективности маркетинга.",

    previewTitle: "МАРКЕТИНГ<br>В ЦИФРАХ",
    previewLabel: "ПЛАТФОРМА МЕТРИКА",
    previewClass: "app",

    image: "images/marketing-analytics.png",

    demoUrl: "https://marketing-analytics.designpluscode.ru/"
  },

  {
    id: 6,
    title: "НОЁЛ — праздничный декор",
    category: "shop",
    categoryName: "Интернет-магазин",
    type: "Каталог товаров",
    status: "Готово",

    description:
      "Сайт праздничного магазина с авторской визуальной концепцией, сезонными коллекциями и адаптивным дизайном.",

    previewTitle: "ПРАЗДНИК<br>В ДЕТАЛЯХ",
    previewLabel: "МАГАЗИН НОЁЛ",
    previewClass: "shop",

    image: "images/noel.png",

    demoUrl: "https://noel.designpluscode.ru/"
  },

  {
    id: 7,
    title: "Информационный портал",
    category: "blog",
    categoryName: "Блог и медиа",
    type: "Информационный сайт",
    status: "Дизайн-концепция",

    description:
      "Концепция информационного проекта с публикациями, тематическими разделами и удобной навигацией.",

    previewTitle: "ИДЕИ<br>И ИСТОРИИ",
    previewLabel: "ИНФОРМАЦИОННЫЙ ПОРТАЛ",
    previewClass: "blog",

    demoUrl: ""
  },

  {
    id: 8,
    title: "Сайт студии услуг",
    category: "landing",
    categoryName: "Лендинг",
    type: "Одностраничный сайт",
    status: "Дизайн-концепция",

    description:
      "Концепция посадочной страницы для студии с презентацией предложений, преимуществ и контактной формы.",

    previewTitle: "СОЗДАВАЙТЕ<br>НОВОЕ",
    previewLabel: "СТУДИЯ УСЛУГ",
    previewClass: "services",

    demoUrl: ""
  },

  {
    id: 9,
    title: "Сервис для бизнеса",
    category: "apps",
    categoryName: "Веб-приложение",
    type: "Цифровой инструмент",
    status: "Дизайн-концепция",

    description:
      "Концепция интерфейса цифрового инструмента для решения рабочих задач бизнеса.",

    previewTitle: "УПРАВЛЯЙТЕ<br>ПРОСТО",
    previewLabel: "СЕРВИС ДЛЯ БИЗНЕСА",
    previewClass: "app",

    demoUrl: ""
  }

];



/* =========================================
   ЭЛЕМЕНТЫ СТРАНИЦЫ
========================================= */

const projectsGrid = document.getElementById("projectsGrid");
const catalogFilters = document.getElementById("catalogFilters");
const catalogSearch = document.getElementById("catalogSearch");
const catalogEmpty = document.getElementById("catalogEmpty");

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalVisual = document.getElementById("modalVisual");
const modalMeta = document.getElementById("modalMeta");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

const modalType = document.getElementById("modalType");
const modalStatus = document.getElementById("modalStatus");

const modalOrder = document.getElementById("modalOrder");
const modalDemo = document.getElementById("modalDemo");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const contactForm = document.getElementById("contactForm");
const formNotice = document.getElementById("formNotice");



/* =========================================
   СОСТОЯНИЕ КАТАЛОГА
========================================= */

let activeFilter = "all";
let searchQuery = "";



/* =========================================
   ПРЕДПРОСМОТР ПРОЕКТА
========================================= */

function createProjectPreview(project) {

  if (project.image) {

    return `
      <div class="project-preview project-preview--photo project-preview--${project.previewClass}">
        <img
          class="project-preview__image"
          src="${project.image}"
          alt="${project.title}"
          loading="lazy"
        >
      </div>
    `;

  }

  return `
    <div class="project-preview project-preview--${project.previewClass}">

      <div class="preview-browser">

        <div class="preview-browser__bar">
          <i></i>
          <i></i>
          <i></i>
        </div>

        <div class="preview-browser__body">

          <div class="preview-tag">
            ${project.previewLabel}
          </div>

          <div class="preview-title">
            ${project.previewTitle}
          </div>

          <div class="preview-lines"></div>

          <div class="preview-lines preview-lines--short"></div>

          <div class="preview-tiles">
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </div>

    </div>
  `;

}


/* =========================================
   КАРТОЧКА ПРОЕКТА
========================================= */

function createProjectCard(project) {

  const hasDemo = Boolean(project.demoUrl);

  return `
    <article class="project-card" data-project-id="${project.id}">

      <div class="project-card__visual">

        ${createProjectPreview(project)}

        <span class="project-card__status">
          ${project.status}
        </span>

      </div>


      <div class="project-card__body">

        <div class="project-card__category">
          ${project.categoryName}
        </div>

        <h3>${project.title}</h3>

        <p class="project-card__description">
          ${project.description}
        </p>


        <div class="project-card__bottom">

          <span class="project-card__type">
            ${project.type}
          </span>


          <div class="project-card__actions">

            <button
              type="button"
              class="project-card__button project-card__button--primary"
              data-open-project="${project.id}"
            >
              Подробнее ↗
            </button>


            <button
              type="button"
              class="project-card__button"
              data-open-demo="${project.id}"
              ${hasDemo ? "" : "disabled"}
              ${hasDemo ? "" : 'title="Демонстрация пока не опубликована"'}
            >
              Смотреть сайт ↗
            </button>

          </div>

        </div>

      </div>

    </article>
  `;

}



/* =========================================
   ОТОБРАЖЕНИЕ КАТАЛОГА
========================================= */

function renderProjects() {

  if (!projectsGrid) return;

  const filteredProjects = projects.filter((project) => {

    const matchesCategory =
      activeFilter === "all" ||
      project.category === activeFilter;


    const searchableText = [

      project.title,
      project.categoryName,
      project.type,
      project.description,
      project.status

    ]
      .join(" ")
      .toLowerCase();


    const matchesSearch =
      searchableText.includes(searchQuery.toLowerCase());


    return matchesCategory && matchesSearch;

  });


  projectsGrid.innerHTML = filteredProjects
    .map(createProjectCard)
    .join("");


  if (catalogEmpty) {

    catalogEmpty.hidden = filteredProjects.length !== 0;

  }

  if (typeof initRevealAnimations === "function") {
    initRevealAnimations();
  }

}



/* =========================================
   ФИЛЬТРАЦИЯ КАТАЛОГА
========================================= */

function setActiveFilter(filter) {

  activeFilter = filter;

  const filterButtons = document.querySelectorAll(".filter-button");


  filterButtons.forEach((button) => {

    button.classList.toggle(
      "active",
      button.dataset.filter === filter
    );

  });


  renderProjects();

}


if (catalogFilters) {

  catalogFilters.addEventListener("click", (event) => {

    const button = event.target.closest("[data-filter]");

    if (!button) return;

    setActiveFilter(button.dataset.filter);

  });

}



/* =========================================
   ПОИСК ПРОЕКТОВ
========================================= */

if (catalogSearch) {

  catalogSearch.addEventListener("input", (event) => {

    searchQuery = event.target.value.trim();

    renderProjects();

  });

}



/* =========================================
   ПЕРЕХОДЫ ИЗ РАЗДЕЛА НАПРАВЛЕНИЙ
========================================= */

document.querySelectorAll("[data-direction]").forEach((link) => {

  link.addEventListener("click", () => {

    const direction = link.dataset.direction;

    setActiveFilter(direction);

  });

});



/* =========================================
   ОКНО С ПОДРОБНОСТЯМИ ПРОЕКТА
========================================= */

function openProjectModal(projectId) {

  const project = projects.find(
    (item) => item.id === Number(projectId)
  );


  if (!project || !projectModal) return;


  modalVisual.className =
    `modal__visual project-preview--${project.previewClass}`;


  modalVisual.innerHTML = `
    <span>${project.previewLabel}</span>
  `;


  modalMeta.textContent = project.categoryName;

  modalTitle.textContent = project.title;

  modalDescription.textContent = project.description;

  modalType.textContent = project.type;

  modalStatus.textContent = project.status;


  modalOrder.dataset.projectName = project.title;

  modalOrder.href = "#contact";


  if (project.demoUrl) {

    modalDemo.href = project.demoUrl;
    modalDemo.hidden = false;

  } else {

    modalDemo.removeAttribute("href");
    modalDemo.hidden = true;

  }


  projectModal.classList.add("is-open");

  projectModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  modalClose.focus();

}



/* =========================================
   ЗАКРЫТИЕ ОКНА ПРОЕКТА
========================================= */

function closeProjectModal() {

  if (!projectModal) return;

  projectModal.classList.remove("is-open");

  projectModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

}


if (modalClose) {

  modalClose.addEventListener("click", closeProjectModal);

}


if (projectModal) {

  projectModal.addEventListener("click", (event) => {

    if (event.target.matches("[data-close-modal]")) {

      closeProjectModal();

    }

  });

}


document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    closeProjectModal();

  }

});



/* =========================================
   ОБРАБОТКА КНОПОК В КАРТОЧКАХ
========================================= */

if (projectsGrid) {

  projectsGrid.addEventListener("click", (event) => {


    /* Кнопка подробного просмотра */

    const detailsButton = event.target.closest("[data-open-project]");

    if (detailsButton) {

      openProjectModal(detailsButton.dataset.openProject);

      return;

    }


    /* Кнопка просмотра опубликованного сайта */

    const demoButton = event.target.closest("[data-open-demo]");

    if (demoButton) {

      const project = projects.find(
        (item) => item.id === Number(demoButton.dataset.openDemo)
      );


      if (project && project.demoUrl) {

        window.open(
          project.demoUrl,
          "_blank",
          "noopener,noreferrer"
        );

      }

    }

  });

}



/* =========================================
   ЗАКАЗ ПРОЕКТА ИЗ ОКНА ПОДРОБНОСТЕЙ
========================================= */

if (modalOrder) {

  modalOrder.addEventListener("click", () => {

    const projectName = modalOrder.dataset.projectName;

    const projectInput = document.getElementById("clientProject");


    if (projectName && projectInput) {

      projectInput.value = projectName;

    }


    closeProjectModal();

  });

}



/* =========================================
   ВЫБОР ФОРМАТА СОТРУДНИЧЕСТВА
========================================= */

document.querySelectorAll("[data-format]").forEach((link) => {

  link.addEventListener("click", () => {

    const format = link.dataset.format;

    const formatSelect = document.getElementById("clientFormat");


    if (formatSelect) {

      formatSelect.value = format;

    }

  });

});



/* =========================================
   МОБИЛЬНОЕ МЕНЮ
========================================= */

function closeMobileMenu() {

  if (!mainNav || !menuToggle) return;

  mainNav.classList.remove("is-open");

  menuToggle.classList.remove("is-active");

  menuToggle.setAttribute("aria-expanded", "false");

}


if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("is-open");

    menuToggle.classList.toggle("is-active", isOpen);

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });


  mainNav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", closeMobileMenu);

  });

}



/* =========================================
   УВЕДОМЛЕНИЯ ФОРМЫ
========================================= */

function showFormNotice(message, type) {

  if (!formNotice) return;

  formNotice.textContent = message;

  formNotice.classList.remove(
    "is-error",
    "is-success"
  );


  if (type === "error") {

    formNotice.classList.add("is-error");

  }


  if (type === "success") {

    formNotice.classList.add("is-success");

  }

}



/* =========================================
   ОТПРАВКА ЗАЯВКИ
========================================= */

if (contactForm) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const formData = new FormData(contactForm);


    const name = String(
      formData.get("name") || ""
    ).trim();


    const contact = String(
      formData.get("contact") || ""
    ).trim();


    const project = String(
      formData.get("project") || ""
    ).trim();


    const format = String(
      formData.get("format") || ""
    ).trim();


    const message = String(
      formData.get("message") || ""
    ).trim();



    if (!name || !contact) {

      showFormNotice(
        "Заполните имя и контакт для связи.",
        "error"
      );

      return;

    }



    if (!SITE_CONFIG.contactEmail) {

      showFormNotice(
        "Форма пока не подключена. Укажите адрес для приёма заявок в настройках файла script.js.",
        "error"
      );

      return;

    }



    const subject = encodeURIComponent(
      `Заявка с сайта ДИЗАЙНПЛЮСКОД — ${project || "Новый проект"}`
    );


    const body = encodeURIComponent(

      [

        "Новая заявка с сайта ДИЗАЙНПЛЮСКОД",

        "",

        `Имя: ${name}`,

        `Контакт: ${contact}`,

        `Проект: ${project || "Не указан"}`,

        `Формат: ${format || "Не указан"}`,

        "",

        "Комментарий:",

        message || "Не указан"

      ].join("\n")

    );


    const mailtoLink =

      `mailto:${SITE_CONFIG.contactEmail}` +

      `?subject=${subject}&body=${body}`;


    window.location.href = mailtoLink;


    showFormNotice(
      "Откройте почтовое приложение и отправьте подготовленное письмо.",
      "success"
    );

  });

}



/* =========================================
   ТЕКУЩИЙ ГОД
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

  currentYear.textContent = new Date().getFullYear();

}



/* =========================================
   СКРОЛЛ НАВЕРХ (логотип и кнопка «Наверх»)
========================================= */

document.querySelectorAll('a[href="#top"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    if (history.replaceState) {
      history.replaceState(null, "", "#top");
    }

    closeMobileMenu();

  });

});



/* =========================================
   ШАПКА ПРИ СКРОЛЛЕ
========================================= */

const siteHeader = document.querySelector(".header");

function updateHeaderOnScroll() {

  if (!siteHeader) return;

  if (window.scrollY > 24) {
    siteHeader.classList.add("is-scrolled");
  } else {
    siteHeader.classList.remove("is-scrolled");
  }

}

window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

updateHeaderOnScroll();



/* =========================================
   ПРЕМИАЛЬНЫЕ АНИМАЦИИ ПОЯВЛЕНИЯ
========================================= */

const revealSelector = [
  ".section-heading",
  ".intro__content",
  ".direction-card",
  ".format-card",
  ".price-card",
  ".pricing-terms",
  ".process-item",
  ".about__visual",
  ".about__content",
  ".contact__box",
  ".project-card",
  ".hero__content > *",
  ".hero-visual"
].join(", ");

let revealObserver = null;

function initRevealAnimations() {

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {

    document.querySelectorAll(revealSelector).forEach((el) => {
      el.classList.add("is-visible");
    });

    return;

  }

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }

  );

  document.querySelectorAll(revealSelector).forEach((el, index) => {

    if (el.classList.contains("is-visible")) return;

    el.classList.add("reveal");

    const delay = Math.min(index % 6, 5) * 60;
    el.style.setProperty("--reveal-delay", `${delay}ms`);

    revealObserver.observe(el);

  });

}



/* =========================================
   ЗАПУСК САЙТА
========================================= */

renderProjects();
initRevealAnimations();

/* =========================================
   СОГЛАСИЕ COOKIE И НАСТРОЙКИ КОНФИДЕНЦИАЛЬНОСТИ
========================================= */

(function initCookiePreferences() {
  const notice = document.getElementById("cookieNotice");
  const acceptButton = document.getElementById("cookieAccept");
  const rejectButton = document.getElementById("cookieReject");
  const settings = document.getElementById("privacySettings");
  const openSettingsButton = document.getElementById("cookieSettingsOpen");
  const reopenSettingsButton = document.getElementById("privacySettingsReopen");
  const closeSettingsButton = document.getElementById("privacySettingsClose");
  const saveSettingsButton = document.getElementById("cookieSaveSettings");
  const rejectSettingsButton = document.getElementById("cookieRejectSettings");
  const optionalCookies = document.getElementById("optionalCookies");
  const storageKey = "dpcCatalogCookieConsent";

  if (!notice || !settings) return;

  let savedConsent = null;

  try {
    savedConsent = localStorage.getItem(storageKey);
  } catch (error) {
    savedConsent = null;
  }

  if (!savedConsent) {
    notice.hidden = false;
  } else {
    notice.hidden = true;
  }

  function saveConsent(allowOptional) {
    const value = allowOptional ? "accepted" : "rejected";

    try {
      localStorage.setItem(storageKey, value);
    } catch (error) {
      // При недоступном localStorage выбор действует до закрытия страницы.
    }

    notice.hidden = true;
    closeSettings();
  }

  function openSettings() {
    let current = null;

    try {
      current = localStorage.getItem(storageKey);
    } catch (error) {
      current = null;
    }

    optionalCookies.checked = current === "accepted";
    settings.classList.add("is-open");
    settings.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeSettings() {
    settings.classList.remove("is-open");
    settings.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  acceptButton?.addEventListener("click", () => saveConsent(true));
  rejectButton?.addEventListener("click", () => saveConsent(false));
  openSettingsButton?.addEventListener("click", openSettings);
  reopenSettingsButton?.addEventListener("click", openSettings);
  closeSettingsButton?.addEventListener("click", closeSettings);
  saveSettingsButton?.addEventListener("click", () => saveConsent(optionalCookies.checked));
  rejectSettingsButton?.addEventListener("click", () => saveConsent(false));

  settings.querySelectorAll("[data-close-privacy-settings]").forEach((element) => {
    element.addEventListener("click", closeSettings);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && settings.classList.contains("is-open")) {
      closeSettings();
    }
  });
})();
