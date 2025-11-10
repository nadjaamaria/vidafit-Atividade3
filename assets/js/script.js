// ===============================
// MENU HAMBÚRGUER
// ===============================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ===============================
// SISTEMA DE SPA (Single Page Application)
// ===============================
const conteudo = document.getElementById('conteudo');

// Mostra a página inicial ao abrir
conteudo.innerHTML = templateInicio();

// Troca de páginas ao clicar no menu
document.querySelectorAll('a[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.getAttribute('data-page');

    if (page === 'inicio') conteudo.innerHTML = templateInicio();
    if (page === 'treinos') conteudo.innerHTML = templateTreinos();
    if (page === 'cadastro') {
      conteudo.innerHTML = templateCadastro();
      inicializarValidacao();
    }

    // Fecha o menu mobile
    navLinks.classList.remove('active');
  });
});