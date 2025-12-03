//Esta é uma variável que armazena o slide que esta ativo
// neste caso começa no 1
let slideIndex = 1;

//esta chamada de função mostra o slide inicial
showSlides(slideIndex);

//esta função serve para avançar ou voltar nos slides
function maisSlide(n) {
	showSlides(slideIndex = slideIndex + n);
}

// esta função serve para selcionar um slide específico
function trocaSlide(n) {
    showSlides(slideIndex = n);
}

//Esta função é a principal que exibe os slides
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("meuSlides");
    let pontos = document.getElementsByClassName("ponto");

    // se voltar antes do primeiro, vai para último
    if (n<1) {
        slideIndex = slides.length;
    }

    // se passar do último, voltar para o primeiro slide
    if (n>slides.length) {
        slideIndex = 1;
    }

// esconde todos os slides
    for(i = 0; i < slides.length; i++) {
    	slides[i].style.display = "none";
    }

//remove o ativo de todos os pontos
    for(i = 0;i< pontos.lenght; i++) {
        pontos[i].className = pontos[i].className.replace(" ativo", "")
    }

//mostra o slide atual
    slides[slideIndex-1].style.display = "block";
//destaca o ponto
    pontos[slidesIndex-1].className == "ativo";
}

