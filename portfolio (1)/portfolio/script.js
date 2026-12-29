// 1. Menu do celular: abre e fecha
const menu = document.querySelector('#menu');
const btnMenu = document.querySelector('#btn-menu');

function mostrarMenu(aberto) {
  menu.classList.toggle('aberto', aberto);
  btnMenu.setAttribute('aria-expanded', aberto);
}
btnMenu.addEventListener('click', () => mostrarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', () => mostrarMenu(false)); // fecha ao escolher um link

// 2. Tema claro/escuro, lembrado no LocalStorage
const btnTema = document.querySelector('#btn-tema');

function aplicarTema(escuro) {
  document.documentElement.classList.toggle('escuro', escuro);
  btnTema.textContent = escuro ? 'Tema claro' : 'Tema escuro';
}
aplicarTema(localStorage.getItem('tema') !== 'claro'); // escuro é o padrão

btnTema.addEventListener('click', () => {
  const escuro = !document.documentElement.classList.contains('escuro');
  aplicarTema(escuro);
  localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
});

// 3. Cena de abertura: a frase "digita" os 4 passos de um teste
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const frase = document.querySelector('.frase');

if (!semMovimento) {
  const texto = frase.textContent;
  let i = 0;
  frase.textContent = '';
  const digitar = setInterval(() => {
    frase.textContent = texto.slice(0, ++i);
    if (i === texto.length) clearInterval(digitar);
  }, 55);
}

// 4. Cena interativa: clique para "corrigir" cada erro
const erros = document.querySelectorAll('.bugs li');
const placar = document.querySelector('#placar');
let corrigidos = 0;

erros.forEach(li => {
  const status = li.querySelector('span');
  const resultado = status.textContent; // Corrigido ou Melhorado
  const botao = document.createElement('button');
  botao.textContent = 'Corrigir';
  status.replaceWith(botao);
  li.classList.add('com-erro');

  botao.addEventListener('click', () => {
    li.classList.remove('com-erro');
    botao.textContent = '✓ ' + resultado;
    botao.disabled = true;
    placar.textContent = `${++corrigidos} de ${erros.length} resolvidos`;
  });
});
placar.textContent = `0 de ${erros.length} resolvidos`;

// 5. A linha do tempo se desenha quando aparece na tela
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => { if (e.isIntersecting) e.target.classList.add('visivel'); });
}, { threshold: 0.4 });
document.querySelectorAll('#experiencia article').forEach(a => observador.observe(a));

// 6. Barra no topo que mostra quanto da página já foi lida
addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('header').style.setProperty('--lido', scrollY / total);
});
