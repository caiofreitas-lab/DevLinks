// Alterna o tema e lembra a escolha do visitante
const botao = document.querySelector('#switch button');

try {
  if (localStorage.getItem('tema') === 'escuro') document.body.classList.remove('light');
} catch (erro) { /* sem armazenamento: usa o tema claro */ }

botao.addEventListener('click', () => {
  const claro = document.body.classList.toggle('light');
  try {
    localStorage.setItem('tema', claro ? 'claro' : 'escuro');
  } catch (erro) { /* segue sem salvar */ }
});
