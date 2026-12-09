const themeToggle = document.querySelector('#themeToggle');
const backToTop = document.querySelector('#backToTop');
const contactForm = document.querySelector('#contactForm');
const projectModalElement = document.querySelector('#projectModal');

const projectDetails = {
  comercial: { title: 'Sistema de Gestão Comercial', text: 'Projeto desenvolvido em 2005, em Belo Horizonte, para apoiar a operação comercial com uma solução local estável e objetiva.', tech: 'Delphi · sistema local · 2005' },
  farmacias: { title: 'Sistema de Gestão de Farmácias', text: 'Em 2015, a experiência com PHP, Bootstrap e jQuery deu forma a uma plataforma web para organizar a rotina de farmácias em Vila Velha.', tech: 'PHP · Bootstrap · jQuery · 2015' },
  dexboard: { title: 'DEXBoard', text: 'Projeto de 2023, construído em Vila Velha com PHP, Laravel e Vue. Um painel para transformar informação operacional em acompanhamento mais claro.', tech: 'PHP · Laravel · Vue · 2023' }
};

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Ativar tema claro' : 'Ativar tema escuro');
    localStorage.setItem('portfolioTheme', isDark ? 'dark' : 'light');
  });
  if (localStorage.getItem('portfolioTheme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.setAttribute('aria-pressed', 'true');
  }
}

window.addEventListener('scroll', () => {
  if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 450);
});

if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

document.querySelectorAll('.project-link').forEach((button) => {
  button.addEventListener('click', () => {
    const details = projectDetails[button.dataset.project];
    if (!details || !projectModalElement) return;
    document.querySelector('#projectModalTitle').textContent = details.title;
    document.querySelector('#projectModalText').textContent = details.text;
    document.querySelector('#projectModalTech').textContent = details.tech;
    bootstrap.Modal.getOrCreateInstance(projectModalElement).show();
  });
});

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameField = document.querySelector('#nome');
    const emailField = document.querySelector('#email');
    const messageField = document.querySelector('#mensagem');
    const feedback = document.querySelector('#formFeedback');
    const fields = [nameField, emailField, messageField];
    fields.forEach((field) => field.classList.remove('is-invalid'));
    let isValid = true;
    fields.forEach((field) => {
      if (!field.value.trim() || !field.checkValidity()) {
        field.classList.add('is-invalid');
        isValid = false;
      }
    });
    if (!isValid) {
      feedback.className = 'alert alert-warning';
      feedback.textContent = 'Confira os campos destacados e tente novamente.';
      return;
    }
    feedback.className = 'alert alert-success';
    feedback.textContent = `Obrigado, ${nameField.value.trim()}! Sua mensagem foi enviada.`;
    contactForm.reset();
  });
}
