const projetos = [
  {
    titulo: 'Academia das Maravilhas',
    resumo: 'Sistema de gestão de academia com modalidades e agenda de aulas, reservas, lista de espera, registro de presença e painéis para alunos, professores e administração.',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'localStorage', 'MySQL'],
    nota: 'Protótipo com dados salvos no navegador; o projeto também inclui o script do banco MySQL.',
    imagem: 'assets/academia-das-maravilhas.png',
  },
  {
    titulo: 'Destino Certo Turismo',
    resumo: 'Sistema para agência de turismo com cadastro de clientes, destinos e pacotes, criação e acompanhamento de reservas e painel gerencial.',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    nota: 'A aplicação completa usa API em PHP e banco MySQL, indisponíveis no GitHub Pages.',
    imagem: 'assets/destino-certo.png',
  },
  {
    titulo: 'Aroma de Café',
    resumo: 'Sistema de gestão de funcionários com registro de ponto, calendário mensal, cálculo de folha de pagamento, benefícios e painel administrativo.',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MySQL'],
    nota: 'A aplicação completa precisa de servidor Node.js e banco MySQL.',
    imagem: 'assets/aroma-de-cafe.png',
  },
];

const listaProjetos = document.querySelector('#lista-projetos');

if (listaProjetos) {
  listaProjetos.innerHTML = projetos.map((projeto, indice) => `
    <article class="project-card">
      <div class="project-visual">
        <img class="project-image" src="${projeto.imagem}" alt="Captura de tela do projeto ${projeto.titulo}" loading="lazy" />
      </div>
      <div class="project-card-content">
        <div class="project-meta"><span>Projeto ${String(indice + 1).padStart(2, '0')}</span><span>Sistema de gestão</span></div>
        <h3>${projeto.titulo}</h3>
        <p>${projeto.resumo}</p>
        <div class="project-tags" aria-label="Tecnologias">${projeto.tecnologias.map((tecnologia) => `<span>${tecnologia}</span>`).join('')}</div>
        <p class="project-note">${projeto.nota}</p>
      </div>
    </article>
  `).join('');
}

const menuToggle = document.querySelector('.menu-toggle');
const navegacao = document.querySelector('#navegacao');

if (menuToggle && navegacao) {
  menuToggle.addEventListener('click', () => {
    const aberto = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!aberto));
    menuToggle.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
    navegacao.classList.toggle('is-open', !aberto);
  });

  navegacao.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
      navegacao.classList.remove('is-open');
    }
  });
}

const anoAtual = document.querySelector('#ano-atual');
if (anoAtual) anoAtual.textContent = new Date().getFullYear();
