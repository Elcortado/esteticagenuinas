(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const isTreatmentsPage = document.body.dataset.page === "tratamientos";
  const dateInput = $("#booking-date");
  const bookingTime = $("#booking-time");
  const bookingHoursNote = $("#booking-hours-note");

  const today = new Date();
  if (dateInput) {
    dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
    dateInput.addEventListener("change", updateBookingAvailability);
  }
  $("#current-year")?.replaceChildren(String(today.getFullYear()));

  function updateBookingAvailability() {
    if (!dateInput || !bookingTime) return;
    const selectedDate = dateInput.value;
    const day = selectedDate ? new Date(`${selectedDate}T12:00:00`).getDay() : null;
    const isSaturday = day === 6;
    const isSunday = day === 0;
    const afternoonOption = $("option[value='13:00 a 18:00']", bookingTime);
    if (afternoonOption) afternoonOption.disabled = isSaturday;
    if (isSaturday && bookingTime.value === afternoonOption?.value) bookingTime.value = "";
    dateInput.setCustomValidity(isSunday ? "El estudio atiende de lunes a sábado." : "");
    if (bookingHoursNote) bookingHoursNote.textContent = isSunday ? "Elegí una fecha de lunes a sábado." : isSaturday ? "Sábado: 09:00 a 13:00." : "Lunes a viernes: 09:00 a 18:00 · sábados: 09:00 a 13:00";
  }

  updateBookingAvailability();

  function treatmentMessage(treatmentName = "un tratamiento") {
    return `Hola, quisiera consultar por ${treatmentName} en Estética Genuinas.`;
  }

  function whatsappUrl(message) {
    const number = String(SITE_CONFIG.whatsapp || "").replace(/\D/g, "");
    return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 4200);
  }

  function openWhatsApp(message = treatmentMessage()) {
    const url = whatsappUrl(message);
    if (!url) {
      showToast("WhatsApp todavía no está configurado. Completá el número en data.js antes de publicar.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  }

  $$('[data-whatsapp-button]').forEach((button) => button.addEventListener("click", () => openWhatsApp()));
  $$('[data-whatsapp-link]').forEach((link) => link.addEventListener("click", (event) => { if (!whatsappUrl()) { event.preventDefault(); openWhatsApp(); } else link.href = whatsappUrl(); }));

  const menuToggle = $(".menu-toggle");
  const mainNav = $("#main-nav");
  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  $$(".main-nav a").forEach((link) => link.addEventListener("click", () => { mainNav?.classList.remove("open"); menuToggle?.setAttribute("aria-expanded", "false"); }));

  const treatmentGrid = $("#treatment-grid");
  const filterRow = $("#category-filters");
  const iconFor = (id) => `<svg aria-hidden="true"><use href="#icon-${id}"></use></svg>`;

  function renderTreatments(category = "Todos") {
    if (!treatmentGrid) return;
    const filtered = category === "Todos" ? TREATMENTS : TREATMENTS.filter((treatment) => treatment.category === category);
    treatmentGrid.innerHTML = filtered.map((treatment) => `
      <article class="treatment-card reveal is-visible">
        <div class="treatment-visual ${treatment.tone}"><img class="treatment-image" src="${treatment.image}" alt="${treatment.imageAlt}" loading="lazy" /><span class="treatment-image-overlay" aria-hidden="true"></span><span class="treatment-icon">${iconFor(treatment.icon)}</span></div>
        <span class="treatment-tag">${treatment.eyebrow}</span>
        <h3>${treatment.name}${treatment.subname ? `<small>${treatment.subname}</small>` : ""}</h3>
        <p>${treatment.description}</p>
        ${treatment.details ? `<ul class="treatment-details">${treatment.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>` : ""}
        <div class="treatment-footer"><span class="treatment-audience">${treatment.audience}</span>${isTreatmentsPage ? `<a class="treatment-cta" href="index.html?category=${encodeURIComponent(treatment.category)}&treatment=${encodeURIComponent(treatment.name)}#turnos">Reservar <span aria-hidden="true">↗</span></a>` : `<a class="treatment-cta" href="tratamientos.html#treatment-grid">Consultar <span aria-hidden="true">↗</span></a>`}</div>
      </article>`).join("");
  }

  if (filterRow) {
    filterRow.innerHTML = CATEGORIES.map((category, index) => `<button class="filter-button ${index === 0 ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
    $$(".filter-button", filterRow).forEach((button) => button.addEventListener("click", () => {
      $$(".filter-button", filterRow).forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderTreatments(button.dataset.category);
    }));
  }
  renderTreatments();

  const faqList = $("#faq-list");
  if (faqList) {
    faqList.innerHTML = FAQS.map((faq, index) => `<div class="faq-item ${index === 0 ? "open" : ""}"><button class="faq-question" aria-expanded="${index === 0}">${faq.question}<span aria-hidden="true">+</span></button><div class="faq-answer"><p>${faq.answer}</p></div></div>`).join("");
    $$(".faq-question", faqList).forEach((button) => button.addEventListener("click", () => {
      const item = button.parentElement;
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    }));
  }

  const bookingCategory = $("#booking-category");
  const bookingTreatment = $("#booking-treatment");
  if (bookingCategory && bookingTreatment) {
    bookingCategory.innerHTML += CATEGORIES.filter((category) => category !== "Todos").map((category) => `<option value="${category}">${category}</option>`).join("");
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    const initialTreatment = params.get("treatment");
    const updateTreatmentOptions = (selectedTreatment = "") => {
      const category = bookingCategory.value;
      const options = TREATMENTS.filter((treatment) => !category || treatment.category === category);
      bookingTreatment.innerHTML = `<option value="">Elegí un tratamiento</option>${options.map((treatment) => `<option>${treatment.name}</option>`).join("")}`;
      if (selectedTreatment && options.some((treatment) => treatment.name === selectedTreatment)) bookingTreatment.value = selectedTreatment;
    };
    bookingCategory.addEventListener("change", updateTreatmentOptions);
    if (initialCategory && CATEGORIES.includes(initialCategory)) bookingCategory.value = initialCategory;
    updateTreatmentOptions(initialTreatment || "");
  }

  function formValues(form) { return Object.fromEntries(new FormData(form).entries()); }
  function appointmentText(values) {
    return [`Hola, quisiera solicitar un turno en Estética Genuinas.`, `Nombre: ${values.name}`, `Teléfono: ${values.phone}`, `Categoría: ${values.category || "A definir"}`, `Tratamiento: ${values.treatment || "A definir"}`, `Fecha preferida: ${values.date || "A coordinar"}`, `Horario preferido: ${values.time || "A coordinar"}`, values.message ? `Mensaje: ${values.message}` : ""].filter(Boolean).join("\n");
  }
  const bookingForm = $("#booking-form");
  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = formValues(bookingForm);
    const feedback = $("#booking-feedback");
    const text = appointmentText(values);
    feedback.innerHTML = `<div class="preview-box">${text.replaceAll("\n", "<br />")}</div><div class="preview-actions"><button class="button button-primary" type="button" id="send-booking">Abrir WhatsApp</button><button class="button button-dark" type="button" id="edit-booking">Editar</button></div>`;
    $("#send-booking", feedback)?.addEventListener("click", () => openWhatsApp(text));
    $("#edit-booking", feedback)?.addEventListener("click", () => { feedback.innerHTML = ""; $("[name=name]", bookingForm)?.focus(); });
  });

  const contactForm = $("#contact-form");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = formValues(contactForm);
    const text = [`Hola, quisiera hacer una consulta a Estética Genuinas.`, `Nombre: ${values.name}`, `Teléfono: ${values.phone}`, `Motivo: ${values.reason}`, `Mensaje: ${values.message}`].join("\n");
    const feedback = $("#contact-feedback");
    feedback.innerHTML = `<div class="preview-box">${text.replaceAll("\n", "<br />")}</div><div class="preview-actions"><button class="button button-dark" type="button" id="send-contact">Abrir WhatsApp</button></div>`;
    $("#send-contact", feedback)?.addEventListener("click", () => openWhatsApp(text));
  });

  const assistant = $("#assistant-panel");
  const assistantTrigger = $("#assistant-trigger");
  const closeAssistant = () => { assistant?.classList.remove("open"); assistant?.setAttribute("aria-hidden", "true"); assistantTrigger?.setAttribute("aria-expanded", "false"); };
  assistantTrigger?.addEventListener("click", () => { const open = assistant.classList.toggle("open"); assistant.setAttribute("aria-hidden", String(!open)); assistantTrigger.setAttribute("aria-expanded", String(open)); });
  $("#assistant-close")?.addEventListener("click", closeAssistant);
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Est%C3%A9tica+Genuinas%2C+Chubut+401%2C+H3700+S%C3%A1enz+Pe%C3%B1a%2C+Chaco&query_place_id=ChIJt549wHstQZQR-G1ldfZfNtQ";
  const sectionLink = (id) => `${isTreatmentsPage ? "index.html" : ""}#${id}`;
  const assistantAnswers = {
    tratamientos: `Podés conocer las propuestas de cuidado facial, corporal y bienestar de Estética Genuinas. <a class="assistant-link" href="${isTreatmentsPage ? "#treatment-grid" : "tratamientos.html"}">Ver tratamientos <span aria-hidden="true">↗</span></a>`,
    turnos: `Completá el formulario de solicitud y revisá la vista previa. Atendemos de lunes a viernes de 09:00 a 18:00 y sábados de 09:00 a 13:00. <a class="assistant-link" href="${sectionLink("turnos")}">Solicitar un turno <span aria-hidden="true">↗</span></a>`,
    ubicacion: `Estamos en ${SITE_CONFIG.address}. ${SITE_CONFIG.hours}. <a class="assistant-link" href="${sectionLink("contacto")}">Ver contacto y mapa <span aria-hidden="true">↗</span></a> <a class="assistant-link" href="${mapUrl}" target="_blank" rel="noopener">Abrir Google Maps <span aria-hidden="true">↗</span></a>`,
    contacto: SITE_CONFIG.whatsapp ? `Podés escribir al ${SITE_CONFIG.whatsappDisplay || SITE_CONFIG.whatsapp}. <a class="assistant-link" href="${whatsappUrl("Hola, quisiera hacer una consulta a Estética Genuinas.")}" target="_blank" rel="noopener">Abrir WhatsApp <span aria-hidden="true">↗</span></a>` : "Usá el formulario de contacto para dejar preparada tu consulta.",
    cuidados: `Estética Genuinas ofrece acompañamiento para rutinas de cuidado domiciliario. Las recomendaciones deben definirse de forma personalizada. <a class="assistant-link" href="${sectionLink("preguntas")}">Ver preguntas frecuentes <span aria-hidden="true">↗</span></a>`,
    fallback: `No encontré una respuesta para esa consulta. El equipo puede ayudarte directamente por WhatsApp. <a class="assistant-link" href="${whatsappUrl("Hola, necesito ayuda con una consulta en Estética Genuinas.")}" target="_blank" rel="noopener">Escribir por WhatsApp <span aria-hidden="true">↗</span></a>`,
  };
  const assistantTopics = [
    ["turnos", ["turno", "reserva", "reservar", "cita", "horario", "disponibilidad", "sábado", "sabado"]],
    ["ubicacion", ["dónde", "donde", "dirección", "direccion", "mapa", "ubicación", "ubicacion", "lugar", "chubut", "sáenz", "saenz"]],
    ["tratamientos", ["tratamiento", "limpieza", "facial", "pestaña", "pestañas", "cejas", "depilación", "depilacion", "manos", "pies"]],
    ["cuidados", ["cuidado", "rutina", "piel", "domiciliario", "casa"]],
    ["contacto", ["whatsapp", "contacto", "mensaje", "teléfono", "telefono", "número", "numero"]],
  ];
  const answerKeyFor = (question) => {
    const normalized = String(question || "").toLowerCase();
    return assistantTopics.find(([, terms]) => terms.some((term) => normalized.includes(term)))?.[0] || "fallback";
  };
  const renderAssistantAnswer = (key) => {
    const response = $("#assistant-response");
    if (response) {
      response.innerHTML = assistantAnswers[key] || assistantAnswers.fallback;
      response.classList.add("has-answer");
      window.requestAnimationFrame(() => response.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };
  $$("[data-question]").forEach((button) => button.addEventListener("click", () => renderAssistantAnswer(button.dataset.question)));
  $("#assistant-question-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#assistant-question-input");
    renderAssistantAnswer(answerKeyFor(input?.value));
    if (input) input.value = "";
  });

  const contactValues = { whatsapp: SITE_CONFIG.whatsappDisplay || SITE_CONFIG.whatsapp || "A configurar", address: SITE_CONFIG.address || "A confirmar", hours: SITE_CONFIG.hours || "Consultar disponibilidad" };
  $$('[data-contact]').forEach((element) => { element.textContent = contactValues[element.dataset.contact] || element.textContent; });
  $$('[data-social-link]').forEach((link) => {
    const socialUrl = SITE_CONFIG[link.dataset.socialLink];
    if (socialUrl) {
      link.href = socialUrl;
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: .1 });
  $$(".reveal").forEach((element) => observer.observe(element));
})();
