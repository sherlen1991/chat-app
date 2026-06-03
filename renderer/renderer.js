// Elementos da tela de login
const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username-input');

// Ao clicar em "Entrar", salva o perfil e redireciona para a página principal
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = usernameInput.value.trim();
  if (username) {
    localStorage.setItem('chat_username', username);
    window.location.href = 'home.html';
  }
});
