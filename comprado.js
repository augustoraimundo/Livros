const imagem = document.querySelectorAll('.img')
const bloco = document.querySelector('.bloco')
const btn = document.querySelector('.btn')


function mostrarModal(){
   bloco.classList.add('activo')
}

function tirarModal(){
    bloco.classList.remove('activo')
}

function removido(event){
    if(event.target === this){
        tirarModal(event)
    }
}

bloco.addEventListener('click', removido)
btn.addEventListener('click', tirarModal)
imagem.forEach((item) =>{
    item.addEventListener('click', mostrarModal)
})