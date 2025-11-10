
// ===============================
// VALIDAÇÃO DO CADASTRO + LOCALSTORAGE
// ===============================

function inicializarValidacao() {
  const form = document.getElementById('formCadastro');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.trim();
    const senha = form.senha.value.trim();
    const mensagem = document.getElementById('mensagem');

    if (!nome || !email.includes('@') || senha.length < 6) {
      alert('Por favor, preencha os dados corretamente!');
      return;
    }

    // Salva dados no localStorage
    const usuario = { nome, email, telefone };
    localStorage.setItem('usuario', JSON.stringify(usuario));

    mensagem.style.display = 'block';
    setTimeout(() => (mensagem.style.display = 'none'), 3000);

    form.reset();
  });
}
