import './style.css'

document.querySelector('#saludar').addEventListener('click', () => {
  document.querySelector('#mensaje').textContent =
    '¡Hola! La aplicación funciona correctamente.'
})
