
// ===============================
// TEMPLATES DAS PÁGINAS SPA
// ===============================

// Página Início
function templateInicio() {
  return `
    <section class="hero">
      <h2>Bem-vindo ao Vidafit</h2>
      <p>Treinos variados para todos os objetivos. Escolha o seu e comece hoje!</p>
      <a href="#" data-page="cadastro" class="btn-primary">Começar Agora</a>
    </section>
  `;
}

// Página Treinos
function templateTreinos() {
  return `
    <section class="cards">
      <h2>Treinos em Destaque</h2>

      <div class="card"><img src="assets/img/forca.jpg" alt="Treino de Força"><h3>Força</h3><p>Treinos para aumentar massa muscular e força máxima.</p></div>
      <div class="card"><img src="assets/img/flexibilidade.jpg" alt="Treino de Flexibilidade"><h3>Flexibilidade</h3><p>Exercícios que aumentam amplitude de movimento e mobilidade.</p></div>
      <div class="card"><img src="assets/img/yoga.jpg" alt="Treino de Yoga"><h3>Yoga</h3><p>Práticas de yoga para corpo e mente equilibrados.</p></div>
      <div class="card"><img src="assets/img/pilates.jpg" alt="Treino de Pilates"><h3>Pilates</h3><p>Treinos de Pilates para postura, força do core e estabilidade.</p></div>
      <div class="card"><img src="assets/img/cardio.jpg" alt="Treino de Cardio"><h3>Cardio</h3><p>Exercícios aeróbicos para resistência e saúde cardiovascular.</p></div>
      <div class="card"><img src="assets/img/circuito.jpg" alt="Treino de Circuito"><h3>Circuito</h3><p>Treinos variados em sequência para queimar calorias e fortalecer.</p></div>
      <div class="card"><img src="assets/img/hiit.jpg" alt="Treino HIIT"><h3>HIIT</h3><p>Treinos intervalados de alta intensidade para resultados rápidos.</p></div>
    </section>
  `;
}

// Página Cadastro
function templateCadastro() {
  return `
    <section class="form-cadastro">
      <h2>Cadastro</h2>
      <form id="formCadastro">
        <label for="nome">Nome:</label>
        <input type="text" name="nome" id="nome" placeholder="Digite seu nome" required>

        <label for="email">E-mail:</label>
        <input type="email" name="email" id="email" placeholder="Digite seu e-mail" required>

        <label for="telefone">Celular:</label>
        <input type="tel" name="telefone" id="telefone" placeholder="Digite seu celular" required>

        <label for="senha">Senha:</label>
        <input type="password" name="senha" id="senha" placeholder="Digite sua senha" required>

        <button type="submit" class="btn-primary">Cadastrar</button>

        <div id="mensagem" class="mensagem-sucesso" style="display:none;">
          Cadastro realizado com sucesso!
        </div>
      </form>
    </section>
  `;
}
