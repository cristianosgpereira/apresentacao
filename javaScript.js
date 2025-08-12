
// os IntersectionObserver serve pra ficar observando os itens na tela
const myObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        //  o if pega a informacao la do console de isIntersecting e ve se é verdadeira
        if(entry.isIntersecting) {

            // esta adicionando a classe show 
            entry.target.classList.add('show')
        } else {
            entry.target.classList.remove("show")
        }
    })

}) 

const elements = document.querySelectorAll(".hidden")

elements.forEach((elements) => myObserver.observe(elements))
