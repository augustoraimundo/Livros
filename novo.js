const perfil = document.querySelector('.perlo')
const icon = document.querySelector('#user_login')



function mostrarPerfil(event){
    event.preventDefault()
    perfil.classList.add('activo')
}

icon.addEventListener('click', mostrarPerfil)